#!/usr/bin/env python3
"""
Inventory long-running, non-seasonal TV entries from MAL.

Discovery uses the pinned anime-offline-database snapshot, then every candidate
is verified against its MyAnimeList anime page. This is a one-off inventory
tool and is not part of the extension.

Policy notes:
- Only single MAL TV entries are considered (sequels have separate MAL IDs).
- The report pool is episodes >= 50, plus ongoing entries of unknown episode
  count whose start year is at least 3 years before the as-of date.
- Partial dates contribute only a maximum span (earliest possible start to
  latest possible end), and only when no episode count exists at all.
- Requests are sequential with a ~4 second average pace plus jitter.
- HTTP 202 and other non-200 responses are treated as rate-limit/throttle
  conditions, retried with backoff, and never cached as parse errors.
"""

from __future__ import annotations

import argparse
import calendar
import csv
import email.utils
import html
import json
import random
import re
import shutil
import time
import urllib.error
import urllib.parse
import urllib.request
from collections import Counter
from datetime import date, datetime, timezone
from http.client import HTTPException
from pathlib import Path
from typing import Any

try:
    from compression import zstd
except ImportError as exc:  # pragma: no cover - only relevant on older Python
    raise SystemExit(
        "Python 3.14+ is required for stdlib zstd support "
        "(compression.zstd)."
    ) from exc


SCRIPT_VERSION = "1.0"
PARSER_VERSION = "mal-anime-page-2026-12-23"
SNAPSHOT_RELEASE = "2026-27"
SNAPSHOT_FILENAME = f"anime-offline-database-{SNAPSHOT_RELEASE}.jsonl.zst"
SNAPSHOT_URL = (
    "https://github.com/manami-project/anime-offline-database/releases/"
    f"download/{SNAPSHOT_RELEASE}/anime-offline-database.jsonl.zst"
)
USER_AGENT = (
    "MAL-People-Enhancer-LongRunningInventory/1.0 "
    "(+https://github.com/deathburst/MAL_People_Enhancer_FFaddon)"
)
MAL_ANIME_URL = "https://myanimelist.net/anime/{mal_id}"

REQUEST_INTERVAL_SECONDS = 4.0
REQUEST_JITTER_SECONDS = 0.75
HTTP_TIMEOUT_SECONDS = 30.0
MAX_ATTEMPTS = 4
BACKOFF_BASE_SECONDS = 10.0
THROTTLE_BACKOFF_SECONDS = (60.0, 300.0, 600.0)
MAX_CONSECUTIVE_FETCH_ERRORS = 10
THROTTLE_HTTP_STATUSES = {202, 429}
FATAL_HTTP_STATUSES = {401, 403}
CACHEABLE_FETCH_STATUSES = {"ok", "not_found", "parse_error"}

REPORT_EPISODE_THRESHOLD = 50
PROVISIONAL_EPISODE_THRESHOLD = 150
PROVISIONAL_SPAN_YEARS = 3
EPISODE_CUTOFFS = (50, 100, 150, 200, 300, 500)
SPAN_CUTOFFS = (2, 3, 5, 10)

MAL_SOURCE_RE = re.compile(
    r"^https?://(?:www\.)?myanimelist\.net/anime/(\d+)(?:/|$)"
)

CSV_COLUMNS = [
    "mal_id",
    "title_mal",
    "title_dataset",
    "type_mal",
    "type_dataset",
    "episodes_mal",
    "episodes_dataset",
    "episodes_effective",
    "status_mal",
    "status_mal_norm",
    "status_dataset",
    "aired_raw",
    "start_date",
    "start_precision",
    "end_date",
    "end_precision",
    "effective_end_date",
    "duration_raw",
    "duration_minutes",
    "span_kind",
    "span_days",
    "span_years",
    "span_is_partial",
    "span_used_for_cutoff",
    "span_start_used",
    "span_end_used",
    "episode_ge_150",
    "span_ge_2",
    "span_ge_3",
    "span_ge_5",
    "span_ge_10",
    "qualifies_provisional",
    "near_boundary",
    "valid_tv",
    "flags",
    "fetch_status",
    "source_url",
    "fetched_at",
    "error",
]


def log(message: str) -> None:
    print(message, flush=True)


def utc_now_iso() -> str:
    return (
        datetime.now(timezone.utc)
        .replace(microsecond=0)
        .isoformat()
        .replace("+00:00", "Z")
    )


def normalize_status(value: str | None) -> str:
    if not value:
        return "unknown"
    lowered = value.strip().lower()
    if lowered in {"ongoing", "currently airing", "releasing"}:
        return "ongoing"
    if lowered in {"finished", "finished airing"}:
        return "finished"
    if lowered in {"upcoming", "not yet aired"}:
        return "upcoming"
    return "unknown"


def normalize_title(value: str | None) -> str:
    if not value:
        return ""
    return "".join(ch.casefold() for ch in value if ch.isalnum())


# ---------------------------------------------------------------------------
# Snapshot discovery
# ---------------------------------------------------------------------------


def ensure_snapshot(cache_dir: Path) -> Path:
    cache_dir.mkdir(parents=True, exist_ok=True)
    snapshot_path = cache_dir / SNAPSHOT_FILENAME
    if snapshot_path.exists() and snapshot_path.stat().st_size > 0:
        return snapshot_path

    temp_path = snapshot_path.with_suffix(snapshot_path.suffix + ".part")
    log(f"Downloading snapshot {SNAPSHOT_RELEASE} from GitHub ...")
    request = urllib.request.Request(
        SNAPSHOT_URL,
        headers={"User-Agent": USER_AGENT},
    )
    try:
        with urllib.request.urlopen(request, timeout=120) as response:
            with temp_path.open("wb") as destination:
                shutil.copyfileobj(response, destination)
        temp_path.replace(snapshot_path)
    except Exception:
        if temp_path.exists():
            temp_path.unlink()
        raise
    log(f"Snapshot cached at {snapshot_path}")
    return snapshot_path


def extract_mal_id(sources: Any) -> int | None:
    if not isinstance(sources, list):
        return None
    ids: set[int] = set()
    for source in sources:
        if not isinstance(source, str):
            continue
        match = MAL_SOURCE_RE.match(source.strip())
        if match:
            ids.add(int(match.group(1)))
    if len(ids) == 1:
        return next(iter(ids))
    return None


