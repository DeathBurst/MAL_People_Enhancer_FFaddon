/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */

"use strict";


class ParseError extends Error {
  constructor(message) {
    super(message);
    this.name = "ParseError";
  }
}


const PEOPLE_WATCH_STATUS_OPTIONS = [
  {
    id: "people-va-notinmylist",
    label: "Not in My List"
  },
  {
    id: "people-va-inmylist",
    label: "In My List (No PTW)"
  },
  {
    id: "people-va-plantowatch",
    label: "Plan to Watch"
  }
];


function parseRoles() {
  const table = findVoiceActingTable();

  const roleRows = Array.from(
    table.querySelectorAll("tr.js-people-character")
  );

  if (roleRows.length === 0) {
    throw new ParseError(
      "Voice Acting Roles table contains no recognizable role rows."
    );
  }

  return roleRows.map((row, index) => {
    try {
      return parseRoleRow(row);
    } catch (error) {
      if (error instanceof ParseError) {
        throw new ParseError(
          `Unable to parse Voice Acting Roles row ${index + 1}: ` +
          error.message
        );
      }

      throw error;
    }
  });
}


function parseMobileRoles() {
  const rolesSection = document.querySelector("#roles");

  if (!rolesSection) {
    throw new ParseError(
      "Could not find the mobile Voice Acting Roles section."
    );
  }

  const roleElements = Array.from(
    rolesSection.querySelectorAll(".va-slider-items")
  ).filter(
    element =>
      element.querySelectorAll(
        ":scope > .va-slider-item"
      ).length === 2
  );

  if (roleElements.length === 0) {
    throw new ParseError(
      "Mobile Voice Acting Roles section contains no recognizable entries."
    );
  }

  return roleElements.map((element, index) => {
    try {
      return parseMobileRole(element, index);
    } catch (error) {
      if (error instanceof ParseError) {
        throw new ParseError(
          `Unable to parse mobile role entry ${index + 1}: ` +
          error.message
        );
      }

      throw error;
    }
  });
}


function parseMobileRole(roleElement, sourceOrder) {
  const items = Array.from(roleElement.children).filter(
    child => child.classList.contains("va-slider-item")
  );

  if (items.length !== 2) {
    throw new ParseError(
      `Expected 2 mobile role items, found ${items.length}.`
    );
  }

  const [characterItem, entryItem] = items;

  const characterLink = characterItem.querySelector(
    'a.img-link[href*="/character/"]'
  );

  if (!characterLink) {
    throw new ParseError("Character link not found.");
  }

  const characterUrl = requiredUrl(
    characterLink,
    "character"
  );

  const characterNameElement = characterItem.querySelector(
    "h3.va-slider-item__title"
  );

  if (!characterNameElement) {
    throw new ParseError("Character name not found.");
  }

  const characterName =
    characterNameElement.textContent.trim();

  if (!characterName) {
    throw new ParseError("Character name is empty.");
  }

  const characterImageUrl =
    extractMobileCharacterImageUrl(characterItem);

  const favorites =
    extractMobileFavorites(characterItem);

  const entryLink = entryItem.querySelector(
    'a.va-slider-item__title[href*="/anime/"]'
  );

  if (!entryLink) {
    throw new ParseError("Anime entry link not found.");
  }

  const {
    url: entryUrl,
    name: entryTitle
  } = extractUrlName(entryLink, "entry");

  return {
    characterName,
    characterUrl,
    characterImageUrl,
    favorites,

    entryTitle,
    entryUrl,

    /*
     * This records mobile DOM order only. It is alphabetical by
     * anime title and must not be treated as chronology.
     */
    sourceOrder
  };
}


function extractMobileCharacterImageUrl(characterItem) {
  const image = characterItem.querySelector(
    'a.img-link[href*="/character/"] img'
  );

  if (!image) {
    throw new ParseError(
      "Character portrait element not found."
    );
  }

  const imageUrl =
    image.getAttribute("data-src") ||
    image.getAttribute("src");

  if (!imageUrl || !imageUrl.trim()) {
    throw new ParseError(
      "Character portrait has no usable URL."
    );
  }

  return new URL(
    imageUrl,
    document.baseURI
  ).href;
}


function extractMobileFavorites(characterItem) {
  const element = characterItem.querySelector(
    ".js-favorite-users"
  );

  if (!element) {
    throw new ParseError(
      "Character favorites element not found."
    );
  }

  const rawValue = (
    element.getAttribute("data-users") ||
    element.textContent
  )
    .replaceAll(",", "")
    .replace(/\D/g, "");

  if (!rawValue) {
    throw new ParseError(
      "Character favorites value is invalid."
    );
  }

  return Number.parseInt(rawValue, 10);
}

function findVoiceActingTable() {
  const headings = Array.from(
    document.querySelectorAll("h2, h3")
  );

  const voiceActingHeading = headings.find(
    heading =>
      heading.textContent.trim().includes("Voice Acting Roles")
  );

  if (!voiceActingHeading) {
    throw new ParseError(
      "Could not find the Voice Acting Roles heading."
    );
  }

  const staffHeading = headings.find(
    heading =>
      heading.textContent.trim().includes(
        "Anime Staff Positions"
      )
  );

  const tables = Array.from(document.querySelectorAll("table"));

  for (const table of tables) {
    const isAfterVoiceHeading = Boolean(
      voiceActingHeading.compareDocumentPosition(table) &
      Node.DOCUMENT_POSITION_FOLLOWING
    );

    if (!isAfterVoiceHeading) {
      continue;
    }

    if (staffHeading) {
      const isAfterStaffHeading = Boolean(
        staffHeading.compareDocumentPosition(table) &
        Node.DOCUMENT_POSITION_FOLLOWING
      );

      if (isAfterStaffHeading) {
        break;
      }
    }

    if (table.querySelector("tr.js-people-character")) {
      return table;
    }
  }

  throw new ParseError(
    "Could not find the Voice Acting Roles table."
  );
}

function parseRoleRow(row) {
  const cells = Array.from(row.children).filter(
    element => element.tagName === "TD"
  );

  if (cells.length !== 4) {
    throw new ParseError(
      `Expected 4 cells in role row, found ${cells.length}.`
    );
  }

  const [
    entryImageCell,
    entryCell,
    characterCell,
    characterImageCell
  ] = cells;

  // entryImageCell is intentionally unused for now.
  void entryImageCell;

  // Entry-cell parsing
  const entryLink = entryCell.querySelector("a.js-people-title");

  if (!entryLink) {
    throw new ParseError("Entry link not found.");
  }

  const {
    url: entryUrl,
    name: entryTitle
  } = extractUrlName(entryLink, "entry");

  const {
    medium,
    periodDisplay
  } = extractMediumAndPeriod(entryCell);

  const {
    dateSort,
    sourceOrder
  } = extractDateSortValues(entryCell);

  const watchStatus = extractWatchStatusFromClassName(
    typeof row.className === "string" ? row.className : ""
  );
  const listBadge = extractListBadge(entryCell);
  const statusNote = extractEntryStatusNote(entryCell);

  // Character-cell parsing
  const characterLink = extractCharacterLink(characterCell);

  const {
    url: characterUrl,
    name: characterName
  } = extractUrlName(characterLink, "character");

  const roleType = extractRoleType(characterCell);
  const favorites = extractFavorites(characterCell);

  // Character-image-cell parsing
  const characterImageUrl = extractCharacterImageUrl(
    characterImageCell,
    characterUrl
  );

  return {
    characterName,
    characterUrl,
    characterImageUrl,
    favorites,

    entryTitle,
    entryUrl,
    medium,
    periodDisplay,
    roleType,
    dateSort,
    sourceOrder,
    watchStatus,
    listBadge,
    statusNote
  };
}


function extractWatchStatusFromClassName(className) {
  if (typeof className !== "string") {
    return null;
  }

  const classNames = className.split(/\s+/);

  for (const option of PEOPLE_WATCH_STATUS_OPTIONS) {
    if (
      classNames.includes(
        `js-anime-watch-status-${option.id}`
      )
    ) {
      return option.id;
    }
  }

  return null;
}


function extractListBadge(entryCell) {
  const badgeLink = entryCell.querySelector(
    "a.Lightbox_AddEdit"
  );

  if (!badgeLink) {
    return null;
  }

  const label = badgeLink.textContent.trim();

  if (!label) {
    return null;
  }

  const classNames =
    typeof badgeLink.className === "string"
      ? badgeLink.className.split(/\s+/)
      : [];

  const classes = classNames.filter(
    name =>
      name &&
      name !== "Lightbox_AddEdit" &&
      name !== "ga-click" &&
      name !== "addtolist"
  );

  return {
    label,
    kind: classNames.includes("button_add") ? "add" : "edit",
    classes
  };
}


function extractEntryStatusNote(entryCell) {
  const smallElements = entryCell.querySelectorAll("small");

  for (const element of smallElements) {
    if (
      element.classList &&
      element.classList.contains("entry-date")
    ) {
      continue;
    }

    const text = element.textContent.trim();

    if (text) {
      return text;
    }
  }

  return "";
}


function getLinkText(link, label = "link") {
  const text = link.textContent.trim();

  if (!text) {
    throw new ParseError(`${label} link has no text.`);
  }

  return text;
}


function requiredUrl(link, label) {
  const href = link.getAttribute("href");

  if (typeof href !== "string" || !href.trim()) {
    throw new ParseError(`${label} link has no URL.`);
  }

  return new URL(href, document.baseURI).href;
}


function extractUrlName(link, label = "cell") {
  return {
    url: requiredUrl(link, label),
    name: getLinkText(link, label)
  };
}


function extractDateSortValues(entryCell) {
  const element = entryCell.querySelector("small.entry-date");

  if (!element) {
    throw new ParseError("Missing entry-date element.");
  }

  const rawValue = element.textContent.trim();

  if (!/^\d{14}$/.test(rawValue)) {
    throw new ParseError(
      `Invalid entry-date value: ${JSON.stringify(rawValue)}.`
    );
  }

  return {
    dateSort: Number.parseInt(rawValue.slice(0, 8), 10),
    sourceOrder: Number.parseInt(rawValue.slice(8), 10)
  };
}


function extractCharacterLink(characterCell) {
  const links = characterCell.querySelectorAll(
    'a[href*="/character/"]'
  );

  for (const link of links) {
    if (link.textContent.trim()) {
      return link;
    }
  }

  throw new ParseError("Character link not found.");
}


function extractRoleType(characterCell) {
  const elements = characterCell.querySelectorAll(".spaceit_pad");

  for (const element of elements) {
    const text = element.textContent.trim();

    if (text === "Main" || text === "Supporting") {
      return text;
    }
  }

  throw new ParseError(
    "Missing Main/Supporting classification."
  );
}


function extractFavorites(characterCell) {
  const element = characterCell.querySelector(
    "small.js-people-favorites"
  );

  if (!element) {
    throw new ParseError("Missing hidden favorites value.");
  }

  const rawValue = element.textContent
    .trim()
    .replaceAll(",", "");

  if (!/^\d+$/.test(rawValue)) {
    throw new ParseError(
      `Invalid favorites value: ${JSON.stringify(rawValue)}.`
    );
  }

  return Number.parseInt(rawValue, 10);
}


function extractMediumAndPeriod(entryCell) {
  const element = entryCell.querySelector(".anime-info-text");

  if (!element) {
    throw new ParseError(
      "Missing anime medium/period element."
    );
  }

  const rawValue = element.textContent.trim();

  // The element exists, but MAL has no metadata for this entry.
  if (!rawValue) {
    return {
      medium: "",
      periodDisplay: ""
    };
  }

  const separatorIndex = rawValue.indexOf(",");

  if (separatorIndex === -1) {
    return {
      medium: rawValue.trim(),
      periodDisplay: ""
    };
  }

  return {
    medium: rawValue.slice(0, separatorIndex).trim(),
    periodDisplay: rawValue.slice(separatorIndex + 1).trim()
  };
}


