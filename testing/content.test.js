"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const sourcePath = path.resolve(
  __dirname,
  "..",
  "sources",
  "content.js"
);

const context = {
  console: {
    log() {},
    warn() {},
    error() {}
  },
  document: {
    baseURI: "https://myanimelist.net/people/1/Test",
    querySelector() {
      return null;
    },
    querySelectorAll() {
      return [];
    },
    createElement(tagName) {
      return {
        tagName: tagName.toUpperCase(),
        children: [],
        replaceChildren(...nodes) {
          this.children = nodes;
        }
      };
    }
  },
  requestAnimationFrame() {},
  URL
};

vm.createContext(context);
new vm.Script(
  fs.readFileSync(sourcePath, "utf8"),
  { filename: sourcePath }
).runInContext(context);

const api = vm.runInContext(
  `({
    LONG_RUNNING_SUPPORTING_START_IDS,
    extractMalAnimeId,
    classifyCharacter,
    filterCareerStartAppearances,
    formatRoleSummaryText,
    detectCareerGaps,
    computeCareerMilestones,
    buildCareerSummaryLines,
    renderCareerSummary,
    getComparableDateSort,
    PEOPLE_WATCH_STATUS_OPTIONS,
    extractWatchStatusFromClassName,
    extractListBadge,
    buildListBadgeUrl,
    getActiveWatchStatuses,
    isMyListFilterActive,
    appearanceMatchesMyListStatus
  })`,
  context
);

function appearance({
  id = 999999,
  dateSort,
  roleType = "Supporting",
  medium = "Movie",
  sourceOrder = 0
}) {
  return {
    entryTitle: `Entry ${id}`,
    entryUrl: `https://myanimelist.net/anime/${id}/Entry`,
    medium,
    periodDisplay: "",
    roleType,
    dateSort,
    sourceOrder
  };
}

function roleAppearances(specs) {
  return specs.map(([roleType, year], index) =>
    appearance({
      id: 700000 + index,
      dateSort: year * 10000 + 101,
      roleType,
      sourceOrder: index
    })
  );
}

function lineText(line) {
  return line.map(part => part.text).join("");
}

function summaryTexts(milestones) {
  return Array.from(
    api.buildCareerSummaryLines(milestones),
    lineText
  );
}

test("the hardcoded set contains the 82 TV and 9 non-TV checked entries", () => {
  assert.equal(api.LONG_RUNNING_SUPPORTING_START_IDS.size, 91);
  for (const id of [
    20, 21, 235, 2406, 56566,
    820, 35686, 37885, 41409, 41880, 42267, 43626, 44042, 54437
  ]) {
    assert.equal(api.LONG_RUNNING_SUPPORTING_START_IDS.has(id), true);
  }
  for (const id of [999999, 9947, 41884, 35300, 36064, 42163]) {
    assert.equal(api.LONG_RUNNING_SUPPORTING_START_IDS.has(id), false);
  }
});

test("role summary line includes total appearances, distinct roles, and classifications", () => {
  const parsedRows = Array.from({ length: 20 }, () => ({}));
  const groupedRoles = [
    { classification: "Main" },
    { classification: "Main" },
    { classification: "Mixed" },
    { classification: "Supporting" },
    { classification: "Supporting" },
    { classification: "Supporting" }
  ];

  assert.equal(
    api.formatRoleSummaryText(groupedRoles, parsedRows),
    "20 appearances, in 6 distinct roles → 2 Main / 1 Mixed / " +
    "3 Supporting (33% Main)"
  );
  assert.equal(
    api.formatRoleSummaryText(
      [{ classification: "Main" }],
      [{}]
    ),
    "1 appearance, in 1 distinct role → 1 Main / 0 Mixed / " +
    "0 Supporting (100% Main)"
  );
});