def candidate_completeness(candidate: dict[str, Any]) -> tuple[Any, ...]:
    return (
        candidate["episodes_dataset"] is not None,
        bool(candidate["status_dataset"]),
        candidate["start_year_dataset"] is not None,
        bool(candidate["title_dataset"]),
    )


def discover_candidates(
    snapshot_path: Path,
    as_of_date: date,
) -> tuple[list[dict[str, Any]], dict[str, int]]:
    candidates: dict[int, dict[str, Any]] = {}
    stats = {
        "records": 0,
        "tv_records": 0,
        "mal_missing": 0,
        "mal_conflict": 0,
        "duplicate_mal_ids": 0,
        "outside_report_pool": 0,
    }

    with zstd.open(snapshot_path, "rt", encoding="utf-8") as handle:
        for line in handle:
            line = line.strip()
            if not line or not line.startswith("{"):
                continue
            record = json.loads(line)
            if "$schema" in record:
                continue

            stats["records"] += 1
            if record.get("type") != "TV":
                continue
            stats["tv_records"] += 1

            sources = record.get("sources")
            mal_id = extract_mal_id(sources)
            if mal_id is None:
                if isinstance(sources, list) and any(
                    isinstance(s, str) and "myanimelist.net/anime/" in s
                    for s in sources
                ):
                    stats["mal_conflict"] += 1
                else:
                    stats["mal_missing"] += 1
                continue

            raw_episodes = record.get("episodes")
            episodes_dataset = (
                raw_episodes
                if isinstance(raw_episodes, int) and raw_episodes > 0
                else None
            )
            status_dataset = record.get("status")
            status_norm = normalize_status(status_dataset)
            season = record.get("animeSeason")
            if not isinstance(season, dict):
                season = {}
            start_year = season.get("year")
            if not isinstance(start_year, int):
                start_year = None

            if episodes_dataset is not None:
                include = episodes_dataset >= REPORT_EPISODE_THRESHOLD
            else:
                include = (
                    status_norm == "ongoing"
                    and start_year is not None
                    and start_year <= as_of_date.year - PROVISIONAL_SPAN_YEARS
                )

            if not include:
                stats["outside_report_pool"] += 1
                continue

            candidate = {
                "mal_id": mal_id,
                "title_dataset": record.get("title") or "",
                "episodes_dataset": episodes_dataset,
                "status_dataset": status_dataset or "",
                "status_dataset_norm": status_norm,
                "start_year_dataset": start_year,
                "start_season_dataset": season.get("season") or "",
            }

            existing = candidates.get(mal_id)
            if existing is None:
                candidates[mal_id] = candidate
            else:
                stats["duplicate_mal_ids"] += 1
                if candidate_completeness(candidate) > candidate_completeness(
                    existing
                ):
                    candidates[mal_id] = candidate

    ordered = [candidates[mal_id] for mal_id in sorted(candidates)]
    return ordered, stats


# ---------------------------------------------------------------------------
# MAL cache and HTTP fetching
# ---------------------------------------------------------------------------


def load_cache(cache_path: Path) -> tuple[dict[int, dict[str, Any]], int]:
    cache: dict[int, dict[str, Any]] = {}
    malformed_lines = 0
    if not cache_path.exists():
        return cache, malformed_lines

    with cache_path.open("r", encoding="utf-8") as handle:
        for line_number, line in enumerate(handle, 1):
            line = line.strip()
            if not line:
                continue
            try:
                record = json.loads(line)
            except json.JSONDecodeError:
                malformed_lines += 1
                log(
                    f"Warning: ignoring malformed cache line "
                    f"{line_number} of {cache_path}"
                )
                continue
            if record.get("parser_version") != PARSER_VERSION:
                continue
            fetch_status = record.get("fetch_status")
            if fetch_status not in CACHEABLE_FETCH_STATUSES:
                continue
            # A parse error on a non-200 response was a throttle/challenge
            # page, not a real page-parse failure. Ignore it so it is retried.
            if (
                fetch_status == "parse_error"
                and record.get("http_status") != 200
            ):
                continue
            mal_id = record.get("mal_id")
            if isinstance(mal_id, int):
                cache[mal_id] = record
    return cache, malformed_lines


def append_cache(cache_path: Path, record: dict[str, Any]) -> None:
    with cache_path.open("a", encoding="utf-8") as handle:
        handle.write(json.dumps(record, ensure_ascii=False) + "\n")
        handle.flush()


class RateLimiter:
    def __init__(
        self,
        interval_seconds: float,
        jitter_seconds: float = 0.0,
    ) -> None:
        self.interval_seconds = interval_seconds
        self.jitter_seconds = jitter_seconds
        self.next_allowed = 0.0

    def wait(self) -> None:
        now = time.monotonic()
        if now < self.next_allowed:
            time.sleep(self.next_allowed - now)
        delay = self.interval_seconds + random.uniform(
            -self.jitter_seconds,
            self.jitter_seconds,
        )
        self.next_allowed = time.monotonic() + max(0.0, delay)


class FatalFetchError(RuntimeError):
    pass


def parse_retry_after(value: str | None) -> float | None:
    if not value:
        return None
    value = value.strip()
    try:
        return max(0.0, float(value))
    except ValueError:
        pass
    try:
        parsed = email.utils.parsedate_to_datetime(value)
        if parsed.tzinfo is None:
            parsed = parsed.replace(tzinfo=timezone.utc)
        return max(0.0, (parsed - datetime.now(timezone.utc)).total_seconds())
    except (TypeError, ValueError, OverflowError):
        return None


def make_error_result(
    mal_id: int,
    source_url: str,
    fetch_status: str,
    http_status: int | None,
    error: str,
    final_url: str | None = None,
) -> dict[str, Any]:
    return {
        "mal_id": mal_id,
        "source_url": source_url,
        "final_url": final_url or source_url,
        "fetched_at": utc_now_iso(),
        "parser_version": PARSER_VERSION,
        "fetch_status": fetch_status,
        "http_status": http_status,
        "error": error,
    }


def retry_delay_seconds(
    status: int,
    headers: Any,
    attempt: int,
) -> float:
    retry_after = None
    if headers is not None:
        retry_after = parse_retry_after(headers.get("Retry-After"))
    if status in THROTTLE_HTTP_STATUSES:
        base = THROTTLE_BACKOFF_SECONDS[
            min(attempt - 1, len(THROTTLE_BACKOFF_SECONDS) - 1)
        ]
        if retry_after is not None:
            return max(retry_after, base)
        return base
    base = BACKOFF_BASE_SECONDS * (2 ** (attempt - 1))
    if retry_after is not None:
        return max(retry_after, base)
    return base