function extractCharacterImageUrl(
  characterImageCell,
  characterUrl
) {
  const links = characterImageCell.querySelectorAll(
    'a[href*="/character/"]'
  );

  for (const link of links) {
    const href = link.getAttribute("href");

    if (typeof href !== "string" || !href.trim()) {
      continue;
    }

    const absoluteUrl = new URL(
      href,
      document.baseURI
    ).href;

    if (absoluteUrl !== characterUrl) {
      continue;
    }

    const image = link.querySelector("img");

    if (!image) {
      continue;
    }

    const imageUrl =
      image.getAttribute("data-src") ||
      image.getAttribute("src");

    if (imageUrl && imageUrl.trim()) {
      return new URL(
        imageUrl,
        document.baseURI
      ).href;
    }
  }

  throw new ParseError(
    "Missing character portrait URL."
  );
}


class GroupingError extends Error {
  constructor(message) {
    super(message);
    this.name = "GroupingError";
  }
}


function groupRoles(rows) {
  const grouped = new Map();

  for (const row of rows) {
    let groupedRole = grouped.get(row.characterUrl);

    if (!groupedRole) {
      groupedRole = {
        characterUrl: row.characterUrl,
        characterName: row.characterName,
        characterImageUrl: row.characterImageUrl,
        favorites: row.favorites,
        appearances: []
      };

      grouped.set(row.characterUrl, groupedRole);
    } else {
      validateCharacterMetadata(groupedRole, row);
    }

    groupedRole.appearances.push({
      characterUrl: row.characterUrl,

      entryTitle: row.entryTitle,
      entryUrl: row.entryUrl,

      medium: row.medium,
      periodDisplay: row.periodDisplay,
      roleType: row.roleType,

      dateSort: row.dateSort,
      sourceOrder: row.sourceOrder,
      watchStatus: row.watchStatus || null,
      listBadge: row.listBadge || null,
      statusNote: row.statusNote || ""
    });
  }

  const groupedRoles = Array.from(grouped.values());

  for (const role of groupedRoles) {
    role.firstAppearance = findFirstAppearance(role);
    role.latestAppearance = findLatestAppearance(role);
    role.spanMonths = calculateSpanMonths(
	  role.firstAppearance.dateSort,role.latestAppearance.dateSort
	);
	role.classification = classifyCharacter(role.appearances);
    role.franchise = detectFranchise(role.appearances);
  }

  groupedRoles.sort(compareGroupedRoles);

  return groupedRoles;
}

function groupMobileRoles(rows) {
  const grouped = new Map();

  for (const row of rows) {
    let groupedRole = grouped.get(row.characterUrl);

    if (!groupedRole) {
      groupedRole = {
        characterUrl: row.characterUrl,
        characterName: row.characterName,
        characterImageUrl: row.characterImageUrl,
        favorites: row.favorites,
        appearances: []
      };

      grouped.set(row.characterUrl, groupedRole);
    } else {
      validateMobileCharacterMetadata(
        groupedRole,
        row
      );
    }

    groupedRole.appearances.push({
      characterUrl: row.characterUrl,
      entryTitle: row.entryTitle,
      entryUrl: row.entryUrl,
      sourceOrder: row.sourceOrder
    });
  }

  const groupedRoles = Array.from(
    grouped.values()
  );

  for (const role of groupedRoles) {
    role.franchise = detectFranchise(
      role.appearances,
      compareMobileAppearances,
	  false
    );
  }

  groupedRoles.sort(compareMobileGroupedRoles);

  return groupedRoles;
}

function validateMobileCharacterMetadata(
  groupedRole,
  row
) {
  if (row.characterName !== groupedRole.characterName) {
    throw new GroupingError(
      `Inconsistent character names for ` +
      `${row.characterUrl}: ` +
      `${JSON.stringify(groupedRole.characterName)} and ` +
      `${JSON.stringify(row.characterName)}.`
    );
  }

  if (row.favorites !== groupedRole.favorites) {
    throw new GroupingError(
      `Inconsistent favorite counts for ` +
      `${row.characterUrl}: ` +
      `${groupedRole.favorites} and ${row.favorites}.`
    );
  }

  if (
    row.characterImageUrl !==
    groupedRole.characterImageUrl
  ) {
    throw new GroupingError(
      `Inconsistent character portraits for ` +
      `${row.characterUrl}: ` +
      `${JSON.stringify(groupedRole.characterImageUrl)} and ` +
      `${JSON.stringify(row.characterImageUrl)}.`
    );
  }
}

function compareMobileGroupedRoles(left, right) {
  const favoriteDifference =
    right.favorites - left.favorites;

  if (favoriteDifference !== 0) {
    return favoriteDifference;
  }

  return (
    right.appearances.length -
    left.appearances.length
  );
}

function validateCharacterMetadata(groupedRole, row) {
  if (row.characterName !== groupedRole.characterName) {
    throw new GroupingError(
      `Inconsistent character names for ${row.characterUrl}: ` +
      `${JSON.stringify(groupedRole.characterName)} and ` +
      `${JSON.stringify(row.characterName)}.`
    );
  }

  if (row.favorites !== groupedRole.favorites) {
    throw new GroupingError(
      `Inconsistent favorite counts for ${row.characterUrl}: ` +
      `${groupedRole.favorites} and ${row.favorites}.`
    );
  }

  if (
    row.characterImageUrl !== groupedRole.characterImageUrl
  ) {
    throw new GroupingError(
      `Inconsistent character portraits for ${row.characterUrl}: ` +
      `${JSON.stringify(groupedRole.characterImageUrl)} and ` +
      `${JSON.stringify(row.characterImageUrl)}.`
    );
  }
}


function compareGroupedRoles(left, right) {
  const appearanceDifference =
    right.appearances.length - left.appearances.length;

  if (appearanceDifference !== 0) {
    return appearanceDifference;
  }

  return right.favorites - left.favorites;
}

/*
 * Long-running entries with staff or voice-actor credits on MAL,
 * each with a listed span over three years. Early Supporting
 * appearances in these entries can date a whole role to a
 * franchise's start and must not set the person's career start.
 * Sources: testing/long-running-includes-people.csv and the
 * selected non-TV entries from
 * testing/long-running-non-tv-inventory.csv.
 */
const LONG_RUNNING_SUPPORTING_START_IDS = new Set([
  20, 21, 22, 210, 223, 235, 249, 269, 481, 482, 508, 516,
  527, 813, 820, 918, 966, 1093, 1199, 1293, 1425, 1564, 1565, 1604,
  1735, 1744, 1960, 2076, 2222, 2406, 2471, 2747, 3006, 3272, 3545, 3825,
  4459, 4935, 4936, 5534, 5834, 6119, 6149, 6277, 6509, 6702, 8123, 8213,
  8336, 8687, 9070, 9768, 10135, 10241, 12393, 13163, 13457, 15061, 18941, 19157,
  20075, 20117, 22221, 23539, 28087, 30151, 32353, 32956, 34129, 34566, 34572, 35372,
  35444, 35686, 37096, 37885, 40351, 41409, 41880, 42267, 42295, 43626, 43958, 44042,
  45246, 50250, 50418, 53408, 53876, 54437, 56566
]);