test("classifies uniform, noisy, tied, and undated role histories", () => {
  assert.equal(
    api.classifyCharacter(roleAppearances([
      ["Main", 2010],
      ["Main", 2012],
      ["Main", 2015]
    ])),
    "Main"
  );
  assert.equal(
    api.classifyCharacter(roleAppearances([
      ["Supporting", 2010],
      ["Supporting", 2012],
      ["Supporting", 2015]
    ])),
    "Supporting"
  );
  assert.equal(
    api.classifyCharacter(roleAppearances([
      ["Supporting", 2010],
      ["Main", 2012],
      ["Main", 2015]
    ])),
    "Main"
  );
  assert.equal(
    api.classifyCharacter(roleAppearances([
      ["Main", 2010],
      ["Supporting", 2012],
      ["Supporting", 2015]
    ])),
    "Supporting"
  );
  assert.equal(
    api.classifyCharacter(roleAppearances([
      ["Main", 2010],
      ["Supporting", 2012]
    ])),
    "Mixed"
  );

  const undated = (roleType, count) =>
    Array.from({ length: count }, (_, index) => ({
      ...appearance({ id: 800000 + index, roleType }),
      dateSort: 0
    }));

  assert.equal(
    api.classifyCharacter([
      ...undated("Main", 5),
      ...undated("Supporting", 2)
    ]),
    "Main"
  );
  assert.equal(
    api.classifyCharacter([
      ...undated("Main", 10),
      ...undated("Supporting", 10)
    ]),
    "Mixed"
  );
});

test("keeps a main-series protagonist Main despite spin-off cameos", () => {
  const fewCameos = roleAppearances([
    ["Main", 2000],
    ["Main", 2002],
    ["Main", 2004],
    ["Main", 2006],
    ["Main", 2008],
    ["Main", 2010],
    ["Supporting", 2020],
    ["Supporting", 2021]
  ]);
  assert.equal(api.classifyCharacter(fewCameos), "Main");

  const withinNoiseShare = roleAppearances([
    ...Array.from({ length: 10 }, (_, index) => [
      "Main",
      2000 + index
    ]),
    ["Supporting", 2020],
    ["Supporting", 2021],
    ["Supporting", 2022]
  ]);
  assert.equal(api.classifyCharacter(withinNoiseShare), "Main");
});

test("classifies starting-Main roles with a substantial Supporting chapter as Mixed", () => {
  const substantialChapter = roleAppearances([
    ...Array.from({ length: 10 }, (_, index) => [
      "Main",
      2000 + index
    ]),
    ["Supporting", 2020],
    ["Supporting", 2021],
    ["Supporting", 2022],
    ["Supporting", 2023]
  ]);
  assert.equal(
    api.classifyCharacter(substantialChapter),
    "Mixed"
  );

  const reversedBalance = roleAppearances([
    ...Array.from({ length: 10 }, (_, index) => [
      "Main",
      2000 + index
    ]),
    ...Array.from({ length: 8 }, (_, index) => [
      "Supporting",
      2015 + index
    ])
  ]);
  assert.equal(
    api.classifyCharacter(reversedBalance),
    "Mixed"
  );
});

test("promotes roles with a sustained later Main chapter after Supporting credits", () => {
  const promoted = roleAppearances([
    ...Array.from({ length: 20 }, (_, index) => [
      "Supporting",
      1999 + index
    ]),
    ["Main", 2020],
    ["Main", 2021],
    ["Main", 2022],
    ["Main", 2023]
  ]);
  assert.equal(api.classifyCharacter(promoted), "Main");

  const promotedWithLaterCameos = roleAppearances([
    ...Array.from({ length: 20 }, (_, index) => [
      "Supporting",
      1999 + index
    ]),
    ["Main", 2020],
    ["Main", 2021],
    ["Main", 2022],
    ["Main", 2023],
    ["Main", 2024],
    ["Supporting", 2025],
    ["Supporting", 2026],
    ["Supporting", 2027],
    ["Supporting", 2028],
    ["Supporting", 2029]
  ]);
  assert.equal(
    api.classifyCharacter(promotedWithLaterCameos),
    "Main"
  );
});