def fetch_mal_result(
    mal_id: int,
    limiter: RateLimiter,
    extra_parser: Any = None,
) -> dict[str, Any]:
    source_url = MAL_ANIME_URL.format(mal_id=mal_id)
    last_error = ""

    for attempt in range(1, MAX_ATTEMPTS + 1):
        limiter.wait()
        request = urllib.request.Request(
            source_url,
            headers={
                "User-Agent": USER_AGENT,
                "Accept": "text/html,application/xhtml+xml",
            },
        )
        try:
            with urllib.request.urlopen(
                request,
                timeout=HTTP_TIMEOUT_SECONDS,
            ) as response:
                http_status = response.status
                final_url = response.geturl()
                response_headers = response.headers
                if http_status != 200:
                    # urllib does not raise for 2xx responses such as MAL's
                    # 202 anti-bot/throttle page; convert it into the normal
                    # HTTP error path so it is retried and never parsed/cached.
                    raise urllib.error.HTTPError(
                        source_url,
                        http_status,
                        f"HTTP {http_status}",
                        response_headers,
                        None,
                    )
                charset = response_headers.get_content_charset() or "utf-8"
                page_bytes = response.read()
            page_html = page_bytes.decode(charset, errors="replace")
            parsed = parse_mal_page(
                page_html=page_html,
                mal_id=mal_id,
                source_url=source_url,
                final_url=final_url,
                http_status=http_status,
            )
            if (
                parsed.get("fetch_status") == "ok"
                and extra_parser is not None
            ):
                parsed.update(
                    extra_parser(
                        page_html=page_html,
                        mal_id=mal_id,
                        source_url=source_url,
                        final_url=final_url,
                        http_status=http_status,
                    )
                )
            return parsed
        except urllib.error.HTTPError as error:
            status = error.code
            if status == 404:
                return make_error_result(
                    mal_id,
                    source_url,
                    "not_found",
                    404,
                    "HTTP 404",
                )
            if status in FATAL_HTTP_STATUSES:
                raise FatalFetchError(
                    f"MAL {mal_id}: HTTP {status}; aborting run to avoid "
                    f"hammering the service."
                ) from error

            last_error = f"HTTP {status}"
            if attempt < MAX_ATTEMPTS:
                delay = retry_delay_seconds(status, error.headers, attempt)
                reason = (
                    "throttle/rate-limit"
                    if status in THROTTLE_HTTP_STATUSES
                    else "HTTP error"
                )
                print(
                    f"MAL {mal_id}: retry {attempt}/{MAX_ATTEMPTS - 1} "
                    f"in {delay:.1f}s after HTTP {status} ({reason})",
                    flush=True,
                )
                time.sleep(delay)
                continue

            if status in THROTTLE_HTTP_STATUSES:
                raise FatalFetchError(
                    f"MAL {mal_id}: still receiving HTTP {status} after "
                    f"{MAX_ATTEMPTS} attempts; stopping run to avoid hammering "
                    "the service. Resume later from cache."
                ) from error

            return make_error_result(
                mal_id,
                source_url,
                "network_error",
                status,
                f"HTTP {status} after {attempt} attempts",
            )
        except (
            urllib.error.URLError,
            TimeoutError,
            HTTPException,
            OSError,
        ) as error:
            last_error = str(error)
            if attempt < MAX_ATTEMPTS:
                delay = BACKOFF_BASE_SECONDS * (2 ** (attempt - 1))
                print(
                    f"MAL {mal_id}: retry {attempt}/{MAX_ATTEMPTS - 1} "
                    f"in {delay:.1f}s after network error: {error}",
                    flush=True,
                )
                time.sleep(delay)
                continue
            return make_error_result(
                mal_id,
                source_url,
                "network_error",
                None,
                f"Network error after {attempt} attempts: {error}",
            )

    return make_error_result(
        mal_id,
        source_url,
        "network_error",
        None,
        f"Exhausted retries: {last_error}",
    )


# ---------------------------------------------------------------------------
# MAL page parsing
# ---------------------------------------------------------------------------

MONTHS = {
    "jan": 1,
    "feb": 2,
    "mar": 3,
    "apr": 4,
    "may": 5,
    "jun": 6,
    "jul": 7,
    "aug": 8,
    "sep": 9,
    "oct": 10,
    "nov": 11,
    "dec": 12,
}
TAG_RE = re.compile(r"<[^>]+>")


def strip_tags(fragment: str) -> str:
    text = TAG_RE.sub(" ", fragment)
    text = html.unescape(text)
    return re.sub(r"\s+", " ", text).strip()


def extract_title(page_html: str) -> str | None:
    patterns = (
        r'<h1[^>]*class="[^"]*title-name[^"]*"[^>]*>(.*?)</h1>',
        r"<h1[^>]*>(.*?)</h1>",
    )
    for pattern in patterns:
        match = re.search(pattern, page_html, re.S | re.I)
        if match:
            title = strip_tags(match.group(1))
            if title and title.lower() != "just a moment...":
                return title
    return None


def extract_sidebar_value(page_html: str, label: str) -> str | None:
    pattern = re.compile(
        r'<span[^>]*class="[^"]*\bdark_text\b[^"]*"[^>]*>\s*'
        + re.escape(label)
        + r"\s*:\s*</span>(.*?)</div>",
        re.S | re.I,
    )
    match = pattern.search(page_html)
    if not match:
        return None
    return strip_tags(match.group(1))


def parse_episodes_value(raw: str | None) -> int | None:
    if raw is None:
        return None
    text = raw.strip()
    if not text or text.lower() == "unknown":
        return None
    match = re.search(r"\d[\d,]*", text)
    if not match:
        return None
    try:
        return int(match.group(0).replace(",", ""))
    except ValueError:
        return None


def parse_duration_minutes(raw: str | None) -> int | None:
    if raw is None:
        return None
    text = raw.strip().lower()
    if not text or "unknown" in text:
        return None
    hours_match = re.search(r"(\d+)\s*hr", text)
    minutes_match = re.search(r"(\d+)\s*min", text)
    if not hours_match and not minutes_match:
        return None
    hours = int(hours_match.group(1)) if hours_match else 0
    minutes = int(minutes_match.group(1)) if minutes_match else 0
    return hours * 60 + minutes