function extractMalAnimeId(url) {
  if (typeof url !== "string") {
    return null;
  }

  const match = /\/anime\/(\d+)(?:[/?#]|$)/.exec(url);

  return match ? Number(match[1]) : null;
}


function isLongRunningSupportingAppearance(appearance) {
  if (appearance.roleType !== "Supporting") {
    return false;
  }

  const malId = extractMalAnimeId(appearance.entryUrl);

  return (
    malId !== null &&
    LONG_RUNNING_SUPPORTING_START_IDS.has(malId)
  );
}


function filterCareerStartAppearances(chronologicalRows) {
  let skippedCount = 0;

  while (
    skippedCount < chronologicalRows.length &&
    isLongRunningSupportingAppearance(
      chronologicalRows[skippedCount]
    )
  ) {
    skippedCount++;
  }

  return {
    reliableRows: chronologicalRows.slice(skippedCount),
    skippedCount
  };
}


function detectCareerGaps(reliableRows) {
  const gaps = [];

  for (let index = 1; index < reliableRows.length; index++) {
    const previousAppearance = reliableRows[index - 1];
    const nextAppearance = reliableRows[index];

    const previousDate = getComparableDateSort(
      previousAppearance.dateSort
    );
    const nextDate = getComparableDateSort(
      nextAppearance.dateSort
    );

    if (previousDate === null || nextDate === null) {
      continue;
    }

    const gapMonths = calculateSpanMonths(
      previousDate,
      nextDate
    );

    if (gapMonths > 12) {
      gaps.push({
        previousAppearance,
        nextAppearance,
        gapMonths
      });
    }
  }

  return gaps;
}


function getComparableDateSort(
  dateSort,
  today = new Date()
) {
  const raw = String(dateSort).padStart(8, "0");

  const year = Number(raw.slice(0, 4));
  const month = Number(raw.slice(4, 6));
  const day = Number(raw.slice(6, 8));

  /*
   * No year means no usable chronological information.
   */
  if (year === 0) {
    return null;
  }

  const todaySort =
    today.getFullYear() * 10_000 +
    (today.getMonth() + 1) * 100 +
    today.getDate();

  /*
   * A complete date needs no interpretation.
   */
  if (month !== 0 && day !== 0) {
    return year * 10_000 + month * 100 + day;
  }

  if (month < 0 || month > 12) {
    throw new GroupingError(
      `Invalid month in dateSort: ${dateSort}.`
    );
  }

  /*
   * Earliest and latest possible dates represented by the
   * incomplete value.
   */
  const earliestMonth = month === 0 ? 1 : month;
  const latestMonth = month === 0 ? 12 : month;

  const earliestDay = day === 0 ? 1 : day;

  const latestDay = day === 0
    ? new Date(year, latestMonth, 0).getDate()
    : day;

  const earliestPossible =
    year * 10_000 +
    earliestMonth * 100 +
    earliestDay;

  const latestPossible =
    year * 10_000 +
    latestMonth * 100 +
    latestDay;

  /*
   * An incomplete date is considered past only when its
   * entire possible range is already in the past.
   *
   * Past    -> earliest possible date.
   * Current/future -> latest possible date.
   */
  return latestPossible < todaySort
    ? earliestPossible
    : latestPossible;
}


function hasKnownAppearanceYear(appearance) {
  const raw = String(
    appearance.dateSort
  ).padStart(8, "0");

  return Number(raw.slice(0, 4)) !== 0;
}


function compareAppearancesChronologically(left, right) {
  const leftDate = getComparableDateSort(left.dateSort);
  const rightDate = getComparableDateSort(right.dateSort);

  /*
   * Callers performing date selection should exclude these
   * entries first. This check catches missed call sites.
   */
  if (leftDate === null || rightDate === null) {
    throw new GroupingError(
      "Cannot chronologically compare appearances " +
      "without a known year."
    );
  }

  if (leftDate !== rightDate) {
    return leftDate - rightDate;
  }

  // For the same date, MAL's smaller sourceOrder is newer.
  return right.sourceOrder - left.sourceOrder;
}

function compareMobileAppearances(left, right) {
  return left.sourceOrder - right.sourceOrder;
}

function findFirstAppearance(role) {
  const datedAppearances = role.appearances.filter(
    hasKnownAppearanceYear
  );

  if (datedAppearances.length === 0) {
    throw new GroupingError(
      `Grouped role ${role.characterUrl} has no ` +
      "appearance with a known year."
    );
  }

  return datedAppearances.reduce(
    (first, appearance) =>
      compareAppearancesChronologically(
        appearance,
        first
      ) < 0
        ? appearance
        : first
  );
}

function findLatestAppearance(role) {
  const datedAppearances = role.appearances.filter(
    hasKnownAppearanceYear
  );

  if (datedAppearances.length === 0) {
    throw new GroupingError(
      `Grouped role ${role.characterUrl} has no ` +
      "appearance with a known year."
    );
  }

  return datedAppearances.reduce(
    (latest, appearance) =>
      compareAppearancesChronologically(
        appearance,
        latest
      ) > 0
        ? appearance
        : latest
  );
}

const CLASSIFICATION_NOISE_MAX_COUNT = 2;
const CLASSIFICATION_NOISE_MAX_SHARE = 0.25;
const CLASSIFICATION_PROMOTION_MIN_MAIN_COUNT = 3;
const CLASSIFICATION_PROMOTION_MIN_LATER_RATIO = 0.5;
const CLASSIFICATION_PROMOTION_MIN_MAIN_SHARE = 0.15;

// If this returns True, the minority is "just noise" and should be ignored.
// If it returns False, the minority is significant, and the result should be "Mixed"
function isClassificationNoise(minorityCount, totalCount) {
  return (
    minorityCount <= CLASSIFICATION_NOISE_MAX_COUNT ||
    minorityCount / totalCount <=
      CLASSIFICATION_NOISE_MAX_SHARE
  );
}


function hasPromotedToMain(
  chronologicalAppearances,
  mainCount,
  totalCount
) {
  const firstMainIndex = chronologicalAppearances.findIndex(
    appearance => appearance.roleType === "Main"
  );

  // Promotion requires a Supporting chapter before the first Main.
  if (firstMainIndex <= 0) {
    return false;
  }

  const appearancesSinceFirstMain =
    chronologicalAppearances.slice(firstMainIndex);

  const mainSinceFirstMain = appearancesSinceFirstMain.filter(
    appearance => appearance.roleType === "Main"
  ).length;

  return (
    mainSinceFirstMain >=
      CLASSIFICATION_PROMOTION_MIN_MAIN_COUNT &&
    mainSinceFirstMain / appearancesSinceFirstMain.length >=
      CLASSIFICATION_PROMOTION_MIN_LATER_RATIO &&
    mainCount / totalCount >=
      CLASSIFICATION_PROMOTION_MIN_MAIN_SHARE
  );
}


function classifyCharacter(appearances) {
  if (appearances.length === 0) {
    throw new GroupingError(
      "Cannot classify a character with no appearances."
    );
  }

  const mainAppearances = appearances.filter(
    appearance => appearance.roleType === "Main"
  );

  const supportingAppearances = appearances.filter(
    appearance => appearance.roleType === "Supporting"
  );

  if (
    mainAppearances.length + supportingAppearances.length !==
    appearances.length
  ) {
    throw new GroupingError(
      "Cannot classify character: unexpected role type."
    );
  }

  const totalCount = appearances.length;
  const mainCount = mainAppearances.length;
  const supportingCount = supportingAppearances.length;
  const minorityCount = Math.min(mainCount, supportingCount);

  const chronologicalAppearances = appearances
    .filter(hasKnownAppearanceYear)
    .sort(compareAppearancesChronologically);

  if (
    hasPromotedToMain(
      chronologicalAppearances,
      mainCount,
      totalCount
    )
  ) {
    return "Main";
  }

  if (isClassificationNoise(minorityCount, totalCount)) {
    if (mainCount > supportingCount) {
      return "Main";
    }

    if (supportingCount > mainCount) {
      return "Supporting";
    }
  }

  return "Mixed";
}

// Franchise detection

const AMBIGUOUS_FRANCHISE = "!!! TWO TIED NAMES !!!";

function tokenizeTitle(title) {
  return Array.from(
    title.matchAll(
      /[\p{L}\p{N}]+|[^\p{L}\p{N}\s]/gu
    ),
    match => ({
      normalized: match[0].toLocaleLowerCase(),
      start: match.index,
      end: match.index + match[0].length
    })
  );
}

function findCandidatesToken(titles) {
  const tokenizedTitles = titles.map(tokenizeTitle);
  const uniqueCandidates = new Map();

  for (
    let leftIndex = 0;
    leftIndex < tokenizedTitles.length;
    leftIndex++
  ) {
    for (
      let rightIndex = leftIndex + 1;
      rightIndex < tokenizedTitles.length;
      rightIndex++
    ) {
      const pairCandidates = findCommonTokenSequences(
        tokenizedTitles[leftIndex],
        tokenizedTitles[rightIndex]
      );

      for (const candidate of pairCandidates) {
        const key = candidate.join("\u0000");

        if (!uniqueCandidates.has(key)) {
          uniqueCandidates.set(key, candidate);
        }
      }
    }
  }

  return Array.from(uniqueCandidates.values());
}

function findCommonTokenSequences(leftTokens, rightTokens) {
  const uniqueCandidates = new Map();

  for (
    let leftStart = 0;
    leftStart < leftTokens.length;
    leftStart++
  ) {
    for (
      let rightStart = 0;
      rightStart < rightTokens.length;
      rightStart++
    ) {
      const candidate = [];

      for (
        let offset = 0;
        leftStart + offset < leftTokens.length &&
        rightStart + offset < rightTokens.length;
        offset++
      ) {
        const leftToken =
          leftTokens[leftStart + offset].normalized;

        const rightToken =
          rightTokens[rightStart + offset].normalized;

        if (leftToken !== rightToken) {
          break;
        }

        candidate.push(leftToken);

        if (!containsAlphanumericToken(candidate)) {
          continue;
        }

        const savedCandidate = [...candidate];
        const key = savedCandidate.join("\u0000");

        if (!uniqueCandidates.has(key)) {
          uniqueCandidates.set(key, savedCandidate);
        }
      }
    }
  }

  return Array.from(uniqueCandidates.values());
}


function containsAlphanumericToken(candidate) {
  return candidate.some(
    token => /[\p{L}\p{N}]/u.test(token)
  );
}




function deduplicateTokenCandidates(candidates) {
  const uniqueCandidates = new Map();

  for (const candidate of candidates) {
    const key = candidate.join("\u0000");

    if (!uniqueCandidates.has(key)) {
      uniqueCandidates.set(key, candidate);
    }
  }

  return Array.from(uniqueCandidates.values());
}


function scoreCandidatesToken(candidates, titles) {
  const tokenizedTitles = titles.map(tokenizeTitle);

  return candidates.map(candidate => {
    const matchingPositions = [];

    for (const titleTokens of tokenizedTitles) {
      const startIndex = findTokenSequenceIndex(
        titleTokens,
        candidate
      );

      if (startIndex !== -1) {
        matchingPositions.push(startIndex);
      }
    }

    const averageStart =
      matchingPositions.reduce(
        (total, position) => total + position,
        0
      ) / matchingPositions.length;

    return {
      candidate,
      matches: matchingPositions.length,
      averageStart,
      characterLength: candidate.reduce(
        (total, token) => total + token.length,
        0
      )
    };
  });
}


function findTokenSequenceIndex(titleTokens, candidate) {
  if (
    candidate.length === 0 ||
    candidate.length > titleTokens.length
  ) {
    return -1;
  }

  for (
    let startIndex = 0;
    startIndex <= titleTokens.length - candidate.length;
    startIndex++
  ) {
    const matches = candidate.every(
      (candidateToken, offset) =>
        titleTokens[startIndex + offset].normalized ===
        candidateToken
    );

    if (matches) {
      return startIndex;
    }
  }

  return -1;
}




const EXACT_MATCH_BONUS = 2;
const EARLIEST_APPEARANCE_BONUS = 1;

function bestCandidate(
  scoredCandidates,
  appearances,
  appearanceComparator = compareAppearancesChronologically,
  useEarliestMatchBonus = true
) {	
  if (appearances.length === 0) {
    throw new GroupingError(
      "Cannot select a franchise name without appearances."
    );
  }

  const datedAppearances = appearances.filter(
    hasKnownAppearanceYear
  );
  
  const orderedAppearances =
    datedAppearances.length > 0
      ? [...datedAppearances].sort(appearanceComparator)
      : [...appearances];
	
  const fallbackCandidate = tokenizeTitle(
    orderedAppearances[0].entryTitle
  ).map(token => token.normalized);

  if (scoredCandidates.length === 0) {
    return fallbackCandidate;
  }

  const rankedCandidates = scoredCandidates
    .filter(
      scored =>
        scored.matches / appearances.length >= 0.4
    )
    .sort(compareInitialCandidateRanking)
    .map((scored, index) => ({
      ...scored,
      initialRank: index
    }));

  if (rankedCandidates.length === 0) {
    return fallbackCandidate;
  }

  rankedCandidates.reverse();

  let winner = rankedCandidates[0];

  for (
    let index = 1;
    index < rankedCandidates.length;
    index++
  ) {
    winner = duelCandidates(
      winner,
      rankedCandidates[index],
      orderedAppearances,
      useEarliestMatchBonus
    );
  }

  return winner.candidate;
}

function compareInitialCandidateRanking(left, right) {
  if (left.matches !== right.matches) {
    return right.matches - left.matches;
  }

  return right.characterLength - left.characterLength;
}


function duelCandidates(
  currentWinner,
  challenger,
  orderedAppearances,
  useEarliestMatchBonus
) {	
  const nested = areCandidatesNested(
    currentWinner.candidate,
    challenger.candidate
  );

  if (nested) {
    return duelNestedCandidates(
      currentWinner,
      challenger,
      orderedAppearances,
      useEarliestMatchBonus
    );
  }

  return duelIndependentCandidates(
    currentWinner,
    challenger,
    orderedAppearances
  );
}


function duelIndependentCandidates(
  currentWinner,
  challenger,
  chronologicalAppearances
) {
  if (
    currentWinner.averageStart <
    challenger.averageStart
  ) {
    return currentWinner;
  }

  if (
    challenger.averageStart <
    currentWinner.averageStart
  ) {
    return challenger;
  }

  const earliestWinners = candidatesMatchingEarliestEntry(
    [currentWinner, challenger],
    chronologicalAppearances
  );

  if (earliestWinners.length === 1) {
    return earliestWinners[0];
  }

  return initialRankingWinner(
    currentWinner,
    challenger
  );
}


function duelNestedCandidates(
  currentWinner,
  challenger,
  orderedAppearances,
  useEarliestMatchBonus
) {	
  let winnerPoints = 0;
  let challengerPoints = 0;

  if (
    candidateExactlyMatchesAnyEntry(
      currentWinner.candidate,
      orderedAppearances
    )
  ) {
    winnerPoints += EXACT_MATCH_BONUS;
  }

  if (
    candidateExactlyMatchesAnyEntry(
      challenger.candidate,
      orderedAppearances
    )
  ) {
    challengerPoints += EXACT_MATCH_BONUS;
  }

  const coverageDifference =
    currentWinner.matches - challenger.matches;

  if (coverageDifference > 0) {
    winnerPoints += coverageDifference;
  } else if (coverageDifference < 0) {
    challengerPoints += -coverageDifference;
  }

  const winnerAlphanumericTokens =
    countAlphanumericTokens(
      currentWinner.candidate
    );

  const challengerAlphanumericTokens =
    countAlphanumericTokens(
      challenger.candidate
    );

  const tokenDifference =
    winnerAlphanumericTokens -
    challengerAlphanumericTokens;

  if (tokenDifference > 0) {
    winnerPoints += tokenDifference;
  } else if (tokenDifference < 0) {
    challengerPoints += -tokenDifference;
  }

  if (useEarliestMatchBonus) {
    const earliestWinners = candidatesMatchingEarliestEntry(
      [currentWinner, challenger],
      orderedAppearances
    );
   
    if (earliestWinners.includes(currentWinner)) {
      winnerPoints += EARLIEST_APPEARANCE_BONUS;
    }
   
    if (earliestWinners.includes(challenger)) {
      challengerPoints += EARLIEST_APPEARANCE_BONUS;
    }
  }

  if (winnerPoints > challengerPoints) {
    return currentWinner;
  }

  if (challengerPoints > winnerPoints) {
    return challenger;
  }

  return initialRankingWinner(
    currentWinner,
    challenger
  );
}


function areCandidatesNested(leftCandidate, rightCandidate) {
  return (
    containsCandidateSequence(
      leftCandidate,
      rightCandidate
    ) ||
    containsCandidateSequence(
      rightCandidate,
      leftCandidate
    )
  );
}


function containsCandidateSequence(
  outerCandidate,
  innerCandidate
) {
  if (
    innerCandidate.length === 0 ||
    innerCandidate.length > outerCandidate.length
  ) {
    return false;
  }

  for (
    let startIndex = 0;
    startIndex <=
      outerCandidate.length - innerCandidate.length;
    startIndex++
  ) {
    const matches = innerCandidate.every(
      (token, offset) =>
        outerCandidate[startIndex + offset] === token
    );

    if (matches) {
      return true;
    }
  }

  return false;
}


function candidateExactlyMatchesAnyEntry(
  candidate,
  appearances
) {
  return appearances.some(appearance => {
    const titleTokens = tokenizeTitle(
      appearance.entryTitle
    ).map(token => token.normalized);

    return tokenSequencesAreEqual(
      candidate,
      titleTokens
    );
  });
}


function tokenSequencesAreEqual(left, right) {
  return (
    left.length === right.length &&
    left.every(
      (token, index) => token === right[index]
    )
  );
}


function countAlphanumericTokens(candidate) {
  return candidate.filter(
    token => /^[\p{L}\p{N}]+$/u.test(token)
  ).length;
}


function candidatesMatchingEarliestEntry(
  candidates,
  chronologicalAppearances
) {
  for (const appearance of chronologicalAppearances) {
    const titleTokens = tokenizeTitle(
      appearance.entryTitle
    );

    const matchingCandidates = candidates.filter(
      scored =>
        findTokenSequenceIndex(
          titleTokens,
          scored.candidate
        ) !== -1
    );

    if (matchingCandidates.length > 0) {
      return matchingCandidates;
    }
  }

  throw new GroupingError(
    "No chronological appearance matches either " +
    "franchise candidate."
  );
}


function initialRankingWinner(left, right) {
  return left.initialRank <= right.initialRank
    ? left
    : right;
}


function isAlphanumericToken(token) {
  return /^[\p{L}\p{N}]+$/u.test(token);
}



function recoverCandidateFormatting(candidate, titles) {
  for (const title of titles) {
    const titleTokens = tokenizeTitle(title);

    const startIndex = findTokenSequenceIndex(
      titleTokens,
      candidate
    );

    if (startIndex === -1) {
      continue;
    }

    const firstToken = titleTokens[startIndex];

    const lastToken =
      titleTokens[startIndex + candidate.length - 1];

    return title
      .slice(firstToken.start, lastToken.end)
      .trim();
  }

  throw new GroupingError(
    "Could not recover formatting for candidate: " +
    JSON.stringify(candidate)
  );
}

function detectFranchise(
  appearances,
  appearanceComparator = compareAppearancesChronologically,
  useEarliestMatchBonus = true
) {
  if (appearances.length === 0) {
    throw new GroupingError(
      "Cannot detect a franchise without appearances."
    );
  }

  if (appearances.length === 1) {
    return appearances[0].entryTitle;
  }

  const titles = appearances.map(
    appearance => appearance.entryTitle
  );

  const candidates = findCandidatesToken(titles);

  const scoredCandidates = scoreCandidatesToken(
    candidates,
    titles
  );

  const candidate = bestCandidate(
    scoredCandidates,
    appearances,
    appearanceComparator,
    useEarliestMatchBonus
  );
  
  return recoverCandidateFormatting(
    candidate,
    titles
  );
}   



// Injection

const ROLE_TYPE_STATES = [
  {
    label: "Role",
    visibleTypes: ["Main", "Mixed", "Supporting"],
    sortOrder: null,
    ariaSort: null
  },
  {
    label: "No Support.",
    visibleTypes: ["Main", "Mixed"],
    sortOrder: ["Main", "Mixed"],
    ariaSort: null
  },
  {
    label: "Main only",
    visibleTypes: ["Main"],
    sortOrder: ["Main"],
    ariaSort: null
  },
  {
    label: "Role",
    visibleTypes: ["Main", "Mixed", "Supporting"],
    sortOrder: ["Supporting", "Mixed", "Main"],
    ariaSort: "ascending"
  },
  {
    label: "Role",
    visibleTypes: ["Main", "Mixed", "Supporting"],
    sortOrder: ["Main", "Mixed", "Supporting"],
    ariaSort: "descending"
  }
];

function applyRoleTypeState(
  table,
  header,
  label,
  state
) {
  const groups = Array.from(
    table.querySelectorAll("tbody.mal-role-group")
  );

  const visibleTypes = new Set(state.visibleTypes);

  for (const group of groups) {
    group.hidden = !visibleTypes.has(
      group.dataset.classification
    );
  }

  if (state.sortOrder) {
    const ranks = new Map(
      state.sortOrder.map((classification, index) => [
        classification,
        index
      ])
    );

    groups.sort((left, right) => {
      return (
        ranks.get(left.dataset.classification) -
        ranks.get(right.dataset.classification)
      );
    });

    for (const group of groups) {
      table.append(group);
    }
  }

  label.textContent = state.label;

  header.removeAttribute("aria-sort");

  if (state.ariaSort) {
    header.setAttribute("aria-sort", state.ariaSort);
  }
}


function dateSortToDate(dateSort) {
  const raw = String(dateSort).padStart(8, "0");

  const year = Number(raw.slice(0, 4));
  const month = Number(raw.slice(4, 6)) || 1;
  const day = Number(raw.slice(6, 8)) || 1;

  return new Date(year, month - 1, day);
}

function calculateSpanMonths(startDateSort,endDateSort) {
//  const start = dateSortToDate(firstAppearance.dateSort);
//  const end = dateSortToDate(latestAppearance.dateSort);

  const start = dateSortToDate(startDateSort);
  const end = dateSortToDate(endDateSort);
  
  let months =
    (end.getFullYear() - start.getFullYear()) * 12 +
    end.getMonth() -
    start.getMonth();

  if (end.getDate() < start.getDate()) {
    months--;
  }

  return Math.max(0, months);
}

function formatDuration(startDateSort, endDateSort) {
  const months = calculateSpanMonths(startDateSort,endDateSort)

  let years = Math.floor(months / 12);
  const remainingMonths = months % 12;

  if (years === 0) {
    return `${remainingMonths} months`;
  }

/*   if (remainingMonths === 0) {
    return `${years} years`;
  }

  return `${years} years, ${remainingMonths} months`;
 */
  if (remainingMonths > 6) {
    years = years+1;
  }
  if (years > 1) {
	  return `${years} years`;
  }
  return `${years} year`
;
 
 }


function isWithinLastYear(dateSort) {
  const appearanceDate = dateSortToDate(dateSort);
  const oneYearAgo = new Date();

  oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);

  return appearanceDate >= oneYearAgo;
}


function computeCareerMilestones(parsedRows) {
  if (parsedRows.length === 0) {
    throw new GroupingError(
      "Cannot compute career milestones without appearances."
    );
  }

  const datedRows = parsedRows.filter(
    hasKnownAppearanceYear
  );
  
  if (datedRows.length === 0) {
    throw new GroupingError(
      "Cannot compute career milestones without " +
      "an appearance with a known year."
    );
  }
  
  const chronologicalRows = [...datedRows].sort(
    compareAppearancesChronologically
  );
  const lastRole = chronologicalRows.at(-1);

  const {
    reliableRows,
    skippedCount
  } = filterCareerStartAppearances(chronologicalRows);

  if (reliableRows.length === 0) {
    const firstRole = chronologicalRows[0];

    return {
      firstRole,
      firstMainRole: null,
      lastRole,
      timeToFirstMain: null,
      careerDuration: formatDuration(
        firstRole.dateSort,
        lastRole.dateSort
      ),
      ongoing: isWithinLastYear(lastRole.dateSort),
      skippedEarlySupportingCount: skippedCount,
      careerStartUncertain: true,
      careerGaps: []
    };
  }

  const firstRole = reliableRows[0];

  const firstMainRole = reliableRows.find(
    appearance => appearance.roleType === "Main"
  );

  return {
    firstRole,
    firstMainRole,
    lastRole,
    timeToFirstMain: firstMainRole
      ? formatDuration(
          firstRole.dateSort,
          firstMainRole.dateSort
        )
      : null,
    careerDuration: formatDuration(
      firstRole.dateSort,
      lastRole.dateSort
    ),
    ongoing: isWithinLastYear(lastRole.dateSort),
    skippedEarlySupportingCount: skippedCount,
    careerStartUncertain: false,
    careerGaps: detectCareerGaps(reliableRows)
  };
}


function formatCareerGaps(gaps) {
  if (gaps.length === 1) {
    const onlyGap = gaps[0];
    return [
      `Anomaly: ${onlyGap.gapMonths}-month gap between ` +
      `${formatAppearancePeriod(onlyGap.previousAppearance)} and ` +
      `${formatAppearancePeriod(onlyGap.nextAppearance)}`
    ];
  }

  const orderedGaps = [...gaps].sort(
    (left, right) => compareAppearancesChronologically(
      left.previousAppearance,
      right.previousAppearance
    )
  );
  const longestGap = orderedGaps.reduce(
    (longest, gap) =>
      gap.gapMonths > longest.gapMonths ? gap : longest,
    orderedGaps[0]
  );

  return [
    `Anomalies: ${orderedGaps.length} gaps over 1 year ` +
    "between consecutive roles",
    ...orderedGaps.map(gap => {
      const previousText = formatAppearancePeriod(
        gap.previousAppearance
      );
      const nextText = formatAppearancePeriod(
        gap.nextAppearance
      );
      const longestSuffix =
        gap === longestGap ? " (longest)" : "";

      return (
        `• ${gap.gapMonths}-month gap between ${previousText} ` +
        `and ${nextText}${longestSuffix}`
      );
    })
  ];
}


function buildCareerSummaryLines(milestones) {
  const firstRoleText = formatAppearancePeriod(
    milestones.firstRole
  );
  const lastRoleText = formatAppearancePeriod(
    milestones.lastRole
  );
  const firstMainText = milestones.firstMainRole
    ? (
        `${formatAppearancePeriod(milestones.firstMainRole)} ` +
        `after ${milestones.timeToFirstMain}`
      )
    : "none";

  const startLine = [
    { text: `Career: ${firstRoleText}` }
  ];
  const skippedCount =
    milestones.skippedEarlySupportingCount || 0;

  if (skippedCount > 0) {
    const creditWord = skippedCount === 1 ? "credit" : "credits";
    const title = milestones.careerStartUncertain
      ? (
          `Career start uncertain: all ${skippedCount} dated ` +
          `${creditWord} are Supporting roles in hardcoded ` +
          "long-running anime."
        )
      : (
          `Career start excludes ${skippedCount} earlier ` +
          `Supporting ${creditWord} in non-seasonal ` +
          "long-running anime."
        );

    startLine.push({ text: "*", title });
  }

  startLine.push({
    text:
      ` to ${lastRoleText} (${milestones.careerDuration}` +
      `${milestones.ongoing ? ", ongoing" : ""})`
  });

  const lines = [
    startLine,
    [{ text: `First Main role: ${firstMainText}` }]
  ];

  if (milestones.careerGaps.length > 0) {
    for (
      const gapLine of formatCareerGaps(milestones.careerGaps)
    ) {
      lines.push([{ text: gapLine }]);
    }

    const firstMedium = String(
      milestones.firstRole.medium || ""
    ).trim().toUpperCase();
    const firstGap = milestones.careerGaps[0];

    if (
      (firstMedium === "CM" || firstMedium === "PV") &&
      firstGap.previousAppearance === milestones.firstRole
    ) {
      lines.push([
        {
          text:
            "Note: career start date is uncertain: the starting " +
            "role is a CM/PV followed by a gap over 1 year."
        }
      ]);
    }
  }

  return lines;
}


function renderCareerSummary(element, milestones) {
  const nodes = [];

  buildCareerSummaryLines(milestones).forEach(
    (parts, lineIndex) => {
      if (lineIndex > 0) {
        nodes.push(document.createElement("br"));
      }

      for (const part of parts) {
        if (part.title) {
          const marker = document.createElement("span");
          marker.className = "mal-career-start-marker";
          marker.textContent = part.text;
          marker.title = part.title;
          nodes.push(marker);
        } else {
          nodes.push(part.text);
        }
      }
    }
  );

  element.replaceChildren(...nodes);
}

function freezeInitialColumnWidths(table) {
  requestAnimationFrame(() => {
    const headerCells = Array.from(
      table.querySelectorAll("thead th")
    );

    if (headerCells.length === 0) {
      return;
    }

    const colgroup = document.createElement("colgroup");
    colgroup.className = "mal-frozen-columns";

    for (const headerCell of headerCells) {
      const column = document.createElement("col");

      column.style.width =
        `${headerCell.getBoundingClientRect().width}px`;

      colgroup.append(column);
    }

    table.prepend(colgroup);
    table.classList.add("mal-columns-frozen");
  });
}

function formatRoleSummaryText(groupedRoles, parsedRows) {
  const classificationCounts = {
    Main: 0,
    Mixed: 0,
    Supporting: 0
  };

  for (const role of groupedRoles) {
    classificationCounts[role.classification]++;
  }

  const appearanceWord =
    parsedRows.length === 1 ? "appearance" : "appearances";
  const roleWord =
    groupedRoles.length === 1 ? "distinct role" : "distinct roles";

  return (
    `${parsedRows.length} ${appearanceWord}, in ` +
    `${groupedRoles.length} ${roleWord} → ` +
    `${classificationCounts.Main} Main / ` +
    `${classificationCounts.Mixed} Mixed / ` +
    `${classificationCounts.Supporting} Supporting` +
    ` (${((classificationCounts.Main / groupedRoles.length) * 100).toFixed(0)}% Main)`
  );
}


function findPeopleCharacterToolbar(originalTable) {
  let sibling = originalTable.previousElementSibling;

  while (sibling) {
    if (sibling.matches(".js-navi-people-character")) {
      return sibling;
    }

    sibling = sibling.previousElementSibling;
  }

  const toolbar = document.querySelector(".js-navi-people-character");

  if (!toolbar) {
    throw new ParseError(
      "Could not find the Voice Acting Roles toolbar."
    );
  }

  return toolbar;
}


function isNativePeopleSortControl(element) {
  return element.matches(
    ".js-btn-show-sort[data-id='sort'], " +
    "#js-people-character-sort-title, " +
    ".js-people-character-sort-order-block.js-sort"
  );
}


function getActiveWatchStatuses(selectedIds) {
  const selected = new Set(selectedIds);

  return new Set(
    PEOPLE_WATCH_STATUS_OPTIONS
      .map(option => option.id)
      .filter(id => selected.has(id))
  );
}


function isMyListFilterActive(activeStatuses) {
  return (
    activeStatuses.size < PEOPLE_WATCH_STATUS_OPTIONS.length
  );
}


function appearanceMatchesMyListStatus(
  watchStatus,
  activeStatuses
) {
  if (!watchStatus) {
    return true;
  }

  return activeStatuses.has(watchStatus);
}


function readSelectedWatchStatuses(container) {
  const selectedIds = Array.from(
    container.querySelectorAll(
      ".js-people-character-sort-order-block " +
      ".js-btn-sort-order"
    )
  )
    .filter(option => option.classList.contains("selected"))
    .map(option => option.id);

  return getActiveWatchStatuses(selectedIds);
}


function updateRoleGroupVisibility(table) {
  const roleFilterInputs = Array.from(
    table.querySelectorAll('input[name="role-filter"]')
  );

  const visibleClassifications =
    roleFilterInputs.length > 0
      ? new Set(
          roleFilterInputs
            .filter(input => input.checked)
            .map(input => input.value)
        )
      : null;

  const groups = Array.from(
    table.querySelectorAll("tbody.mal-role-group")
  );

  for (const group of groups) {
    const visibleByClassification =
      visibleClassifications === null ||
      visibleClassifications.has(
        group.dataset.classification
      );
    const visibleByMyList =
      group.dataset.myListHidden !== "true";

    group.hidden =
      !visibleByClassification || !visibleByMyList;
  }
}


function applyMyListFilterToTable(table, activeStatuses) {
  const filterActive = isMyListFilterActive(activeStatuses);
  const groups = Array.from(
    table.querySelectorAll("tbody.mal-role-group")
  );

  for (const group of groups) {
    const entries = Array.from(
      group.querySelectorAll(".mal-entry")
    );

    let matchCount = 0;

    for (const entry of entries) {
      const watchStatus = entry.dataset.watchStatus || null;
      const matches = appearanceMatchesMyListStatus(
        watchStatus,
        activeStatuses
      );

      if (matches) {
        matchCount += 1;
      }

      entry.classList.toggle(
        "mal-entry-filtered",
        filterActive && !matches
      );

      if (filterActive && !matches) {
        entry.title =
          "Does not match the active My List filter.";
      } else {
        entry.removeAttribute("title");
      }
    }

    group.dataset.myListHidden = String(matchCount === 0);

    const total = entries.length;
    const countElement = group.querySelector(
      ".mal-popularity-show-count"
    );
    const labelElement = group.querySelector(
      ".mal-popularity-show-label"
    );

    if (countElement && labelElement) {
      if (
        filterActive &&
        matchCount > 0 &&
        matchCount < total
      ) {
        countElement.textContent = `${matchCount} (of ${total})`;
        labelElement.textContent = " appearances";
      } else {
        countElement.textContent = String(total);
        labelElement.textContent =
          total === 1 ? " appearance " : " appearances ";
      }
    }
  }

  updateRoleGroupVisibility(table);
}


function findCastingRoleNotice(originalTable) {
  let sibling = originalTable.nextElementSibling;

  while (sibling) {
    if (sibling.matches(".normal_header")) {
      return null;
    }

    if (
      sibling.matches(".spaceit") &&
      sibling.textContent.includes(
        "Is there a casting role here"
      )
    ) {
      return sibling;
    }

    sibling = sibling.nextElementSibling;
  }

  return null;
}


function injectEnhancedTable(groupedRoles, parsedRows) {
  const originalTable = findVoiceActingTable();
  const castingRoleNotice =
    findCastingRoleNotice(originalTable);

  // Do not remove an existing enhancement: it owns the relocated
  // original table and MAL controls.
  if (document.querySelector("#mal-people-enhanced-roles")) {
    return;
  }

  const originalToolbar =
    findPeopleCharacterToolbar(originalTable);
  const sortControls = [];
  const myListControls = [];

  for (const control of Array.from(originalToolbar.children)) {
    if (isNativePeopleSortControl(control)) {
      sortControls.push(control);
    } else {
      myListControls.push(control);
    }
  }

  const container = document.createElement("section");
  container.id = "mal-people-enhanced-roles";

  const summaryLayout = document.createElement("div");
  summaryLayout.className = "mal-summary-layout";

  const summaryMain = document.createElement("div");
  summaryMain.className = "mal-summary-main";

  const summary = document.createElement("p");
  summary.className = "mal-role-summary";
  summary.textContent = formatRoleSummaryText(
    groupedRoles,
    parsedRows
  );

  const milestones = computeCareerMilestones(parsedRows);
  const milestoneSummary = document.createElement("p");
  milestoneSummary.className = "mal-career-summary";
  renderCareerSummary(milestoneSummary, milestones);

  summaryMain.append(summary, milestoneSummary);

  const sidebar = document.createElement("aside");
  sidebar.className = "mal-summary-sidebar";

  const myListHeading = document.createElement("div");
  myListHeading.className = "mal-mylist-heading";
  myListHeading.textContent = "My List";

  const myListControlsContainer =
    document.createElement("div");
  myListControlsContainer.className =
    "mal-mylist-controls people-character " +
    "js-navi-people-character";

  for (const control of myListControls) {
    myListControlsContainer.append(control);
  }

  if (myListControls.length === 0) {
    myListControlsContainer.hidden = true;
    sidebar.hidden = true;
    summaryLayout.classList.add(
      "mal-summary-layout-single-column"
    );
  }

  sidebar.append(
    myListHeading,
    myListControlsContainer
  );
  summaryLayout.append(summaryMain, sidebar);

  const table = document.createElement("table");
  table.className = "mal-enhanced-table";

  const columns = [
    {
      heading: "Character",
      sortType: "text",
      value: role => role.characterName.toLocaleLowerCase(),
      render: renderCharacterCell,
	  roleControl: true
    },
    {
      heading: "Popularity",
      sortType: "popularity",
      value: role => role.appearances.length,
      render: renderPopularityCell,
      popularityControl: true
    },
    {
      heading: "Career",
      sortType: "number",
      value: role => appearanceSortValue(role.firstAppearance),
      render: renderCareerCell,
      careerControl: true
    },
  ];

  const tableHead = document.createElement("thead");
  const headerRow = document.createElement("tr");

  let roleTypeStateIndex = 0;

  columns.forEach((column, columnIndex) => {
    const header = document.createElement("th");
    header.scope = "col";
    header.dataset.sortType = column.sortType;

    if (column.roleControl) {
      header.classList.add("mal-character-header");
    
      const headerLayout = document.createElement("div");
      headerLayout.className = "mal-character-header-layout";
    
      const characterButton =
        createAlphabeticalHeaderButton(
          "Character",
          "characterName"
        );
    
      const franchiseButton =
        createAlphabeticalHeaderButton(
          "Franchise",
          "franchise"
        );
    
      const roleControl = createRoleControl(table);
    
      characterButton.addEventListener("click", () => {
        applyAlphabeticalSort(
          table,
          "characterName",
          characterButton
        );
      });
    
      franchiseButton.addEventListener("click", () => {
        applyAlphabeticalSort(
          table,
          "franchise",
          franchiseButton
        );
      });
    
      headerLayout.append(
        characterButton,
        franchiseButton,
        roleControl
      );
    
      header.append(headerLayout);
      headerRow.append(header);
    
      return;
    }
	
    if (column.popularityControl) {
      header.classList.add("mal-popularity-header");
    
      const title = document.createElement("div");
      title.className = "mal-column-heading";
      title.textContent = column.heading;
    
      const controls = document.createElement("div");
      controls.className = "mal-header-mode-controls";
    
      const favoritesButton = createHeaderModeButton(
        "Fav.",
        "▼"
      );
    
      const firstSeparator =
        document.createElement("span");
    
      firstSeparator.className =
        "mal-header-mode-separator";
    
      firstSeparator.textContent = "│";
    
      const showsButton = createHeaderModeButton(
        "Shows",
        "▼"
      );
    
      const secondSeparator =
        document.createElement("span");
    
      secondSeparator.className =
        "mal-header-mode-separator";
    
      secondSeparator.textContent = "│";
    
      const spanButton = createHeaderModeButton(
        "Span",
        "▼"
      );
    
      favoritesButton.addEventListener("click", () => {
        applyPopularitySort(
          table,
          "favorites",
          [
            favoritesButton,
            showsButton,
            spanButton
          ],
          favoritesButton
        );
      });
    
      showsButton.addEventListener("click", () => {
        applyPopularitySort(
          table,
          "appearances",
          [
            favoritesButton,
            showsButton,
            spanButton
          ],
          showsButton
        );
      });
    
      spanButton.addEventListener("click", () => {
        applyPopularitySort(
          table,
          "spanMonths",
          [
            favoritesButton,
            showsButton,
            spanButton
          ],
          spanButton
        );
      });
	  
      /*
       * The initial grouped-role order is:
       * appearances descending, then Favorites descending.
       */
      activateOrderingControl(
        table,
        favoritesButton,
        "descending"
      );
      
      activateOrderingControl(
        table,
        showsButton,
        "descending"
      );    
	  
      controls.append(
        showsButton,
        firstSeparator,
        spanButton,
        secondSeparator,
        favoritesButton,
      );
    
      header.append(title, controls);
      headerRow.append(header);
    
      return;
    }

    if (column.careerControl) {
	  header.classList.add("mal-career-header");
      const title = document.createElement("div");
      title.className = "mal-column-heading";
      title.textContent = column.heading;
    
      const controls = document.createElement("div");
      controls.className = "mal-header-mode-controls";
    
      const firstButton = createHeaderModeButton(
        "Early",
        "▲"
      );
    
      const separator = document.createElement("span");
      separator.className = "mal-header-mode-separator";
      separator.textContent = "│";
    
      const recentButton = createHeaderModeButton(
        "Recent",
        "▼"
      );
    
      firstButton.addEventListener("click", () => {
        applyCareerSort(
          table,
          columns,
          columnIndex,
          "first",
          firstButton,
          recentButton
        );
      });
    
      recentButton.addEventListener("click", () => {
        applyCareerSort(
          table,
          columns,
          columnIndex,
          "recent",
          firstButton,
          recentButton
        );
      });
    
      controls.append(
        firstButton,
        separator,
        recentButton
      );
    
      header.append(title, controls);
      headerRow.append(header);
    
      return;
    }


    const button = document.createElement("button");
    button.type = "button";
    button.className = "mal-sort-button";
    
    const label = document.createElement("span");
    label.className = "mal-column-label";
    label.textContent = column.heading;
    
    const indicator = document.createElement("span");
    indicator.className = "mal-sort-indicator";
    indicator.setAttribute("aria-hidden", "true");
    
    button.append(label, " ", indicator);
    
    if (column.roleTypeControl) {
      button.addEventListener("click", () => {
        roleTypeStateIndex =
          (roleTypeStateIndex + 1) %
          ROLE_TYPE_STATES.length;
    
        applyRoleTypeState(
          table,
          header,
          label,
          ROLE_TYPE_STATES[roleTypeStateIndex]
        );
      });
    } else {
      button.addEventListener("click", () => {
        /*
         * If Role is currently only filtering, preserve that filter.
         * If it is merely sorting all roles, another column sort
         * supersedes it, so return the Role control to its default state.
         */
        if (roleTypeStateIndex >= 3) {
          roleTypeStateIndex = 0;
    
          const roleHeader = columns
            .map((candidate, index) => ({
              candidate,
              index
            }))
            .find(item => item.candidate.roleTypeControl);
    
          if (roleHeader) {
            const roleHeaderElement =
              headerRow.children[roleHeader.index];
    
            roleHeaderElement
              .querySelector(".mal-column-label")
              .textContent = "Role";
    
            roleHeaderElement.removeAttribute("aria-sort");
          }
        }
    
        const currentDirection =
          header.getAttribute("aria-sort");
    
        const nextDirection =
          currentDirection === "ascending"
            ? "descending"
            : "ascending";
    
        sortEnhancedTable(
          table,
          columns,
          columnIndex,
          nextDirection
        );
      });
    }
    
    header.append(button);
    headerRow.append(header);
  });

  tableHead.append(headerRow);
  table.append(tableHead);

  groupedRoles.forEach(role => {
    const group = document.createElement("tbody");
    group.className = "mal-role-group";
    group.dataset.characterName = role.characterName.toLocaleLowerCase();
    group.dataset.franchise = role.franchise.toLocaleLowerCase();
    group.dataset.classification = role.classification;
    group.dataset.favorites = String(role.favorites);
    group.dataset.appearances = String(role.appearances.length);
    group.dataset.spanMonths = String(role.spanMonths);	
	
    const roleRow = document.createElement("tr");
    roleRow.className = "mal-role-row";

    columns.forEach(column => {
      const cell = document.createElement("td");

      cell.dataset.sortValue = String(column.value(role));
      column.render(role, cell);

      roleRow.append(cell);
    });

    const entriesRow = document.createElement("tr");
    entriesRow.className = "mal-entries-row";
    entriesRow.hidden = true;

    const entriesCell = document.createElement("td");
    entriesCell.colSpan = columns.length;

    const entryList = document.createElement("div");
    entryList.className = "mal-entry-list";

    role.appearances.forEach(appearance => {
      entryList.append(renderAppearance(appearance));
    });

    entriesCell.append(entryList);
    entriesRow.append(entriesCell);

    group.append(roleRow, entriesRow);
    table.append(group);
  });

  const originalListSection =
    document.createElement("section");
  originalListSection.className = "mal-original-list";

  const originalListToggle =
    document.createElement("button");
  originalListToggle.type = "button";
  originalListToggle.className =
    "mal-original-list-toggle";
  originalListToggle.setAttribute(
    "aria-expanded",
    "false"
  );
  originalListToggle.setAttribute(
    "aria-controls",
    "mal-original-list-content"
  );

  const originalListCaret =
    document.createElement("span");
  originalListCaret.className =
    "mal-original-list-caret";
  originalListCaret.setAttribute("aria-hidden", "true");

  const originalListLabel =
    document.createElement("span");
  originalListLabel.textContent = "Original MAL list";

  originalListToggle.append(
    originalListCaret,
    originalListLabel
  );

  const originalListContent =
    document.createElement("div");
  originalListContent.id = "mal-original-list-content";
  originalListContent.className =
    "mal-original-list-content";
  originalListContent.hidden = true;

  const originalSortToolbar =
    document.createElement("div");
  originalSortToolbar.className =
    "mal-original-list-toolbar people-character " +
    "js-navi-people-character";

  for (const control of sortControls) {
    originalSortToolbar.append(control);
  }

  if (sortControls.length === 0) {
    originalSortToolbar.hidden = true;
  }

  originalListContent.append(originalSortToolbar);
  originalListSection.append(
    originalListToggle,
    originalListContent
  );

  originalListToggle.addEventListener("click", () => {
    const willExpand =
      originalListToggle.getAttribute("aria-expanded") !==
      "true";

    originalListToggle.setAttribute(
      "aria-expanded",
      String(willExpand)
    );
    originalListContent.hidden = !willExpand;
  });

  container.append(
    summaryLayout,
    table,
    originalListSection
  );

  originalTable.parentNode.insertBefore(
    container,
    originalTable
  );

  // Keep the original table in the DOM for MAL's own controls,
  // but place it inside the collapsed original-list section.
  originalListContent.append(originalTable);

  if (castingRoleNotice) {
    originalListSection.append(castingRoleNotice);
  }

  originalToolbar.remove();

  if (myListControls.length > 0) {
    const syncMyListFilter = () => {
      const activeStatuses =
        readSelectedWatchStatuses(myListControlsContainer);

      applyMyListFilterToTable(table, activeStatuses);
    };

    myListControlsContainer.addEventListener(
      "click",
      syncMyListFilter
    );

    syncMyListFilter();
  }

  freezeInitialColumnWidths(table);
}

function createAlphabeticalHeaderButton(
  labelText,
  datasetKey
) {
  const button = document.createElement("button");
  button.type = "button";
  button.className =
    "mal-alphabetical-header-button " +
    "mal-order-control";
  
  button.dataset.sortKey = datasetKey;
  button.dataset.sortDirection = "";

  const label = document.createElement("span");
  label.textContent = labelText;
  label.className = "mal-order-label";
  
  const indicator = document.createElement("span");
  indicator.className =
    "mal-alphabetical-sort-indicator " +
    "mal-order-indicator";
  
  indicator.textContent = " ▲";
  indicator.setAttribute("aria-hidden", "true");

  button.append(label, indicator);

  return button;
}

function createHeaderModeButton(label, symbol) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "mal-header-mode-button mal-order-control";
  
  const text = document.createElement("span");
  text.textContent = label;
  text.className = "mal-order-label";

  const indicator = document.createElement("span");
  indicator.className = "mal-header-mode-indicator mal-order-indicator";
  indicator.textContent = symbol;
  indicator.setAttribute("aria-hidden", "true");

  button.append(text, indicator);

  return button;
}