test("does not promote on a short or isolated later Main run", () => {
  const shortSpinOff = roleAppearances([
    ...Array.from({ length: 20 }, (_, index) => [
      "Supporting",
      1999 + index
    ]),
    ["Main", 2020],
    ["Main", 2021],
    ["Main", 2022]
  ]);
  assert.equal(api.classifyCharacter(shortSpinOff), "Supporting");

  const singleMain = roleAppearances([
    ...Array.from({ length: 20 }, (_, index) => [
      "Supporting",
      1999 + index
    ]),
    ["Main", 2025]
  ]);
  assert.equal(api.classifyCharacter(singleMain), "Supporting");

  const smallMainShare = roleAppearances([
    ...Array.from({ length: 20 }, (_, index) => [
      "Supporting",
      1999 + index
    ]),
    ["Main", 2020],
    ["Main", 2021],
    ["Main", 2022],
    ["Supporting", 2023],
    ["Supporting", 2024],
    ["Supporting", 2025],
    ["Supporting", 2026],
    ["Supporting", 2027],
    ["Supporting", 2028]
  ]);
  assert.equal(
    api.classifyCharacter(smallMainShare),
    "Supporting"
  );
});

test("extracts anime IDs only from MAL anime URLs", () => {
  assert.equal(
    api.extractMalAnimeId("https://myanimelist.net/anime/21/One_Piece"),
    21
  );
  assert.equal(
    api.extractMalAnimeId("https://myanimelist.net/anime/235?foo=bar"),
    235
  );
  assert.equal(
    api.extractMalAnimeId("https://myanimelist.net/anime/56566/"),
    56566
  );
  assert.equal(
    api.extractMalAnimeId("https://myanimelist.net/manga/21/One_Piece"),
    null
  );
  assert.equal(api.extractMalAnimeId("https://example.com/anime/21"), 21);
  assert.equal(api.extractMalAnimeId(undefined), null);
});

test("filters a leading cluster of hardcoded Supporting credits", () => {
  const rows = [
    appearance({ id: 21, dateSort: 19991020, roleType: "Supporting" }),
    appearance({ id: 20, dateSort: 20021003, roleType: "Supporting" }),
    appearance({ id: 2406, dateSort: 20041005, roleType: "Supporting" }),
    appearance({ id: 999999, dateSort: 20200401, roleType: "Supporting" })
  ];

  const result = api.filterCareerStartAppearances(rows);

  assert.equal(result.skippedCount, 3);
  assert.deepEqual(result.reliableRows, [rows[3]]);
  assert.equal(rows.length, 4);
});

test("only a leading prefix is filtered", () => {
  const rows = [
    appearance({ id: 999999, dateSort: 20000101, roleType: "Supporting" }),
    appearance({ id: 21, dateSort: 19991020, roleType: "Supporting" }),
    appearance({ id: 20, dateSort: 20021003, roleType: "Supporting" })
  ];

  const result = api.filterCareerStartAppearances(rows);

  assert.equal(result.skippedCount, 0);
  assert.deepEqual(result.reliableRows, rows);
});

test("hardcoded Main roles and non-hardcoded Supporting roles are not skipped", () => {
  const hardcodedMain = appearance({
    id: 21,
    dateSort: 19991020,
    roleType: "Main"
  });
  const otherSupporting = appearance({
    id: 999999,
    dateSort: 20000101,
    roleType: "Supporting"
  });

  assert.equal(
    api.filterCareerStartAppearances([hardcodedMain]).skippedCount,
    0
  );
  assert.equal(
    api.filterCareerStartAppearances([otherSupporting]).skippedCount,
    0
  );
  assert.equal(
    api.filterCareerStartAppearances([
      hardcodedMain,
      otherSupporting
    ]).skippedCount,
    0
  );
});