def parse_partial_date_token(token: str | None) -> dict[str, Any] | None:
    if token is None:
        return None
    text = re.sub(r"\s+", " ", token.strip())
    if not text or text in {"?", "??"} or text.lower() == "unknown":
        return None

    day_match = re.fullmatch(
        r"([A-Za-z]{3,9})\.?\s+(\d{1,2}),\s*(\d{4})",
        text,
    )
    if day_match:
        month = MONTHS.get(day_match.group(1)[:3].lower())
        day = int(day_match.group(2))
        year = int(day_match.group(3))
        if month is None:
            return None
        try:
            date(year, month, day)
        except ValueError:
            return None
        return {"year": year, "month": month, "day": day, "precision": "day"}

    month_match = re.fullmatch(
        r"([A-Za-z]{3,9})\.?\s+(\d{4})",
        text,
    )
    if month_match:
        month = MONTHS.get(month_match.group(1)[:3].lower())
        year = int(month_match.group(2))
        if month is None or not 1 <= year <= 9999:
            return None
        return {"year": year, "month": month, "day": None, "precision": "month"}

    year_match = re.fullmatch(r"(\d{4})", text)
    if year_match:
        year = int(year_match.group(1))
        if 1 <= year <= 9999:
            return {"year": year, "month": None, "day": None, "precision": "year"}
    return None


def parse_aired_range(
    raw: str | None,
) -> tuple[dict[str, Any] | None, dict[str, Any] | None]:
    if raw is None:
        return None, None
    text = re.sub(r"\s+", " ", raw).strip()
    if not text:
        return None, None
    parts = re.split(r"\s+to\s+", text, maxsplit=1, flags=re.I)
    if len(parts) == 2:
        start_token, end_token = parts
    else:
        start_token, end_token = text, ""
    return (
        parse_partial_date_token(start_token),
        parse_partial_date_token(end_token),
    )


def partial_min_date(partial: dict[str, Any]) -> date:
    return date(
        int(partial["year"]),
        int(partial["month"] or 1),
        int(partial["day"] or 1),
    )


def partial_max_date(partial: dict[str, Any]) -> date:
    year = int(partial["year"])
    if partial.get("precision") == "day":
        return date(year, int(partial["month"]), int(partial["day"]))
    if partial.get("precision") == "month":
        month = int(partial["month"])
        return date(year, month, calendar.monthrange(year, month)[1])
    return date(year, 12, 31)


def format_partial_date(partial: dict[str, Any] | None) -> str:
    if not partial:
        return ""
    year = int(partial["year"])
    precision = partial.get("precision")
    if precision == "day":
        return date(year, int(partial["month"]), int(partial["day"])).isoformat()
    if precision == "month":
        return f"{year:04d}-{int(partial['month']):02d}"
    return f"{year:04d}"


def add_years(value: date, years: int) -> date:
    try:
        return value.replace(year=value.year + years)
    except ValueError:
        return value.replace(year=value.year + years, day=28)


def parse_mal_page(
    page_html: str,
    mal_id: int,
    source_url: str,
    final_url: str,
    http_status: int,
) -> dict[str, Any]:
    title_mal = extract_title(page_html)
    if not title_mal:
        return make_error_result(
            mal_id,
            source_url,
            "parse_error",
            http_status,
            "Could not find page title.",
            final_url=final_url,
        )

    type_mal = extract_sidebar_value(page_html, "Type")
    episodes_mal_raw = extract_sidebar_value(page_html, "Episodes")
    status_mal = extract_sidebar_value(page_html, "Status")
    aired_raw = extract_sidebar_value(page_html, "Aired")
    duration_raw = extract_sidebar_value(page_html, "Duration")

    if aired_raw is None or status_mal is None or type_mal is None:
        return make_error_result(
            mal_id,
            source_url,
            "parse_error",
            http_status,
            "Missing expected MAL information sidebar fields.",
            final_url=final_url,
        )

    start_date, end_date = parse_aired_range(aired_raw)
    final_mal_id: int | None = None
    path = urllib.parse.urlparse(final_url).path
    final_match = re.search(r"/anime/(\d+)", path)
    if final_match:
        final_mal_id = int(final_match.group(1))

    return {
        "mal_id": mal_id,
        "source_url": source_url,
        "final_url": final_url,
        "redirected_id": final_mal_id,
        "fetched_at": utc_now_iso(),
        "parser_version": PARSER_VERSION,
        "fetch_status": "ok",
        "http_status": http_status,
        "error": "",
        "title_mal": title_mal,
        "type_mal": type_mal,
        "episodes_mal": parse_episodes_value(episodes_mal_raw),
        "episodes_mal_raw": episodes_mal_raw,
        "status_mal": status_mal,
        "status_mal_norm": normalize_status(status_mal),
        "aired_raw": aired_raw,
        "start_date": start_date,
        "end_date": end_date,
        "duration_raw": duration_raw or "",
        "duration_minutes": parse_duration_minutes(duration_raw),
    }


# ---------------------------------------------------------------------------
# Span calculation and row building
# ---------------------------------------------------------------------------


def compute_span_fields(
    result: dict[str, Any],
    effective_episodes: int | None,
    as_of_date: date,
) -> dict[str, Any]:
    fields: dict[str, Any] = {
        "span_kind": "unknown",
        "span_days": None,
        "span_years": None,
        "span_is_partial": False,
        "span_used_for_cutoff": False,
        "span_start_used": "",
        "span_end_used": "",
        "effective_end_date": "",
        "span_ge_2": False,
        "span_ge_3": False,
        "span_ge_5": False,
        "span_ge_10": False,
    }

    start = result.get("start_date")
    if not start:
        return fields

    status_norm = result.get("status_mal_norm")
    if status_norm == "ongoing":
        effective_end: dict[str, Any] | None = {
            "year": as_of_date.year,
            "month": as_of_date.month,
            "day": as_of_date.day,
            "precision": "day",
        }
    else:
        effective_end = result.get("end_date")
        if not effective_end:
            return fields

    start_partial = start.get("precision") != "day"
    end_partial = effective_end.get("precision") != "day"
    is_partial = start_partial or end_partial

    start_used = partial_min_date(start)
    end_used = partial_max_date(effective_end)
    if end_used < start_used:
        fields["span_kind"] = "invalid"
        fields["effective_end_date"] = format_partial_date(effective_end)
        return fields

    span_days = (end_used - start_used).days
    fields["span_kind"] = "partial_max" if is_partial else "exact"
    fields["span_days"] = span_days
    fields["span_years"] = round(span_days / 365.2425, 2)
    fields["span_is_partial"] = is_partial
    fields["effective_end_date"] = format_partial_date(effective_end)
    fields["span_start_used"] = start_used.isoformat()
    fields["span_end_used"] = end_used.isoformat()

    # Partial dates are only used when no episode count exists at all.
    if is_partial:
        fields["span_used_for_cutoff"] = effective_episodes is None
    else:
        fields["span_used_for_cutoff"] = True

    if fields["span_used_for_cutoff"]:
        for years in SPAN_CUTOFFS:
            fields[f"span_ge_{years}"] = bool(
                end_used >= add_years(start_used, years)
            )

    return fields