function renderCharacterCell(role, cell) {
  const wrapper = document.createElement("div");
  wrapper.className = "mal-character-cell";

  const portrait = document.createElement("img");
  portrait.className = "mal-character-portrait";
  portrait.src = role.characterImageUrl;
  portrait.alt = "";
  portrait.loading = "lazy";

  const textWrapper = document.createElement("div");
  textWrapper.className = "mal-character-text";

  const characterLine = document.createElement("div");
  characterLine.className = "mal-character-line";
  
  const characterLink = document.createElement("a");
  characterLink.className = "mal-character-name";
  characterLink.href = role.characterUrl;
  characterLink.textContent = role.characterName;
  
  const sep = document.createElement("span");
  sep.className = "mal-character-separator";
  sep.textContent = "•";
  const classification = document.createElement("span");
  classification.className = "mal-character-classification";
  classification.textContent = role.classification;
  
const roleInfo = document.createElement("span");
roleInfo.className = "mal-character-role-info";

  roleInfo.append(sep, classification);
  characterLine.append(characterLink,roleInfo);  
  
  const franchise = document.createElement("div");
  franchise.className = "mal-character-franchise";
  franchise.textContent = role.franchise;
  
  textWrapper.append(characterLine, franchise);
  wrapper.append(portrait, textWrapper);
  cell.append(wrapper);
}