test("career-start filtering uses entry-level roleType even for roles classified as Main", () => {
  const earlySupporting = appearance({
    id: 21,
    dateSort: 19991020,
    roleType: "Supporting"
  });
  const firstMain = appearance({
    id: 888888,
    dateSort: 20150401,
    roleType: "Main"
  });
  const laterMain = appearance({
    id: 888889,
    dateSort: 20200401,
    roleType: "Main"
  });

  const chronologicalRows = [
    earlySupporting,
    firstMain,
    laterMain
  ];

  assert.equal(api.classifyCharacter(chronologicalRows), "Main");

  const filtered = api.filterCareerStartAppearances(
    chronologicalRows
  );
  assert.equal(filtered.skippedCount, 1);
  assert.deepEqual(filtered.reliableRows, [
    firstMain,
    laterMain
  ]);

  const milestones = api.computeCareerMilestones([
    laterMain,
    earlySupporting,
    firstMain
  ]);
  assert.equal(milestones.skippedEarlySupportingCount, 1);
  assert.equal(milestones.careerStartUncertain, false);
  assert.equal(milestones.firstRole, firstMain);
  assert.equal(milestones.firstMainRole, firstMain);
});

test("filtering handles missing role types defensively", () => {
  const row = appearance({ id: 21, dateSort: 19991020 });
  delete row.roleType;

  assert.equal(
    api.filterCareerStartAppearances([row]).skippedCount,
    0
  );
});

test("computeCareerMilestones recalculates from the first reliable role", () => {
  const earlyOnePiece = appearance({
    id: 21,
    dateSort: 19991020,
    roleType: "Supporting"
  });
  const earlyNaruto = appearance({
    id: 20,
    dateSort: 20021003,
    roleType: "Supporting"
  });
  const reliable = appearance({
    id: 999999,
    dateSort: 20110401,
    roleType: "Supporting"
  });
  const firstMain = appearance({
    id: 888888,
    dateSort: 20120401,
    roleType: "Main"
  });

  const milestones = api.computeCareerMilestones([
    firstMain,
    earlyNaruto,
    reliable,
    earlyOnePiece
  ]);

  assert.equal(milestones.skippedEarlySupportingCount, 2);
  assert.equal(milestones.careerStartUncertain, false);
  assert.equal(milestones.firstRole, reliable);
  assert.equal(milestones.firstMainRole, firstMain);
  assert.equal(milestones.lastRole, firstMain);
  assert.equal(milestones.timeToFirstMain, "1 year");
  assert.equal(milestones.careerDuration, "1 year");
  assert.equal(milestones.ongoing, false);
  assert.equal(milestones.careerGaps.length, 0);
});

test("computeCareerMilestones keeps an earlier hardcoded Main as the start", () => {
  const main = appearance({
    id: 21,
    dateSort: 19991020,
    roleType: "Main"
  });
  const laterSupporting = appearance({
    id: 20,
    dateSort: 20021003,
    roleType: "Supporting"
  });

  const milestones = api.computeCareerMilestones([laterSupporting, main]);

  assert.equal(milestones.firstRole, main);
  assert.equal(milestones.firstMainRole, main);
  assert.equal(milestones.skippedEarlySupportingCount, 0);
  assert.equal(milestones.careerStartUncertain, false);
  assert.equal(milestones.timeToFirstMain, "0 months");
});

test("computeCareerMilestones marks all-skipped dated credits uncertain without throwing", () => {
  const onePiece = appearance({
    id: 21,
    dateSort: 19991020,
    roleType: "Supporting"
  });
  const naruto = appearance({
    id: 20,
    dateSort: 20021003,
    roleType: "Supporting"
  });

  const milestones = api.computeCareerMilestones([naruto, onePiece]);

  assert.equal(milestones.firstRole, onePiece);
  assert.equal(milestones.lastRole, naruto);
  assert.equal(milestones.firstMainRole, null);
  assert.equal(milestones.timeToFirstMain, null);
  assert.equal(milestones.skippedEarlySupportingCount, 2);
  assert.equal(milestones.careerStartUncertain, true);
  assert.equal(milestones.careerDuration, "3 years");
  assert.equal(milestones.careerGaps.length, 0);
});