def build_rows(
    candidates: list[dict[str, Any]],
    results_by_id: dict[int, dict[str, Any]],
    as_of_date: date,
) -> list[dict[str, Any]]:
    rows: list[dict[str, Any]] = []

    for candidate in candidates:
        mal_id = candidate["mal_id"]
        result = results_by_id.get(mal_id) or {}
        fetch_status = result.get("fetch_status", "missing")

        row: dict[str, Any] = {
            "mal_id": mal_id,
            "title_mal": result.get("title_mal", ""),
            "title_dataset": candidate["title_dataset"],
            "type_mal": result.get("type_mal", ""),
            "type_dataset": "TV",
            "episodes_mal": result.get("episodes_mal"),
            "episodes_dataset": candidate["episodes_dataset"],
            "episodes_effective": None,
            "status_mal": result.get("status_mal", ""),
            "status_mal_norm": result.get("status_mal_norm", ""),
            "status_dataset": candidate["status_dataset"],
            "aired_raw": result.get("aired_raw", ""),
            "start_date": format_partial_date(result.get("start_date")),
            "start_precision": (result.get("start_date") or {}).get("precision", ""),
            "end_date": format_partial_date(result.get("end_date")),
            "end_precision": (result.get("end_date") or {}).get("precision", ""),
            "effective_end_date": "",
            "duration_raw": result.get("duration_raw", ""),
            "duration_minutes": result.get("duration_minutes"),
            "span_kind": "unknown",
            "span_days": None,
            "span_years": None,
            "span_is_partial": False,
            "span_used_for_cutoff": False,
            "span_start_used": "",
            "span_end_used": "",
            "episode_ge_150": False,
            "span_ge_2": False,
            "span_ge_3": False,
            "span_ge_5": False,
            "span_ge_10": False,
            "qualifies_provisional": False,
            "near_boundary": False,
            "valid_tv": False,
            "flags": "",
            "fetch_status": fetch_status,
            "source_url": result.get("source_url")
            or MAL_ANIME_URL.format(mal_id=mal_id),
            "fetched_at": result.get("fetched_at", ""),
            "error": result.get("error", ""),
        }

        flags: list[str] = []

        if fetch_status == "ok":
            type_norm = (result.get("type_mal") or "").strip().upper()
            if type_norm == "TV":
                row["valid_tv"] = True
            else:
                flags.append("type_mismatch")

            if (
                candidate["title_dataset"]
                and result.get("title_mal")
                and normalize_title(candidate["title_dataset"])
                != normalize_title(result.get("title_mal"))
            ):
                flags.append("title_mismatch")

            episodes_mal = result.get("episodes_mal")
            episodes_dataset = candidate["episodes_dataset"]
            if (
                episodes_mal is not None
                and episodes_dataset is not None
                and episodes_mal != episodes_dataset
            ):
                flags.append("episodes_mismatch")
            if episodes_mal is None and episodes_dataset is not None:
                flags.append("episodes_mal_unknown_dataset_used")
            episodes_effective = (
                episodes_mal if episodes_mal is not None else episodes_dataset
            )
            row["episodes_effective"] = episodes_effective
            if episodes_effective is None:
                flags.append("episodes_unknown")

            if (
                result.get("status_mal_norm")
                and candidate["status_dataset_norm"]
                and result.get("status_mal_norm")
                != candidate["status_dataset_norm"]
            ):
                flags.append("status_mismatch")

            if result.get("redirected_id") not in (None, mal_id):
                flags.append("redirected_id")

            span_fields = compute_span_fields(
                result,
                episodes_effective,
                as_of_date,
            )
            row.update(span_fields)

            if span_fields["span_is_partial"]:
                flags.append("span_partial")
                if episodes_effective is not None:
                    flags.append("partial_span_not_used_episode_count_known")
            if span_fields["span_kind"] == "unknown":
                flags.append("span_unknown")
            elif span_fields["span_kind"] == "invalid":
                flags.append("invalid_span_range")

            if not result.get("start_date"):
                flags.append("start_date_missing")
            if (
                result.get("status_mal_norm") == "finished"
                and not result.get("end_date")
            ):
                flags.append("end_date_missing")

            episode_ge_150 = bool(
                episodes_effective is not None
                and episodes_effective >= PROVISIONAL_EPISODE_THRESHOLD
            )
            row["episode_ge_150"] = episode_ge_150
            row["qualifies_provisional"] = bool(
                row["valid_tv"]
                and (episode_ge_150 or row["span_ge_3"])
            )
            row["near_boundary"] = bool(
                row["valid_tv"]
                and not row["qualifies_provisional"]
                and (
                    (
                        episodes_effective is not None
                        and episodes_effective >= 100
                    )
                    or row["span_ge_2"]
                )
            )
        else:
            flags.append(f"fetch_{fetch_status}")

        row["flags"] = ";".join(flags)
        rows.append(row)

    return rows


# ---------------------------------------------------------------------------
# Output
# ---------------------------------------------------------------------------


def md_escape(value: Any) -> str:
    if value is None:
        return ""
    return str(value).replace("|", "\\|").replace("\n", " ").strip()


def episode_display(row: dict[str, Any]) -> str:
    episodes_mal = row.get("episodes_mal")
    episodes_dataset = row.get("episodes_dataset")
    if episodes_mal is not None:
        return str(episodes_mal)
    if episodes_dataset is not None:
        return f"{episodes_dataset} (dataset; MAL Unknown)"
    return "Unknown"