function renderClassificationCell(role, cell) {
  cell.textContent = role.classification;
}

function renderFavoritesCell(role, cell) {
  cell.textContent = role.favorites.toLocaleString();
}


function renderAppearancesCell(role, cell) {
  const count = document.createElement("span");
  count.textContent = String(role.appearances.length);

  const button = document.createElement("button");
  button.type = "button";
  button.className = "mal-entries-toggle";
  button.textContent = "show";
  button.setAttribute("aria-expanded", "false");

  button.addEventListener("click", () => {
    const group = cell.closest(".mal-role-group");
    const entriesRow = group.querySelector(".mal-entries-row");

    const isExpanded =
      button.getAttribute("aria-expanded") === "true";

    entriesRow.hidden = isExpanded;
    button.setAttribute(
      "aria-expanded",
      String(!isExpanded)
    );
    button.textContent = isExpanded ? "show" : "hide";
  });

  cell.append(count, " ", button);
}


function renderPopularityCell(role, cell) {

  //  favorites info
  const favoritesValue = document.createElement("span");
  favoritesValue.className = "mal-popularity-value";
  favoritesValue.textContent = role.favorites.toLocaleString();

  const favoritesLabel = document.createElement("span");
  favoritesLabel.className = "mal-popularity-label";
  favoritesLabel.textContent = 
    role.favorites < 2
	  ? " Favorite: "
	  : " Favorites: ";

  // appearances info
  const appearancesValue = document.createElement("span");
  appearancesValue.className =
    "mal-popularity-value mal-popularity-show-count";
  appearancesValue.textContent = role.appearances.length.toLocaleString();

  const appearancesLabel = document.createElement("span");
  appearancesLabel.className =
    "mal-popularity-label mal-popularity-show-label";
  appearancesLabel.textContent =
    role.appearances.length === 1
      ? " appearance "
      : " appearances ";

  // span info
  const spanString = formatDuration(role.firstAppearance.dateSort,role.latestAppearance.dateSort)
  const [number, unit] = spanString.split(" ");
  
  const spanValue = document.createElement("strong");
  spanValue.textContent = number.toString();
  const spanLabel = document.createElement("span");
  spanLabel.className = "mal-popularity-label";
  spanLabel.textContent = "spanning ";
  const spanLabel2 = document.createElement("span");
  spanLabel2.className = "mal-popularity-label";
  spanLabel2.textContent = " " + unit;

  // toggle set-up
  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "mal-entries-toggle";
  toggle.textContent = "show";
  toggle.setAttribute("aria-expanded", "false");
  
  toggle.addEventListener("click", () => {
    const group = cell.closest(".mal-role-group");
    const entriesRow = group.querySelector(
      ".mal-entries-row"
    );
  
    const isExpanded =
      toggle.getAttribute("aria-expanded") === "true";
  
    entriesRow.hidden = isExpanded;
  
    toggle.setAttribute(
      "aria-expanded",
      String(!isExpanded)
    );
  
    toggle.textContent = isExpanded
      ? "show"
      : "hide";
  });

  // creating lines
  const favoritesLine = document.createElement("div");
  favoritesLine.className = "mal-popularity-line mal-popularity-favorites";
  const appearancesLine = document.createElement("div");
  appearancesLine.className = "mal-popularity-line mal-popularity-shows";
  const spanLine = document.createElement("div");
  spanLine.className = "mal-popularity-line mal-popularity-span";
  const toggleLine = document.createElement("div");
  toggleLine.className = "mal-popularity-line mal-popularity-toggle";

  // assembling
  appearancesLine.append(appearancesValue,appearancesLabel,);
  spanLine.append(spanLabel,spanValue,spanLabel2);
  favoritesLine.append(favoritesLabel,favoritesValue,);
  toggleLine.append(toggle,favoritesLine); 

  const content = document.createElement("div");
  content.className = "mal-popularity-content";
  
  content.append(appearancesLine);
  if (role.appearances.length > 1) {content.append(spanLine);}
  content.append(toggleLine);
  
  cell.append(content);
}