test("undated rows stay excluded before filtering", () => {
  const undated = appearance({
    id: 21,
    dateSort: 0,
    roleType: "Supporting"
  });
  const reliable = appearance({
    id: 999999,
    dateSort: 20100401,
    roleType: "Main"
  });

  const milestones = api.computeCareerMilestones([undated, reliable]);

  assert.equal(milestones.firstRole, reliable);
  assert.equal(milestones.firstMainRole, reliable);
  assert.equal(milestones.skippedEarlySupportingCount, 0);
});

test("detectCareerGaps ignores exactly 12 months and flags longer gaps", () => {
  const exactlyOneYear = [
    appearance({ dateSort: 20120415 }),
    appearance({ dateSort: 20130415 })
  ];
  const thirteenMonths = [
    appearance({ dateSort: 20120415 }),
    appearance({ dateSort: 20130515 })
  ];

  assert.equal(api.detectCareerGaps(exactlyOneYear).length, 0);

  const gaps = api.detectCareerGaps(thirteenMonths);
  assert.equal(gaps.length, 1);
  assert.equal(gaps[0].gapMonths, 13);
  assert.equal(gaps[0].previousAppearance, thirteenMonths[0]);
  assert.equal(gaps[0].nextAppearance, thirteenMonths[1]);
});

test("detectCareerGaps returns no anomalies for fewer than two roles", () => {
  assert.equal(api.detectCareerGaps([]).length, 0);
  assert.equal(
    api.detectCareerGaps([
      appearance({ dateSort: 20120415 })
    ]).length,
    0
  );
});

test("detectCareerGaps reports each gap and uses comparable incomplete dates", () => {
  const rows = [
    appearance({ dateSort: 20000100 }),
    appearance({ dateSort: 20020100 }),
    appearance({ dateSort: 20030100 }),
    appearance({ dateSort: 20050400 })
  ];

  const gaps = api.detectCareerGaps(rows);

  assert.deepEqual(Array.from(gaps, gap => gap.gapMonths), [24, 27]);
});

test("gaps are computed only after leading Supporting credits are filtered", () => {
  const milestones = api.computeCareerMilestones([
    appearance({ id: 21, dateSort: 19991020, roleType: "Supporting" }),
    appearance({ id: 999998, dateSort: 20050401, roleType: "Supporting" }),
    appearance({ id: 999999, dateSort: 20070401, roleType: "Supporting" })
  ]);

  assert.equal(milestones.skippedEarlySupportingCount, 1);
  assert.equal(milestones.careerGaps.length, 1);
  assert.equal(milestones.careerGaps[0].gapMonths, 24);
  assert.equal(milestones.careerGaps[0].previousAppearance.entryUrl.includes("999998"), true);
});

test("summary lines stay unchanged without skips or anomalies", () => {
  const lines = summaryTexts({
    firstRole: appearance({ dateSort: 20120401 }),
    firstMainRole: null,
    lastRole: appearance({ dateSort: 20140401 }),
    timeToFirstMain: null,
    careerDuration: "2 years",
    ongoing: false,
    skippedEarlySupportingCount: 0,
    careerStartUncertain: false,
    careerGaps: []
  });

  assert.deepEqual(lines, [
    "Career: Apr 2012 to Apr 2014 (2 years)",
    "First Main role: none"
  ]);
});