def span_display(row: dict[str, Any]) -> str:
    if row.get("span_years") is None:
        return ""
    text = f"{row['span_years']:.1f}"
    if row.get("span_is_partial"):
        text += " (max)"
    if row.get("span_is_partial") and not row.get("span_used_for_cutoff"):
        text += " [not used: eps known]"
    return text


def quality_reasons(row: dict[str, Any]) -> str:
    reasons: list[str] = []
    if row.get("episode_ge_150"):
        reasons.append("episodes")
    if row.get("span_ge_3"):
        reasons.append("span")
    return ", ".join(reasons)


def duration_class(minutes: Any) -> str:
    if not isinstance(minutes, int):
        return "unknown"
    if minutes <= 10:
        return "short (<=10 min)"
    if minutes <= 30:
        return "standard (11-30 min)"
    return "long (>30 min)"


def start_decade(row: dict[str, Any]) -> str:
    start = row.get("start_date") or ""
    match = re.match(r"(\d{4})", str(start))
    if not match:
        return "unknown"
    year = int(match.group(1))
    decade_start = (year // 10) * 10
    return f"{decade_start}s"


def write_csv(rows: list[dict[str, Any]], output_path: Path) -> None:
    with output_path.open("w", encoding="utf-8", newline="") as handle:
        writer = csv.DictWriter(
            handle,
            fieldnames=CSV_COLUMNS,
            extrasaction="ignore",
        )
        writer.writeheader()
        for row in rows:
            writer.writerow(
                {
                    column: (
                        ""
                        if row.get(column) is None
                        else row.get(column)
                    )
                    for column in CSV_COLUMNS
                }
            )


def count_episode(rows: list[dict[str, Any]], cutoff: int) -> int:
    return sum(
        1
        for row in rows
        if row.get("episodes_effective") is not None
        and row["episodes_effective"] >= cutoff
    )


def count_span(rows: list[dict[str, Any]], cutoff: int) -> int:
    key = f"span_ge_{cutoff}"
    return sum(1 for row in rows if row.get(key))


def count_union(rows: list[dict[str, Any]], ep_cutoff: int, span_cutoff: int | None) -> int:
    total = 0
    for row in rows:
        ep_ok = (
            row.get("episodes_effective") is not None
            and row["episodes_effective"] >= ep_cutoff
        )
        span_ok = (
            span_cutoff is not None
            and bool(row.get(f"span_ge_{span_cutoff}"))
        )
        if ep_ok or span_ok:
            total += 1
    return total


def count_intersection(rows: list[dict[str, Any]], ep_cutoff: int, span_cutoff: int) -> int:
    total = 0
    for row in rows:
        ep_ok = (
            row.get("episodes_effective") is not None
            and row["episodes_effective"] >= ep_cutoff
        )
        span_ok = bool(row.get(f"span_ge_{span_cutoff}"))
        if ep_ok and span_ok:
            total += 1
    return total


def write_report(
    rows: list[dict[str, Any]],
    output_path: Path,
    as_of_date: date,
    discovery_stats: dict[str, int],
    cache_hits: int,
    newly_fetched: int,
    malformed_cache_lines: int,
) -> None:
    valid_rows = [row for row in rows if row.get("valid_tv")]
    fetch_counts = Counter(row.get("fetch_status") or "missing" for row in rows)
    flag_counts = Counter()
    for row in rows:
        for flag in str(row.get("flags") or "").split(";"):
            if flag:
                flag_counts[flag] += 1

    lines: list[str] = []
    lines.append("# Long-running TV inventory report")
    lines.append("")
    lines.append("## Run metadata")
    lines.append("")
    lines.append("| Item | Value |")
    lines.append("|---|---|")
    lines.append(f"| Script version | {SCRIPT_VERSION} |")
    lines.append(f"| Parser version | {PARSER_VERSION} |")
    lines.append(f"| Snapshot | `{SNAPSHOT_RELEASE}` |")
    lines.append(f"| As-of date | {as_of_date.isoformat()} |")
    lines.append(f"| Discovery records scanned | {discovery_stats['records']} |")
    lines.append(f"| TV records scanned | {discovery_stats['tv_records']} |")
    lines.append(f"| Duplicate MAL IDs merged | {discovery_stats['duplicate_mal_ids']} |")
    lines.append(f"| TV records without MAL ID | {discovery_stats['mal_missing']} |")
    lines.append(f"| TV records with conflicting MAL IDs | {discovery_stats['mal_conflict']} |")
    lines.append(f"| Outside report pool | {discovery_stats['outside_report_pool']} |")
    lines.append(f"| Report pool candidates | {len(rows)} |")
    lines.append(f"| Cache hits | {cache_hits} |")
    lines.append(f"| Fetched this run | {newly_fetched} |")
    lines.append(f"| Malformed cache lines ignored | {malformed_cache_lines} |")
    lines.append("")
    lines.append("Fetch status counts:")
    lines.append("")
    for status, count in sorted(fetch_counts.items()):
        lines.append(f"- `{status}`: {count}")
    lines.append("")
    lines.append(f"Valid MAL TV entries: **{len(valid_rows)}**")
    lines.append("")
    lines.append("## Policy")
    lines.append("")
    lines.append(
        f"- Report pool: TV entries with episodes >= {REPORT_EPISODE_THRESHOLD}, "
        "plus ongoing unknown-episode entries started at least "
        f"{PROVISIONAL_SPAN_YEARS} years before the as-of date."
    )
    lines.append(
        f"- Provisional qualification: episodes >= {PROVISIONAL_EPISODE_THRESHOLD} "
        f"OR usable broadcast span >= {PROVISIONAL_SPAN_YEARS} years."
    )
    lines.append(
        "- A single MAL entry counts as non-seasonal; separate sequel seasons "
        "have separate MAL IDs and are not merged."
    )
    lines.append(
        "- Partial dates use only `span_max` (earliest possible start to latest "
        "possible end), and are used for the span criterion only when no "
        "episode count exists at all."
    )
    lines.append("")

    lines.append("## Threshold tables")
    lines.append("")
    lines.append("### Episode-only counts")
    lines.append("")
    lines.append("| Episode cutoff | Count |")
    lines.append("|---:|---:|")
    for cutoff in EPISODE_CUTOFFS:
        lines.append(f"| >= {cutoff} | {count_episode(valid_rows, cutoff)} |")
    lines.append("")
    lines.append("### Span-only counts (usable spans)")
    lines.append("")
    lines.append("| Span cutoff | Count |")
    lines.append("|---:|---:|")
    for cutoff in SPAN_CUTOFFS:
        lines.append(f"| >= {cutoff} years | {count_span(valid_rows, cutoff)} |")
    lines.append("")

    lines.append("### Union counts: episodes >= E OR span >= S")
    lines.append("")
    lines.append(
        "| Episode cutoff | Episodes only | OR span >= 2y | OR span >= 3y "
        "| OR span >= 5y | OR span >= 10y |"
    )
    lines.append("|---:|---:|---:|---:|---:|---:|")
    for cutoff in EPISODE_CUTOFFS:
        episode_only = count_union(valid_rows, cutoff, None)
        cells = [str(episode_only)]
        for span_cutoff in SPAN_CUTOFFS:
            cells.append(str(count_union(valid_rows, cutoff, span_cutoff)))
        lines.append(f"| >= {cutoff} | " + " | ".join(cells) + " |")
    lines.append("")

    lines.append("### Intersection counts: episodes >= E AND span >= S")
    lines.append("")
    lines.append(
        "| Episode cutoff | AND span >= 2y | AND span >= 3y "
        "| AND span >= 5y | AND span >= 10y |"
    )
    lines.append("|---:|---:|---:|---:|---:|")
    for cutoff in EPISODE_CUTOFFS:
        cells = [
            str(count_intersection(valid_rows, cutoff, span_cutoff))
            for span_cutoff in SPAN_CUTOFFS
        ]
        lines.append(f"| >= {cutoff} | " + " | ".join(cells) + " |")
    lines.append("")

    provisional = [
        row for row in valid_rows if row.get("qualifies_provisional")
    ]
    provisional.sort(
        key=lambda row: (
            -(row.get("span_years") or 0),
            -(row.get("episodes_effective") or 0),
            row.get("title_mal") or row.get("title_dataset") or "",
        )
    )
    lines.append("## Provisional qualifying entries")
    lines.append("")
    lines.append(
        f"**{len(provisional)} entries** satisfy the provisional rule "
        f"(episodes >= {PROVISIONAL_EPISODE_THRESHOLD} OR usable span >= "
        f"{PROVISIONAL_SPAN_YEARS} years)."
    )
    lines.append("")
    lines.append(
        "| MAL ID | Title | Episodes | Status | Aired | Span (years) | Qualified by |"
    )
    lines.append("|---:|---|---:|---|---|---|---|")
    for row in provisional:
        title = row.get("title_mal") or row.get("title_dataset") or ""
        lines.append(
            "| {id} | {title} | {eps} | {status} | {aired} | {span} | {why} |".format(
                id=row["mal_id"],
                title=md_escape(title),
                eps=md_escape(episode_display(row)),
                status=md_escape(
                    row.get("status_mal") or row.get("status_dataset")
                ),
                aired=md_escape(row.get("aired_raw")),
                span=md_escape(span_display(row)),
                why=quality_reasons(row),
            )
        )
    lines.append("")

    near_boundary = [
        row for row in valid_rows if row.get("near_boundary")
    ]
    near_boundary.sort(
        key=lambda row: (
            -(
                row.get("episodes_effective")
                if row.get("episodes_effective") is not None
                else -1
            ),
            row.get("title_mal") or row.get("title_dataset") or "",
        )
    )
    lines.append("## Near-boundary entries")
    lines.append("")
    lines.append(
        f"{len(near_boundary)} non-qualifying valid entries have episodes >= 100 "
        "or a usable span >= 2 years."
    )
    lines.append("")
    lines.append(
        "| MAL ID | Title | Episodes | Status | Aired | Span (years) | Flags |"
    )
    lines.append("|---:|---|---:|---|---|---|---|")
    for row in near_boundary:
        title = row.get("title_mal") or row.get("title_dataset") or ""
        lines.append(
            "| {id} | {title} | {eps} | {status} | {aired} | {span} | {flags} |".format(
                id=row["mal_id"],
                title=md_escape(title),
                eps=md_escape(episode_display(row)),
                status=md_escape(
                    row.get("status_mal") or row.get("status_dataset")
                ),
                aired=md_escape(row.get("aired_raw")),
                span=md_escape(span_display(row)),
                flags=md_escape(row.get("flags")),
            )
        )
    lines.append("")

    uncertain = [
        row
        for row in rows
        if row.get("fetch_status") == "ok"
        and (
            row.get("span_is_partial")
            or row.get("span_kind") in {"unknown", "invalid"}
            or "start_date_missing" in str(row.get("flags") or "")
            or "end_date_missing" in str(row.get("flags") or "")
            or "invalid_span_range" in str(row.get("flags") or "")
        )
    ]
    lines.append("## Partial, uncertain, or missing date cases")
    lines.append("")
    lines.append(f"{len(uncertain)} rows require awareness or review.")
    lines.append("")
    lines.append(
        "| MAL ID | Title | Episodes | Aired raw | Span kind | Span used | Flags |"
    )
    lines.append("|---:|---|---:|---|---|---|---|")
    for row in uncertain:
        title = row.get("title_mal") or row.get("title_dataset") or ""
        lines.append(
            "| {id} | {title} | {eps} | {aired} | {kind} | {used} | {flags} |".format(
                id=row["mal_id"],
                title=md_escape(title),
                eps=md_escape(episode_display(row)),
                aired=md_escape(row.get("aired_raw")),
                kind=md_escape(row.get("span_kind")),
                used=md_escape(row.get("span_used_for_cutoff")),
                flags=md_escape(row.get("flags")),
            )
        )
    lines.append("")

    mismatches = [
        row
        for row in rows
        if any(
            token in str(row.get("flags") or "")
            for token in (
                "type_mismatch",
                "title_mismatch",
                "episodes_mismatch",
                "status_mismatch",
                "redirected_id",
            )
        )
    ]
    lines.append("## Reconciliation mismatches")
    lines.append("")
    if not mismatches:
        lines.append("No mismatches flagged.")
    else:
        lines.append(
            "| MAL ID | MAL title | Dataset title | MAL eps | Dataset eps | "
            "MAL status | Dataset status | Flags |"
        )
        lines.append("|---:|---|---|---:|---:|---|---|---|")
        for row in mismatches:
            lines.append(
                "| {id} | {tm} | {td} | {em} | {ed} | {sm} | {sd} | {flags} |".format(
                    id=row["mal_id"],
                    tm=md_escape(row.get("title_mal")),
                    td=md_escape(row.get("title_dataset")),
                    em=md_escape(row.get("episodes_mal")),
                    ed=md_escape(row.get("episodes_dataset")),
                    sm=md_escape(row.get("status_mal")),
                    sd=md_escape(row.get("status_dataset")),
                    flags=md_escape(row.get("flags")),
                )
            )
    lines.append("")

    failures = [
        row for row in rows if row.get("fetch_status") != "ok"
    ]
    lines.append("## Fetch failures")
    lines.append("")
    if not failures:
        lines.append("No fetch failures.")
    else:
        lines.append("| MAL ID | Dataset title | Fetch status | Error |")
        lines.append("|---:|---|---|---|")
        for row in failures:
            lines.append(
                "| {id} | {title} | {status} | {error} |".format(
                    id=row["mal_id"],
                    title=md_escape(row.get("title_dataset")),
                    status=md_escape(row.get("fetch_status")),
                    error=md_escape(row.get("error")),
                )
            )
    lines.append("")

    lines.append("## Composition of valid MAL TV entries")
    lines.append("")
    status_counts = Counter(
        row.get("status_mal_norm") or "unknown" for row in valid_rows
    )
    lines.append("Status:")
    lines.append("")
    for status, count in sorted(status_counts.items()):
        lines.append(f"- {status}: {count}")
    lines.append("")
    duration_counts = Counter(
        duration_class(row.get("duration_minutes")) for row in valid_rows
    )
    lines.append("Episode duration class:")
    lines.append("")
    for label, count in sorted(duration_counts.items()):
        lines.append(f"- {label}: {count}")
    lines.append("")
    decade_counts = Counter(start_decade(row) for row in valid_rows)
    lines.append("Start decade:")
    lines.append("")
    for label, count in sorted(decade_counts.items()):
        lines.append(f"- {label}: {count}")
    lines.append("")
    lines.append("Flag counts:")
    lines.append("")
    if not flag_counts:
        lines.append("- none")
    else:
        for flag, count in sorted(flag_counts.items()):
            lines.append(f"- `{flag}`: {count}")
    lines.append("")

    output_path.write_text("\n".join(lines) + "\n", encoding="utf-8")


# ---------------------------------------------------------------------------
# Command-line entrypoint
# ---------------------------------------------------------------------------


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description=(
            "Build a report of long-running, non-seasonal MAL TV entries "
            "using the offline anime database for discovery and MAL anime "
            "pages for verification."
        )
    )
    parser.add_argument(
        "--as-of-date",
        default=date.today().isoformat(),
        help="Report reference date in YYYY-MM-DD form (default: today).",
    )
    parser.add_argument(
        "--cache-dir",
        type=Path,
        default=Path(__file__).resolve().parent
        / ".cache"
        / "long-running-inventory",
        help="Directory for the cached snapshot and MAL fetch cache.",
    )
    parser.add_argument(
        "--output-dir",
        type=Path,
        default=Path(__file__).resolve().parent,
        help="Directory for the generated CSV and Markdown report.",
    )
    return parser.parse_args()


