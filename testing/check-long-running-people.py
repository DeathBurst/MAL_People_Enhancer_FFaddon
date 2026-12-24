#!/usr/bin/env python3
"""Check current long-running inventory includes for MAL staff/voice actors.

The long-running inventory cache stores only parsed metadata, not raw HTML.
This script refetches the current include set at the same respectful pace,
inspects the server-rendered Characters & Voice Actors and Staff sections,
and keeps its own resumable cache.
"""

from __future__ import annotations

import calendar
import csv
import importlib.util
import json
import re
import time
import urllib.error
import urllib.request
from datetime import date
from pathlib import Path
from typing import Any


TESTING_DIR = Path(__file__).resolve().parent
INVENTORY_CSV = TESTING_DIR / "long-running-inventory.csv"
OUTPUT_CSV = TESTING_DIR / "long-running-includes-people.csv"
OUTPUT_MD = TESTING_DIR / "long-running-includes-people.md"
CACHE_PATH = (
    TESTING_DIR
    / ".cache"
    / "long-running-inventory"
    / "people-presence-cache.jsonl"
)
BASE_SCRIPT = TESTING_DIR / "long-running-inventory.py"

PEOPLE_PARSER_VERSION = "mal-people-presence-2026-12-24"
CACHEABLE_FETCH_STATUSES = {"ok", "not_found"}

PEOPLE_URL_RE = re.compile(
    r"https?://(?:www\.)?myanimelist\.net/people/(\d+)"
)
CHARACTER_URL_RE = re.compile(
    r"https?://(?:www\.)?myanimelist\.net/character/(\d+)"
)
CHARACTERS_HEADER_RE = re.compile(
    r"<h2[^>]*id=[\"']characters[\"'][^>]*>", re.IGNORECASE
)
STAFF_HEADER_RE = re.compile(
    r"<h2[^>]*>\s*Staff\s*</h2>", re.IGNORECASE
)
NEXT_H2_RE = re.compile(r"<h2[\s>]", re.IGNORECASE)


def load_base_module() -> Any:
    spec = importlib.util.spec_from_file_location(
        "long_running_inventory", BASE_SCRIPT
    )
    if spec is None or spec.loader is None:
        raise RuntimeError(f"Cannot load {BASE_SCRIPT}")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


BASE = load_base_module()


def log(message: str) -> None:
    print(message, flush=True)


def parse_partial_parts(value: str) -> tuple[int, int | None, int | None]:
    parts = value.split("-")
    year = int(parts[0])
    month = int(parts[1]) if len(parts) > 1 else None
    day = int(parts[2]) if len(parts) > 2 else None
    return year, month, day


def min_date(value: str) -> date:
    year, month, day = parse_partial_parts(value)
    return date(year, month or 1, day or 1)


def max_date(value: str) -> date:
    year, month, day = parse_partial_parts(value)
    if day is not None:
        return date(year, month, day)
    if month is not None:
        return date(year, month, calendar.monthrange(year, month)[1])
    return date(year, 12, 31)


def add_years(value: date, years: int) -> date:
    try:
        return value.replace(year=value.year + years)
    except ValueError:
        return value.replace(year=value.year + years, day=28)


def duration_class(row: dict[str, str]) -> str:
    raw = row.get("duration_minutes") or ""
    if not raw:
        return "unknown"
    minutes = float(raw)
    if minutes <= 10:
        return "short"
    if minutes <= 30:
        return "standard"
    return "long"


def partial_span_min_max(row: dict[str, str]) -> tuple[date, date]:
    """Return the narrowest and widest possible (end - start) spans."""
    start_earliest = min_date(row["start_date"])
    start_latest = max_date(row["start_date"])
    end_earliest = min_date(row["effective_end_date"])
    end_latest = max_date(row["effective_end_date"])
    min_span = max(
        (end_earliest - start_latest).days,
        0,
    )
    max_span = max((end_latest - start_earliest).days, 0)

    from datetime import timedelta

    return timedelta(days=min_span), timedelta(days=max_span)


def select_includes(rows: list[dict[str, str]]) -> list[dict[str, str]]:
    """Apply the revised include criteria used for the current 159-entry set."""
    selected: list[dict[str, str]] = []
    for row in rows:
        if row.get("valid_tv") != "True":
            continue

        span_kind = row.get("span_kind", "")
        episodes_raw = row.get("episodes_effective") or ""
        episodes = int(episodes_raw) if episodes_raw else None
        include = False

        if span_kind == "exact":
            start = min_date(row["start_date"])
            end = max_date(row["effective_end_date"])
            include = end > add_years(start, 3)
        elif span_kind == "partial_max":
            start_earliest = min_date(row["start_date"])
            start_latest = max_date(row["start_date"])
            end_earliest = min_date(row["effective_end_date"])
            end_latest = max_date(row["effective_end_date"])
            max_gt3 = end_latest > add_years(start_earliest, 3)
            min_gt3 = end_earliest > add_years(start_latest, 3)
            include = max_gt3 and min_gt3
        elif span_kind == "unknown":
            if episodes is not None:
                standard = duration_class(row) == "standard"
                include = (episodes >= 150 and standard) or episodes >= 390

        if include:
            selected.append(row)
    return selected