test("summary lines include an explanatory marker after a filtered career start", () => {
  const firstRole = appearance({ dateSort: 20120401 });
  const lastRole = appearance({ dateSort: 20140401 });
  const lines = api.buildCareerSummaryLines({
    firstRole,
    firstMainRole: firstRole,
    lastRole,
    timeToFirstMain: "0 months",
    careerDuration: "2 years",
    ongoing: false,
    skippedEarlySupportingCount: 1,
    careerStartUncertain: false,
    careerGaps: []
  });

  assert.equal(
    lineText(lines[0]),
    "Career: Apr 2012* to Apr 2014 (2 years)"
  );
  assert.equal(lines[0][1].text, "*");
  assert.match(lines[0][1].title, /excludes 1 earlier Supporting credit/);
  assert.equal(lineText(lines[1]), "First Main role: Apr 2012 after 0 months");
});

test("summary lines explain an uncertain start when all dated roles are skipped", () => {
  const lines = api.buildCareerSummaryLines({
    firstRole: appearance({ dateSort: 19991020 }),
    firstMainRole: null,
    lastRole: appearance({ dateSort: 20021003 }),
    timeToFirstMain: null,
    careerDuration: "2 years",
    ongoing: false,
    skippedEarlySupportingCount: 2,
    careerStartUncertain: true,
    careerGaps: []
  });

  assert.equal(
    lineText(lines[0]),
    "Career: Oct 1999* to Oct 2002 (2 years)"
  );
  assert.match(lines[0][1].title, /Career start uncertain/);
  assert.match(lines[0][1].title, /all 2 dated credits/);
});

test("summary lines add one anomaly line with the longest gap", () => {
  const previous = appearance({ dateSort: 20120401 });
  const next = appearance({ dateSort: 20140401 });
  const lines = summaryTexts({
    firstRole: previous,
    firstMainRole: null,
    lastRole: next,
    timeToFirstMain: null,
    careerDuration: "2 years",
    ongoing: false,
    skippedEarlySupportingCount: 0,
    careerStartUncertain: false,
    careerGaps: [{
      previousAppearance: previous,
      nextAppearance: next,
      gapMonths: 24
    }]
  });

  assert.equal(lines.length, 3);
  assert.equal(
    lines[2],
    "Anomaly: 24-month gap between Apr 2012 and Apr 2014"
  );
});

test("summary lines list multiple anomalies chronologically with longest marked", () => {
  const a = appearance({ dateSort: 20120401 });
  const b = appearance({ dateSort: 20140401 });
  const c = appearance({ dateSort: 20160401 });
  const lines = summaryTexts({
    firstRole: a,
    firstMainRole: null,
    lastRole: c,
    timeToFirstMain: null,
    careerDuration: "4 years",
    ongoing: false,
    skippedEarlySupportingCount: 0,
    careerStartUncertain: false,
    careerGaps: [
      {
        previousAppearance: b,
        nextAppearance: c,
        gapMonths: 13
      },
      {
        previousAppearance: a,
        nextAppearance: b,
        gapMonths: 24
      }
    ]
  });

  assert.deepEqual(lines.slice(2), [
    "Anomalies: 2 gaps over 1 year between consecutive roles",
    "• 24-month gap between Apr 2012 and Apr 2014 (longest)",
    "• 13-month gap between Apr 2014 and Apr 2016"
  ]);
});

test("summary lines flag a CM/PV start followed by a gap over 1 year", () => {
  for (const medium of ["CM", "PV"]) {
    const previous = appearance({
      dateSort: 20120401,
      medium
    });
    const next = appearance({ dateSort: 20140401 });
    const lines = summaryTexts({
      firstRole: previous,
      firstMainRole: null,
      lastRole: next,
      timeToFirstMain: null,
      careerDuration: "2 years",
      ongoing: false,
      skippedEarlySupportingCount: 0,
      careerStartUncertain: false,
      careerGaps: [{
        previousAppearance: previous,
        nextAppearance: next,
        gapMonths: 24
      }]
    });

    assert.equal(lines.length, 4);
    assert.equal(
      lines[2],
      "Anomaly: 24-month gap between Apr 2012 and Apr 2014"
    );
    assert.equal(
      lines[3],
      "Note: career start date is uncertain: the starting " +
      "role is a CM/PV followed by a gap over 1 year."
    );
  }
});