def main() -> None:
    args = parse_args()
    as_of_date = date.fromisoformat(args.as_of_date)
    cache_dir: Path = args.cache_dir
    output_dir: Path = args.output_dir
    output_dir.mkdir(parents=True, exist_ok=True)

    snapshot_path = ensure_snapshot(cache_dir)
    candidates, discovery_stats = discover_candidates(snapshot_path, as_of_date)
    log(
        f"Discovery: {len(candidates)} candidates "
        f"(from {discovery_stats['tv_records']} TV records)."
    )

    cache_path = cache_dir / "mal-cache.jsonl"
    cache, malformed_cache_lines = load_cache(cache_path)
    log(
        f"MAL cache: {len(cache)} reusable records "
        f"({malformed_cache_lines} malformed lines ignored)."
    )

    limiter = RateLimiter(
        REQUEST_INTERVAL_SECONDS,
        REQUEST_JITTER_SECONDS,
    )
    results_by_id: dict[int, dict[str, Any]] = {}
    cache_hits = 0
    newly_fetched = 0
    consecutive_fetch_errors = 0

    total = len(candidates)
    for index, candidate in enumerate(candidates, 1):
        mal_id = candidate["mal_id"]
        cached = cache.get(mal_id)
        if cached is not None:
            results_by_id[mal_id] = cached
            cache_hits += 1
        else:
            log(f"[{index}/{total}] Fetching MAL {mal_id} ...")
            try:
                result = fetch_mal_result(mal_id, limiter)
            except FatalFetchError as error:
                log(str(error))
                raise SystemExit(1) from error
            results_by_id[mal_id] = result
            newly_fetched += 1
            if result.get("fetch_status") in CACHEABLE_FETCH_STATUSES:
                append_cache(cache_path, result)

            if result.get("fetch_status") == "network_error":
                consecutive_fetch_errors += 1
                log(
                    f"MAL {mal_id}: giving up after retries "
                    f"({result.get('error')})"
                )
            else:
                consecutive_fetch_errors = 0
            if consecutive_fetch_errors >= MAX_CONSECUTIVE_FETCH_ERRORS:
                log(
                    f"Stopping after {consecutive_fetch_errors} consecutive "
                    "fetch failures. Re-run later to resume from cache."
                )
                raise SystemExit(1)

        if index % 25 == 0 or index == total:
            log(
                f"Progress: {index}/{total} "
                f"(cache hits: {cache_hits}, fetched: {newly_fetched})"
            )

    rows = build_rows(candidates, results_by_id, as_of_date)

    csv_path = output_dir / "long-running-inventory.csv"
    report_path = output_dir / "long-running-inventory.md"
    write_csv(rows, csv_path)
    write_report(
        rows=rows,
        output_path=report_path,
        as_of_date=as_of_date,
        discovery_stats=discovery_stats,
        cache_hits=cache_hits,
        newly_fetched=newly_fetched,
        malformed_cache_lines=malformed_cache_lines,
    )

    valid_count = sum(1 for row in rows if row.get("valid_tv"))
    provisional_count = sum(
        1
        for row in rows
        if row.get("valid_tv") and row.get("qualifies_provisional")
    )
    log(
        f"Wrote {csv_path} ({len(rows)} rows) and {report_path} "
        f"({valid_count} valid MAL TV entries, "
        f"{provisional_count} provisional qualifiers)."
    )


if __name__ == "__main__":
    main()