function renderCareerCell(role, cell) {
  cell.dataset.firstAppearanceSort = String(
    appearanceSortValue(role.firstAppearance)
  );
  cell.dataset.latestAppearanceSort = String(
    appearanceSortValue(role.latestAppearance)
  );
  const firstLine = document.createElement("div");
  firstLine.className = "mal-career-first";
  firstLine.textContent = formatAppearancePeriod(
    role.firstAppearance
  );

  const content = document.createElement("div");
  content.className = "mal-career-content";
  
  content.append(firstLine);
  
  if (role.appearances.length > 1) {
    const latestLine = document.createElement("div");
    latestLine.className = "mal-career-latest";
    latestLine.textContent =
      `→ ${formatAppearancePeriod(role.latestAppearance)}`;
  
    content.append(latestLine);
  }
  
  cell.append(content);
}

function buildListBadgeUrl(entryUrl, kind) {
  const animeId = extractMalAnimeId(entryUrl);

  if (animeId === null) {
    return null;
  }

  if (kind === "add") {
    return (
      "https://myanimelist.net/ownlist/anime/add" +
      `?selected_series_id=${animeId}` +
      "&hideLayout=1&click_type=list-add-people-characters"
    );
  }

  return (
    `https://myanimelist.net/ownlist/anime/${animeId}/edit` +
    "?hideLayout=1"
  );
}