test("summary lines omit the CM/PV start note without a start gap", () => {
  const firstRole = appearance({
    dateSort: 20120401,
    medium: "CM"
  });
  const secondRole = appearance({ dateSort: 20130401 });
  const thirdRole = appearance({ dateSort: 20160401 });
  const noGapLines = summaryTexts({
    firstRole,
    firstMainRole: null,
    lastRole: secondRole,
    timeToFirstMain: null,
    careerDuration: "1 year",
    ongoing: false,
    skippedEarlySupportingCount: 0,
    careerStartUncertain: false,
    careerGaps: []
  });
  const laterGapLines = summaryTexts({
    firstRole,
    firstMainRole: null,
    lastRole: thirdRole,
    timeToFirstMain: null,
    careerDuration: "4 years",
    ongoing: false,
    skippedEarlySupportingCount: 0,
    careerStartUncertain: false,
    careerGaps: [{
      previousAppearance: secondRole,
      nextAppearance: thirdRole,
      gapMonths: 36
    }]
  });
  const nonSpecialMediumLines = summaryTexts({
    firstRole: appearance({
      dateSort: 20120401,
      medium: "TV"
    }),
    firstMainRole: null,
    lastRole: appearance({ dateSort: 20140401 }),
    timeToFirstMain: null,
    careerDuration: "2 years",
    ongoing: false,
    skippedEarlySupportingCount: 0,
    careerStartUncertain: false,
    careerGaps: [{
      previousAppearance: firstRole,
      nextAppearance: secondRole,
      gapMonths: 24
    }]
  });

  assert.equal(noGapLines.length, 2);
  assert.equal(laterGapLines.length, 3);
  assert.doesNotMatch(laterGapLines.join("\n"), /career start date is uncertain/);
  assert.equal(nonSpecialMediumLines.length, 3);
  assert.doesNotMatch(
    nonSpecialMediumLines.join("\n"),
    /career start date is uncertain/
  );
});

test("renderCareerSummary inserts line breaks and a titled marker span", () => {
  const element = {
    children: [],
    replaceChildren(...nodes) {
      this.children = nodes;
    }
  };
  const firstRole = appearance({ dateSort: 20120401 });
  const lastRole = appearance({ dateSort: 20140401 });

  api.renderCareerSummary(element, {
    firstRole,
    firstMainRole: null,
    lastRole,
    timeToFirstMain: null,
    careerDuration: "2 years",
    ongoing: false,
    skippedEarlySupportingCount: 1,
    careerStartUncertain: false,
    careerGaps: [{
      previousAppearance: firstRole,
      nextAppearance: lastRole,
      gapMonths: 24
    }]
  });

  assert.equal(element.children[0], "Career: Apr 2012");
  assert.equal(element.children[1].tagName, "SPAN");
  assert.equal(element.children[1].textContent, "*");
  assert.match(element.children[1].title, /excludes 1 earlier Supporting credit/);
  assert.equal(element.children[2], " to Apr 2014 (2 years)");
  assert.equal(element.children[3].tagName, "BR");
  assert.equal(element.children[4], "First Main role: none");
  assert.equal(element.children[5].tagName, "BR");
  assert.equal(
    element.children[6],
    "Anomaly: 24-month gap between Apr 2012 and Apr 2014"
  );
});

test("existing chronological date interpretation is unchanged", () => {
  assert.equal(api.getComparableDateSort(20120415), 20120415);
  assert.equal(
    api.getComparableDateSort(20120400, new Date(2026, 0, 1)),
    20120401
  );
  assert.equal(
    api.getComparableDateSort(20301200, new Date(2026, 0, 1)),
    20301231
  );
  assert.equal(api.getComparableDateSort(0), null);
});


