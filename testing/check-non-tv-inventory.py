#!/usr/bin/env python3
"""Inventory long-running non-TV MAL entries with one combined fetch.

Candidates are discovered from the pinned anime-offline-database snapshot.
Snapshot data eliminates only entries that cannot qualify even before MAL
metadata is known. Remaining candidates are fetched once at the existing
respectful pace; that same MAL anime page provides both long-running metadata
and Characters & Voice Actors / Staff presence.
"""

from __future__ import annotations

import argparse
import csv
import importlib.util
import json
import time
from collections import Counter
from datetime import date
from pathlib import Path
from typing import Any


TESTING_DIR = Path(__file__).resolve().parent
INVENTORY_SCRIPT = TESTING_DIR / "long-running-inventory.py"
PEOPLE_CHECK_SCRIPT = TESTING_DIR / "check-long-running-people.py"
CACHE_PATH = (
    TESTING_DIR
    / ".cache"
    / "long-running-inventory"
    / "non-tv-combined-cache.jsonl"
)
OUTPUT_CSV = TESTING_DIR / "long-running-non-tv-inventory.csv"
OUTPUT_MD = TESTING_DIR / "long-running-non-tv-inventory.md"

CACHE_VERSION = "non-tv-combined-2026-12-24"
CACHEABLE_FETCH_STATUSES = {"ok", "not_found"}


def load_module(name: str, path: Path) -> Any:
    spec = importlib.util.spec_from_file_location(name, path)
    if spec is None or spec.loader is None:
        raise RuntimeError(f"Cannot load {path}")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


BASE = load_module("long_running_inventory", INVENTORY_SCRIPT)
CHECK = load_module("check_long_running_people", PEOPLE_CHECK_SCRIPT)


def log(message: str) -> None:
    print(message, flush=True)


def dataset_duration_minutes(duration: Any) -> float | None:
    if not isinstance(duration, dict):
        return None
    value = duration.get("value")
    unit = duration.get("unit")
    if not isinstance(value, (int, float)) or value <= 0:
        return None
    if unit == "SECONDS":
        return float(value) / 60.0
    if unit == "MINUTES":
        return float(value)
    if unit == "HOURS":
        return float(value) * 60.0
    return None


def duration_class_from_minutes(minutes: float | None) -> str:
    if minutes is None:
        return "unknown"
    if minutes <= 10:
        return "short"
    if minutes <= 30:
        return "standard"
    return "long"


def candidate_completeness(candidate: dict[str, Any]) -> tuple[Any, ...]:
    return (
        candidate["episodes_dataset"] is not None,
        bool(candidate["status_dataset"]),
        candidate["start_year_dataset"] is not None,
        candidate["duration_dataset_minutes"] is not None,
        bool(candidate["title_dataset"]),
    )