function renderAppearance(appearance) {
  const line = document.createElement("div");
  line.className = "mal-entry";

  if (appearance.watchStatus) {
    line.dataset.watchStatus = appearance.watchStatus;
  }

  const badgeSlot = document.createElement("span");
  badgeSlot.className = "mal-entry-badge-slot";

  if (appearance.listBadge) {
    const badge = document.createElement("a");
    const badgeClasses = [
      "mal-entry-badge",
      ...(appearance.listBadge.classes || [])
    ];

    badge.className = badgeClasses.join(" ");
    badge.textContent = appearance.listBadge.label;

    const badgeUrl = buildListBadgeUrl(
      appearance.entryUrl,
      appearance.listBadge.kind
    );

    if (badgeUrl) {
      badge.href = badgeUrl;
    }

    badgeSlot.append(badge);
  }

  line.append(badgeSlot);

  if (appearance.statusNote) {
    const note = document.createElement("span");
    note.className = "mal-entry-status-note";
    note.textContent = appearance.statusNote;
    line.append(note);
  }

  const content = document.createElement("span");
  content.className = appearance.statusNote
    ? "mal-entry-content mal-entry-content-with-status"
    : "mal-entry-content mal-entry-content-no-status";

  const link = document.createElement("a");
  link.href = appearance.entryUrl;
  link.textContent = appearance.entryTitle;

  content.append(link);

  const metadata = [
    appearance.medium,
    appearance.periodDisplay,
    appearance.roleType
  ].filter(Boolean);

  if (metadata.length > 0) {
    content.append(` (${metadata.join(", ")})`);
  }

  line.append(content);

  return line;
}


function appearanceSortValue(appearance) {
  return (
    appearance.dateSort * 1_000_000 -
    appearance.sourceOrder
  );
}

function createRoleControl(table) {
  const wrapper = document.createElement("div");
  wrapper.className = "mal-role-control";

  const display = document.createElement("div");
  display.className = "mal-role-control-display";
  
  const roleOrderButton =
    document.createElement("button");
  
  roleOrderButton.type = "button";
  
  roleOrderButton.className =
    "mal-column-heading " +
    "mal-role-order-toggle " +
    "mal-order-control";
  
  roleOrderButton.setAttribute(
    "aria-label",
    "Toggle role ordering"
  );
  
  const roleTitle = document.createElement("span");
  roleTitle.textContent = "Role";
  roleTitle.className = "mal-order-label";
  
  const orderIndicator =
    document.createElement("span");
  
  orderIndicator.className =
    "mal-role-menu-order-indicator " +
    "mal-order-indicator";
  
  orderIndicator.textContent = "▲";
  orderIndicator.style.visibility = "hidden";
  orderIndicator.setAttribute(
    "aria-hidden",
    "true"
  );
  
  roleOrderButton.append(
    roleTitle,
    orderIndicator
  );
  
  const state = document.createElement("span");
  state.className = "mal-role-control-state";
  
  const label = document.createElement("span");
  label.className = "mal-role-menu-label";
  label.textContent = "All";
  
  state.append(label);
  display.append(roleOrderButton, state);
  
  const button = document.createElement("button");
  button.type = "button";
  button.className = "mal-role-menu-button";
  button.setAttribute("aria-expanded", "false");
  button.setAttribute(
    "aria-label",
    "Configure role filtering and ordering"
  );
  button.textContent = "˅";

  const menu = document.createElement("div");
  menu.className = "mal-role-menu";
  menu.hidden = true;

  const filterSection = createRoleFilterSection();

  const orderSection = createRoleMenuSection(
    "Order",
    "role-order",
    [
      {
        label: "Main first",
        value: "main-first"
      },
      {
        label: "Supporting first",
        value: "supporting-first"
      }
    ]
  );

  const sectionSeparator =
    document.createElement("div");
  
  sectionSeparator.className =
    "mal-role-menu-section-separator";
  
  menu.append(
    filterSection,
    sectionSeparator,
    orderSection
  );
  wrapper.append(display, button, menu);

  table.dataset.roleFilter = "all";
  table.dataset.roleOrder = "none";

  button.addEventListener("click", event => {
    event.stopPropagation();

    const willOpen = menu.hidden;

    menu.hidden = !willOpen;

    button.setAttribute(
      "aria-expanded",
      String(willOpen)
    );
  });

  menu.addEventListener("click", event => {
    event.stopPropagation();
  });

  roleOrderButton.addEventListener(
    "click",
    event => {
      event.stopPropagation();
  
      const nextOrder =
        table.dataset.roleOrder === "main-first"
          ? "supporting-first"
          : "main-first";
  
      applyRoleOrdering(
        table,
        nextOrder,
        roleOrderButton
      );
    }
  );

  filterSection.addEventListener("change", event => {
    if (!(event.target instanceof HTMLInputElement)) {
      return;
    }
  
    applyRoleControl(table);
    updateRoleControlButton(table, button);
  });

  orderSection.addEventListener("change", event => {
    if (!(event.target instanceof HTMLInputElement)) {
      return;
    }

    applyRoleOrdering(
      table,
      event.target.value,
      roleOrderButton
    );
    
    updateRoleControlButton(table, button);

    menu.hidden = true;
    button.setAttribute("aria-expanded", "false");
  });

  document.addEventListener("click", () => {
    menu.hidden = true;
    button.setAttribute("aria-expanded", "false");
  });

  return wrapper;
}

function createRoleFilterSection() {
  const section = document.createElement("fieldset");
  section.className = "mal-role-menu-section";

  const legend = document.createElement("legend");
  legend.textContent = "Show";

  section.append(legend);

  const options = [
    {
      label: "Main",
      value: "Main"
    },
    {
      label: "Mixed",
      value: "Mixed"
    },
    {
      label: "Supporting",
      value: "Supporting"
    }
  ];

  for (const option of options) {
    const optionLabel = document.createElement("label");
    optionLabel.className = "mal-role-menu-option";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.name = "role-filter";
    checkbox.value = option.value;
    checkbox.checked = true;

    const text = document.createElement("span");
    text.textContent = option.label;

    optionLabel.append(checkbox, text);
    section.append(optionLabel);
  }

  return section;
}

function createRoleMenuSection(
  headingText,
  groupName,
  options
) {
  const section = document.createElement("fieldset");
  section.className = "mal-role-menu-section";

  const legend = document.createElement("legend");
  legend.textContent = headingText;

  section.append(legend);

  for (const option of options) {
    const optionLabel = document.createElement("label");
    optionLabel.className = "mal-role-menu-option";

    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = groupName;
    radio.value = option.value;
    radio.checked = Boolean(option.checked);

    const text = document.createElement("span");
    text.textContent = option.label;

    optionLabel.append(radio, text);
    section.append(optionLabel);
  }

  return section;
}

function applyRoleOrdering(
  table,
  order,
  roleOrderButton
) {
  table.dataset.roleOrder = order;

  const option = table.querySelector(
    `input[name="role-order"][value="${order}"]`
  );

  if (option) {
    option.checked = true;
  }

  applyRoleControl(table);

  const direction =
    order === "main-first"
      ? "ascending"
      : "descending";

  activateOrderingControl(
    table,
    roleOrderButton,
    direction
  );
}

function applyRoleControl(table) {
  const order = table.dataset.roleOrder ?? "none";
  
  const groups = Array.from(
    table.querySelectorAll("tbody.mal-role-group")
  );

  updateRoleGroupVisibility(table);

  if (
    order !== "main-first" &&
    order !== "supporting-first"
  ) {
    return;
  }

  const ranks = order === "main-first"
    ? {
        Main: 0,
        Mixed: 1,
        Supporting: 2
      }
    : {
        Supporting: 0,
        Mixed: 1,
        Main: 2
      };

  groups.sort((left, right) => {
    return (
      ranks[left.dataset.classification] -
      ranks[right.dataset.classification]
    );
  });

  for (const group of groups) {
    table.append(group);
  }
}



function updateRoleControlButton(table, button) {

  const roleControl = button.closest(".mal-role-control");
  
  const label = roleControl.querySelector(
    ".mal-role-menu-label"
  );
  
  const visibleClassifications = new Set(
    Array.from(
      table.querySelectorAll(
        'input[name="role-filter"]:checked'
      )
    ).map(input => input.value)
  );
  
  let filterLabel;
  
  if (visibleClassifications.size === 3) {
    filterLabel = "All";
  } else if (
    visibleClassifications.size === 2 &&
    visibleClassifications.has("Main") &&
    visibleClassifications.has("Mixed")
  ) {
    filterLabel = "Main+";
  } else if (
    visibleClassifications.size === 2 &&
    visibleClassifications.has("Supporting") &&
    visibleClassifications.has("Mixed")
  ) {
    filterLabel = "Supporting+";
  } else if (
    visibleClassifications.size === 2 &&
    visibleClassifications.has("Main") &&
    visibleClassifications.has("Supporting")
  ) {
    filterLabel = "No Mixed";
  } else if (
    visibleClassifications.size === 1
  ) {
    filterLabel = Array.from(
      visibleClassifications
    )[0];
  } else if (visibleClassifications.size === 0) {
    filterLabel = "None";
  } else {
    filterLabel = "Custom";
  }

label.textContent = filterLabel;

}

function activateOrderingControl(
  table,
  control,
  direction
) {
  if (!table.malOrderingState) {
    table.malOrderingState = {
      primary: null,
      secondary: null,
      controls: new Set()
    };
  }

  const state = table.malOrderingState;
  state.controls.add(control);

  const indicator = control.querySelector(
    ".mal-order-indicator"
  );

  if (!indicator) {
    throw new Error(
      "Ordering control has no indicator."
    );
  }

  indicator.textContent =
    direction === "ascending" ? "▲" : "▼";

  if (state.primary !== control) {
    state.secondary = state.primary;
    state.primary = control;
  }

  for (const registeredControl of state.controls) {
    registeredControl.classList.remove(
      "mal-primary-order",
      "mal-secondary-order"
    );

    registeredControl.setAttribute(
      "aria-pressed",
      "false"
    );

    const registeredIndicator =
      registeredControl.querySelector(
        ".mal-order-indicator"
      );

    if (registeredIndicator) {
      registeredIndicator.style.visibility =
        "hidden";
    }
  }

  if (state.secondary) {
    state.secondary.classList.add(
      "mal-secondary-order"
    );

    const secondaryIndicator =
      state.secondary.querySelector(
        ".mal-order-indicator"
      );

    if (secondaryIndicator) {
      secondaryIndicator.style.visibility =
        "visible";
    }
  }

  state.primary.classList.add(
    "mal-primary-order"
  );

  state.primary.setAttribute(
    "aria-pressed",
    "true"
  );

  const primaryIndicator =
    state.primary.querySelector(
      ".mal-order-indicator"
    );

  primaryIndicator.style.visibility = "visible";
}

function applyAlphabeticalSort(
  table,
  datasetKey,
  button
) {
  const currentDirection =
    button.dataset.sortDirection;

  const direction =
    currentDirection === "ascending"
      ? "descending"
      : "ascending";

  const groups = Array.from(
    table.querySelectorAll(
      "tbody.mal-role-group"
    )
  );

  groups.sort((leftGroup, rightGroup) => {
    const leftValue =
      leftGroup.dataset[datasetKey] ?? "";

    const rightValue =
      rightGroup.dataset[datasetKey] ?? "";

    const result = leftValue.localeCompare(
      rightValue,
      undefined,
      {
        sensitivity: "base",
        numeric: true
      }
    );

    return direction === "ascending"
      ? result
      : -result;
  });

  for (const group of groups) {
    table.append(group);
  }

  button.dataset.sortDirection = direction;

  const indicator = button.querySelector(
    ".mal-alphabetical-sort-indicator"
  );

  activateOrderingControl(
    table,
    button,
    direction
  );
}