test("extracts MAL watch status from original row classes", () => {
  assert.equal(
    api.extractWatchStatusFromClassName(
      "js-people-character js-anime-watch-status-people-va-inmylist"
    ),
    "people-va-inmylist"
  );
  assert.equal(
    api.extractWatchStatusFromClassName(
      "js-anime-watch-status-people-va-plantowatch js-people-character"
    ),
    "people-va-plantowatch"
  );
  assert.equal(
    api.extractWatchStatusFromClassName(
      "js-anime-watch-status-people-va-notinmylist"
    ),
    "people-va-notinmylist"
  );
  assert.equal(api.extractWatchStatusFromClassName("js-people-character"), null);
  assert.equal(api.extractWatchStatusFromClassName(""), null);
  assert.equal(api.extractWatchStatusFromClassName(null), null);
});

test("maps selected My List option IDs to active watch statuses", () => {
  const allIds = [
    "All",
    ...api.PEOPLE_WATCH_STATUS_OPTIONS.map(option => option.id)
  ];

  const allActive = api.getActiveWatchStatuses(allIds);
  assert.equal(allActive.size, 3);
  assert.equal(api.isMyListFilterActive(allActive), false);

  const partial = api.getActiveWatchStatuses([
    "All",
    "people-va-plantowatch",
    "unknown-option"
  ]);
  assert.deepEqual(
    Array.from(partial).sort(),
    ["people-va-plantowatch"]
  );
  assert.equal(api.isMyListFilterActive(partial), true);

  const none = api.getActiveWatchStatuses(["All"]);
  assert.equal(none.size, 0);
  assert.equal(api.isMyListFilterActive(none), true);
});

test("matches appearances against active My List statuses", () => {
  const active = new Set(["people-va-inmylist"]);
  assert.equal(
    api.appearanceMatchesMyListStatus("people-va-inmylist", active),
    true
  );
  assert.equal(
    api.appearanceMatchesMyListStatus("people-va-plantowatch", active),
    false
  );
  assert.equal(
    api.appearanceMatchesMyListStatus(null, active),
    true
  );
  assert.equal(
    api.appearanceMatchesMyListStatus("people-va-notinmylist", new Set()),
    false
  );
});


test("extracts native badge formatting classes without lightbox behavior", () => {
  const completedBadge = api.extractListBadge({
    querySelector(selector) {
      return selector === "a.Lightbox_AddEdit"
        ? {
            textContent: "CMPL",
            className:
              "Lightbox_AddEdit button_edit ga-click completed"
          }
        : null;
    }
  });
  assert.equal(completedBadge.label, "CMPL");
  assert.equal(completedBadge.kind, "edit");
  assert.deepEqual(
    Array.from(completedBadge.classes),
    ["button_edit", "completed"]
  );

  const addBadge = api.extractListBadge({
    querySelector(selector) {
      return selector === "a.Lightbox_AddEdit"
        ? {
            textContent: "add",
            className:
              "Lightbox_AddEdit button_add ga-click addtolist"
          }
        : null;
    }
  });
  assert.equal(addBadge.label, "add");
  assert.equal(addBadge.kind, "add");
  assert.deepEqual(
    Array.from(addBadge.classes),
    ["button_add"]
  );

  assert.equal(
    api.extractListBadge({
      querySelector() {
        return null;
      }
    }),
    null
  );
});


test("builds original MAL list URLs for appearance badges", () => {
  const entryUrl =
    "https://myanimelist.net/anime/63129/Example_Title";

  assert.equal(
    api.buildListBadgeUrl(entryUrl, "add"),
    "https://myanimelist.net/ownlist/anime/add" +
    "?selected_series_id=63129" +
    "&hideLayout=1&click_type=list-add-people-characters"
  );
  assert.equal(
    api.buildListBadgeUrl(entryUrl, "edit"),
    "https://myanimelist.net/ownlist/anime/63129/edit" +
    "?hideLayout=1"
  );
  assert.equal(api.buildListBadgeUrl("not-an-anime-url", "add"), null);
});