def make_presence_error(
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
        "fetched_at": BASE.utc_now_iso(),
        "parser_version": PEOPLE_PARSER_VERSION,
        "fetch_status": fetch_status,
        "http_status": http_status,
        "error": error,
    }


def parse_presence_page(
    page_html: str,
    mal_id: int,
    source_url: str,
    final_url: str,
    http_status: int,
) -> dict[str, Any]:
    characters_match = CHARACTERS_HEADER_RE.search(page_html)
    staff_match = STAFF_HEADER_RE.search(page_html)
    if (
        characters_match is None
        or staff_match is None
        or staff_match.start() < characters_match.end()
    ):
        return make_presence_error(
            mal_id,
            source_url,
            "parse_error",
            http_status,
            "Could not locate characters/staff sections.",
            final_url=final_url,
        )

    characters_block = page_html[
        characters_match.end() : staff_match.start()
    ]
    staff_body_start = staff_match.end()
    next_h2 = NEXT_H2_RE.search(page_html, staff_body_start)
    staff_end = next_h2.start() if next_h2 else len(page_html)
    staff_block = page_html[staff_body_start:staff_end]

    character_ids = set(CHARACTER_URL_RE.findall(characters_block))
    va_ids = set(PEOPLE_URL_RE.findall(characters_block))
    staff_ids = set(PEOPLE_URL_RE.findall(staff_block))

    return {
        "mal_id": mal_id,
        "source_url": source_url,
        "final_url": final_url,
        "fetched_at": BASE.utc_now_iso(),
        "parser_version": PEOPLE_PARSER_VERSION,
        "fetch_status": "ok",
        "http_status": http_status,
        "error": "",
        "character_count": len(character_ids),
        "va_count": len(va_ids),
        "staff_count": len(staff_ids),
        "has_characters": bool(character_ids),
        "has_voice_actors": bool(va_ids),
        "has_staff": bool(staff_ids),
        "has_any_people": bool(va_ids or staff_ids),
    }


def fetch_presence(
    mal_id: int,
    limiter: Any,
) -> dict[str, Any]:
    source_url = BASE.MAL_ANIME_URL.format(mal_id=mal_id)
    last_error = ""

    for attempt in range(1, BASE.MAX_ATTEMPTS + 1):
        limiter.wait()
        request = urllib.request.Request(
            source_url,
            headers={
                "User-Agent": BASE.USER_AGENT,
                "Accept": "text/html,application/xhtml+xml",
            },
        )
        try:
            with urllib.request.urlopen(
                request,
                timeout=BASE.HTTP_TIMEOUT_SECONDS,
            ) as response:
                http_status = response.status
                final_url = response.geturl()
                response_headers = response.headers
                if http_status != 200:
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
            return parse_presence_page(
                page_html=page_html,
                mal_id=mal_id,
                source_url=source_url,
                final_url=final_url,
                http_status=http_status,
            )
        except urllib.error.HTTPError as error:
            status = error.code
            if status == 404:
                return make_presence_error(
                    mal_id,
                    source_url,
                    "not_found",
                    404,
                    "HTTP 404",
                )
            if status in BASE.FATAL_HTTP_STATUSES:
                raise BASE.FatalFetchError(
                    f"MAL {mal_id}: HTTP {status}; aborting run to avoid "
                    "hammering the service."
                ) from error

            last_error = f"HTTP {status}"
            if attempt < BASE.MAX_ATTEMPTS:
                delay = BASE.retry_delay_seconds(
                    status, error.headers, attempt
                )
                reason = (
                    "throttle/rate-limit"
                    if status in BASE.THROTTLE_HTTP_STATUSES
                    else "HTTP error"
                )
                log(
                    f"MAL {mal_id}: retry {attempt}/{BASE.MAX_ATTEMPTS - 1} "
                    f"in {delay:.1f}s after HTTP {status} ({reason})"
                )
                time.sleep(delay)
                continue

            if status in BASE.THROTTLE_HTTP_STATUSES:
                raise BASE.FatalFetchError(
                    f"MAL {mal_id}: still receiving HTTP {status} after "
                    f"{BASE.MAX_ATTEMPTS} attempts; stopping run. "
                    "Resume later from cache."
                ) from error

            return make_presence_error(
                mal_id,
                source_url,
                "network_error",
                status,
                f"HTTP {status} after {attempt} attempts",
            )
        except (
            urllib.error.URLError,
            TimeoutError,
            BASE.HTTPException,
            OSError,
        ) as error:
            last_error = str(error)
            if attempt < BASE.MAX_ATTEMPTS:
                delay = BASE.BACKOFF_BASE_SECONDS * (2 ** (attempt - 1))
                log(
                    f"MAL {mal_id}: retry {attempt}/{BASE.MAX_ATTEMPTS - 1} "
                    f"in {delay:.1f}s after network error: {error}"
                )
                time.sleep(delay)
                continue
            return make_presence_error(
                mal_id,
                source_url,
                "network_error",
                None,
                f"Network error after {attempt} attempts: {error}",
            )

    return make_presence_error(
        mal_id,
        source_url,
        "network_error",
        None,
        f"Exhausted retries: {last_error}",
    )