function applyPopularitySort(
  table,
  datasetKey,
  buttons,
  activeButton
) {
  const groups = Array.from(
    table.querySelectorAll(
      "tbody.mal-role-group"
    )
  );

  groups.sort((leftGroup, rightGroup) => {
    const leftValue = Number(
      leftGroup.dataset[datasetKey]
    );

    const rightValue = Number(
      rightGroup.dataset[datasetKey]
    );

    return rightValue - leftValue;
  });

  for (const group of groups) {
    table.append(group);
  }

  /*
   * Clear conventional aria-sort indicators from other
   * table headers because this custom mode is now active.
   */
  for (const header of table.querySelectorAll("thead th")) {
    header.removeAttribute("aria-sort");
  }
  
  activateOrderingControl(
    table,
    activeButton,
    "descending"
  );
}

function applyCareerSort(
  table,
  columns,
  columnIndex,
  mode,
  firstButton,
  recentButton
) {
  const groups = table.querySelectorAll("tbody.mal-role-group");

  for (const group of groups) {
    const cell = group.querySelectorAll(
      ".mal-role-row td"
    )[columnIndex];

    cell.dataset.sortValue =
      mode === "first"
        ? cell.dataset.firstAppearanceSort
        : cell.dataset.latestAppearanceSort;
  }

  const direction =
    mode === "first"
      ? "ascending"
      : "descending";

  sortEnhancedTable(
    table,
    columns,
    columnIndex,
    direction
  );

  const activeButton =
    mode === "first"
      ? firstButton
      : recentButton;
  
  activateOrderingControl(
    table,
    activeButton,
    direction
  );
}

function formatAppearancePeriod(appearance) {
  const rawDate = String(
    appearance.dateSort
  ).padStart(8, "0");

  const year = Number(rawDate.slice(0, 4));
  const month = Number(rawDate.slice(4, 6));
  const day = Number(rawDate.slice(6, 8));

  const validSeasonalPeriod =
    /^(Winter|Spring|Summer|Fall) \d{4}$/.test(
      appearance.periodDisplay
    );

  /*
   * For TV entries, MAL's seasonal period is the preferred
   * representation.
   */
  if (
    appearance.medium === "TV" &&
    validSeasonalPeriod
  ) {
    return appearance.periodDisplay;
  }

  const validYearAndMonth =
    year > 0 &&
    month >= 1 &&
    month <= 12;

  /*
   * For non-TV entries, use an abbreviated month and year
   * when the hidden date gives enough info.
   */
  if (
    appearance.medium !== "TV" &&
    validYearAndMonth
  ) {
    const monthNames = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec"
    ];

    return `${monthNames[month - 1]} ${year}`;
  }

  /*
   * Any unexpected or incomplete value remains conspicuous.
   * formatDateSort() preserves unknown 00 components.
   */
  console.warn(
    "Unexpected or incomplete appearance date; " +
    "using raw date_sort.",
    {
      entry: appearance.entryTitle,
      medium: appearance.medium,
      periodDisplay: appearance.periodDisplay,
      dateSort: appearance.dateSort
    }
  );

  return formatDateSort(appearance.dateSort);
}

function formatDateSort(dateSort) {
  const rawDate = String(dateSort).padStart(8, "0");

  return (
    `${rawDate.slice(0, 4)}-` +
    `${rawDate.slice(4, 6)}-` +
    rawDate.slice(6, 8)
  );
}


function sortEnhancedTable(
  table,
  columns,
  columnIndex,
  direction
) {
  const groups = Array.from(
    table.querySelectorAll("tbody.mal-role-group")
  );

  const column = columns[columnIndex];
  const multiplier = direction === "ascending" ? 1 : -1;

  groups.sort((leftGroup, rightGroup) => {
    const leftCell =
      leftGroup.querySelectorAll(".mal-role-row td")[columnIndex];

    const rightCell =
      rightGroup.querySelectorAll(".mal-role-row td")[columnIndex];

    let leftValue = leftCell.dataset.sortValue;
    let rightValue = rightCell.dataset.sortValue;

    if (column.sortType === "number") {
      leftValue = Number(leftValue);
      rightValue = Number(rightValue);

      return (leftValue - rightValue) * multiplier;
    }

    return leftValue.localeCompare(
      rightValue,
      undefined,
      {
        sensitivity: "base",
        numeric: true
      }
    ) * multiplier;
  });

  groups.forEach(group => table.append(group));

  const headers = table.querySelectorAll("thead th");

  headers.forEach(header => {
    header.removeAttribute("aria-sort");
  });

  headers[columnIndex].setAttribute(
    "aria-sort",
    direction
  );
}


function injectMobileRoleList(groupedRoles) {
  const originalHeading = document.querySelector(
    'h2[data-id="roles"]'
  );
  
  const originalRoles = document.querySelector("#roles");
  
  if (!originalHeading || !originalRoles) {
    throw new ParseError(
      "Could not find the mobile Voice Acting Roles section."
    );
  }
  
  document
    .querySelector("#mal-mobile-enhanced-roles")
    ?.remove();

  const container = document.createElement("div");
  container.id = "mal-mobile-enhanced-roles";

  const heading = document.createElement("h2");
  // A sticky element needs an opaque background.
  // Since we want MAL’s actual current theme color,
  // set it from JavaScript rather than guessing.
  const originalHeadingStyle =
    window.getComputedStyle(originalHeading);
  
  heading.style.backgroundColor =
    originalHeadingStyle.backgroundColor;
  
  heading.style.color =
    originalHeadingStyle.color;
  // If MAL’s heading background is transparent, use page background instead:
  if (
    originalHeadingStyle.backgroundColor ===
    "rgba(0, 0, 0, 0)"
  ) {
    heading.style.backgroundColor =
      window.getComputedStyle(document.body)
        .backgroundColor;
  }

  heading.className =
    "header3 btn-toggle-detail pt16 pb16 " +
    "mal-mobile-enhanced-header open";
  heading.textContent = "Voice Acting Roles (enhanced)";
  heading.tabIndex = 0;
  heading.setAttribute("role", "button");
  heading.setAttribute("aria-expanded", "true");
  
  const content = document.createElement("div");
  content.className = "mal-mobile-enhanced-content";
  
  const summary = document.createElement("p");
  summary.className = "mal-mobile-summary";
  summary.textContent =
    `${groupedRoles.length} distinct roles`;
  
  const roleList = document.createElement("div");
  roleList.className = "mal-mobile-role-list";

  for (const role of groupedRoles) {
    roleList.append(
      renderMobileRoleCard(role)
    );
  }

  content.append(summary, roleList);
  container.append(heading, content);
  
  originalHeading.parentNode.insertBefore(
    container,
    originalHeading
  );
  
  const stickySentinel = document.createElement("div");
  stickySentinel.className = "mal-mobile-sticky-sentinel";
  
  container.before(stickySentinel);
  
  const siteHeader = document.querySelector("#header");
  
  function updateEnhancedHeaderPosition() {
    const siteHeaderHeight = siteHeader
      ? siteHeader.getBoundingClientRect().height
      : 0;
  
    const sentinelTop =
      stickySentinel.getBoundingClientRect().top;
  
    const originalHeadingTop =
      originalHeading.getBoundingClientRect().top;
    
    const shouldStick =
      !content.hidden &&
      sentinelTop <= siteHeaderHeight &&
      originalHeadingTop > siteHeaderHeight;

  
    heading.classList.toggle(
      "is-stuck",
      shouldStick
    );
  
    if (shouldStick) {
      heading.style.top = `${siteHeaderHeight}px`;
      stickySentinel.style.height =
        `${heading.getBoundingClientRect().height}px`;
    } else {
      heading.style.top = "";
      stickySentinel.style.height = "0";
    }
  }

window.addEventListener(
  "scroll",
  updateEnhancedHeaderPosition,
  { passive: true }
);

window.addEventListener(
  "resize",
  updateEnhancedHeaderPosition
);

updateEnhancedHeaderPosition();
  
  function toggleEnhancedRoles() {
    const isExpanded =
      heading.getAttribute("aria-expanded") === "true";
  
    content.hidden = isExpanded;
  
    heading.setAttribute(
      "aria-expanded",
      String(!isExpanded)
    );
  
    heading.classList.toggle("open", !isExpanded);
	updateEnhancedHeaderPosition();
  }
  
  heading.addEventListener(
    "click",
    toggleEnhancedRoles
  );
  
  heading.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggleEnhancedRoles();
    }
  });
  
  originalRoles.hidden = true;
}

function renderMobileRoleCard(role) {
  const card = document.createElement("section");
  card.className = "mal-mobile-role-card";

  const header = document.createElement("div");
  header.className = "mal-mobile-role-header";

  const portraitLink = document.createElement("a");
  portraitLink.href = role.characterUrl;

  const portrait = document.createElement("img");
  portrait.className = "mal-mobile-character-portrait";
  portrait.src = role.characterImageUrl;
  portrait.alt = "";
  portrait.loading = "lazy";

  portraitLink.append(portrait);

  const information = document.createElement("div");
  information.className = "mal-mobile-role-information";

  const characterLink = document.createElement("a");
  characterLink.className = "mal-mobile-character-name";
  characterLink.href = role.characterUrl;
  characterLink.textContent = role.characterName;

  const metadata = document.createElement("div");
  metadata.className = "mal-mobile-role-metadata";

  const appearanceCount = role.appearances.length;
  const appearanceLabel =
    appearanceCount === 1
      ? "appearance"
      : "appearances";

  metadata.textContent =
    `${role.favorites.toLocaleString()} favorites · ` +
    `${appearanceCount} ${appearanceLabel}`;

  const franchise = document.createElement("div");
  franchise.className = "mal-mobile-franchise";
  franchise.textContent = role.franchise;

  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "mal-mobile-entries-toggle";
  toggle.textContent = "Show entries";
  toggle.setAttribute("aria-expanded", "false");

  information.append(
    characterLink,
    franchise,
    metadata,
    toggle
  );

  header.append(portraitLink, information);

  const entries = document.createElement("div");
  entries.className = "mal-mobile-entry-list";
  entries.hidden = true;

  for (const appearance of role.appearances) {
    entries.append(
      renderMobileAppearance(appearance)
    );
  }

  toggle.addEventListener("click", () => {
    const isExpanded =
      toggle.getAttribute("aria-expanded") === "true";

    entries.hidden = isExpanded;

    toggle.setAttribute(
      "aria-expanded",
      String(!isExpanded)
    );

    toggle.textContent = isExpanded
      ? "Show entries"
      : "Hide entries";
  });

  card.append(header, entries);

  return card;
}

function renderMobileAppearance(appearance) {
  const line = document.createElement("div");
  line.className = "mal-mobile-entry";

  const link = document.createElement("a");
  link.href = appearance.entryUrl;
  link.textContent = appearance.entryTitle;

  line.append(link);

  return line;
}


// Main init block
try {
  const isMobileLayout = Boolean(
    document.querySelector(
      '#roles .va-slider-container .va-slider-items'
    )
  );
  
  if (isMobileLayout) {
    const parsedRows = parseMobileRoles();
    const groupedRoles = groupMobileRoles(parsedRows);

    injectMobileRoleList(groupedRoles);

    console.log(
      `MAL People Page Enhancer injected ` +
      `${groupedRoles.length} grouped mobile roles from ` +
      `${parsedRows.length} appearances.`
    );
  } else {
    const parsedRows = parseRoles();
    const groupedRoles = groupRoles(parsedRows);

    injectEnhancedTable(groupedRoles, parsedRows);
	
    console.log(
      `MAL People Page Enhancer injected ` +
      `${groupedRoles.length} grouped desktop roles from ` +
      `${parsedRows.length} appearances.`
    );
  }
  
} catch (error) {
  console.error(
    "MAL People Page Enhancer failed:",
    error
  );
}