def discover_non_tv_candidates(
    snapshot_path: Path,
    as_of_date: date,
) -> tuple[list[dict[str, Any]], dict[str, Any]]:
    candidates: dict[int, dict[str, Any]] = {}
    stats: dict[str, Any] = {
        "records": 0,
        "non_tv_records": 0,
        "mal_missing": 0,
        "mal_conflict": 0,
        "duplicate_mal_ids": 0,
        "outside_report_pool": 0,
        "types": Counter(),
    }

    with BASE.zstd.open(snapshot_path, "rt", encoding="utf-8") as handle:
        for line in handle:
            line = line.strip()
            if not line or not line.startswith("{"):
                continue
            record = json.loads(line)
            if "$schema" in record:
                continue

            stats["records"] += 1
            media_type = record.get("type")
            if media_type == "TV":
                continue
            stats["non_tv_records"] += 1

            mal_id = BASE.extract_mal_id(record.get("sources"))
            if mal_id is None:
                sources = record.get("sources")
                if isinstance(sources, list) and any(
                    isinstance(source, str)
                    and "myanimelist.net/anime/" in source
                    for source in sources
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
            status_dataset = record.get("status") or ""
            status_norm = BASE.normalize_status(status_dataset)
            season = record.get("animeSeason")
            if not isinstance(season, dict):
                season = {}
            start_year = season.get("year")
            if not isinstance(start_year, int):
                start_year = None

            if episodes_dataset is not None:
                include = episodes_dataset >= BASE.REPORT_EPISODE_THRESHOLD
            else:
                include = (
                    status_norm == "ongoing"
                    and start_year is not None
                    and start_year <= as_of_date.year - BASE.PROVISIONAL_SPAN_YEARS
                )

            if not include:
                stats["outside_report_pool"] += 1
                continue

            candidate = {
                "mal_id": mal_id,
                "title_dataset": record.get("title") or "",
                "type_dataset": media_type or "",
                "episodes_dataset": episodes_dataset,
                "status_dataset": status_dataset,
                "status_dataset_norm": status_norm,
                "start_year_dataset": start_year,
                "start_season_dataset": season.get("season") or "",
                "duration_dataset_minutes": dataset_duration_minutes(
                    record.get("duration")
                ),
            }

            existing = candidates.get(mal_id)
            if existing is None:
                candidates[mal_id] = candidate
                stats["types"][media_type or "UNKNOWN"] += 1
            else:
                stats["duplicate_mal_ids"] += 1
                if candidate_completeness(candidate) > candidate_completeness(
                    existing
                ):
                    stats["types"][existing["type_dataset"] or "UNKNOWN"] -= 1
                    candidates[mal_id] = candidate
                    stats["types"][candidate["type_dataset"] or "UNKNOWN"] += 1

    ordered = [candidates[mal_id] for mal_id in sorted(candidates)]
    return ordered, stats


def prefilter_reject_reason(
    candidate: dict[str, Any],
    as_of_date: date,
) -> str:
    start_year = candidate["start_year_dataset"]
    if start_year is None or start_year < as_of_date.year - 2:
        return ""

    episodes = candidate["episodes_dataset"]
    if episodes is not None and episodes < 150:
        return "recent_start_under_150_episodes"

    if episodes is not None and 150 <= episodes < 390:
        duration_class = duration_class_from_minutes(
            candidate["duration_dataset_minutes"]
        )
        if duration_class == "short":
            return "recent_start_150_389_short_duration"
        if duration_class == "long":
            return "recent_start_150_389_long_duration"

    return ""


def parse_presence_extra(
    page_html: str,
    mal_id: int,
    source_url: str,
    final_url: str,
    http_status: int,
) -> dict[str, Any]:
    try:
        presence = CHECK.parse_presence_page(
            page_html=page_html,
            mal_id=mal_id,
            source_url=source_url,
            final_url=final_url,
            http_status=http_status,
        )
    except Exception as error:  # pragma: no cover - defensive page edge
        return {
            "presence_status": "parse_error",
            "presence_error": f"{type(error).__name__}: {error}",
            "character_count": None,
            "va_count": None,
            "staff_count": None,
            "has_characters": None,
            "has_voice_actors": None,
            "has_staff": None,
            "has_any_people": None,
        }

    return {
        "presence_status": presence.get("fetch_status", ""),
        "presence_error": presence.get("error", ""),
        "character_count": presence.get("character_count"),
        "va_count": presence.get("va_count"),
        "staff_count": presence.get("staff_count"),
        "has_characters": presence.get("has_characters"),
        "has_voice_actors": presence.get("has_voice_actors"),
        "has_staff": presence.get("has_staff"),
        "has_any_people": presence.get("has_any_people"),
    }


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
            if record.get("cache_version") != CACHE_VERSION:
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


def qualify_non_tv(row: dict[str, Any]) -> tuple[bool, str]:
    span_kind = row["span_kind"]

    if span_kind == "exact":
        start = CHECK.min_date(row["start_date"])
        end = CHECK.max_date(row["effective_end_date"])
        if end > CHECK.add_years(start, 3):
            return True, "full_span_over_3_years"
        return False, "excluded_full_span_not_over_3_years"

    if span_kind == "partial_max":
        start_earliest = CHECK.min_date(row["start_date"])
        start_latest = CHECK.max_date(row["start_date"])
        end_earliest = CHECK.min_date(row["effective_end_date"])
        end_latest = CHECK.max_date(row["effective_end_date"])
        max_gt3 = end_latest > CHECK.add_years(start_earliest, 3)
        min_gt3 = end_earliest > CHECK.add_years(start_latest, 3)
        if max_gt3 and min_gt3:
            return True, "partial_min_span_over_3_years"
        return False, "excluded_partial_span_not_over_3_years"

    if span_kind == "invalid":
        return False, "excluded_invalid_span"

    episodes = row["episodes_effective"]
    duration_class = row["duration_class"]
    if episodes is not None and episodes >= 390:
        return True, "unknown_span_ge_390_episodes"
    if (
        episodes is not None
        and episodes >= 150
        and duration_class == "standard"
    ):
        return True, "unknown_span_standard_duration_ge_150_episodes"
    return False, "excluded_unknown_span_below_episode_duration_cutoff"


def build_row(
    candidate: dict[str, Any],
    prefilter_reason: str,
    result: dict[str, Any] | None,
    as_of_date: date,
) -> dict[str, Any]:
    row: dict[str, Any] = {
        "mal_id": candidate["mal_id"],
        "title_dataset": candidate["title_dataset"],
        "title_mal": "",
        "type_dataset": candidate["type_dataset"],
        "type_mal": "",
        "start_year_dataset": (
            "" if candidate["start_year_dataset"] is None
            else candidate["start_year_dataset"]
        ),
        "episodes_dataset": (
            "" if candidate["episodes_dataset"] is None
            else candidate["episodes_dataset"]
        ),
        "episodes_mal": "",
        "episodes_effective": "",
        "duration_dataset_minutes": (
            "" if candidate["duration_dataset_minutes"] is None
            else round(candidate["duration_dataset_minutes"], 2)
        ),
        "duration_minutes": "",
        "duration_class": "unknown",
        "status_dataset_norm": candidate["status_dataset_norm"],
        "status_mal_norm": "",
        "aired_raw": "",
        "start_date": "",
        "end_date": "",
        "effective_end_date": "",
        "span_kind": "unknown",
        "span_days": "",
        "span_years": "",
        "prefilter_excluded": "True" if prefilter_reason else "False",
        "prefilter_reason": prefilter_reason,
        "fetch_status": "not_fetched",
        "valid_non_tv": "False",
        "qualifies": "False",
        "qualification_reason": (
            f"prefiltered:{prefilter_reason}"
            if prefilter_reason
            else "not_fetched"
        ),
        "presence_status": "",
        "character_count": "",
        "va_count": "",
        "staff_count": "",
        "has_any_people": "",
        "flags": "",
        "error": "",
    }

    if prefilter_reason:
        return row

    if result is None:
        row["fetch_status"] = "missing"
        row["qualification_reason"] = "fetch_missing"
        return row

    flags: list[str] = []
    fetch_status = result.get("fetch_status", "missing")
    row["fetch_status"] = fetch_status

    if fetch_status != "ok":
        flags.append(f"fetch_{fetch_status}")
        row["error"] = result.get("error", "")
        row["qualification_reason"] = f"fetch_{fetch_status}"
        row["flags"] = ";".join(flags)
        return row

    title_mal = result.get("title_mal", "")
    type_mal = result.get("type_mal", "")
    episodes_mal = result.get("episodes_mal")
    episodes_effective = (
        episodes_mal
        if episodes_mal is not None
        else candidate["episodes_dataset"]
    )
    duration_minutes = result.get("duration_minutes")
    duration_class = CHECK.duration_class(
        {"duration_minutes": "" if duration_minutes is None else str(duration_minutes)}
    )

    row.update(
        {
            "title_mal": title_mal,
            "type_mal": type_mal,
            "episodes_mal": "" if episodes_mal is None else episodes_mal,
            "episodes_effective": (
                "" if episodes_effective is None else episodes_effective
            ),
            "duration_minutes": (
                "" if duration_minutes is None else duration_minutes
            ),
            "duration_class": duration_class,
            "status_mal_norm": result.get("status_mal_norm", ""),
            "aired_raw": result.get("aired_raw", ""),
            "start_date": BASE.format_partial_date(result.get("start_date")),
            "end_date": BASE.format_partial_date(result.get("end_date")),
        }
    )

    if (
        candidate["title_dataset"]
        and title_mal
        and BASE.normalize_title(candidate["title_dataset"])
        != BASE.normalize_title(title_mal)
    ):
        flags.append("title_mismatch")

    if (
        episodes_mal is not None
        and candidate["episodes_dataset"] is not None
        and episodes_mal != candidate["episodes_dataset"]
    ):
        flags.append("episodes_mismatch")
    if episodes_mal is None and candidate["episodes_dataset"] is not None:
        flags.append("episodes_mal_unknown_dataset_used")

    if (
        result.get("status_mal_norm")
        and candidate["status_dataset_norm"]
        and result.get("status_mal_norm")
        != candidate["status_dataset_norm"]
    ):
        flags.append("status_mismatch")

    if result.get("redirected_id") not in (None, candidate["mal_id"]):
        flags.append("redirected_id")

    presence_status = result.get("presence_status", "missing")
    row["presence_status"] = presence_status
    if presence_status == "ok":
        row["character_count"] = result.get("character_count", "")
        row["va_count"] = result.get("va_count", "")
        row["staff_count"] = result.get("staff_count", "")
        row["has_any_people"] = result.get("has_any_people", "")
    elif presence_status == "parse_error":
        flags.append("presence_parse_error")
        row["error"] = result.get("presence_error", "")

    span_fields = BASE.compute_span_fields(
        result,
        episodes_effective,
        as_of_date,
    )
    row.update(span_fields)
    row["span_days"] = (
        "" if row["span_days"] is None else row["span_days"]
    )
    row["span_years"] = (
        "" if row["span_years"] is None else row["span_years"]
    )
    if span_fields["span_is_partial"]:
        flags.append("span_partial")
    if span_fields["span_kind"] == "unknown":
        flags.append("span_unknown")
    elif span_fields["span_kind"] == "invalid":
        flags.append("invalid_span_range")

    type_norm = type_mal.strip().upper()
    valid_non_tv = bool(type_norm and type_norm != "TV")
    row["valid_non_tv"] = "True" if valid_non_tv else "False"

    if not valid_non_tv:
        if type_norm == "TV":
            flags.append("mal_type_tv")
            reasons = (False, "excluded_mal_type_tv")
        else:
            flags.append("mal_type_missing")
            reasons = (False, "excluded_mal_type_missing")
    else:
        reasons = qualify_non_tv(row)

    row["qualifies"] = "True" if reasons[0] else "False"
    row["qualification_reason"] = reasons[1]
    row["flags"] = ";".join(flags)
    return row


CSV_FIELDS = [
    "mal_id",
    "title_dataset",
    "title_mal",
    "type_dataset",
    "type_mal",
    "start_year_dataset",
    "episodes_dataset",
    "episodes_mal",
    "episodes_effective",
    "duration_dataset_minutes",
    "duration_minutes",
    "duration_class",
    "status_dataset_norm",
    "status_mal_norm",
    "aired_raw",
    "start_date",
    "end_date",
    "effective_end_date",
    "span_kind",
    "span_days",
    "span_years",
    "prefilter_excluded",
    "prefilter_reason",
    "fetch_status",
    "valid_non_tv",
    "qualifies",
    "qualification_reason",
    "presence_status",
    "character_count",
    "va_count",
    "staff_count",
    "has_any_people",
    "flags",
    "error",
]


def md_escape(value: Any) -> str:
    return str(value).replace("|", "\\|").replace("\n", " ")


def write_csv(rows: list[dict[str, Any]]) -> None:
    with OUTPUT_CSV.open("w", encoding="utf-8", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=CSV_FIELDS)
        writer.writeheader()
        for row in rows:
            writer.writerow({field: row.get(field, "") for field in CSV_FIELDS})


def write_report(
    rows: list[dict[str, Any]],
    discovery_stats: dict[str, Any],
    as_of_date: date,
    cache_hits: int,
    newly_fetched: int,
    malformed_cache_lines: int,
) -> None:
    prefiltered = [r for r in rows if r["prefilter_excluded"] == "True"]
    fetched = [r for r in rows if r["prefilter_excluded"] != "True"]
    fetched_ok = [r for r in fetched if r["fetch_status"] == "ok"]
    qualified = [r for r in rows if r["qualifies"] == "True"]
    with_people = [
        r for r in qualified if r["has_any_people"] is True
    ]
    without_people = [
        r for r in qualified if r["has_any_people"] is False
    ]
    people_unknown = [
        r for r in qualified if r["has_any_people"] not in (True, False)
    ]
    failures = [r for r in fetched if r["fetch_status"] != "ok"]
    mal_type_tv = [
        r for r in fetched_ok if r["qualification_reason"] == "excluded_mal_type_tv"
    ]

    lines = [
        "# Long-running non-TV inventory",
        "",
        f"As-of date: **{as_of_date.isoformat()}**",
        "",
        "## Summary",
        "",
        f"- Snapshot records scanned: {discovery_stats['records']}",
        f"- Non-TV snapshot records: {discovery_stats['non_tv_records']}",
        f"- Unique non-TV candidates in report pool: **{len(rows)}**",
        f"- Pre-filter excluded without MAL fetch: **{len(prefiltered)}**",
        f"- Candidates sent to MAL fetch: **{len(fetched)}**",
        f"- Cache hits: {cache_hits}",
        f"- Newly fetched: {newly_fetched}",
        f"- MAL fetch OK: {len(fetched_ok)}",
        f"- MAL fetch failures: {len(failures)}",
        f"- Valid non-TV MAL pages: {sum(1 for r in fetched_ok if r['valid_non_tv'] == 'True')}",
        f"- Excluded because MAL type is TV: {len(mal_type_tv)}",
        f"- Qualified: **{len(qualified)}**",
        f"- Qualified with staff/voice-actor credits: **{len(with_people)}**",
        f"- Qualified without staff/voice-actor credits: **{len(without_people)}**",
        f"- Qualified with unparsed presence: **{len(people_unknown)}**",
        "",
        "Cache: "
        f"`{CACHE_PATH.relative_to(TESTING_DIR)}` "
        f"({malformed_cache_lines} malformed lines ignored).",
        "",
        "## Pre-filter exclusions",
        "",
    ]

    if not prefiltered:
        lines.append("None.")
    else:
        reason_counts = Counter(r["prefilter_reason"] for r in prefiltered)
        for reason, count in sorted(reason_counts.items()):
            lines.append(f"- `{reason}`: {count}")
        lines.extend(
            [
                "",
                "| MAL ID | Dataset title | Type | Start year | Episodes | Duration (min) | Reason |",
                "|---:|---|---|---:|---:|---:|---|",
            ]
        )
        for r in sorted(prefiltered, key=lambda item: int(item["mal_id"])):
            lines.append(
                f"| {r['mal_id']} | {md_escape(r['title_dataset'])} | "
                f"{md_escape(r['type_dataset'])} | {r['start_year_dataset']} | "
                f"{r['episodes_dataset']} | {r['duration_dataset_minutes']} | "
                f"{md_escape(r['prefilter_reason'])} |"
            )

    lines.extend(["", "## Fetched outcomes", ""])
    outcome_counts = Counter(r["qualification_reason"] for r in fetched)
    lines.extend(
        [
            "| Outcome | Count |",
            "|---|---:|",
        ]
    )
    for reason, count in sorted(outcome_counts.items()):
        lines.append(f"| `{md_escape(reason)}` | {count} |")

    by_type: dict[str, Counter[str]] = {}
    for r in fetched_ok:
        type_label = r["type_mal"] or "(missing)"
        counter = by_type.setdefault(type_label, Counter())
        counter["ok"] += 1
        if r["qualifies"] == "True":
            counter["qualified"] += 1
            if r["has_any_people"] is True:
                counter["with_people"] += 1
            elif r["has_any_people"] is False:
                counter["without_people"] += 1
            else:
                counter["people_unknown"] += 1

    lines.extend(
        [
            "",
            "## Results by actual MAL type",
            "",
            "| MAL type | Fetch OK | Qualified | With people | Without people | People unparsed |",
            "|---|---:|---:|---:|---:|---:|",
        ]
    )
    for type_label, counter in sorted(by_type.items()):
        lines.append(
            f"| {md_escape(type_label)} | {counter['ok']} | "
            f"{counter['qualified']} | {counter['with_people']} | "
            f"{counter['without_people']} | {counter['people_unknown']} |"
        )

    def append_qualified_table(title: str, items: list[dict[str, Any]]) -> None:
        lines.extend(["", f"## {title}", ""])
        if not items:
            lines.append("None.")
            return
        lines.extend(
            [
                "| MAL ID | Title | MAL type | Episodes | Span | Aired | Reason | Staff | VA | Characters |",
                "|---:|---|---|---:|---:|---|---|---:|---:|---:|",
            ]
        )
        ordered = sorted(
            items,
            key=lambda item: (
                -(int(item["span_days"]) if item["span_days"] != "" else 0),
                int(item["mal_id"]),
            ),
        )
        for r in ordered:
            lines.append(
                f"| {r['mal_id']} | {md_escape(r['title_mal'])} | "
                f"{md_escape(r['type_mal'])} | {r['episodes_effective']} | "
                f"{r['span_years']} | {md_escape(r['aired_raw'])} | "
                f"{md_escape(r['qualification_reason'])} | "
                f"{r['staff_count']} | {r['va_count']} | {r['character_count']} |"
            )

    append_qualified_table("Qualified with staff/voice-actor credits", with_people)
    append_qualified_table("Qualified without staff/voice-actor credits", without_people)

    lines.extend(["", "## Fetch failures", ""])
    if not failures:
        lines.append("None.")
    else:
        lines.extend(
            [
                "| MAL ID | Dataset title | Fetch status | Error |",
                "|---:|---|---|---|",
            ]
        )
        for r in failures:
            lines.append(
                f"| {r['mal_id']} | {md_escape(r['title_dataset'])} | "
                f"{md_escape(r['fetch_status'])} | {md_escape(r['error'])} |"
            )

    OUTPUT_MD.write_text("\n".join(lines) + "\n", encoding="utf-8")


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description=(
            "Inventory qualifying long-running non-TV MAL entries, prefiltering "
            "from the snapshot before one combined MAL fetch per candidate."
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
        default=TESTING_DIR / ".cache" / "long-running-inventory",
    )
    parser.add_argument(
        "--output-dir",
        type=Path,
        default=TESTING_DIR,
    )
    return parser.parse_args()


def main() -> None:
    global OUTPUT_CSV, OUTPUT_MD
    args = parse_args()
    as_of_date = date.fromisoformat(args.as_of_date)
    snapshot_path = BASE.ensure_snapshot(args.cache_dir)
    OUTPUT_CSV = args.output_dir / OUTPUT_CSV.name
    OUTPUT_MD = args.output_dir / OUTPUT_MD.name

    candidates, discovery_stats = discover_non_tv_candidates(
        snapshot_path,
        as_of_date,
    )
    prefilter_reasons: dict[int, str] = {}
    kept: list[dict[str, Any]] = []
    for candidate in candidates:
        reason = prefilter_reject_reason(candidate, as_of_date)
        if reason:
            prefilter_reasons[candidate["mal_id"]] = reason
        else:
            kept.append(candidate)

    type_summary = ", ".join(
        f"{media_type}={count}"
        for media_type, count in sorted(discovery_stats["types"].items())
    )
    log(
        f"Snapshot: {len(candidates)} non-TV candidates ({type_summary}); "
        f"prefilter excluded {len(prefilter_reasons)}, fetching {len(kept)}."
    )

    cache, malformed_lines = load_cache(CACHE_PATH)
    log(
        f"Combined cache: {len(cache)} reusable records "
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
    total = len(kept)

    for index, candidate in enumerate(kept, 1):
        mal_id = candidate["mal_id"]
        cached = cache.get(mal_id)
        if cached is not None:
            results[mal_id] = cached
            cache_hits += 1
        else:
            log(f"[{index}/{total}] Fetching MAL {mal_id} ...")
            try:
                result = BASE.fetch_mal_result(
                    mal_id,
                    limiter,
                    extra_parser=parse_presence_extra,
                )
            except BASE.FatalFetchError as error:
                log(str(error))
                raise SystemExit(1) from error

            results[mal_id] = result
            newly_fetched += 1
            if result.get("fetch_status") in CACHEABLE_FETCH_STATUSES:
                record = dict(result)
                record["cache_version"] = CACHE_VERSION
                append_cache(CACHE_PATH, record)

            if result.get("fetch_status") in {"network_error", "http_error"}:
                consecutive_fetch_errors += 1
                log(
                    f"MAL {mal_id}: fetch failed "
                    f"({result.get('error')})"
                )
                if consecutive_fetch_errors >= BASE.MAX_CONSECUTIVE_FETCH_ERRORS:
                    log(
                        f"Stopping after {consecutive_fetch_errors} consecutive "
                        "fetch failures. Re-run later to resume from cache."
                    )
                    raise SystemExit(1)
            else:
                consecutive_fetch_errors = 0

        if index % 10 == 0 or index == total:
            log(
                f"Progress: {index}/{total} "
                f"(cache hits: {cache_hits}, fetched: {newly_fetched})"
            )

    rows = [
        build_row(
            candidate=candidate,
            prefilter_reason=prefilter_reasons.get(candidate["mal_id"], ""),
            result=results.get(candidate["mal_id"]),
            as_of_date=as_of_date,
        )
        for candidate in candidates
    ]

    OUTPUT_CSV.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT_MD.parent.mkdir(parents=True, exist_ok=True)
    write_csv(rows)
    write_report(
        rows=rows,
        discovery_stats=discovery_stats,
        as_of_date=as_of_date,
        cache_hits=cache_hits,
        newly_fetched=newly_fetched,
        malformed_cache_lines=malformed_lines,
    )

    qualified = [r for r in rows if r["qualifies"] == "True"]
    with_people = [
        r for r in qualified if r["has_any_people"] is True
    ]
    log(
        f"Wrote {OUTPUT_CSV} ({len(rows)} rows) and {OUTPUT_MD}: "
        f"{len(qualified)} qualified, {len(with_people)} with people."
    )


if __name__ == "__main__":
    main()