def load_cache(path: Path) -> tuple[dict[int, dict[str, Any]], int]:
    cache: dict[int, dict[str, Any]] = {}
    malformed = 0
    if not path.exists():
        return cache, malformed
    with path.open("r", encoding="utf-8") as handle:
        for line in handle:
            line = line.strip()
            if not line:
                continue
            try:
                record = json.loads(line)
            except json.JSONDecodeError:
                malformed += 1
                continue
            if not isinstance(record, dict):
                malformed += 1
                continue
            if record.get("parser_version") != PEOPLE_PARSER_VERSION:
                continue
            if record.get("fetch_status") not in CACHEABLE_FETCH_STATUSES:
                continue
            mal_id = record.get("mal_id")
            if isinstance(mal_id, int):
                cache[mal_id] = record
    return cache, malformed


def append_cache(path: Path, record: dict[str, Any]) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("a", encoding="utf-8") as handle:
        handle.write(json.dumps(record, ensure_ascii=False) + "\n")
        handle.flush()


def write_outputs(
    selected: list[dict[str, str]],
    results: dict[int, dict[str, Any]],
    cache_hits: int,
    newly_fetched: int,
) -> None:
    output_rows: list[dict[str, Any]] = []
    for row in selected:
        mal_id = int(row["mal_id"])
        result = results.get(mal_id) or make_presence_error(
            mal_id,
            BASE.MAL_ANIME_URL.format(mal_id=mal_id),
            "missing",
            None,
            "No result record",
        )
        output_rows.append(
            {
                "mal_id": mal_id,
                "title_mal": row.get("title_mal", ""),
                "episodes_effective": row.get("episodes_effective", ""),
                "duration_minutes": row.get("duration_minutes", ""),
                "duration_class": duration_class(row),
                "span_kind": row.get("span_kind", ""),
                "span_years": row.get("span_years", ""),
                "aired_raw": row.get("aired_raw", ""),
                "fetch_status": result.get("fetch_status", ""),
                "http_status": result.get("http_status", ""),
                "character_count": result.get("character_count", ""),
                "va_count": result.get("va_count", ""),
                "staff_count": result.get("staff_count", ""),
                "has_any_people": result.get("has_any_people", ""),
                "error": result.get("error", ""),
                "final_url": result.get("final_url", ""),
            }
        )

    fieldnames = [
        "mal_id",
        "title_mal",
        "episodes_effective",
        "duration_minutes",
        "duration_class",
        "span_kind",
        "span_years",
        "aired_raw",
        "fetch_status",
        "http_status",
        "character_count",
        "va_count",
        "staff_count",
        "has_any_people",
        "error",
        "final_url",
    ]
    with OUTPUT_CSV.open("w", encoding="utf-8", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(output_rows)

    ok_rows = [
        row for row in output_rows if row["fetch_status"] == "ok"
    ]
    with_people = [
        row for row in ok_rows if row["has_any_people"] is True
    ]
    without_people = [
        row for row in ok_rows if row["has_any_people"] is False
    ]
    failed_rows = [
        row for row in output_rows if row["fetch_status"] != "ok"
    ]

    lines = [
        "# Staff/voice-actor presence for current long-running includes",
        "",
        "## Summary",
        "",
        f"- Current includes checked: **{len(selected)}**",
        f"- Cache hits: {cache_hits}",
        f"- Fetched this run: {newly_fetched}",
        f"- Fetch OK: {len(ok_rows)}",
        f"- With at least one staff or voice-actor credit: **{len(with_people)}**",
        f"- With no staff or voice-actor credits: **{len(without_people)}**",
        f"- Fetch failures: {len(failed_rows)}",
        "",
        "## Includes with no staff or voice-actor credits",
        "",
    ]
    if without_people:
        lines.extend(
            [
                "| MAL ID | Title | Episodes | Characters | Staff | VA | Aired |",
                "|---:|---|---:|---:|---:|---:|---|",
            ]
        )
        for row in sorted(
            without_people, key=lambda item: int(item["mal_id"])
        ):
            lines.append(
                f"| {row['mal_id']} | {row['title_mal']} | "
                f"{row['episodes_effective']} | {row['character_count']} | "
                f"{row['staff_count']} | {row['va_count']} | "
                f"{row['aired_raw']} |"
            )
    else:
        lines.append("None.")

    lines.extend(
        [
            "",
            "## All checked includes",
            "",
            "| MAL ID | Title | Episodes | Span | Characters | Staff | VA | Any people |",
            "|---:|---|---:|---:|---:|---:|---:|---|",
        ]
    )
    for row in sorted(output_rows, key=lambda item: int(item["mal_id"])):
        lines.append(
            f"| {row['mal_id']} | {row['title_mal']} | "
            f"{row['episodes_effective']} | {row['span_years']} | "
            f"{row['character_count']} | {row['staff_count']} | "
            f"{row['va_count']} | {row['has_any_people']} |"
        )

    if failed_rows:
        lines.extend(
            [
                "",
                "## Fetch failures",
                "",
                "| MAL ID | Title | Fetch status | Error |",
                "|---:|---|---|---|",
            ]
        )
        for row in failed_rows:
            lines.append(
                f"| {row['mal_id']} | {row['title_mal']} | "
                f"{row['fetch_status']} | {row['error']} |"
            )

    OUTPUT_MD.write_text("\n".join(lines) + "\n", encoding="utf-8")

    log(
        f"Wrote {OUTPUT_CSV} ({len(output_rows)} rows) and {OUTPUT_MD}: "
        f"{len(with_people)} with people, "
        f"{len(without_people)} without, "
        f"{len(failed_rows)} fetch failures."
    )


def main() -> None:
    with INVENTORY_CSV.open("r", encoding="utf-8", newline="") as handle:
        inventory_rows = list(csv.DictReader(handle))

    selected = select_includes(inventory_rows)
    total = len(selected)
    log(f"Current includes selected: {total}")
    if total == 0:
        raise SystemExit("No includes selected; aborting.")

    cache, malformed_lines = load_cache(CACHE_PATH)
    log(
        f"People-presence cache: {len(cache)} reusable records "
        f"({malformed_lines} malformed lines ignored)."
    )

    limiter = BASE.RateLimiter(
        BASE.REQUEST_INTERVAL_SECONDS,
        BASE.REQUEST_JITTER_SECONDS,
    )
    results: dict[int, dict[str, Any]] = {}
    cache_hits = 0
    newly_fetched = 0
    consecutive_fetch_errors = 0

    for index, row in enumerate(selected, 1):
        mal_id = int(row["mal_id"])
        cached = cache.get(mal_id)
        if cached is not None:
            results[mal_id] = cached
            cache_hits += 1
        else:
            log(f"[{index}/{total}] Checking MAL {mal_id} ...")
            try:
                result = fetch_presence(mal_id, limiter)
            except BASE.FatalFetchError as error:
                log(str(error))
                raise SystemExit(1) from error
            results[mal_id] = result
            newly_fetched += 1
            if result.get("fetch_status") in CACHEABLE_FETCH_STATUSES:
                append_cache(CACHE_PATH, result)
            elif result.get("fetch_status") == "parse_error":
                log(
                    f"MAL {mal_id}: parse error: {result.get('error', '')}; "
                    "not caching, continuing."
                )

            if result.get("fetch_status") in {
                "network_error",
                "http_error",
            }:
                consecutive_fetch_errors += 1
                if (
                    consecutive_fetch_errors
                    >= BASE.MAX_CONSECUTIVE_FETCH_ERRORS
                ):
                    raise SystemExit(
                        f"Stopped after {consecutive_fetch_errors} consecutive "
                        "fetch failures. Re-run later to resume from cache."
                    )
            else:
                consecutive_fetch_errors = 0

        if index % 10 == 0 or index == total:
            log(
                f"Progress: {index}/{total} "
                f"(cache hits: {cache_hits}, fetched: {newly_fetched})"
            )

    write_outputs(
        selected=selected,
        results=results,
        cache_hits=cache_hits,
        newly_fetched=newly_fetched,
    )


if __name__ == "__main__":
    main()
