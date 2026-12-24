# Long-running TV inventory report

## Run metadata

| Item | Value |
|---|---|
| Script version | 1.0 |
| Parser version | mal-anime-page-2026-12-23 |
| Snapshot | `2026-27` |
| As-of date | 2026-12-23 |
| Discovery records scanned | 41537 |
| TV records scanned | 10891 |
| Duplicate MAL IDs merged | 0 |
| TV records without MAL ID | 2177 |
| TV records with conflicting MAL IDs | 1 |
| Outside report pool | 6712 |
| Report pool candidates | 2001 |
| Cache hits | 411 |
| Fetched this run | 1590 |
| Malformed cache lines ignored | 0 |

Fetch status counts:

- `not_found`: 1
- `ok`: 2000

Valid MAL TV entries: **1999**

## Policy

- Report pool: TV entries with episodes >= 50, plus ongoing unknown-episode entries started at least 3 years before the as-of date.
- Provisional qualification: episodes >= 150 OR usable broadcast span >= 3 years.
- A single MAL entry counts as non-seasonal; separate sequel seasons have separate MAL IDs and are not merged.
- Partial dates use only `span_max` (earliest possible start to latest possible end), and are used for the span criterion only when no episode count exists at all.

## Threshold tables

### Episode-only counts

| Episode cutoff | Count |
|---:|---:|
| >= 50 | 1991 |
| >= 100 | 510 |
| >= 150 | 231 |
| >= 200 | 167 |
| >= 300 | 99 |
| >= 500 | 42 |

### Span-only counts (usable spans)

| Span cutoff | Count |
|---:|---:|
| >= 2 years | 162 |
| >= 3 years | 91 |
| >= 5 years | 43 |
| >= 10 years | 21 |

### Union counts: episodes >= E OR span >= S

| Episode cutoff | Episodes only | OR span >= 2y | OR span >= 3y | OR span >= 5y | OR span >= 10y |
|---:|---:|---:|---:|---:|---:|
| >= 50 | 1991 | 1997 | 1997 | 1995 | 1992 |
| >= 100 | 510 | 534 | 519 | 515 | 512 |
| >= 150 | 231 | 302 | 247 | 236 | 233 |
| >= 200 | 167 | 268 | 206 | 172 | 169 |
| >= 300 | 99 | 219 | 153 | 111 | 101 |
| >= 500 | 42 | 175 | 106 | 62 | 44 |

### Intersection counts: episodes >= E AND span >= S

| Episode cutoff | AND span >= 2y | AND span >= 3y | AND span >= 5y | AND span >= 10y |
|---:|---:|---:|---:|---:|
| >= 50 | 156 | 85 | 39 | 20 |
| >= 100 | 138 | 82 | 38 | 19 |
| >= 150 | 91 | 75 | 38 | 19 |
| >= 200 | 61 | 52 | 38 | 19 |
| >= 300 | 42 | 37 | 31 | 19 |
| >= 500 | 29 | 27 | 23 | 19 |

## Provisional qualifying entries

**247 entries** satisfy the provisional rule (episodes >= 150 OR usable span >= 3 years).

| MAL ID | Title | Episodes | Status | Aired | Span (years) | Qualified by |
|---:|---|---:|---|---|---|---|
| 2406 | Sazae-san | 2858 (dataset; MAL Unknown) | Currently Airing | Oct 5, 1969 to ? | 57.2 | episodes, span |
| 1960 | Sore Ike! Anpanman | 1738 (dataset; MAL Unknown) | Currently Airing | Oct 3, 1988 to ? | 38.2 | episodes, span |
| 966 | Crayon Shin-chan | 1341 (dataset; MAL Unknown) | Currently Airing | Apr 13, 1992 to ? | 34.7 | episodes, span |
| 1199 | Nintama Rantarou | 2527 (dataset; MAL Unknown) | Currently Airing | Apr 10, 1993 to ? | 33.7 | episodes, span |
| 6149 | Chibi Maruko-chan (1995) | 1536 (dataset; MAL Unknown) | Currently Airing | Jan 8, 1995 to ? | 32.0 | episodes, span |
| 235 | Meitantei Conan | 1205 (dataset; MAL Unknown) | Currently Airing | Jan 8, 1996 to ? | 31.0 | episodes, span |
| 4459 | Ojarumaru | 1768 (dataset; MAL Unknown) | Currently Airing | Oct 5, 1998 to ? | 28.2 | episodes, span |
| 21 | One Piece | 1168 (dataset; MAL Unknown) | Currently Airing | Oct 20, 1999 to ? | 27.2 | episodes, span |
| 2471 | Doraemon (1979) | 1787 | Finished Airing | Apr 2, 1979 to Mar 18, 2005 | 26.0 | episodes, span |
| 54873 | Takoru TV | Unknown | Currently Airing | 2002 to ? | 25.0 (max) | span |
| 8687 | Doraemon (2005) | 837 (dataset; MAL Unknown) | Currently Airing | Apr 22, 2005 to ? | 21.7 | episodes, span |
| 6277 | Manga Nippon Mukashibanashi (1976) | 1471 | Finished Airing | Jan 7, 1976 to Sep 3, 1994 | 18.7 | episodes, span |
| 12393 | Oyako Club | 1818 | Finished Airing | Oct 3, 1994 to Mar 30, 2013 | 18.5 | episodes, span |
| 8336 | Hanakappa | 595 (dataset; MAL Unknown) | Currently Airing | Mar 29, 2010 to ? | 16.7 | episodes, span |
| 18941 | Shimajirou no Wow! | 730 (dataset; MAL Unknown) | Currently Airing | Apr 2, 2012 to ? | 14.7 | episodes, span |
| 9768 | Shima Shima Tora no Shimajirou | 726 | Finished Airing | Dec 13, 1993 to Mar 31, 2008 | 14.3 | episodes, span |
| 30151 | Kamiusagi Rope: Warau Asa ni wa Fukuraitaru tte Maji ssuka!? | 1800 (dataset; MAL Unknown) | Currently Airing | Nov 16, 2012 to ? | 14.1 | episodes, span |
| 38099 | Pakkororin | 1512 | Finished Airing | Mar 28, 2011 to Mar 29, 2025 | 14.0 | episodes, span |
| 32136 | Narara Superboard | 54 | Finished Airing | Aug 21, 1990 to Jan 11, 2002 | 11.4 | span |
| 32353 | Bonobono (TV 2016) | 519 (dataset; MAL Unknown) | Currently Airing | Apr 2, 2016 to ? | 10.7 | episodes, span |
| 1735 | Naruto: Shippuuden | 500 | Finished Airing | Feb 15, 2007 to Mar 23, 2017 | 10.1 | episodes, span |
| 23539 | Gudetama | 1717 | Finished Airing | Mar 31, 2014 to Dec 24, 2023 | 9.7 | episodes, span |
| 9947 | Lan Mao Taoqi 3000 Wen | 3000 | Finished Airing | Oct 8, 1999 to 2008 | 9.2 (max) [not used: eps known] | episodes |
| 3545 | Kochira Katsushikaku Kameari Kouenmae Hashutsujo | 373 | Finished Airing | Jun 16, 1996 to Dec 19, 2004 | 8.5 | episodes, span |
| 37096 | Puzzle & Dragon | 406 | Finished Airing | Apr 2, 2018 to Sep 13, 2026 | 8.4 | episodes, span |
| 6509 | Kiteretsu Daihyakka | 331 | Finished Airing | Mar 27, 1988 to Jun 9, 1996 | 8.2 | episodes, span |
| 38776 | Manul no Yuube | Unknown | Currently Airing | Nov 11, 2018 to ? | 8.1 | span |
| 45246 | Kuaile Xing Mao | 208 | Finished Airing | 2008 to 2015 | 8.0 (max) [not used: eps known] | episodes |
| 43920 | Datou Er Zi He Xiao Tou Baba | 156 | Finished Airing | 1995 to 2002 | 8.0 (max) [not used: eps known] | episodes |
| 13457 | Tomodachi 8-nin | 398 | Finished Airing | Mar 28, 2011 to Jan 5, 2019 | 7.8 | episodes, span |
| 20117 | Kotowaza House | 773 | Finished Airing | Apr 4, 1987 to Sep 28, 1994 | 7.5 | episodes, span |
| 269 | Bleach | 366 | Finished Airing | Oct 5, 2004 to Mar 27, 2012 | 7.5 | episodes, span |
| 3006 | Atashin'chi | 330 | Finished Airing | Apr 19, 2002 to Sep 19, 2009 | 7.4 | episodes, span |
| 516 | Keroro Gunsou | 358 | Finished Airing | Apr 3, 2004 to Apr 4, 2011 | 7.0 | episodes, span |
| 43958 | Haier Xiongdi | 212 | Finished Airing | 1995 to 2001 | 7.0 (max) [not used: eps known] | episodes |
| 54871 | Shin Nippon History | Unknown | Currently Airing | Jan 6, 2020 to ? | 7.0 | span |
| 813 | Dragon Ball Z | 291 | Finished Airing | Apr 26, 1989 to Jan 31, 1996 | 6.8 | episodes, span |
| 4935 | Ikkyuu-san | 296 | Finished Airing | Oct 15, 1975 to Jun 28, 1982 | 6.7 | episodes, span |
| 54667 | Mukashibanashi no Oheya: Tsutaetai Nihon Mukashibanashi | Unknown | Currently Airing | Jun 14, 2020 to ? | 6.5 | span |
| 4936 | Ninja Hattori-kun | 694 | Finished Airing | Sep 28, 1981 to Dec 25, 1987 | 6.2 | episodes, span |
| 45156 | Zhonghua Deyu Gushi | 260 | Finished Airing | 2008 to 2013 | 6.0 (max) [not used: eps known] | episodes |
| 35372 | Otoppe | 265 | Finished Airing | Apr 3, 2017 to Mar 31, 2023 | 6.0 | episodes, span |
| 34566 | Boruto: Naruto Next Generations | 293 | Finished Airing | Apr 5, 2017 to Mar 26, 2023 | 6.0 | episodes, span |
| 10135 | Manga Hajimete Monogatari | 305 | Finished Airing | May 6, 1978 to Mar 31, 1984 | 5.9 | episodes, span |
| 32956 | Aware! Meisaku-kun | 230 | Finished Airing | Apr 8, 2016 to Mar 4, 2022 | 5.9 | episodes, span |
| 508 | Tottoko Hamtarou | 296 | Finished Airing | Jul 7, 2000 to Mar 31, 2006 | 5.7 | episodes, span |
| 527 | Pokemon | 276 | Finished Airing | Apr 1, 1997 to Nov 14, 2002 | 5.6 | episodes, span |
| 8213 | Hokahoka Kazoku | 1428 | Finished Airing | Oct 1, 1976 to Mar 31, 1982 | 5.5 | episodes, span |
| 23349 | Kirin Monoshiri Yakata | 1565 | Finished Airing | Jan 1, 1975 to Dec 31, 1979 | 5.0 | episodes, span |
| 56498 | Obetomo Gakuen | 200 | Finished Airing | Apr 2008 to Mar 2013 | 5.0 (max) [not used: eps known] | episodes |
| 48334 | Chilingchiling Secret Jouju | 182 | Finished Airing | 2014 to 2018 | 5.0 (max) [not used: eps known] | episodes |
| 13163 | Furusato Saisei: Nippon no Mukashibanashi | 258 | Finished Airing | Apr 1, 2012 to Mar 26, 2017 | 5.0 | episodes, span |
| 50418 | Ninjala (TV) | 222 (dataset; MAL Unknown) | Currently Airing | Jan 8, 2022 to ? | 5.0 | episodes, span |
| 2222 | Dr. Slump: Arale-chan | 243 | Finished Airing | Apr 8, 1981 to Feb 19, 1986 | 4.9 | episodes, span |
| 32448 | Kirin Ashita no Calendar | 1306 | Finished Airing | Jan 1, 1980 to Oct 6, 1984 | 4.8 | episodes, span |
| 50250 | Chiikawa | 355 (dataset; MAL Unknown) | Currently Airing | Apr 4, 2022 to ? | 4.7 | episodes, span |
| 35920 | Annyeong Jadoo | 122 | Finished Airing | Jul 18, 2011 to Feb 1, 2016 | 4.5 | span |
| 42295 | Fushigi Dagashiya: Zenitendou | 148 | Finished Airing | Sep 8, 2020 to Mar 14, 2025 | 4.5 | span |
| 34129 | Xia Lan | 156 | Finished Airing | Jan 29, 2012 to Jul 15, 2016 | 4.5 | episodes, span |
| 481 | Yu☆Gi☆Oh! Duel Monsters | 224 | Finished Airing | Apr 18, 2000 to Sep 29, 2004 | 4.5 | episodes, span |
| 1293 | Urusei Yatsura | 195 | Finished Airing | Oct 14, 1981 to Mar 19, 1986 | 4.4 | episodes, span |
| 58604 | Youkoso Ninchishou Sekai e | Unknown | Currently Airing | Aug 14, 2022 to ? | 4.4 | span |
| 20 | Naruto | 220 | Finished Airing | Oct 3, 2002 to Feb 8, 2007 | 4.3 | episodes, span |
| 19157 | Youkai Watch | 214 | Finished Airing | Jan 8, 2014 to Mar 30, 2018 | 4.2 | episodes, span |
| 53408 | I Love Me 2nd Season | Unknown | Currently Airing | Oct 23, 2022 to ? | 4.2 | span |
| 22221 | Monoshiri Daigaku: Ashita no Calendar | 1274 | Finished Airing | Jul 1, 1966 to Aug 2, 1970 | 4.1 | episodes, span |
| 36993 | Chao Zhi Neng Zu Qiu | 52 | Finished Airing | Jun 2, 2010 to Jun 10, 2014 | 4.0 | span |
| 2747 | Tetsuwan Atom | 193 | Finished Airing | Jan 1, 1963 to Dec 31, 1966 | 4.0 | episodes, span |
| 6119 | Cookin' Idol Ai! Mai! Main! | 305 | Finished Airing | Mar 30, 2009 to Mar 22, 2013 | 4.0 | episodes, span |
| 1604 | Katekyou Hitman Reborn! | 203 | Finished Airing | Oct 7, 2006 to Sep 25, 2010 | 4.0 | episodes, span |
| 918 | Gintama | 201 | Finished Airing | Apr 4, 2006 to Mar 25, 2010 | 4.0 | episodes, span |
| 1565 | Pokemon Diamond & Pearl | 191 | Finished Airing | Sep 28, 2006 to Sep 9, 2010 | 4.0 | episodes, span |
| 249 | InuYasha | 167 | Finished Airing | Oct 16, 2000 to Sep 13, 2004 | 3.9 | episodes, span |
| 1564 | Pokemon Advanced Generation | 192 | Finished Airing | Nov 21, 2002 to Sep 14, 2006 | 3.8 | episodes, span |
| 45381 | Tianyan Guilai | 624 | Finished Airing | Apr 16, 2018 to 2021 | 3.7 (max) [not used: eps known] | episodes |
| 20075 | Obocchama-kun | 164 | Finished Airing | Jan 14, 1989 to Sep 26, 1992 | 3.7 | episodes, span |
| 53876 | Pokemon (2023) | 162 | Finished Airing | Apr 14, 2023 to Dec 18, 2026 | 3.7 | episodes, span |
| 9070 | Oden-kun | 156 | Finished Airing | Aug 4, 2005 to Feb 27, 2009 | 3.6 | episodes, span |
| 3272 | Kinnikuman | 137 | Finished Airing | Apr 3, 1983 to Oct 1, 1986 | 3.5 | span |
| 34572 | Black Clover | 170 | Finished Airing | Oct 3, 2017 to Mar 30, 2021 | 3.5 | episodes, span |
| 15061 | Aikatsu! | 178 | Finished Airing | Oct 8, 2012 to Mar 31, 2016 | 3.5 | episodes, span |
| 1744 | Wagamama☆Fairy Mirumo de Pon! | 172 | Finished Airing | Apr 6, 2002 to Sep 27, 2005 | 3.5 | episodes, span |
| 5834 | Kyojin no Hoshi | 182 | Finished Airing | Mar 30, 1968 to Sep 18, 1971 | 3.5 | episodes, span |
| 482 | Yu☆Gi☆Oh! Duel Monsters GX | 180 | Finished Airing | Oct 6, 2004 to Mar 26, 2008 | 3.5 | episodes, span |
| 6702 | Fairy Tail | 175 | Finished Airing | Oct 12, 2009 to Mar 30, 2013 | 3.5 | episodes, span |
| 22 | Tennis no Oujisama | 178 | Finished Airing | Oct 10, 2001 to Mar 23, 2005 | 3.5 | episodes, span |
| 5534 | Hai! Akko desu | 164 | Finished Airing | Oct 12, 1988 to Mar 26, 1992 | 3.5 | episodes, span |
| 210 | Ranma ½ | 161 | Finished Airing | Apr 15, 1989 to Sep 25, 1992 | 3.5 | episodes, span |
| 2076 | Kindaichi Shounen no Jikenbo | 148 | Finished Airing | Apr 7, 1997 to Sep 11, 2000 | 3.4 | span |
| 31150 | Xi Yangyang Yu Hui Tailang | 530 | Finished Airing | Aug 3, 2005 to 2008 | 3.4 (max) [not used: eps known] | episodes |
| 1093 | Oishinbo | 136 | Finished Airing | Oct 17, 1988 to Mar 17, 1992 | 3.4 | span |
| 35444 | Neko to Mata | 88 | Finished Airing | Apr 21, 2017 to Sep 17, 2020 | 3.4 | span |
| 10241 | Sekai Monoshiri Ryoko | 1006 | Finished Airing | Oct 1, 1971 to Dec 31, 1974 | 3.2 | episodes, span |
| 3825 | Dokaben | 163 | Finished Airing | Oct 6, 1976 to Dec 26, 1979 | 3.2 | episodes, span |
| 56566 | Beyblade X | 128 (dataset; MAL Unknown) | Currently Airing | Oct 6, 2023 to ? | 3.2 | span |
| 223 | Dragon Ball | 153 | Finished Airing | Feb 26, 1986 to Apr 12, 1989 | 3.1 | episodes, span |
| 8123 | Cooking Papa | 151 | Finished Airing | Apr 9, 1992 to May 25, 1995 | 3.1 | episodes, span |
| 40351 | Pokemon (2019) | 136 | Finished Airing | Nov 17, 2019 to Dec 16, 2022 | 3.1 | span |
| 1425 | Lupin III: Part II | 155 | Finished Airing | Oct 3, 1977 to Oct 6, 1980 | 3.0 | episodes, span |
| 46005 | Ku Bao Fangkuai | 229 | Finished Airing | 2007 to 2009 | 3.0 (max) [not used: eps known] | episodes |
| 30121 | Fushigi na Ano Ko wa Suteki na Kono Ko | 154 | Finished Airing | Apr 4, 1994 to Apr 4, 1997 | 3.0 | episodes, span |
| 5189 | Chou Tokkyuu Hikarian | 156 | Finished Airing | Apr 2, 1997 to Mar 29, 2000 | 3.0 | episodes |
| 3972 | Yu☆Gi☆Oh! 5D's | 154 | Finished Airing | Apr 2, 2008 to Mar 30, 2011 | 3.0 | episodes |
| 50607 | Yu☆Gi☆Oh! Go Rush!! | 151 | Finished Airing | Apr 3, 2022 to Mar 30, 2025 | 3.0 | episodes |
| 33044 | Asa da yo! Kaishain | 744 | Finished Airing | Apr 4, 2016 to Mar 29, 2019 | 3.0 | episodes |
| 6779 | Pokonyan! | 170 | Finished Airing | Apr 5, 1993 to Mar 29, 1996 | 3.0 | episodes |
| 1516 | Kirarin☆Revolution | 153 | Finished Airing | Apr 7, 2006 to Mar 27, 2009 | 3.0 | episodes |
| 19445 | Tetsujin 28-gou Gao! | 151 | Finished Airing | Apr 6, 2013 to Mar 26, 2016 | 3.0 | episodes |
| 250 | Konjiki no Gash Bell!! | 150 | Finished Airing | Apr 6, 2003 to Mar 26, 2006 | 3.0 | episodes |
| 5374 | Miracle! Mimika | 225 | Finished Airing | Apr 3, 2006 to Mar 13, 2009 | 2.9 | episodes |
| 5821 | Zenmai Zamurai | 215 | Finished Airing | Apr 3, 2006 to Feb 6, 2009 | 2.9 | episodes |
| 10797 | Kayoe! Chuugaku | 425 | Finished Airing | Jun 6, 2011 to Mar 28, 2014 | 2.8 | episodes |
| 9868 | Chengyu Donghua Lang | 180 | Finished Airing | Mar 10, 1987 to 1989 | 2.8 (max) [not used: eps known] | episodes |
| 20077 | Dotanba no Manners | 283 | Finished Airing | Oct 3, 1984 to Apr 9, 1987 | 2.5 | episodes |
| 43924 | Xin Datou Er Zi He Xiao Tou Baba 3rd Season | 150 | Finished Airing | Jul 16, 2015 to 2017 | 2.5 (max) [not used: eps known] | episodes |
| 11595 | Perman (1983) | 526 | Finished Airing | Apr 4, 1983 to Jul 2, 1985 | 2.2 | episodes |
| 9015 | Obake no... Holly | 200 | Finished Airing | Jan 28, 1991 to Apr 12, 1993 | 2.2 | episodes |
| 48231 | Ppalgan Jajeongeo | 302 | Finished Airing | Jan 22, 2013 to Apr 3, 2015 | 2.2 | episodes |
| 47952 | Shi Wan Ge Weisheme Juchang | 365 | Finished Airing | 2009 to 2010 | 2.0 (max) [not used: eps known] | episodes |
| 14213 | Otogi Manga Calendar | 312 | Finished Airing | Jun 25, 1962 to Jun 25, 1964 | 2.0 | episodes |
| 7981 | Obake no Q-tarou (1985) | 510 | Finished Airing | Apr 1, 1985 to Mar 29, 1987 | 2.0 | episodes |
| 31517 | Ohayou Ninja-tai Gatchaman | 475 | Finished Airing | Apr 18, 2011 to Mar 29, 2013 | 1.9 | episodes |
| 3683 | Kabatotto | 300 | Finished Airing | Jan 1, 1971 to Sep 30, 1972 | 1.8 | episodes |
| 13463 | Panda no Taputapu | 431 | Finished Airing | Apr 2, 2012 to Nov 29, 2013 | 1.7 | episodes |
| 17601 | Non-tan to Issho | 263 | Finished Airing | Oct 5, 1992 to Mar 18, 1994 | 1.4 | episodes |
| 23347 | Gan to Gon | 260 | Finished Airing | Apr 5, 1974 to Aug 13, 1975 | 1.4 | episodes |
| 46050 | Kuai Kuaile Le Cheng | 365 | Finished Airing | Sep 2009 to 2010 | 1.3 (max) [not used: eps known] | episodes |
| 46258 | Daqi He Tonghua Zhen | 200 | Finished Airing | Apr 2010 to Jul 2011 | 1.3 (max) [not used: eps known] | episodes |
| 7605 | Parasol Henbei | 200 | Finished Airing | Oct 2, 1989 to Jan 28, 1991 | 1.3 | episodes |
| 45729 | Xiangpi Ni Xiao Zhen | 365 | Finished Airing | Oct 2009 to Dec 2010 | 1.2 (max) [not used: eps known] | episodes |
| 23001 | Manga Jinbutsushi | 365 | Finished Airing | Aug 1, 1970 to Sep 30, 1971 | 1.2 | episodes |
| 45525 | Binfen Baobao | 200 | Finished Airing | Jan 2011 to Feb 2012 | 1.2 (max) [not used: eps known] | episodes |
| 11213 | Hoshi no Ko Poron | 260 | Finished Airing | Apr 1, 1974 to Apr 4, 1975 | 1.0 | episodes |
| 6131 | Charady no Joke na Mainichi | 365 | Finished Airing | Apr 1, 2009 to Mar 31, 2010 | 1.0 | episodes |
| 48904 | Digital Tokoro-san | 245 | Finished Airing | Oct 2, 2000 to Sep 28, 2001 | 1.0 | episodes |
| 31699 | Good Morning!!! Doronjo | 243 | Finished Airing | Mar 30, 2015 to Mar 25, 2016 | 1.0 | episodes |
| 38363 | Ohayou Hakushon Daimaou | 237 | Finished Airing | Mar 31, 2014 to Mar 27, 2015 | 1.0 | episodes |
| 19087 | Kaiketsu Tamagon | 195 | Finished Airing | Oct 5, 1972 to Sep 28, 1973 | 1.0 | episodes |
| 18365 | Mazinger ZIP! | 227 | Finished Airing | Apr 8, 2013 to Mar 28, 2014 | 1.0 | episodes |
| 34665 | Kemy Lang Buka Chaka | 156 | Finished Airing | Feb 23, 2009 to Feb 10, 2010 | 1.0 | episodes |
| 9119 | Chirorin Mura Monogatari | 170 | Finished Airing | Apr 6, 1992 to Mar 19, 1993 | 0.9 | episodes |
| 31239 | Kotori Samba | 240 | Finished Airing | Apr 6, 2015 to Mar 9, 2016 | 0.9 | episodes |
| 20243 | Gatapishi | 199 | Finished Airing | Apr 23, 1990 to Mar 29, 1991 | 0.9 | episodes |
| 2806 | Yadamon | 170 | Finished Airing | Aug 24, 1992 to Jul 16, 1993 | 0.9 | episodes |
| 14211 | Instant History | 312 | Finished Airing | May 1, 1961 to Feb 25, 1962 | 0.8 | episodes |
| 20025 | Itazura Tenshi Chippo-chan | 240 | Finished Airing | Mar 30, 1970 to Dec 31, 1970 | 0.8 | episodes |
| 19999 | Sobakasu Pucchi | 162 | Finished Airing | Mar 31, 1969 to Oct 4, 1969 | 0.5 | episodes |
| 49065 | Shuimu Xuetang 2nd Season | 400 | Finished Airing | Jul 2009 to Dec 2009 | 0.5 (max) [not used: eps known] | episodes |
| 8182 | Bouken Shounen Shadar | 156 | Finished Airing | Sep 18, 1967 to Mar 16, 1968 | 0.5 | episodes |
| 23011 | Otoko Doahou! Koushien | 156 | Finished Airing | Sep 28, 1970 to Mar 27, 1971 | 0.5 | episodes |
| 17467 | Otoko Ippiki Gaki Daishou | 156 | Finished Airing | Sep 29, 1969 to Mar 28, 1970 | 0.5 | episodes |
| 20005 | Pinch to Punch | 156 | Finished Airing | Sep 29, 1969 to Mar 28, 1970 | 0.5 | episodes |
| 45539 | Shuimu Youjiao: Xuetang Xilie - Bai Jia Xing | 160 | Finished Airing | Sep 2012 to Dec 2012 | 0.3 (max) [not used: eps known] | episodes |
| 46301 | Daomei Xiansheng | 1664 | Finished Airing | 2010 to ? |  | episodes |
| 46309 | Kaixin Hanzi | 1000 | Finished Airing | 2011 to ? |  | episodes |
| 45532 | Shuimu Baobao Kan Shijie | 800 | Finished Airing | 2008 to ? |  | episodes |
| 44984 | Keke Xiao Ai | 500 | Finished Airing | 2012 to ? |  | episodes |
| 46999 | Laoshu Biji: Tanmi Chengshi | 500 | Finished Airing | Not available |  | episodes |
| 46997 | Laoshu Biji: Xing You Tianxia | 500 | Finished Airing | Not available |  | episodes |
| 45552 | Shuimu Ertong Chengzhang Juchang | 500 | Finished Airing | Not available |  | episodes |
| 45551 | Shuimu Kaixin Xue Yuan | 500 | Finished Airing | Not available |  | episodes |
| 45371 | Tianyan Xiao Shentong | 500 | Finished Airing | 2005 to ? |  | episodes |
| 45824 | Qi Qu Baodian Julebu | 499 | Finished Airing | Jul 1, 2008 to ? |  | episodes |
| 45440 | Shucai Bu Jimo | 432 | Finished Airing | Not available |  | episodes |
| 45537 | Shuimu Donghua Xuetang | 420 | Finished Airing | 2017 to ? |  | episodes |
| 44479 | Xiao Ji Bu Hao Re | 418 | Finished Airing | 2008 to ? |  | episodes |
| 47480 | Tiantian Kuaile | 400 | Finished Airing | Not available |  | episodes |
| 47744 | Huahua Shizhe | 390 | Finished Airing | Not available |  | episodes |
| 45919 | Jia You Ernu | 367 | Finished Airing | Apr 10, 2008 to ? |  | episodes |
| 47101 | Mala Xiao Yuanjia | 366 | Finished Airing | 2006 to ? |  | episodes |
| 46058 | Dodo de Shijie | 365 | Finished Airing | 2010 to ? |  | episodes |
| 46346 | Ertong Kexue Guan | 365 | Finished Airing | 2011 to ? |  | episodes |
| 46137 | Haha Xiong Huanxiang Leyuan | 365 | Finished Airing | Not available |  | episodes |
| 46134 | Haha Xiong Juchang: Haidi Shijie | 365 | Finished Airing | Not available |  | episodes |
| 46136 | Haha Xiong Juchang: Zhihui Da Jiangtang | 365 | Finished Airing | Not available |  | episodes |
| 45828 | Luo Baobei Ting Gushi | 365 | Finished Airing | Not available |  | episodes |
| 45197 | Mo He Yu Gesheng | 365 | Finished Airing | Jul 9, 2007 to ? |  | episodes |
| 46745 | Mumu Xiong Huanqiu Tansuo | 365 | Finished Airing | Jan 2012 to ? |  | episodes |
| 44369 | QiQi KeKe Shuo Konglong | 365 | Finished Airing | Jul 7, 2009 to ? |  | episodes |
| 46078 | Shi Wan Ge Weisheme Juchang: Haiyang Ban | 365 | Finished Airing | 2010 to ? |  | episodes |
| 45535 | Shuimu Juchang 365 Ye Gushi | 365 | Finished Airing | 2011 to ? |  | episodes |
| 45534 | Shuimu Tiantian Gushi Hui | 365 | Finished Airing | 2009 |  | episodes |
| 45884 | Shuimu Wawa Shi Wan Ge Weisheme | 365 | Finished Airing | Not available |  | episodes |
| 45825 | Luo Baobei Ai Kexue | 364 | Finished Airing | 2011 to ? |  | episodes |
| 46537 | Dazhi You Huashuo | 360 | Finished Airing | Not available |  | episodes |
| 45827 | Maitian Shen Shu | 356 | Finished Airing | 2011 to ? |  | episodes |
| 46430 | Chaoji Da Lotto | 325 | Finished Airing | Not available |  | episodes |
| 45430 | Shentan Wei Wei Mao | 320 | Finished Airing | 2004 to ? |  | episodes |
| 45433 | Ruyi Tu: Kaixin Nongchang | 312 | Finished Airing | 2011 to ? |  | episodes |
| 48005 | Dan Dan Zong Dong Yuan | 300 | Finished Airing | Jun 2009 to ? |  | episodes |
| 46133 | Haha Xiong Juchang: Diming Gushi | 300 | Finished Airing | Not available |  | episodes |
| 46135 | Haha Xiong Manyou Shijie | 300 | Finished Airing | Not available |  | episodes |
| 46998 | Laoshu Biji: Shenhai Tanxian | 300 | Finished Airing | Not available |  | episodes |
| 46532 | Rang Xiangxiang Fei | 300 | Finished Airing | 2011 to ? |  | episodes |
| 46426 | Shenqi De Baoshi | 300 | Finished Airing | 2011 to ? |  | episodes |
| 45548 | Shuimu Youjiao Xuetang Xilie: Jiao Ni Zuo Shougong | 300 | Finished Airing | Not available |  | episodes |
| 46433 | Meishu Guan Zhi Ye: Jindai Zhongguo Meishu Pian | 299 | Finished Airing | Not available |  | episodes |
| 45872 | Chong Chong | 294 | Finished Airing | 2006 to ? |  | episodes |
| 46434 | Meishu Guan Zhi Ye: Jindai Guowai Meishu Pian | 267 | Finished Airing | Not available |  | episodes |
| 46512 | Kuaile Xiao Fang Lian | 260 | Finished Airing | 2012 to ? |  | episodes |
| 45529 | Baobao Yue Xuetang: Kuaile Tonghua Cheng | 250 | Finished Airing | Not available |  | episodes |
| 47514 | Xiao Xiao Huajia Xiong Xiaomi Dongwu Pian | 250 | Finished Airing | Not available |  | episodes |
| 46410 | Qu Yuan Huicui | 247 | Finished Airing | Not available |  | episodes |
| 45895 | Dongbei Yijia Ren | 240 | Finished Airing | Not available |  | episodes |
| 44182 | Mianhua Tang He Yunduo Mama | 240 | Finished Airing | Oct 28, 2016 to ? |  | episodes |
| 46409 | Wuxia Liezhuan | 237 | Finished Airing | Not available |  | episodes |
| 45547 | Shuimu Youjiao Xuetang Xilie: Shenghuo Xiao Baike | 230 | Finished Airing | 2012 to ? |  | episodes |
| 45944 | Gushi Xuetang | 210 | Finished Airing | Jan 1, 2009 to ? |  | episodes |
| 44366 | QiQi KeKe Lixian Ji | 210 | Finished Airing | Sep 28, 2006 to ? |  | episodes |
| 46499 | Hong Hai Er Yu Daxueyuan | 208 | Finished Airing | 2012 to ? |  | episodes |
| 46404 | Kuku Xiaoji Zheng Zhuan: Gou Gou Dao | 208 | Finished Airing | Not available |  | episodes |
| 47272 | Qiao Shou Luban | 208 | Finished Airing | Mar 17, 2016 to ? |  | episodes |
| 46217 | Shengxiao Chuanqi: Shi Er Shengxiao Kuaile Jie | 208 | Finished Airing | Not available |  | episodes |
| 45717 | Xiao Lin Kung Fu | 208 | Finished Airing | 2014 to ? |  | episodes |
| 45182 | Yin Cha Zhi Kung Fu Xue Yuan | 208 | Finished Airing | Jan 2007 to ? |  | episodes |
| 47971 | Chuangyi Hao Shaonian | 200 | Finished Airing | 2012 to ? |  | episodes |
| 46205 | Daming Wangchao | 200 | Finished Airing | 2009 to ? |  | episodes |
| 46767 | Fu Guo Xi Mei Kepu Xiao Yuandi | 200 | Finished Airing | 2013 to ? |  | episodes |
| 46991 | Fu Guo Xi Mei Kexue Shijie Tanxian Ji | 200 | Finished Airing | Not available |  | episodes |
| 46240 | Guo Guo Leyuan | 200 | Finished Airing | Nov 2009 to ? |  | episodes |
| 46132 | Haha Mimi Xiu | 200 | Finished Airing | 2012 to ? |  | episodes |
| 46390 | Kaixin Nangua Cun | 200 | Finished Airing | 2011 to ? |  | episodes |
| 47936 | Keke Ni de Xiatian | 200 | Finished Airing | Not available |  | episodes |
| 45404 | Renao Yijia | 200 | Finished Airing | 2011 to ? |  | episodes |
| 45538 | Shuimu Antusheng Tonghua Gushi | 200 | Finished Airing | 2008 to ? |  | episodes |
| 47899 | Shuimu Zhongguo Tonghua Zhi Ye | 200 | Finished Airing | 2008 to ? |  | episodes |
| 46116 | Yi Tang Gelin Tonghua Gushi | 200 | Finished Airing | 2008 to ? |  | episodes |
| 46255 | Yi Tang Piyingxi Suitang Yanyi | 200 | Finished Airing | 2008 to ? |  | episodes |
| 47214 | Zhongguo Minsu Gushi | 196 | Finished Airing | Not available |  | episodes |
| 45526 | Baobao Yue Xuetang: Binfen Kuaile Hao | 180 | Finished Airing | Not available |  | episodes |
| 44371 | Tu Baobao He San Jian Shenqi Baobei | 164 | Finished Airing | 2010 to ? |  | episodes |
| 46148 | Qian Qian Wen | 161 | Finished Airing | Jun 3, 2002 to ? |  | episodes |
| 45934 | Chaonu Wawa | 160 | Finished Airing | 2006 to ? |  | episodes |
| 46559 | Kuaile Yoube | 160 | Finished Airing | Jul 2012 to ? |  | episodes |
| 44177 | Dajiao Niu Meng Gongchang | 156 | Finished Airing | Apr 23, 2011 to ? |  | episodes |
| 45374 | Tianyan You Qi Zhao | 156 | Finished Airing | 2005 to ? |  | episodes |
| 45903 | Youji Shen Bing | 156 | Finished Airing | Jan 19, 2006 to ? |  | episodes |
| 46316 | Zhongguo Xiongmao | 156 | Finished Airing | 2012 to ? |  | episodes |
| 45881 | Konglong Shijie | 152 | Finished Airing | Aug 22, 2019 to ? |  | episodes |
| 46509 | Bang Bang Quwei Yingyu | 150 | Finished Airing | Not available |  | episodes |
| 45527 | Baobao Yue Xuetang: Fengkuang Tushu Guan | 150 | Finished Airing | Not available |  | episodes |
| 45531 | Baobao Yue Xuetang: Qimiao Wanhuatong | 150 | Finished Airing | Not available |  | episodes |
| 45528 | Baobao Yue Xuetang: Zhihui Xingyun Xing | 150 | Finished Airing | Not available |  | episodes |
| 46407 | Koala Kai Xue La | 150 | Finished Airing | Not available |  | episodes |
| 46292 | Mike Chuanqi | 150 | Finished Airing | 2012 to ? |  | episodes |
| 46963 | Taiyang Baobei: Chengyu Xin Shuo | 150 | Finished Airing | Not available |  | episodes |
| 45894 | Yue Ce Yue Kaixin | 150 | Finished Airing | 2008 to ? |  | episodes |

## Near-boundary entries

287 non-qualifying valid entries have episodes >= 100 or a usable span >= 2 years.

| MAL ID | Title | Episodes | Status | Aired | Span (years) | Flags |
|---:|---|---:|---|---|---|---|
| 11061 | Hunter x Hunter (2011) | 148 | Finished Airing | Oct 2, 2011 to Sep 24, 2014 | 3.0 |  |
| 21639 | Yu☆Gi☆Oh! Arc-V | 148 | Finished Airing | Apr 6, 2014 to Mar 26, 2017 | 3.0 |  |
| 10033 | Toriko | 147 | Finished Airing | Apr 3, 2011 to Mar 30, 2014 | 3.0 |  |
| 34034 | Pokemon Sun & Moon | 146 | Finished Airing | Nov 17, 2016 to Nov 3, 2019 | 3.0 |  |
| 15 | Eyeshield 21 | 145 | Finished Airing | Apr 6, 2005 to Mar 19, 2008 | 3.0 |  |
| 46795 | Man Jie Guoxue Xilie: Yuyan Gushi | 145 | Finished Airing | Not available |  | span_unknown;start_date_missing;end_date_missing |
| 48062 | Baoxiao Haha Zhen | 144 | Finished Airing | Mar 23, 2020 to ? |  | span_unknown;end_date_missing |
| 46541 | Konglong Baobao Man Youji: Wo Ai Wojia | 144 | Finished Airing | Not available |  | span_unknown;start_date_missing;end_date_missing |
| 45954 | Xiao Jie Bie Taoqi | 144 | Finished Airing | 2009 to ? |  | span_unknown;end_date_missing |
| 16650 | Pro Golfer Saru (TV) | 143 | Finished Airing | Apr 2, 1985 to Mar 28, 1988 | 3.0 |  |
| 6900 | Tamagotchi! | 143 | Finished Airing | Oct 12, 2009 to Sep 3, 2012 | 2.9 |  |
| 951 | Chibi Maruko-chan | 142 | Finished Airing | Jan 7, 1990 to Sep 27, 1992 | 2.7 |  |
| 6116 | Mainichi Kaasan | 142 | Finished Airing | Apr 1, 2009 to Mar 25, 2012 | 3.0 |  |
| 9807 | Harimogu Harry | 140 | Finished Airing | Aug 5, 1996 to Jun 27, 1997 | 0.9 |  |
| 44676 | PP Le Fantian | 140 | Finished Airing | May 2008 to ? |  | span_unknown;end_date_missing |
| 23135 | PriPara | 140 | Finished Airing | Jul 5, 2014 to Mar 28, 2017 | 2.7 |  |
| 46857 | Rexue Sanguo: Sanguo Dingli | 140 | Finished Airing | 2010 to ? |  | span_unknown;end_date_missing |
| 31044 | Kamisama Minarai: Himitsu no Cocotama | 139 | Finished Airing | Oct 1, 2015 to Jun 28, 2018 | 2.7 |  |
| 46249 | Yi Tang Piyingxi Yang Jia Jiang | 138 | Finished Airing | 2010 to ? |  | span_unknown;end_date_missing |
| 36736 | Shikato | 135 | Finished Airing | Oct 1992 to 1993 | 1.2 (max) [not used: eps known] | span_partial;partial_span_not_used_episode_count_known |
| 44370 | Shen Chu Xiaofu Gui | 132 | Finished Airing | Aug 2007 to ? |  | span_unknown;end_date_missing |
| 42090 | Taeko no Nichijou 2nd Season | 132 | Finished Airing | Jul 1, 2020 to Dec 31, 2020 | 0.5 |  |
| 19991 | Tobidase! Bacchiri | 132 | Finished Airing | Nov 14, 1966 to Apr 15, 1967 | 0.4 |  |
| 4598 | Urikupen Kyuujo-tai | 132 | Finished Airing | Sep 30, 1974 to Mar 29, 1975 | 0.5 | episodes_mismatch |
| 30694 | Dragon Ball Super | 131 | Finished Airing | Jul 5, 2015 to Mar 25, 2018 | 2.7 |  |
| 30342 | Funassyi no Funafunafuna Biyori | 130 | Finished Airing | Mar 30, 2015 to Sep 25, 2015 | 0.5 |  |
| 17623 | Futago no Monchhichi | 130 | Finished Airing | Feb 4, 1980 to Aug 1, 1980 | 0.5 |  |
| 45687 | Hailuo Wan | 130 | Finished Airing | Apr 30, 2009 to ? |  | span_unknown;end_date_missing |
| 9900 | Hamster Club | 130 | Finished Airing | Oct 2, 2000 to Mar 30, 2001 | 0.5 |  |
| 44743 | Hao Hao Wenzi Guo | 130 | Finished Airing | 2009 to ? |  | span_unknown;end_date_missing |
| 3434 | Hey! Bumboo | 130 | Finished Airing | Apr 8, 1985 to Apr 3, 1986 | 1.0 |  |
| 44399 | Jing Ma Zhanshi | 130 | Finished Airing | Jul 26, 2010 to ? |  | span_unknown;end_date_missing |
| 45883 | Jingbao Zhanshi | 130 | Finished Airing | Sep 30, 2008 to ? |  | span_unknown;end_date_missing |
| 28145 | Johnny Cypher | 130 | Finished Airing | Oct 21, 1968 to Mar 29, 1969 | 0.4 |  |
| 38010 | Kaeru Ouji to Imomushi Henry | 130 | Finished Airing | Jul 2, 2018 to Dec 28, 2018 | 0.5 |  |
| 20123 | Kappamaki | 130 | Finished Airing | Mar 31, 2003 to Sep 26, 2003 | 0.5 |  |
| 45501 | Ku Bao Jiazu: Xiao Tu Xiou | 130 | Finished Airing | 2015 to ? |  | span_unknown;end_date_missing |
| 44434 | Menghuan Zhen | 130 | Finished Airing | Nov 2010 to ? |  | span_unknown;end_date_missing |
| 2612 | Spoon Obasan | 130 | Finished Airing | Apr 4, 1983 to Mar 9, 1984 | 0.9 |  |
| 44503 | Xiao Po Hai | 130 | Finished Airing | 2002 to ? |  | span_unknown;end_date_missing |
| 12771 | Youyou no Neko Tsumami | 130 | Finished Airing | Mar 30, 1992 to Sep 25, 1992 | 0.5 |  |
| 2116 | Captain Tsubasa | 128 | Finished Airing | Oct 13, 1983 to Mar 27, 1986 | 2.5 |  |
| 5231 | Inazuma Eleven | 127 | Finished Airing | Oct 5, 2008 to Apr 27, 2011 | 2.6 |  |
| 6262 | Manga Sekai Mukashibanashi | 127 | Finished Airing | Oct 7, 1976 to Mar 28, 1979 | 2.5 |  |
| 3436 | Meme Iroiro Yume no Tabi | 127 | Finished Airing | Apr 3, 1983 to Sep 29, 1985 | 2.5 |  |
| 46646 | Jizhan Qi Lun | 125 | Finished Airing | Sep 2013 to ? |  | span_unknown;end_date_missing |
| 30605 | Uwabaki Cook no Tekitou Uranai! | 125 | Finished Airing | Jan 5, 2015 to Jun 26, 2015 | 0.5 |  |
| 24845 | Nyanfuru | 124 | Finished Airing | Feb 22, 2014 to Sep 29, 2016 | 2.6 |  |
| 691 | Yawara! | 124 | Finished Airing | Oct 16, 1989 to Sep 21, 1992 | 2.9 |  |
| 38131 | Zhu Zhu Xia: Chao Xing Meng Chong | 124 | Finished Airing | May 27, 2017 to Dec 28, 2017 | 0.6 |  |
| 46123 | Guai Hu Zaojiao Leyuan Zhi Ren Zhi | 121 | Finished Airing | Not available |  | span_unknown;start_date_missing;end_date_missing |
| 46243 | Alpha de Qimiao Shijie | 120 | Finished Airing | 2009 to ? |  | span_unknown;end_date_missing |
| 45882 | Ju Ping Jiejie Jiang Gushi | 120 | Finished Airing | 2013 to ? |  | span_unknown;end_date_missing |
| 46297 | Lan Juxing He Ludou Sha | 120 | Finished Airing | 2010 to ? |  | span_unknown;end_date_missing |
| 33255 | Saiki Kusuo no Ψ-nan | 120 | Finished Airing | Jul 4, 2016 to Dec 26, 2016 | 0.5 |  |
| 46659 | Shizi | 120 | Finished Airing | Not available |  | span_unknown;start_date_missing;end_date_missing |
| 45713 | Xiao Xiao Long Qihuan Ji | 120 | Finished Airing | Not available |  | span_unknown;start_date_missing;end_date_missing |
| 34866 | Yu☆Gi☆Oh! VRAINS | 120 | Finished Airing | May 10, 2017 to Sep 25, 2019 | 2.4 |  |
| 44450 | Zhengyi Xiao Tu Jing | 120 | Finished Airing | Jun 2011 to ? |  | span_unknown;end_date_missing |
| 47058 | Zhonghua Dizi Gui 2nd Season | 120 | Finished Airing | 2017 to ? |  | span_unknown;end_date_missing |
| 3023 | Esper Mami | 119 | Finished Airing | Apr 7, 1987 to Oct 26, 1989 | 2.5 |  |
| 10250 | Ultra B | 119 | Finished Airing | Apr 5, 1987 to Mar 27, 1989 | 2.0 |  |
| 45458 | Chao Shiqi Xingqiu Lixian Ji | 118 | Finished Airing | Not available |  | span_unknown;start_date_missing;end_date_missing |
| 45459 | Shen Quan Yong Chuang Jixie Cheng | 118 | Finished Airing | Not available |  | span_unknown;start_date_missing;end_date_missing |
| 45456 | Zhi Qu Haidi Cheng | 118 | Finished Airing | Not available |  | span_unknown;start_date_missing;end_date_missing |
| 1893 | Azuki-chan | 117 | Finished Airing | Apr 4, 1995 to Mar 17, 1998 | 3.0 |  |
| 45418 | Xiao Ji Caihong | 117 | Finished Airing | May 2016 to ? |  | span_unknown;end_date_missing |
| 45541 | Shuimu Youjiao Xuetang Xilie: Sanzijing | 116 | Finished Airing | Not available |  | span_unknown;start_date_missing;end_date_missing |
| 2800 | Candy Candy | 115 | Finished Airing | Oct 1, 1976 to Feb 2, 1979 | 2.3 |  |
| 45946 | Ori Niu He Di Rui Yang | 115 | Finished Airing | Not available |  | span_unknown;start_date_missing;end_date_missing |
| 36552 | Pikachin-Kit | 115 | Finished Airing | Jan 6, 2018 to Mar 28, 2020 | 2.2 |  |
| 46424 | Qi E Buluo | 115 | Finished Airing | Not available |  | span_unknown;start_date_missing;end_date_missing |
| 24663 | Dororonpa! | 114 | Finished Airing | Apr 8, 1991 to Sep 27, 1991 | 0.5 |  |
| 7619 | Gegege no Kitarou (1996) | 114 | Finished Airing | Jan 7, 1996 to Mar 29, 1998 | 2.2 |  |
| 16906 | Line Offline: Salaryman | 114 | Finished Airing | Jan 8, 2013 to Oct 1, 2013 | 0.7 |  |
| 1254 | Saint Seiya | 114 | Finished Airing | Oct 11, 1986 to Apr 1, 1989 | 2.5 |  |
| 45468 | Yule Shuangxiang Pao | 114 | Finished Airing | 2011 to ? |  | span_unknown;end_date_missing |
| 1491 | Ginga Tetsudou 999 | 113 | Finished Airing | Sep 14, 1978 to Mar 26, 1981 | 2.5 |  |
| 5992 | Tsuyoshi Shikkari Shinasai | 112 | Finished Airing | Oct 4, 1992 to Dec 25, 1994 | 2.2 |  |
| 392 | Yuu☆Yuu☆Hakusho | 112 | Finished Airing | Oct 10, 1992 to Jan 7, 1995 | 2.2 |  |
| 10138 | Manga Hajimete Omoshiro Juku | 110 | Finished Airing | Feb 4, 1989 to Apr 27, 1991 | 2.2 |  |
| 20003 | Roppou Yabure-kun | 110 | Finished Airing | Apr 28, 1969 to Sep 26, 1969 | 0.4 |  |
| 45983 | Shujia Shang De Qimiao Shijie | 110 | Finished Airing | 2010 to ? |  | span_unknown;end_date_missing |
| 967 | Hokuto no Ken | 109 | Finished Airing | Oct 11, 1984 to Mar 5, 1987 | 2.4 |  |
| 3356 | Mahoutsukai Sally | 109 | Finished Airing | Dec 5, 1966 to Dec 30, 1968 | 2.1 |  |
| 3137 | Tsurikichi Sanpei | 109 | Finished Airing | Apr 7, 1980 to Jun 28, 1982 | 2.2 |  |
| 45805 | Daji Chengzhang Ji | 108 | Finished Airing | Dec 19, 2014 to ? |  | span_unknown;end_date_missing |
| 7307 | Gegege no Kitarou (1985) | 108 | Finished Airing | Oct 12, 1985 to Feb 6, 1988 | 2.3 |  |
| 45773 | Hong Lou Meng | 108 | Finished Airing | 2011 to ? |  | span_unknown;end_date_missing |
| 39129 | Hong Mao Lan Tu: Qi Xia Chuan | 108 | Finished Airing | Sep 5, 2006 to ? |  | span_unknown;end_date_missing |
| 39131 | Hong Mao Lan Tu: Zhang Jian Zou Tianya | 108 | Finished Airing | Jan 6, 2008 to ? |  | span_unknown;end_date_missing |
| 47954 | Jiligulu He Baba Mao | 108 | Finished Airing | 2019 to ? |  | span_unknown;end_date_missing |
| 45968 | Jinsihou Shenyou Shuxiang Wangguo | 108 | Finished Airing | Feb 2008 to ? |  | span_unknown;end_date_missing |
| 45835 | Shanmao He Jimi | 108 | Finished Airing | Sep 2009 to ? |  | span_unknown;end_date_missing |
| 45838 | Shanmao He Jimi: Jianianhua | 108 | Finished Airing | 2011 to ? |  | span_unknown;end_date_missing |
| 45837 | Shanmao He Jimi: Kuaile Pian | 108 | Finished Airing | Not available |  | span_unknown;start_date_missing;end_date_missing |
| 45839 | Shanmao He Jimi: Quanjia Le | 108 | Finished Airing | Apr 17, 2011 to ? |  | span_unknown;end_date_missing |
| 45843 | Shanmao He Jimi: Yijia Qin | 108 | Finished Airing | 2012 to ? |  | span_unknown;end_date_missing |
| 46909 | Shanmao Jimi: Kuaile Pian | 108 | Finished Airing | 2014 to ? |  | span_unknown;end_date_missing |
| 45540 | Shuimu Juchang Xi You Ji | 108 | Finished Airing | Aug 2010 to Dec 2010 | 0.4 (max) [not used: eps known] | span_partial;partial_span_not_used_episode_count_known |
| 3008 | Time Bokan Series: Yatterman | 108 | Finished Airing | Jan 1, 1977 to Jan 27, 1979 | 2.1 |  |
| 48087 | Yi Tang Juchang: Sanguo Yanyi | 108 | Finished Airing | 2010 to ? |  | span_unknown;end_date_missing |
| 46247 | Yi Tang Juchang: Shuihu Zhuan | 108 | Finished Airing | 2010 to ? |  | span_unknown;end_date_missing |
| 2389 | Kagaku Ninja-tai Gatchaman | 105 | Finished Airing | Oct 1, 1972 to Sep 29, 1974 | 2.0 |  |
| 19987 | Kaitou Pride | 105 | Finished Airing | May 31, 1965 to Nov 4, 1965 | 0.4 |  |
| 53910 | Minami no Shima no Chiisana Hikouki Birdy | 105 | Finished Airing | Dec 26, 2005 to Apr 2, 2007 | 1.3 |  |
| 3009 | Tiger Mask | 105 | Finished Airing | Oct 2, 1969 to Sep 30, 1971 | 2.0 |  |
| 47498 | Ai You Hei Pi | 104 | Finished Airing | Apr 18, 2017 to ? |  | span_unknown;end_date_missing |
| 36978 | Annyeong Totobi | 104 | Finished Airing | Jul 20, 2011 to Sep 25, 2013 | 2.2 |  |
| 1550 | Attack No.1 | 104 | Finished Airing | Dec 7, 1969 to Nov 28, 1971 | 2.0 |  |
| 46640 | Ba Ke Yachi Shai Taiyang | 104 | Finished Airing | Not available |  | span_unknown;start_date_missing;end_date_missing |
| 46363 | Binggan Jing Zhang | 104 | Finished Airing | Not available |  | span_unknown;start_date_missing;end_date_missing |
| 47969 | Cai Chong Fan Mili | 104 | Finished Airing | Not available |  | span_unknown;start_date_missing;end_date_missing |
| 46636 | Can Bao | 104 | Finished Airing | Not available |  | span_unknown;start_date_missing;end_date_missing |
| 47015 | Cha Gan Hu Xiao Jingling | 104 | Finished Airing | Not available |  | span_unknown;start_date_missing;end_date_missing |
| 3841 | Chi's Sweet Home | 104 | Finished Airing | Mar 31, 2008 to Sep 25, 2008 | 0.5 |  |
| 6024 | Chi's Sweet Home: Atarashii Ouchi | 104 | Finished Airing | Mar 30, 2009 to Sep 24, 2009 | 0.5 |  |
| 45192 | Chong Chong Nao Fantian | 104 | Finished Airing | 2011 to ? |  | span_unknown;end_date_missing |
| 45705 | Confucius | 104 | Finished Airing | Sep 2009 to ? |  | span_unknown;end_date_missing |
| 5071 | Croket! | 104 | Finished Airing | Apr 7, 2003 to Mar 27, 2005 | 2.0 |  |
| 48175 | Ddwiddwibangbang Kujodae | 104 | Finished Airing | 2010 to ? |  | span_unknown;end_date_missing |
| 1683 | Di Gi Charat Nyo | 104 | Finished Airing | Apr 6, 2003 to Mar 28, 2004 | 1.0 |  |
| 45848 | DiDi Bang Bang Zongdongyuan | 104 | Finished Airing | Apr 2010 to May 2011 | 1.2 (max) [not used: eps known] | span_partial;partial_span_not_used_episode_count_known |
| 45978 | Dou Ding De Kuaile Riji | 104 | Finished Airing | May 11, 2010 to ? |  | span_unknown;end_date_missing |
| 45738 | Dou Dou Hu | 104 | Finished Airing | Not available |  | span_unknown;start_date_missing;end_date_missing |
| 45740 | Dou Dou Hu Hanzi Daxue Tang | 104 | Finished Airing | 2013 to ? |  | span_unknown;end_date_missing |
| 45735 | Dou Dou Hu Huihua Xiaotiandi | 104 | Finished Airing | 2013 to ? |  | span_unknown;end_date_missing |
| 45909 | Du Jiao Leyuan | 104 | Finished Airing | 2007 to ? |  | span_unknown;end_date_missing |
| 44813 | Duo Bao Xingyun Xing 4 | 104 | Finished Airing | 2015 to ? |  | span_unknown;end_date_missing |
| 47585 | EggRoy | 104 | Finished Airing | Not available |  | span_unknown;start_date_missing;end_date_missing |
| 46597 | Feichang Xiaozi Ma Ming Jia | 104 | Finished Airing | Jun 2011 to Jun 2012 | 1.1 (max) [not used: eps known] | span_partial;partial_span_not_used_episode_count_known |
| 45243 | Fuxing Ba Jie | 104 | Finished Airing | Apr 2011 to ? |  | span_unknown;end_date_missing |
| 46506 | Guaiwu Shan | 104 | Finished Airing | 2013 to ? |  | span_unknown;end_date_missing |
| 45524 | Haha! Diqiu Renn | 104 | Finished Airing | Sep 3, 2018 to 2019 | 1.3 (max) [not used: eps known] | span_partial;partial_span_not_used_episode_count_known |
| 45231 | Hai Baolaile 3rd Season | 104 | Finished Airing | Not available |  | span_unknown;start_date_missing;end_date_missing |
| 46274 | Han Han E Yu Gaga Ya | 104 | Finished Airing | 2010 to ? |  | span_unknown;end_date_missing |
| 46427 | Hanzi Da Zuozhan | 104 | Finished Airing | 2011 to ? |  | span_unknown;end_date_missing |
| 45344 | Happy Fuzi | 104 | Finished Airing | Aug 2000 to Aug 2004 | 4.1 (max) [not used: eps known] | span_partial;partial_span_not_used_episode_count_known |
| 11203 | Hero Hero-kun | 104 | Finished Airing | Apr 3, 2000 to Jan 2, 2001 | 0.8 |  |
| 8786 | Inakappe Taishou | 104 | Finished Airing | Oct 4, 1970 to Sep 24, 1972 | 2.0 |  |
| 44452 | Jiu Hua Xiao Heshang | 104 | Finished Airing | 2011 to ? |  | span_unknown;end_date_missing |
| 46241 | Kaka He Ta de Pengyoumen | 104 | Finished Airing | Nov 2010 to Mar 2011 | 0.4 (max) [not used: eps known] | span_partial;partial_span_not_used_episode_count_known |
| 46053 | Keke Cheng Chang Riji | 104 | Finished Airing | 2008 to ? |  | span_unknown;end_date_missing |
| 48342 | Kijeu CSI | 104 | Finished Airing | Jul 9, 2012 to Sep 15, 2014 | 2.2 |  |
| 45216 | Kuaile Dudu | 104 | Finished Airing | Jul 10, 2007 to ? |  | span_unknown;end_date_missing |
| 46695 | Kuaile Meng Duo Duo | 104 | Finished Airing | 2013 to ? |  | span_unknown;end_date_missing |
| 45678 | Kuaile Xiao Zheng Xing | 104 | Finished Airing | Dec 2012 to Jul 2013 | 0.7 (max) [not used: eps known] | span_partial;partial_span_not_used_episode_count_known |
| 31534 | Larva | 104 | Finished Airing | Mar 26, 2011 to Sep 24, 2011 | 0.5 |  |
| 31674 | Larva 3rd Season | 104 | Finished Airing | Aug 4, 2014 to Dec 7, 2015 | 1.3 |  |
| 47322 | Ling Ba Xue Tang: Bei Chi Diao de Chengyu Xilie | 104 | Finished Airing | Not available |  | span_unknown;start_date_missing;end_date_missing |
| 48203 | Metallion | 104 | Finished Airing | Feb 8, 2019 to Feb 28, 2020 | 1.1 |  |
| 44679 | Mimi Jihua | 104 | Finished Airing | 2002 to ? |  | span_unknown;end_date_missing |
| 46299 | Mugua Mugua | 104 | Finished Airing | 2010 to ? |  | span_unknown;end_date_missing |
| 45348 | Muzhi Xiong Kangji | 104 | Finished Airing | 2006 to ? |  | span_unknown;end_date_missing |
| 45915 | Nono Senlin | 104 | Finished Airing | Jan 25, 2009 to ? |  | span_unknown;end_date_missing |
| 41384 | Norimono Man: Mobile Land no Car-kun | 104 | Finished Airing | Apr 2, 2020 to Mar 24, 2022 | 2.0 |  |
| 48032 | Qi Qi He Nu Na | 104 | Finished Airing | Nov 6, 2020 to ? |  | span_unknown;end_date_missing |
| 47097 | Rang Mengxiang Qifei | 104 | Finished Airing | Not available |  | span_unknown;start_date_missing;end_date_missing |
| 19875 | Robotan | 104 | Finished Airing | Oct 4, 1966 to Sep 27, 1968 | 2.0 |  |
| 45662 | Rubi Yoyo 3 | 104 | Finished Airing | 2010 |  | span_unknown;end_date_missing |
| 43450 | Shao Nian Effendi | 104 | Finished Airing | 2012 to ? |  | span_unknown;end_date_missing |
| 46145 | Shenghuo Baike: Jiankang Jingsai | 104 | Finished Airing | Not available |  | span_unknown;start_date_missing;end_date_missing |
| 46503 | Shengri Meng Jingling | 104 | Finished Airing | 2012 to ? |  | span_unknown;end_date_missing |
| 45549 | Shuimu Juchang: Zhonghua Shangxia Wuqian Nian | 104 | Finished Airing | Not available |  | span_unknown;start_date_missing;end_date_missing |
| 2701 | Susie-chan to Marvy | 104 | Finished Airing | Apr 5, 1999 to Feb 3, 2000 | 0.8 |  |
| 32663 | Tama & Friends: Uchi no Tama Shirimasen ka? | 104 | Finished Airing | Oct 1, 2016 to Sep 27, 2018 | 2.0 |  |
| 46706 | Tantan Xiao Dongyuan | 104 | Finished Airing | Jul 2010 to Jul 2011 | 1.1 (max) [not used: eps known] | span_partial;partial_span_not_used_episode_count_known |
| 44700 | Taoqi Bao Ma Xiao Tiao | 104 | Finished Airing | May 1, 2008 to ? |  | span_unknown;end_date_missing |
| 6397 | Tentoumushi no Uta | 104 | Finished Airing | Oct 6, 1974 to Sep 26, 1976 | 2.0 |  |
| 44350 | Tianshang Diao Xia Ge Zhubajie | 104 | Finished Airing | Feb 9, 2005 to ? |  | span_unknown;end_date_missing |
| 33431 | Vicky and Johnny | 104 | Finished Airing | 2007 |  | span_unknown;end_date_missing |
| 46448 | Xiao Chong Chong You Da Zhihui | 104 | Finished Airing | Nov 18, 2010 to ? |  | span_unknown;end_date_missing |
| 43951 | Xiao Shenxian He Xiao Xiannu | 104 | Finished Airing | 1998 to ? |  | span_unknown;end_date_missing |
| 45938 | Xiao Shu Ping Ping | 104 | Finished Airing | 2010 to ? |  | span_unknown;end_date_missing |
| 44767 | Xiao Tu Xia: Kung Fu Xuexiao | 104 | Finished Airing | 2013 to ? |  | span_unknown;end_date_missing |
| 44768 | Xiao Tu Xia: Kung Fu Xuexiao 2nd Season | 104 | Finished Airing | 2014 to ? |  | span_unknown;end_date_missing |
| 45920 | Xiaokang Kang | 104 | Finished Airing | 2006 to ? |  | span_unknown;end_date_missing |
| 45472 | Xingxing Hu de Tiyan | 104 | Finished Airing | Oct 31, 2012 to ? |  | span_unknown;end_date_missing |
| 32807 | Xiong Chumo | 104 | Finished Airing | Jan 22, 2012 to 2012 | 0.9 (max) [not used: eps known] | span_partial;partial_span_not_used_episode_count_known |
| 32819 | Xiong Chumo: Conglin Zong Dong Yuan | 104 | Finished Airing | Jul 13, 2013 to Sep 25, 2014 | 1.2 |  |
| 32818 | Xiong Chumo: Huanqiu Da Maoxian | 104 | Finished Airing | Jul 30, 2012 to ? |  | span_unknown;end_date_missing |
| 46536 | Xiongmao Zou Tianya | 104 | Finished Airing | 2012 to ? |  | span_unknown;end_date_missing |
| 46350 | Yesheng Dongwu Baobao | 104 | Finished Airing | 2010 to ? |  | span_unknown;end_date_missing |
| 45858 | Yu Qilin Gushi Hui: Jingdian Gushi Zong Dong Yuan | 104 | Finished Airing | 2012 |  | span_unknown;end_date_missing |
| 46468 | Yuanlai Shi Zheyang | 104 | Finished Airing | Not available |  | span_unknown;start_date_missing;end_date_missing |
| 47927 | Yue Xiao Yue Kaixin | 104 | Finished Airing | 2013 to ? |  | span_unknown;end_date_missing |
| 45716 | Zhangbai Jingling | 104 | Finished Airing | Not available |  | span_unknown;start_date_missing;end_date_missing |
| 45854 | Zhonghua Xiao Yue Yun | 104 | Finished Airing | 2008 to ? |  | span_unknown;end_date_missing |
| 38138 | Zhu Zhu Xia: Jing Qiu Xiao Yingxiong | 104 | Finished Airing | May 18, 2018 to Mar 28, 2019 | 0.9 |  |
| 41635 | Zhu Zhu Xia: Jing Su Xiao Yingxiong | 104 | Finished Airing | Oct 25, 2019 to Dec 26, 2019 | 0.2 |  |
| 39798 | Zhu Zhu Xia: Konglong Riji | 104 | Finished Airing | Apr 29, 2019 to Aug 27, 2019 | 0.3 |  |
| 44353 | Zhu Zhu Xia: Shenhai Xiao Yingxiong | 104 | Finished Airing | Jul 15, 2020 to 2021 | 1.5 (max) [not used: eps known] | span_partial;partial_span_not_used_episode_count_known |
| 1482 | D.Gray-man | 103 | Finished Airing | Oct 3, 2006 to Sep 30, 2008 | 2.0 |  |
| 5618 | Dokonjou Gaeru | 103 | Finished Airing | Oct 7, 1972 to Sep 28, 1974 | 2.0 |  |
| 11268 | Ganso Tensai Bakabon | 103 | Finished Airing | Oct 6, 1975 to Sep 26, 1977 | 2.0 |  |
| 16530 | Ojamanga Yamada-kun | 103 | Finished Airing | Sep 28, 1980 to Oct 10, 1982 | 2.0 |  |
| 45892 | Salad Yingyu Leyuan | 103 | Finished Airing | 2007 to ? |  | span_unknown;end_date_missing |
| 48084 | Shuiguo Yongshi | 103 | Finished Airing | Sep 18, 2020 to ? |  | span_unknown;end_date_missing |
| 3077 | Warau Salesman | 103 | Finished Airing | Oct 17, 1989 to Sep 29, 1992 | 3.0 |  |
| 22043 | Fairy Tail (2014) | 102 | Finished Airing | Apr 5, 2014 to Mar 26, 2016 | 2.0 |  |
| 16908 | Ganbare! Oden-kun | 102 | Finished Airing | Jan 12, 2013 to Dec 27, 2014 | 1.9 |  |
| 1486 | Kodomo no Omocha (TV) | 102 | Finished Airing | Apr 5, 1996 to Mar 27, 1998 | 2.0 |  |
| 10137 | Manga Naruhodo Monogatari | 102 | Finished Airing | Apr 5, 1986 to Mar 26, 1988 | 2.0 |  |
| 738 | MÄR | 102 | Finished Airing | Apr 3, 2005 to Mar 25, 2007 | 2.0 |  |
| 46504 | Tao Donghua Pian | 102 | Finished Airing | Not available |  | span_unknown;start_date_missing;end_date_missing |
| 3975 | Uchi no 3 Shimai | 102 | Finished Airing | Apr 8, 2008 to Mar 30, 2010 | 2.0 |  |
| 41686 | Zo Zo Zo Zombie-kun (TV) | 102 | Finished Airing | Apr 16, 2020 to Dec 24, 2020 | 0.7 |  |
| 8195 | Guruguru Town Hanamaru-kun | 101 | Finished Airing | Oct 3, 1999 to Sep 29, 2001 | 2.0 |  |
| 18937 | Hakken Taiken Daisuki! Shimajirou | 101 | Finished Airing | Apr 7, 2008 to Mar 29, 2010 | 2.0 |  |
| 170 | Slam Dunk | 101 | Finished Airing | Oct 16, 1993 to Mar 23, 1996 | 2.4 |  |
| 1065 | Touch | 101 | Finished Airing | Mar 24, 1985 to Mar 22, 1987 | 2.0 |  |
| 46393 | Yule Zong Dong Yuan | 101 | Finished Airing | 2009 to 2010 | 2.0 (max) [not used: eps known] | span_partial;partial_span_not_used_episode_count_known |
| 43677 | Zigu Yingxiong Chu Shaonian | 101 | Finished Airing | 1995 to 1996 | 2.0 (max) [not used: eps known] | span_partial;partial_span_not_used_episode_count_known |
| 45395 | AU: Tong Qu Xilie | 100 | Finished Airing | 2018 to ? |  | span_unknown;end_date_missing |
| 32977 | Aggressive Retsuko | 100 | Finished Airing | Apr 2, 2016 to Mar 31, 2018 | 2.0 |  |
| 32717 | Aikatsu Stars! | 100 | Finished Airing | Apr 7, 2016 to Mar 29, 2018 | 2.0 |  |
| 45530 | Baobao Yue Xuetang: Xiha Maoxian Dao | 100 | Finished Airing | Not available |  | span_unknown;start_date_missing;end_date_missing |
| 44016 | Baobei Nuer Hao Mama: Kuaile De Jiating | 100 | Finished Airing | Nov 12, 2012 to ? |  | span_unknown;end_date_missing |
| 46254 | Chaoji YoYo | 100 | Finished Airing | 2010 to ? |  | span_unknown;end_date_missing |
| 47576 | Dahai Chengzhang Ji: Baowei Jiayuan | 100 | Finished Airing | 2017 to ? |  | span_unknown;end_date_missing |
| 47001 | Daode Sanbai Wen: Laozi Dingguagu | 100 | Finished Airing | 2015 to ? |  | span_unknown;end_date_missing |
| 20009 | Doubutsu Mura Monogatari | 100 | Finished Airing | Mar 30, 1970 to Jul 21, 1970 | 0.3 |  |
| 40906 | Dragon Quest: Dai no Daibouken (2020) | 100 | Finished Airing | Oct 3, 2020 to Oct 22, 2022 | 2.0 |  |
| 10527 | Duel Masters Cross | 100 | Finished Airing | Apr 5, 2008 to Mar 27, 2010 | 2.0 |  |
| 45991 | E Bao Leyuan | 100 | Finished Airing | Not available |  | span_unknown;start_date_missing;end_date_missing |
| 27369 | Eigo de Asobo: Tanken Goblin Tou | 100 | Finished Airing | Apr 2, 1990 to Mar 29, 1991 | 1.0 |  |
| 41494 | Feng Shen Bang Chuanqi | 100 | Finished Airing | Jul 5, 1999 to 2000 | 1.5 (max) [not used: eps known] | span_partial;partial_span_not_used_episode_count_known |
| 9949 | Fuwa Aoyun Manyouji | 100 | Finished Airing | 2007 to 2008 | 2.0 (max) [not used: eps known] | span_partial;partial_span_not_used_episode_count_known |
| 46621 | Gang Zi Tegong Dui | 100 | Finished Airing | 2012 to ? |  | span_unknown;end_date_missing |
| 2165 | Gegege no Kitarou (2007) | 100 | Finished Airing | Apr 1, 2007 to Mar 29, 2009 | 2.0 |  |
| 46244 | Gonglu Q Che Ba | 100 | Finished Airing | 2010 to 2012 | 3.0 (max) [not used: eps known] | span_partial;partial_span_not_used_episode_count_known |
| 47203 | Guaishou Jiazu | 100 | Finished Airing | 2015 to ? |  | span_unknown;end_date_missing |
| 2390 | Hoshi no Kirby | 100 | Finished Airing | Oct 6, 2001 to Sep 27, 2003 | 2.0 |  |
| 45893 | Huanbao Xiao Weishi | 100 | Finished Airing | 2009 to ? |  | span_unknown;end_date_missing |
| 44749 | Huanle Baobao | 100 | Finished Airing | 2011 to ? |  | span_unknown;end_date_missing |
| 46529 | Kaixin Lianlian Kan | 100 | Finished Airing | Not available |  | span_unknown;start_date_missing;end_date_missing |
| 46456 | Kele Gou | 100 | Finished Airing | 2011 to ? |  | span_unknown;end_date_missing |
| 46360 | Kuai Yue Jiating | 100 | Finished Airing | 2011 to ? |  | span_unknown;end_date_missing |
| 46904 | Mala Fuzi | 100 | Finished Airing | 2014 to ? |  | span_unknown;end_date_missing |
| 10136 | Manga Doushite Monogatari | 100 | Finished Airing | Apr 7, 1984 to Mar 29, 1986 | 2.0 |  |
| 46435 | Meishu Guan Zhi Ye | 100 | Finished Airing | Not available |  | span_unknown;start_date_missing;end_date_missing |
| 45341 | Menghuan Bu Bu Xing | 100 | Finished Airing | 2014 to ? |  | span_unknown;end_date_missing |
| 33599 | Na Sa Er Ding | 100 | Finished Airing | Dec 22, 2014 to Jan 15, 2015 | 0.1 |  |
| 46070 | Oow: Zhihui Baodian | 100 | Finished Airing | 2009 to ? |  | span_unknown;end_date_missing |
| 4331 | Penguin no Mondai | 100 | Finished Airing | Apr 5, 2008 to Mar 20, 2009 | 1.0 |  |
| 45994 | Qiu Pao Senlin | 100 | Finished Airing | Sep 2009 to ? |  | span_unknown;end_date_missing |
| 45964 | Qixiang Bai Wen | 100 | Finished Airing | 2008 to ? |  | span_unknown;end_date_missing |
| 47925 | Quwei Heshang | 100 | Finished Airing | Not available |  | span_unknown;start_date_missing;end_date_missing |
| 3869 | Sakura Momoko Gekijou: Coji-Coji | 100 | Finished Airing | Oct 4, 1997 to Sep 25, 1999 | 2.0 |  |
| 46934 | Shen He DanDan | 100 | Finished Airing | Not available |  | span_unknown;start_date_missing;end_date_missing |
| 46356 | Shuo Yue Yingxiong Chuan | 100 | Finished Airing | Dec 27, 2011 to ? |  | span_unknown;end_date_missing |
| 45712 | Tansuo Diqiucun | 100 | Finished Airing | 2015 to ? |  | span_unknown;end_date_missing |
| 47554 | Tunshu Zhen Lequ Sanzijing | 100 | Finished Airing | 2017 to ? |  | span_unknown;end_date_missing |
| 46380 | Wudi YoYo | 100 | Finished Airing | 2011 to ? |  | span_unknown;end_date_missing |
| 46225 | Wulin Waizhuan | 100 | Finished Airing | 2010 to ? |  | span_unknown;end_date_missing |
| 43985 | Xi Yangyang Yu Hui Tailang: Gei Kuaile Jiayou | 100 | Finished Airing | Oct 15, 2011 to ? |  | span_unknown;end_date_missing |
| 43983 | Xi Yangyang Yu Hui Tailang: Yangyang Kuaile De Yi Nian | 100 | Finished Airing | May 1, 2010 to ? |  | span_unknown;end_date_missing |
| 46041 | Xia Qiao Jie | 100 | Finished Airing | 2010 to ? |  | span_unknown;end_date_missing |
| 44018 | Xiao Song Dangjia | 100 | Finished Airing | Apr 13, 2008 to ? |  | span_unknown;end_date_missing |
| 45776 | Xiao Xiao Lushi | 100 | Finished Airing | 2005 to ? |  | span_unknown;end_date_missing |
| 47348 | Xiao Xing de Zhongguo Mingzhu Zhi Lu | 100 | Finished Airing | 2012 to ? |  | span_unknown;end_date_missing |
| 46259 | Xiha Youji | 100 | Finished Airing | 2010 to ? |  | span_unknown;end_date_missing |
| 43925 | Xin Datou Er Zi He Xiao Tou Baba 4th Season | 100 | Finished Airing | Jul 17, 2017 to ? |  | span_unknown;end_date_missing |
| 43926 | Xin Datou Er Zi He Xiao Tou Baba 5th Season | 100 | Finished Airing | Feb 5, 2018 to ? |  | span_unknown;end_date_missing |
| 43927 | Xin Datou Er Zi He Xiao Tou Baba 6th Season | 100 | Finished Airing | 2019 to ? |  | span_unknown;end_date_missing |
| 44763 | Xiyou Chaoji Fen | 100 | Finished Airing | May 2015 to ? |  | span_unknown;end_date_missing |
| 44760 | Xiyou Xin Chuan: Qingshaonian Ziwo Fanghu | 100 | Finished Airing | May 2010 to ? |  | span_unknown;end_date_missing |
| 45905 | Yi Tang Piyingxi Chengyu Gushi | 100 | Finished Airing | 2009 to ? |  | span_unknown;end_date_missing |
| 46758 | Yi Tang Piyingxi Sunzi Bingfa | 100 | Finished Airing | 2009 to ? |  | span_unknown;end_date_missing |
| 47330 | Zhen Hai Baowei Zhan | 100 | Finished Airing | 2016 to ? |  | span_unknown;end_date_missing |
| 46638 | Zhu Cheng Man Youji | 100 | Finished Airing | 2012 to ? |  | span_unknown;end_date_missing |
| 46458 | Zi Baobao Leyuan | 100 | Finished Airing | Jul 10, 2011 to ? |  | span_unknown;end_date_missing |
| 2686 | Tetsujin 28-gou | 96 | Finished Airing | Oct 20, 1963 to Nov 24, 1965 | 2.1 |  |
| 3159 | The Kabocha Wine | 95 | Finished Airing | Jul 5, 1982 to Aug 27, 1984 | 2.1 |  |
| 3130 | Kaibutsu-kun (1980) | 94 | Finished Airing | Sep 2, 1980 to Sep 28, 1982 | 2.1 |  |
| 45 | Rurouni Kenshin: Meiji Kenkaku Romantan | 94 | Finished Airing | Jan 10, 1996 to Sep 8, 1998 | 2.7 |  |
| 40089 | Pittanko!! Nekozakana | 93 | Finished Airing | Oct 9, 2017 to Dec 23, 2019 | 2.2 |  |
| 19291 | Pokemon XY | 93 | Finished Airing | Oct 17, 2013 to Oct 22, 2015 | 2.0 |  |
| 30116 | Yancharu Moncha | 80 | Finished Airing | Apr 5, 1999 to Mar 30, 2002 | 3.0 |  |
| 11457 | Chibi☆Devi! | 75 | Finished Airing | Oct 10, 2011 to Feb 17, 2014 | 2.4 |  |
| 23973 | Fuku-chan | 71 | Finished Airing | Feb 11, 1982 to Mar 27, 1984 | 2.1 |  |
| 8899 | Kaitei Shounen Marine | 65 | Finished Airing | Jan 13, 1969 to Sep 2, 1971 | 2.6 |  |
| 5908 | Chinpui | 56 | Finished Airing | Feb 11, 1989 to Apr 18, 1991 | 2.2 |  |
| 38525 | Chuldong! Super Wings | 52 | Finished Airing | Sep 1, 2013 to Feb 25, 2016 | 2.5 |  |
| 48207 | Misultamheomdae | 52 | Finished Airing | Aug 29, 2011 to Dec 12, 2013 | 2.3 |  |
| 18845 | Ninja Hattori-kun (2012) | 52 | Finished Airing | May 13, 2012 to Feb 16, 2015 | 2.8 |  |
| 2543 | Robin Hood no Daibouken | 52 | Finished Airing | Jul 29, 1990 to Oct 28, 1992 | 2.2 |  |

## Partial, uncertain, or missing date cases

1069 rows require awareness or review.

| MAL ID | Title | Episodes | Aired raw | Span kind | Span used | Flags |
|---:|---|---:|---|---|---|---|
| 8999 | Origami Warriors | 52 | 2004 | unknown | False | span_unknown;end_date_missing |
| 9868 | Chengyu Donghua Lang | 180 | Mar 10, 1987 to 1989 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 9947 | Lan Mao Taoqi 3000 Wen | 3000 | Oct 8, 1999 to 2008 | partial_max | False | title_mismatch;span_partial;partial_span_not_used_episode_count_known |
| 9948 | Wo Wei Ge Kuang | 52 | Aug 6, 2001 to 2002 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 9949 | Fuwa Aoyun Manyouji | 100 | 2007 to 2008 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 9955 | Da Zuiba Dudu | 52 | 2007 to 2008 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 9956 | Gu Huo Xiang Jia Tou | 52 | 2005 to 2007 | partial_max | False | title_mismatch;span_partial;partial_span_not_used_episode_count_known |
| 10236 | Kagee Grimm Douwa | 52 | 1980 to 1981 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 10953 | Pants Pankurou | 85 | Apr 2004 to Mar 2008 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 11919 | Zoku Attacker You! Kin Medal e no Michi | 52 | 2008 | unknown | False | span_unknown;end_date_missing |
| 12145 | Backkom | 52 | 2005 | unknown | False | span_unknown;end_date_missing |
| 19311 | Turuturutu Narongi | 52 | Dec 2004 to Jan 2006 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 19325 | Kwaegeol Longman Narongi | 52 | Jan 2006 to Mar 2007 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 23799 | Dango San Kyoudai Attoiuma Gekijou | 50 | Oct 1999 to Mar 2004 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 23915 | The Adventures of Hello Kitty & Friends | 52 | Feb 18, 2008 to 2009 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 25965 | Backkom 2 | 52 | 2007 | unknown | False | span_unknown;end_date_missing |
| 25967 | Backkom Sports | 52 | 2009 | unknown | False | span_unknown;end_date_missing |
| 28087 | Ehon Yose | 73 | Apr 2006 to Nov 11, 2023 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 29527 | Kagee Mukashibanashi | 65 | 1976 to 1979 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 30118 | Futari wa Nakayoshi: Goo to Sue | 84 | Apr 1991 to Feb 1994 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 31150 | Xi Yangyang Yu Hui Tailang | 530 | Aug 3, 2005 to 2008 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 31698 | Zhan Long Si Qu | 64 | 2009 | unknown | False | span_unknown;end_date_missing |
| 31965 | Balala Xiao Mo Xian: Qiji Wubu | 52 | Apr 19, 2013 to Apr 2014 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 32807 | Xiong Chumo | 104 | Jan 22, 2012 to 2012 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 32818 | Xiong Chumo: Huanqiu Da Maoxian | 104 | Jul 30, 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 32821 | Xiong Chumo: Dongri Le Fantian | 52 | Jul 10, 2015 to ? | unknown | False | span_unknown;end_date_missing |
| 33431 | Vicky and Johnny | 104 | 2007 | unknown | False | span_unknown;end_date_missing |
| 33583 | Nana Moon | 52 | Jan 15, 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 33670 | Xingji Biaoche Wang | 52 | Feb 1, 2006 to Jun 2006 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 34234 | Ohayou! Kokekkou-san | 50 | Oct 2, 2016 to Sep 17, 2016 | invalid | False | invalid_span_range |
| 34676 | Xiong Chumo: Xiari Lianlian Kan | 52 | Feb 13, 2016 to 2016 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 34677 | Xiong Chumo: Qiu Ri Tuantuanzhuan | 52 | Jun 9, 2016 to 2016 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 36429 | Zhen Gyi Hong Shi | 52 | Oct 4, 2014 to Nov 2014 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 36736 | Shikato | 135 | Oct 1992 to 1993 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 37219 | Xiongmao He Xiao Yan Shu | 52 | Mar 28, 2016 to 2017 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 37300 | Xiao Liyu Lixian Ji | 52 | Jun 1, 2007 to ? | unknown | False | span_unknown;end_date_missing |
| 38092 | Chiro-wa Chingu-deul | 52 | Aug 27, 2007 to ? | unknown | False | span_unknown;end_date_missing |
| 38094 | Kkaemo-ui Moheom | 84 | 1998 | unknown | False | span_unknown;end_date_missing |
| 38122 | Zhu Zhu Xia: Jimu Shijie de Tonghua | 52 | Sep 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 38123 | Zhu Zhu Xia: Xingfu Jiuyuan Dui | 52 | Sep 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 38124 | Zhu Zhu Xia: Bian Shen Xiao Ying Xiong | 52 | Dec 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 38125 | Zhu Zhu Xia: Bian Shen Zhandu | 52 | Aug 10, 2014 to ? | unknown | False | span_unknown;end_date_missing |
| 38127 | Zhu Zhu Xia: Wu Ling Shou Wei Zhe | 52 | Sep 18, 2015 to Dec 2015 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 38136 | Zhu Zhu Xia: Zhong Ji Jue Zhan - Qian Ye Pian | 52 | Jun 10, 2015 to Aug 2015 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 39122 | Hong Mao Lan Tu: Kaixin Yike | 96 | 2005 to ? | unknown | False | span_unknown;end_date_missing |
| 39123 | Hong Mao Lan Tu: Konglong Shijie | 90 | 2005 to ? | unknown | False | span_unknown;end_date_missing |
| 39124 | Hong Mao Lan Tu: Le Fantian | 64 | 2005 to ? | unknown | False | span_unknown;end_date_missing |
| 39125 | Hong Mao Lan Tu: Maoyan Kan Yuzhou | 97 | 2005 to ? | unknown | False | span_unknown;end_date_missing |
| 39126 | Hong Mao Lan Tu: Ni Wen Wo Da | 83 | 2005 to ? | unknown | False | span_unknown;end_date_missing |
| 39128 | Hong Mao Lan Tu: Xiao Youmo | 84 | 2005 to ? | unknown | False | span_unknown;end_date_missing |
| 39129 | Hong Mao Lan Tu: Qi Xia Chuan | 108 | Sep 5, 2006 to ? | unknown | False | span_unknown;end_date_missing |
| 39131 | Hong Mao Lan Tu: Zhang Jian Zou Tianya | 108 | Jan 6, 2008 to ? | unknown | False | span_unknown;end_date_missing |
| 39133 | Hong Mao Lan Tu: Guangming Jian | 79 | Jun 18, 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 39135 | Hong Mao Lan Tu: Yongzhe Guilai | 52 | Jan 11, 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 39136 | Hong Mao Lan Tu: Haidi Lixian Ji | 52 | Apr 1, 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 39137 | Hong Mao Lan Tu: Meng Guo Li Xian Ji | 56 | Aug 17, 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 39139 | Hong Mao Lan Tu: Kuaile Shizi | 80 | Nov 26, 2014 to ? | unknown | False | span_unknown;end_date_missing |
| 39634 | Sonyeonjangsu | 50 | 1982 to 1997 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 39936 | Nezha Chuanqi | 52 | Jun 1, 2003 to Jul 2004 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 41416 | Konglong Baobei: Longshen Yongshi | 52 | Oct 1, 2009 to ? | unknown | False | span_unknown;end_date_missing |
| 41494 | Feng Shen Bang Chuanqi | 100 | Jul 5, 1999 to 2000 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 42033 | Jingju Mao | 60 | Dec 28, 2015 to ? | unknown | False | span_unknown;end_date_missing |
| 42263 | Konglong Baobei: Longshen Yongshi 2 | 52 | Oct 18, 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 42264 | Konglong Baobei: Longshen Yongshi 3 | 52 | 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 42922 | Q-Borg | 52 | 2012 | unknown | False | span_unknown;end_date_missing |
| 43303 | Lei Su Deng: Yi Fei Chong Tian | 52 | Oct 31, 2011 to 2012 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 43305 | Yi Fei Chong Tian: Tianji Zhang Qi | 52 | Jan 16, 2015 to ? | unknown | False | span_unknown;end_date_missing |
| 43450 | Shao Nian Effendi | 104 | 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 43677 | Zigu Yingxiong Chu Shaonian | 101 | 1995 to 1996 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 43678 | Kuai Yue Jia Jia Che | 52 | 1997 | unknown | False | span_unknown;end_date_missing |
| 43843 | Renshen Wangguo | 52 | 1997 | unknown | False | span_unknown;end_date_missing |
| 43853 | Ouch, Mama! | 52 | Jun 1, 2000 to ? | unknown | False | span_unknown;end_date_missing |
| 43863 | Bravo Dong Dong | 52 | 2002 to 2005 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 43875 | Bai Ge Dao | 52 | 2003 | unknown | False | span_unknown;end_date_missing |
| 43877 | Da Yingxiong Di Qing | 52 | Jan 24, 2003 to ? | unknown | False | span_unknown;end_date_missing |
| 43887 | Da Erduo Tutu: Tutu Zhihui Wangguo | 60 | 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 43889 | Tiancai Faming Jia | 52 | Apr 20, 2003 to ? | unknown | False | span_unknown;end_date_missing |
| 43891 | Zhonghua Meide | 99 | 2004 | unknown | False | span_unknown;end_date_missing |
| 43892 | Shuai Gou Hei Pi | 52 | Nov 15, 2003 to ? | unknown | False | span_unknown;end_date_missing |
| 43896 | Xiao Zhuoma | 52 | 2008 | unknown | False | span_unknown;end_date_missing |
| 43920 | Datou Er Zi He Xiao Tou Baba | 156 | 1995 to 2002 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 43922 | Xin Datou Er Zi He Xiao Tou Baba | 50 | Nov 28, 2013 to 2014 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 43924 | Xin Datou Er Zi He Xiao Tou Baba 3rd Season | 150 | Jul 16, 2015 to 2017 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 43925 | Xin Datou Er Zi He Xiao Tou Baba 4th Season | 100 | Jul 17, 2017 to ? | unknown | False | span_unknown;end_date_missing |
| 43926 | Xin Datou Er Zi He Xiao Tou Baba 5th Season | 100 | Feb 5, 2018 to ? | unknown | False | span_unknown;end_date_missing |
| 43927 | Xin Datou Er Zi He Xiao Tou Baba 6th Season | 100 | 2019 to ? | unknown | False | span_unknown;end_date_missing |
| 43948 | Taiyang Zhizi | 52 | 1992 to ? | unknown | False | span_unknown;end_date_missing |
| 43951 | Xiao Shenxian He Xiao Xiannu | 104 | 1998 to ? | unknown | False | span_unknown;end_date_missing |
| 43953 | Xiao Hutu Shen | 52 | 1998 | unknown | False | span_unknown;end_date_missing |
| 43954 | Shen Nao Cong Zi | 52 | Apr 1997 to ? | unknown | False | span_unknown;end_date_missing |
| 43955 | Wan Wan Qian Qian Weisheme | 52 | 1999 to ? | unknown | False | span_unknown;end_date_missing |
| 43956 | Xuewen Mao Jiao Hanzi | 52 | 1998 to ? | unknown | False | span_unknown;end_date_missing |
| 43958 | Haier Xiongdi | 212 | 1995 to 2001 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 43959 | Haier Xiongdi Yuzhou Da Maoxian | 54 | Sep 17, 2018 to ? | unknown | False | span_unknown;end_date_missing |
| 43960 | Xin Sanzijing | 50 | 1999 to ? | unknown | False | span_unknown;end_date_missing |
| 43965 | De Du Xiao Heshang | 52 | 2001 to ? | unknown | False | span_unknown;end_date_missing |
| 43966 | Konglong Xuexiao | 52 | Apr 2000 to ? | unknown | False | span_unknown;end_date_missing |
| 43982 | Xi Yangyang Yu Hui Tailang: Yangyang Yundonghui | 60 | Oct 23, 2008 to ? | unknown | False | span_unknown;end_date_missing |
| 43983 | Xi Yangyang Yu Hui Tailang: Yangyang Kuaile De Yi Nian | 100 | May 1, 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 43984 | Xi Yangyang Yu Hui Tai Lang: Qi Si Miao Xiang Xi Yangyang | 60 | Jul 6, 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 43985 | Xi Yangyang Yu Hui Tailang: Gei Kuaile Jiayou | 100 | Oct 15, 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 43986 | Xi Yangyang Yu Hui Tailang: Jingji Da Lianmeng | 60 | Jun 30, 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 43987 | Xi Yangyang Yu Hui Tailang: Kaixin Riji | 60 | Dec 8, 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 43988 | Xi Yangyang Yu Hui Tailang: Kaixin Fangshenshi | 60 | Jul 26, 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 43989 | Xi Yangyang Yu Hui Tailang: Lan Yangyang Dang Dachu | 52 | Dec 20, 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 43990 | Xi Yangyang Yu Hui Tailang: Yangyang Xiao Xinyuan | 60 | Jul 30, 2014 to ? | unknown | False | span_unknown;end_date_missing |
| 43991 | Xi Yangyang Yu Hui Tailang: Yichu Da Maoxian | 60 | Sep 4, 2014 to ? | unknown | False | span_unknown;end_date_missing |
| 43992 | Xi Yangyang Yu Hui Tailang: Mama Le Fengkuang | 60 | Feb 12, 2015 to ? | unknown | False | span_unknown;end_date_missing |
| 43993 | Xi Yangyang Yu Hui Tailang: Yuanshi Shijie Lixian Ji | 60 | Aug 17, 2015 to ? | unknown | False | span_unknown;end_date_missing |
| 43994 | Xi Yangyang Yu Hui Tailang: Xiha Chuang Shijie | 60 | Jan 15, 2016 to ? | unknown | False | span_unknown;end_date_missing |
| 43995 | Xi Yangyang Yu Hui Tailang: Yangyang Xiao Zhentan | 60 | Jul 9, 2016 to ? | unknown | False | span_unknown;end_date_missing |
| 43996 | Xi Yangyang Yu Hui Tailang: Shenhai Lixian Ji | 60 | Jan 9, 2017 to ? | unknown | False | span_unknown;end_date_missing |
| 43997 | Xi Yangyang Yu Hui Tailang: Faming Da Zuozhan | 60 | Jul 12, 2017 to ? | unknown | False | span_unknown;end_date_missing |
| 43998 | Xi Yangyang Yu Hui Tailang: Qihuan Tiankong Dao | 60 | Jan 27, 2018 to ? | unknown | False | span_unknown;end_date_missing |
| 43999 | Xi Yangyang Yu Hui Tailang: Yang Cun Shouhuzhe | 60 | Jan 18, 2019 to ? | unknown | False | span_unknown;end_date_missing |
| 44000 | Xi Yangyang Yu Hui Tailang: Kua Shikong Jiu Bing | 60 | Jul 12, 2019 to ? | unknown | False | span_unknown;end_date_missing |
| 44001 | Xi Yangyang Yu Hui Tailang: Qiqu Waixing Ke | 60 | Jan 10, 2020 to ? | unknown | False | span_unknown;end_date_missing |
| 44004 | Xi Yangyang Yu Hui Tailang: Man Jing Tou | 60 | Jul 14, 2017 to ? | unknown | False | span_unknown;end_date_missing |
| 44016 | Baobei Nuer Hao Mama: Kuaile De Jiating | 100 | Nov 12, 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 44018 | Xiao Song Dangjia | 100 | Apr 13, 2008 to ? | unknown | False | span_unknown;end_date_missing |
| 44031 | Jushen Zhan Ji Dui: Guidao Xianfeng | 52 | 2020 to ? | unknown | False | span_unknown;end_date_missing |
| 44103 | Kaixin Baobei | 52 | Jul 2, 2010 to 2010 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 44104 | Kaixin Baobei: Kaixin Chaoren | 52 | Jan 2011 to 2011 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 44105 | Kaixin Baobei: Kaixin Chao Renda Zuozhan | 52 | Jul 16, 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 44108 | Kaixin Baobei: Kaixin Da Maoxian | 52 | Jan 9, 2012 to 2012 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 44109 | Kaixin Baobei: Kaixin Xing Xingqiu | 52 | Aug 4, 2012 to 2013 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 44110 | Kaixin Baobei: Gu Ling Xing Lixian Ji | 52 | Apr 27, 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 44111 | Kaixin Baobei: Kaixin Lianmeng Zhengba Zhan | 52 | Jan 6, 2014 to 2014 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 44114 | Kaixin Chaoren Lianmeng: Chao Shikong Baowei Zhan | 52 | Aug 7, 2015 to ? | unknown | False | span_unknown;end_date_missing |
| 44115 | Kaixin Chaoren Lianmeng: Yingxiong Guilai | 52 | Jul 16, 2016 to ? | unknown | False | span_unknown;end_date_missing |
| 44116 | Kaixin Chaoren Lianmeng: Xingji Weiji | 52 | Aug 22, 2017 to ? | unknown | False | span_unknown;end_date_missing |
| 44117 | Kaixin Chaoren Lianmeng: Xingji Lianmeng | 52 | Feb 4, 2019 to ? | unknown | False | span_unknown;end_date_missing |
| 44118 | Kaixin Chaoren Lianmeng: Nengyuan He Shouhu Zhe | 52 | Mar 1, 2020 to ? | unknown | False | span_unknown;end_date_missing |
| 44119 | Kaixin Chaoren Lianmeng: Xingzhi Li | 52 | Oct 12, 2020 to ? | unknown | False | span_unknown;end_date_missing |
| 44121 | Kaixin Chaoren: Baoxiao Xing Xingqiu | 52 | Feb 7, 2016 to ? | unknown | False | span_unknown;end_date_missing |
| 44132 | Qin Shi Mingyue: Xiao Chuangjianghu | 52 | 2010 | unknown | False | span_unknown;end_date_missing |
| 44133 | Qin Shi Mingyue: Xiao Chuangjianghu 2nd Season | 52 | 2012 | unknown | False | span_unknown;end_date_missing |
| 44135 | Xiong Chumo: Xiongxiong Leyuan 2 | 52 | Jun 9, 2018 to ? | unknown | False | span_unknown;end_date_missing |
| 44136 | Xiong Chumo: Tanxian Riji 2 | 52 | Dec 11, 2019 to ? | unknown | False | span_unknown;end_date_missing |
| 44137 | Xiong Chumo: Xiongxiong Leyuan 3 | 52 | Oct 3, 2019 to ? | unknown | False | span_unknown;end_date_missing |
| 44138 | Xiong Chumo: Quaishou Jihua | 52 | Oct 1, 2020 to ? | unknown | False | span_unknown;end_date_missing |
| 44162 | Mole Zhuang Yuan | 52 | Jun 20, 2011 to 2011 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 44163 | Mole Zhuang Yuan 2nd Season | 52 | Mar 10, 2012 to 2012 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 44164 | Mole Zhuang Yuan 3rd Season | 52 | Mar 16, 2013 to 2013 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 44166 | Xiaohu Huan Xiang | 78 | 2001 to ? | unknown | False | span_unknown;end_date_missing |
| 44168 | Dongfang Shen Wa | 52 | Dec 30, 2005 to ? | unknown | False | span_unknown;end_date_missing |
| 44169 | Dongfang Shen Wa 2nd Season | 52 | Jan 17, 2009 to ? | unknown | False | span_unknown;end_date_missing |
| 44171 | Kewang Lantian | 52 | Oct 2006 to ? | unknown | False | span_unknown;end_date_missing |
| 44175 | Shaolin Hai Bao | 51 | Apr 24, 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 44176 | Mei Hou Wang (2010) | 52 | Jan 25, 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 44177 | Dajiao Niu Meng Gongchang | 156 | Apr 23, 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 44178 | Sui Tang Heroes | 52 | Sep 1, 2002 to ? | unknown | False | span_unknown;end_date_missing |
| 44179 | Qin Han Yingxiong Zhuan | 52 | Jan 12, 2011 to 2011 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 44181 | Xiao Jigong | 52 | Jun 20, 2016 to 2016 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 44182 | Mianhua Tang He Yunduo Mama | 240 | Oct 28, 2016 to ? | unknown | False | span_unknown;end_date_missing |
| 44280 | Guo Bao Tegong | 52 | Apr 1, 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 44282 | Guo Bao Tegong 2 | 52 | Jan 30, 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 44283 | Guo Bao Tegong 3 | 52 | Mar 21, 2014 to ? | unknown | False | span_unknown;end_date_missing |
| 44285 | Guo Bao Tegong 4: Kai Zhi Hun | 52 | Sep 12, 2017 to ? | unknown | False | span_unknown;end_date_missing |
| 44287 | Bai Bian Ji Shou: Luo Luo Lixian Ji | 52 | Jan 1, 2008 to ? | unknown | False | span_unknown;end_date_missing |
| 44293 | Gangtie Feilong | 50 | May 25, 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 44297 | Gangtie Feilong 3: Shanhai Shenshou Lu | 52 | Nov 6, 2020 to ? | unknown | False | span_unknown;end_date_missing |
| 44301 | Tiejia Wei Chong Zhi Qi Ren Wang | 52 | Mar 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 44349 | Rubi Yoyo Jiaoyu Xilie: Kuaile Chengzhang | 52 | 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 44350 | Tianshang Diao Xia Ge Zhubajie | 104 | Feb 9, 2005 to ? | unknown | False | span_unknown;end_date_missing |
| 44351 | Jingling Shiji | 52 | May 15, 2006 to ? | unknown | False | span_unknown;end_date_missing |
| 44353 | Zhu Zhu Xia: Shenhai Xiao Yingxiong | 104 | Jul 15, 2020 to 2021 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 44363 | Hong Mao Lan Tu MTV | 65 | 2005 to ? | unknown | False | span_unknown;end_date_missing |
| 44365 | Tonghua Wangguo Lixian Ji | 80 | 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 44366 | QiQi KeKe Lixian Ji | 210 | Sep 28, 2006 to ? | unknown | False | span_unknown;end_date_missing |
| 44368 | Xi Mu Ba Long Jiazu | 88 | 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 44369 | QiQi KeKe Shuo Konglong | 365 | Jul 7, 2009 to ? | unknown | False | span_unknown;end_date_missing |
| 44370 | Shen Chu Xiaofu Gui | 132 | Aug 2007 to ? | unknown | False | span_unknown;end_date_missing |
| 44371 | Tu Baobao He San Jian Shenqi Baobei | 164 | 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 44393 | Shen Shou Jin Gang 2: Tianshen De Shou | 52 | May 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 44399 | Jing Ma Zhanshi | 130 | Jul 26, 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 44403 | Konglong Baobei: Shiluo De Wenming | 52 | Feb 12, 2015 to ? | unknown | False | span_unknown;end_date_missing |
| 44434 | Menghuan Zhen | 130 | Nov 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 44440 | Dou Long Zhanshi | 60 | Jul 1, 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 44441 | Dou Long Zhanshi 2: Xing Long Sheng Yu | 60 | Nov 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 44450 | Zhengyi Xiao Tu Jing | 120 | Jun 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 44452 | Jiu Hua Xiao Heshang | 104 | 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 44454 | Doby Disy: Ai Tanxian | 52 | Mar 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 44455 | Doby Disy: Ku Bi Xiao Zhentan | 52 | Apr 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 44456 | Doby Disy: Hanzi Xiao Zhentan | 52 | May 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 44464 | Shenlong Zhengjiu Dui: Yuanqi Xing Hun | 52 | Dec 8, 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 44465 | Pili Yongshi: Yuanqi Yongzhe | 52 | Dec 2014 to ? | unknown | False | span_unknown;end_date_missing |
| 44467 | Wu Long Xiao Zi | 78 | Jan 30, 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 44471 | Mu Qi Ling 2: Sheng Tian Ling Zhong | 52 | Jan 23, 2016 to ? | unknown | False | span_unknown;end_date_missing |
| 44472 | Mu Qi Ling 3: Qi Ling Zhi Xin | 52 | Dec 28, 2018 to ? | unknown | False | span_unknown;end_date_missing |
| 44475 | Shui Man Jinshan | 52 | Mar 13, 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 44476 | Zhihui Zidan Che | 52 | Apr 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 44477 | Shenqi A You | 52 | 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 44478 | Shenqi A You: Zui Qiang Liuxing Ren | 52 | 2016 to ? | unknown | False | span_unknown;end_date_missing |
| 44479 | Xiao Ji Bu Hao Re | 418 | 2008 to ? | unknown | False | span_unknown;end_date_missing |
| 44486 | Xiao Ji Bu Hao Re: Xian Dan Si | 78 | 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 44492 | Yu Qi Lin: Xian Ling Qi Yu | 52 | Jul 2011 to Jul 2013 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 44493 | Zhandou Ba Ling Shou | 52 | Apr 21, 2016 to ? | unknown | False | span_unknown;end_date_missing |
| 44494 | Gang Jia Xiaolong Xia | 52 | Nov 24, 2016 to ? | unknown | False | span_unknown;end_date_missing |
| 44503 | Xiao Po Hai | 130 | 2002 to ? | unknown | False | span_unknown;end_date_missing |
| 44639 | Hou Wang Chuan | 52 | May 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 44676 | PP Le Fantian | 140 | May 2008 to ? | unknown | False | span_unknown;end_date_missing |
| 44679 | Mimi Jihua | 104 | 2002 to ? | unknown | False | span_unknown;end_date_missing |
| 44689 | Shen Bing Xiaojiang | 52 | Oct 4, 2007 to ? | unknown | False | span_unknown;end_date_missing |
| 44692 | Shen Bing Xiaojiang 2 | 52 | Jan 20, 2018 to ? | unknown | False | span_unknown;end_date_missing |
| 44697 | Xiao Shu He Da Xiang De Chuangyi TV | 90 | 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 44700 | Taoqi Bao Ma Xiao Tiao | 104 | May 1, 2008 to ? | unknown | False | span_unknown;end_date_missing |
| 44708 | Hei Lian Da Baogong | 58 | May 28, 2009 to ? | unknown | False | span_unknown;end_date_missing |
| 44719 | Xiao Yingtao 3rd Season | 52 | 2009 | unknown | False | span_unknown;end_date_missing |
| 44720 | Xiao Yingtao: Youmo Baodian | 52 | 2010 | unknown | False | span_unknown;end_date_missing |
| 44743 | Hao Hao Wenzi Guo | 130 | 2009 to ? | unknown | False | span_unknown;end_date_missing |
| 44749 | Huanle Baobao | 100 | 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 44753 | Maomao Wang Lixian Ji | 52 | May 7, 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 44760 | Xiyou Xin Chuan: Qingshaonian Ziwo Fanghu | 100 | May 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 44763 | Xiyou Chaoji Fen | 100 | May 2015 to ? | unknown | False | span_unknown;end_date_missing |
| 44765 | Tu Xia Chuanqi Xuewu Pian | 52 | Jan 13, 2014 to ? | unknown | False | span_unknown;end_date_missing |
| 44767 | Xiao Tu Xia: Kung Fu Xuexiao | 104 | 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 44768 | Xiao Tu Xia: Kung Fu Xuexiao 2nd Season | 104 | 2014 to ? | unknown | False | span_unknown;end_date_missing |
| 44777 | Roco Wangguo Da Maoxian | 52 | Aug 1, 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 44778 | Roco Wangguo Da Maoxian 2: En Zuo Riji | 52 | Apr 9, 2014 to ? | unknown | False | span_unknown;end_date_missing |
| 44810 | Duo Bao Xingyun Xing | 52 | 2005 to ? | unknown | False | span_unknown;end_date_missing |
| 44811 | Duo Bao Xingyun Xing 2 | 52 | 2009 to ? | unknown | False | span_unknown;end_date_missing |
| 44812 | Duo Bao Xingyun Xing 3 | 52 | Apr 9, 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 44813 | Duo Bao Xingyun Xing 4 | 104 | 2015 to ? | unknown | False | span_unknown;end_date_missing |
| 44861 | Q Ban Sanguo: San Xiaoqiang | 52 | 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 44890 | Fengle! Gui Bao | 52 | Feb 6, 2018 to ? | unknown | False | span_unknown;end_date_missing |
| 44911 | Jujinghuishen Bang | 52 | Oct 8, 2015 to 2016 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 44926 | Xiao Zhu Banna | 52 | Aug 27, 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 44927 | Xiao Zhu Banna 2 | 52 | 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 44928 | Xiao Zhu Banna 3 | 52 | 2015 to ? | unknown | False | span_unknown;end_date_missing |
| 44958 | Shuiguo Baobei | 52 | 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 44965 | Xingji Xiao Mayi: Huanqiu Zhui Meng | 50 | Dec 2015 to ? | unknown | False | span_unknown;end_date_missing |
| 44984 | Keke Xiao Ai | 500 | 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 45013 | Dan Jihua | 52 | 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 45014 | Dan Jihua: Shi Dan Shou Jiazu | 52 | 2017 to ? | unknown | False | span_unknown;end_date_missing |
| 45015 | Dan Jihua Zhi Huanle Xingqiu | 52 | 2018 to ? | unknown | False | span_unknown;end_date_missing |
| 45019 | Dan Jihua: Shehui Jiaowang Ertong Xilie Gushi | 52 | 2019 to ? | unknown | False | span_unknown;end_date_missing |
| 45020 | Dan Jihua: Anquan Ertong Xilie Gushi | 52 | 2019 to ? | unknown | False | span_unknown;end_date_missing |
| 45021 | Dan Jihua: Luoji Siwei Ertong Xilie Gushi | 52 | 2019 to ? | unknown | False | span_unknown;end_date_missing |
| 45022 | Dan Jihua: Tansuo Faxian Ertong Xilie Gushi | 52 | 2019 to ? | unknown | False | span_unknown;end_date_missing |
| 45023 | Dan Jihua: Ertong Xilie Gushi | 52 | 2019 to ? | unknown | False | span_unknown;end_date_missing |
| 45049 | Meishi Da Maoxian | 58 | Feb 5, 2014 to ? | unknown | False | span_unknown;end_date_missing |
| 45050 | Meishi Da Maoxian: Huore Zhi Lu | 55 | Jan 17, 2015 to ? | unknown | False | span_unknown;end_date_missing |
| 45051 | Meishi Da Maoxian: Wenming Zhi Lu | 52 | Jan 3, 2017 to ? | unknown | False | span_unknown;end_date_missing |
| 45078 | Qise Zhanji | 52 | Aug 2009 to 2009 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 45080 | Shuke Beita | 52 | Sep 27, 2019 to ? | unknown | False | span_unknown;end_date_missing |
| 45097 | Wo de Pengyou Zhu Dike | 52 | Mar 2014 to ? | unknown | False | span_unknown;end_date_missing |
| 45102 | Kong Tian Zhandui | 52 | Sep 15, 2017 to ? | unknown | False | span_unknown;end_date_missing |
| 45156 | Zhonghua Deyu Gushi | 260 | 2008 to 2013 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 45171 | Zhonghua Meide Gushi: Chengxin Pian | 50 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45173 | Keke Ke Xin Yijia Ren | 52 | 2003 to ? | unknown | False | span_unknown;end_date_missing |
| 45176 | Long Dou Taiqiu | 52 | May 12, 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 45182 | Yin Cha Zhi Kung Fu Xue Yuan | 208 | Jan 2007 to ? | unknown | False | span_unknown;end_date_missing |
| 45188 | Lao Dai He Xiao Dai | 52 | Aug 19, 2007 to ? | unknown | False | span_unknown;end_date_missing |
| 45192 | Chong Chong Nao Fantian | 104 | 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 45197 | Mo He Yu Gesheng | 365 | Jul 9, 2007 to ? | unknown | False | span_unknown;end_date_missing |
| 45201 | Mengxiang Jing Su | 52 | 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 45208 | Shenlan Shaonian | 52 | 2016 to ? | unknown | False | span_unknown;end_date_missing |
| 45211 | Tuzi Bang | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45216 | Kuaile Dudu | 104 | Jul 10, 2007 to ? | unknown | False | span_unknown;end_date_missing |
| 45221 | Piao Chong Bei Bei: Wu Long Mofa | 52 | Jan 25, 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 45222 | Piao Chong Bei Bei: Shenmi Gongchang | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45223 | Piao Chong Bei Bei: Zhengjiu Gu Shu Zhen | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45224 | Xiaoxiong Ni Ao: Mengjing Xiao Zhen | 52 | Sep 26, 2016 to ? | unknown | False | span_unknown;end_date_missing |
| 45226 | Chongchong Yu Long Long | 52 | 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 45229 | Hai Baolaile | 52 | Apr 1, 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 45230 | Hai Baolaile 2nd Season | 52 | 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 45231 | Hai Baolaile 3rd Season | 104 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45232 | Tan Tan Mao: Qihuan Maxi Tuan | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45233 | Tan Tan Mao: Qihuan Maxi Tuan 2 | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45243 | Fuxing Ba Jie | 104 | Apr 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 45246 | Kuaile Xing Mao | 208 | 2008 to 2015 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 45255 | Xing Mao Lixian Ji: Gucheng Da Maoxian | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45257 | Xing Mao: Da Xiao Xiyou | 50 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45258 | Xing Mao Lixian Ji: Diqiu Da Maoxian | 83 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45260 | Kung Fu Xing Mao | 52 | 2009 to ? | unknown | False | span_unknown;end_date_missing |
| 45264 | Xing Mao: Xiyu Mi Zong | 50 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45327 | Menghuan Maomi Wu | 52 | 2015 to ? | unknown | False | span_unknown;end_date_missing |
| 45339 | Kuaidi Xia Waizhuan | 67 | 2015 to ? | unknown | False | span_unknown;end_date_missing |
| 45341 | Menghuan Bu Bu Xing | 100 | 2014 to ? | unknown | False | span_unknown;end_date_missing |
| 45344 | Happy Fuzi | 104 | Aug 2000 to Aug 2004 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 45345 | Happy Fuzi: Chao Neng Pao Dan | 52 | Apr 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 45348 | Muzhi Xiong Kangji | 104 | 2006 to ? | unknown | False | span_unknown;end_date_missing |
| 45350 | Heper Yijia | 52 | 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 45355 | Kuaile Dongxi | 60 | 2003 to ? | unknown | False | span_unknown;end_date_missing |
| 45356 | Kuaile Dongxi 2 | 60 | 2006 to ? | unknown | False | span_unknown;end_date_missing |
| 45357 | Kuaile Dongxi 3 | 60 | 2009 to ? | unknown | False | span_unknown;end_date_missing |
| 45358 | Kuaile Dongxi 4 | 60 | 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 45359 | Kuaile Xiao Dongxi | 60 | 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 45362 | Kuaile Xiang Qian Chong | 60 | 2015 to ? | unknown | False | span_unknown;end_date_missing |
| 45363 | Kuaile Dongxi 7 | 58 | 2018 | unknown | False | span_unknown;end_date_missing |
| 45365 | Feng Hua Xianzi Waizhuan | 58 | Oct 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 45367 | Yuncai Mianbao | 78 | Jan 21, 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 45368 | Yuncai Mianbao 2 | 78 | Mar 9, 2015 to ? | unknown | False | span_unknown;end_date_missing |
| 45369 | Mumu Buluo | 52 | 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 45370 | Mumu Buluo 2nd Season | 52 | 2014 to ? | unknown | False | span_unknown;end_date_missing |
| 45371 | Tianyan Xiao Shentong | 500 | 2005 to ? | unknown | False | span_unknown;end_date_missing |
| 45374 | Tianyan You Qi Zhao | 156 | 2005 to ? | unknown | False | span_unknown;end_date_missing |
| 45376 | Tian Yanshen Hu | 52 | 2007 to ? | unknown | False | span_unknown;end_date_missing |
| 45378 | Tian Yanshen Niu | 52 | Nov 2009 to ? | unknown | False | span_unknown;end_date_missing |
| 45379 | Tian Yanshen Tu | 52 | Jun 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 45380 | Tianyan Zhi Zhan | 52 | Jul 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 45381 | Tianyan Guilai | 624 | Apr 16, 2018 to 2021 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 45384 | AU | 60 | 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 45385 | AU: Kaixin Tongnian | 60 | Mar 2013 to 2013 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 45386 | AU: Baoxiao Xiaoyuan | 60 | Nov 2013 to Dec 2013 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 45387 | AU: Wei Cengzhang Jia You | 60 | Dec 2013 to 2014 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 45388 | AU: Shenqi Luobo | 52 | 2015 | unknown | False | span_unknown;end_date_missing |
| 45395 | AU: Tong Qu Xilie | 100 | 2018 to ? | unknown | False | span_unknown;end_date_missing |
| 45401 | Mao Qiu Daya Qi Qu: Lu Zhi Benzou Da Caoyuan | 52 | Feb 2012 to 2012 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 45402 | Mao Qiu Daya Qi Qu: Lu Zhi Tuo Xian Piaoliu Ji | 52 | 2013 | unknown | False | span_unknown;end_date_missing |
| 45403 | Mao Qiu Daya Qi Qu: Lu Zhi Zui Zhang De Lutu | 50 | 2017 | unknown | False | span_unknown;end_date_missing |
| 45404 | Renao Yijia | 200 | 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 45408 | Xiao Rui Yu Da Mowang: Kuaile Leitai | 52 | 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 45410 | Xiao Rui Yu Da Mowang: Jiazu Shiming | 52 | Sep 4, 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 45412 | Xiao Rui Yu Da Mowang: Shenqi de Mo Pan | 60 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45416 | Sou Shen Ji | 52 | 2006 to ? | unknown | False | span_unknown;end_date_missing |
| 45418 | Xiao Ji Caihong | 117 | May 2016 to ? | unknown | False | span_unknown;end_date_missing |
| 45430 | Shentan Wei Wei Mao | 320 | 2004 to ? | unknown | False | span_unknown;end_date_missing |
| 45431 | Mo Mo Dao | 52 | 2005 to ? | unknown | False | span_unknown;end_date_missing |
| 45433 | Ruyi Tu: Kaixin Nongchang | 312 | 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 45434 | Ruyi Tu: Hong Jing Shi | 52 | 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 45435 | Ruyi Tu: Hong Jing Shi Xuji | 52 | 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 45436 | JM Xiong: Shenqi Moshu | 52 | Jan 17, 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 45437 | JM Xiong: Mohuan Maxi Tuan | 52 | 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 45438 | JM Xiong: Tianxin Jijie Hao | 52 | Apr 2, 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 45439 | JM Xiong: Mo Ping Da Maoxian | 52 | 2014 to ? | unknown | False | span_unknown;end_date_missing |
| 45440 | Shucai Bu Jimo | 432 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45452 | Zhengjiu Diqiu, Maiquan Keke Zai Hang Dong | 52 | Mar 7, 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 45455 | Maiquan Keke Bao Dao Qiyu Ji | 52 | 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 45456 | Zhi Qu Haidi Cheng | 118 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45458 | Chao Shiqi Xingqiu Lixian Ji | 118 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45459 | Shen Quan Yong Chuang Jixie Cheng | 118 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45460 | Dongwu Xingxing Da Tanxian | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45461 | Xiaoyuan Qiyi Shijian Bu | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45465 | Baba Qu Nar 2 | 52 | 2016 to ? | unknown | False | title_mismatch;span_unknown;end_date_missing |
| 45467 | Wuzi Shuo | 50 | 2005 to ? | unknown | False | span_unknown;end_date_missing |
| 45468 | Yule Shuangxiang Pao | 114 | 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 45469 | Shikong Shaonian | 52 | Nov 12, 2008 to ? | unknown | False | span_unknown;end_date_missing |
| 45472 | Xingxing Hu de Tiyan | 104 | Oct 31, 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 45473 | Moli Xingxing Hu | 52 | 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 45481 | Xiyou Ji de Gushi | 52 | Jan 26, 2014 to ? | unknown | False | span_unknown;end_date_missing |
| 45482 | Jixian Kuangbiao | 52 | Mar 2009 to ? | unknown | False | span_unknown;end_date_missing |
| 45485 | Huan Yue Zheng Qianfang | 53 | 2007 to ? | unknown | False | span_unknown;end_date_missing |
| 45494 | Tunshu Wan Da | 52 | Nov 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 45501 | Ku Bao Jiazu: Xiao Tu Xiou | 130 | 2015 to ? | unknown | False | span_unknown;end_date_missing |
| 45502 | Ruyi Ku Bao: Dong Dou Hu | 52 | Oct 2013 to Dec 2013 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 45503 | Ruyi Ku Bao: Xi Ou Tu | 52 | Nov 2013 to Jan 2014 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 45504 | Ruyi Ku Bao: Fei Li Niu | 52 | Oct 2013 to Dec 2013 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 45505 | Ruyi Ku Bao: Guai Li Shu | 52 | Jun 2013 to Sep 2013 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 45506 | Ruyi Ku Bao: Qiyi Gou | 52 | Apr 2013 to Jul 2013 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 45507 | Ruyi Ku Bao: Shanzhai Ji | 52 | Mar 2013 to Jul 2013 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 45508 | Ruyi Ku Bao: Mile Hou | 52 | Nov 2012 to Jan 2013 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 45509 | Ruyi Ku Bao: Ben Ben Zhu | 52 | Jun 2013 to Sep 2013 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 45510 | Ruyi Ku Bao: Xiao Shen Yang | 52 | Sep 2012 to Nov 2012 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 45511 | Ruyi Ku Bao: Qicai She | 52 | Jan 2012 to Mar 2012 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 45512 | Ruyi Ku Bao: Bao Li Long | 52 | Nov 2011 to Jan 2012 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 45513 | Ruyi Ku Bao: Sha Qi Ma | 52 | Aug 2012 to Oct 2012 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 45517 | Kuaile Tuo Mo Ta | 52 | Aug 2010 to Jul 2011 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 45519 | Kuaile Tuo Mo Ta: Xiao Zhen Le Fantian | 52 | 2012 to 2013 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 45521 | Kuaile Tuo Mo Ta: Chengyu Da Cidian | 52 | 2015 | unknown | False | span_unknown;end_date_missing |
| 45522 | Xiao Zhuren: Zhengyi Lianmeng | 52 | 2017 | unknown | False | span_unknown;end_date_missing |
| 45523 | Bi Jia Zhu | 53 | 2006 to ? | unknown | False | span_unknown;end_date_missing |
| 45524 | Haha! Diqiu Renn | 104 | Sep 3, 2018 to 2019 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 45525 | Binfen Baobao | 200 | Jan 2011 to Feb 2012 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 45526 | Baobao Yue Xuetang: Binfen Kuaile Hao | 180 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45527 | Baobao Yue Xuetang: Fengkuang Tushu Guan | 150 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45528 | Baobao Yue Xuetang: Zhihui Xingyun Xing | 150 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45529 | Baobao Yue Xuetang: Kuaile Tonghua Cheng | 250 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45530 | Baobao Yue Xuetang: Xiha Maoxian Dao | 100 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45531 | Baobao Yue Xuetang: Qimiao Wanhuatong | 150 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45532 | Shuimu Baobao Kan Shijie | 800 | 2008 to ? | unknown | False | span_unknown;end_date_missing |
| 45533 | Shuimu Juchang Yiqian Ling Yi Ye | 50 | 2012 | unknown | False | span_unknown;end_date_missing |
| 45534 | Shuimu Tiantian Gushi Hui | 365 | 2009 | unknown | False | span_unknown;end_date_missing |
| 45535 | Shuimu Juchang 365 Ye Gushi | 365 | 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 45536 | Shuimu Xuetang | 50 | 2008 | unknown | False | span_unknown;end_date_missing |
| 45537 | Shuimu Donghua Xuetang | 420 | 2017 to ? | unknown | False | span_unknown;end_date_missing |
| 45538 | Shuimu Antusheng Tonghua Gushi | 200 | 2008 to ? | unknown | False | span_unknown;end_date_missing |
| 45539 | Shuimu Youjiao: Xuetang Xilie - Bai Jia Xing | 160 | Sep 2012 to Dec 2012 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 45540 | Shuimu Juchang Xi You Ji | 108 | Aug 2010 to Dec 2010 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 45541 | Shuimu Youjiao Xuetang Xilie: Sanzijing | 116 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45545 | Shuimu Youjiao Xuetang Xilie: Qian Zi Wen | 63 | 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 45547 | Shuimu Youjiao Xuetang Xilie: Shenghuo Xiao Baike | 230 | 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 45548 | Shuimu Youjiao Xuetang Xilie: Jiao Ni Zuo Shougong | 300 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45549 | Shuimu Juchang: Zhonghua Shangxia Wuqian Nian | 104 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45551 | Shuimu Kaixin Xue Yuan | 500 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45552 | Shuimu Ertong Chengzhang Juchang | 500 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45660 | Rubi Yoyo | 52 | 2000 | unknown | False | span_unknown;end_date_missing |
| 45661 | Rubi Yoyo 2 | 52 | 2001 | unknown | False | span_unknown;end_date_missing |
| 45662 | Rubi Yoyo 3 | 104 | 2010 | unknown | False | span_unknown;end_date_missing |
| 45664 | Rubi Yoyo Kepu Xilie: Anquan Jiaoyu | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45667 | Rubi Yoyo: Dayang Huan Youji | 52 | Apr 12, 2018 to ? | unknown | False | span_unknown;end_date_missing |
| 45668 | Rubi Yoyo Kepu Xilie: Dongwu Ziran | 52 | 2015 to ? | unknown | False | span_unknown;end_date_missing |
| 45676 | Rubi Yoyo: Lele Laile | 52 | Sep 19, 2019 to ? | unknown | False | span_unknown;end_date_missing |
| 45678 | Kuaile Xiao Zheng Xing | 104 | Dec 2012 to Jul 2013 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 45679 | Jiayou Baobei | 50 | 2008 to ? | unknown | False | span_unknown;end_date_missing |
| 45685 | Yu Shouwang Zhe | 50 | 2009 to ? | unknown | False | span_unknown;end_date_missing |
| 45686 | Tian Lang Zhan Ji | 52 | 2016 to ? | unknown | False | span_unknown;end_date_missing |
| 45687 | Hailuo Wan | 130 | Apr 30, 2009 to ? | unknown | False | span_unknown;end_date_missing |
| 45688 | Zhonghua Dizi Gui | 60 | 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 45689 | Abu Shui Qian Gushi | 77 | 2017 to ? | unknown | False | span_unknown;end_date_missing |
| 45691 | Xiong Zi | 52 | Feb 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 45692 | Xiong Zi: Xiongxin Zhuangzhi | 52 | 2014 to ? | unknown | False | span_unknown;end_date_missing |
| 45693 | Xiong Zi: Xun Lu Zhan Ji | 52 | 2016 to ? | unknown | False | span_unknown;end_date_missing |
| 45694 | Xiong Zi: Zhengyi Shouhu | 52 | 2018 to ? | unknown | False | span_unknown;end_date_missing |
| 45695 | Xiong Zi: Fei Xiong Buke | 52 | Aug 1, 2015 to ? | unknown | False | span_unknown;end_date_missing |
| 45702 | Ju Chong Gongyuan | 52 | Dec 21, 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 45705 | Confucius | 104 | Sep 2009 to ? | unknown | False | span_unknown;end_date_missing |
| 45706 | Xiao Konglong: Xungen Lixian Ji | 52 | 2002 to ? | unknown | False | span_unknown;end_date_missing |
| 45709 | Kung Fu Long: Xiao Xiban Da Zhihui | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45712 | Tansuo Diqiucun | 100 | 2015 to ? | unknown | False | span_unknown;end_date_missing |
| 45713 | Xiao Xiao Long Qihuan Ji | 120 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45716 | Zhangbai Jingling | 104 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45717 | Xiao Lin Kung Fu | 208 | 2014 to ? | unknown | False | span_unknown;end_date_missing |
| 45721 | Bodhi Yu Haoyou | 52 | Feb 2014 to ? | unknown | False | span_unknown;end_date_missing |
| 45722 | Bodhi Yu Haoyou: Chao Yuan Neng Xing Zhan | 52 | Apr 2015 to ? | unknown | False | span_unknown;end_date_missing |
| 45726 | Xiao Nansheng Yang Fan | 60 | 2007 to ? | unknown | False | span_unknown;end_date_missing |
| 45728 | Maomao De Gushi | 52 | 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 45729 | Xiangpi Ni Xiao Zhen | 365 | Oct 2009 to Dec 2010 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 45730 | Kaixin Xiao Zhen | 78 | Feb 3, 2009 to ? | unknown | False | span_unknown;end_date_missing |
| 45733 | Dou Dou Hu Wen Zhang Zhi Mi | 52 | 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 45734 | Dou Dou Hu Hanyu Zhenxin Hua | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45735 | Dou Dou Hu Huihua Xiaotiandi | 104 | 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 45736 | Dou Dou Hu Chengbao Zhi Lu | 52 | Dec 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 45738 | Dou Dou Hu | 104 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45739 | Dou Dou Hu Zhihui Tanxian | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45740 | Dou Dou Hu Hanzi Daxue Tang | 104 | 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 45741 | Dou Dou Hu Shuxue Wangguo | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45742 | Gei Dou Dou Hu De Xin | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45743 | Dou Dou Hu Qimiao Le Leyuan | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45744 | Dou Dou Hu: Huan Shu You | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45746 | Dou Dou Hu Zheng Shi Tianxia | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45747 | Dou Dou Hu Huanle Chengzhang Ji | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45748 | Dou Dou Hu Meishi Xiao Dangjia | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45749 | Dou Dou Hu Kuai Yue Jiayuan | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45750 | Xiao Chu Shen Dou Dou | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45751 | Shen Shenlin Lixian Ji | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45755 | Huo Xing Wa: Yi Zhi Bao | 52 | 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 45756 | Huo Xing Wa: Jiankang Chengzhang | 52 | 2006 to ? | unknown | False | span_unknown;end_date_missing |
| 45757 | Huo Xing Wa: Yong Chuang Mo Jing Dao | 52 | 2007 to ? | unknown | False | span_unknown;end_date_missing |
| 45758 | Huo Yan Zhan Shi | 53 | 2009 to ? | unknown | False | span_unknown;end_date_missing |
| 45759 | Huo Xing Wa: Yuzhou Yaoshi | 52 | 2008 to ? | unknown | False | span_unknown;end_date_missing |
| 45760 | Huoxing Wa: Zhi Gudai Dajia Gushi | 54 | Jan 2007 to Dec 2007 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 45762 | Huo Xing Wa: Xue Han Zi | 52 | 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 45764 | Huo Xing Wa: Dazhan Ha Lou Guai | 52 | Dec 3, 2010 to 2011 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 45765 | Huo Xing Wa: Maoxian Leyuan | 53 | May 2007 to Aug 2007 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 45766 | Huo Xing Wa: Yinghan Leyuan - Nengliang Mofang | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45768 | Xiao Xiao Zhihui Wu | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45769 | Zhihui Mima | 52 | 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 45773 | Hong Lou Meng | 108 | 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 45776 | Xiao Xiao Lushi | 100 | 2005 to ? | unknown | False | span_unknown;end_date_missing |
| 45784 | Tico Chunji Pian | 52 | 2007 to ? | unknown | False | span_unknown;end_date_missing |
| 45788 | Tico Jiang Gushi | 77 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45790 | Mu Mucun De Taoqi Chong Chong | 52 | 2015 to ? | unknown | False | span_unknown;end_date_missing |
| 45794 | Kepu Zhongguo: Lele Xiong Du Kexue | 56 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45795 | Lele Xiong Zhentan Tuan | 52 | 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 45805 | Daji Chengzhang Ji | 108 | Dec 19, 2014 to ? | unknown | False | span_unknown;end_date_missing |
| 45810 | Si Lu Chuanqi Dahai Tu | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45815 | Qihuan Long Bao | 52 | 2009 | unknown | False | span_unknown;end_date_missing |
| 45821 | Luo Baobei | 52 | 2017 to ? | unknown | False | span_unknown;end_date_missing |
| 45824 | Qi Qu Baodian Julebu | 499 | Jul 1, 2008 to ? | unknown | False | span_unknown;end_date_missing |
| 45825 | Luo Baobei Ai Kexue | 364 | 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 45826 | Luo Baobei Aixin Xiao Juchang | 52 | 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 45827 | Maitian Shen Shu | 356 | 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 45828 | Luo Baobei Ting Gushi | 365 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45829 | Qi Qu Meng Gong Fang | 52 | 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 45830 | Tudou Xia | 78 | 2014 to 2017 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 45835 | Shanmao He Jimi | 108 | Sep 2009 to ? | unknown | False | span_unknown;end_date_missing |
| 45837 | Shanmao He Jimi: Kuaile Pian | 108 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45838 | Shanmao He Jimi: Jianianhua | 108 | 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 45839 | Shanmao He Jimi: Quanjia Le | 108 | Apr 17, 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 45843 | Shanmao He Jimi: Yijia Qin | 108 | 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 45844 | Shanmao He Jimi: Mohuan Pintu | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45845 | Shanmao He Jimi: Pintu Mima | 52 | Mar 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 45846 | Da Xia Shanmao He Jimi | 52 | Nov 1, 2016 to ? | unknown | False | span_unknown;end_date_missing |
| 45847 | Da Xia Shanmao He Jimi 2nd Season | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45848 | DiDi Bang Bang Zongdongyuan | 104 | Apr 2010 to May 2011 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 45850 | Shenqi Xiaozi: Mike Yu Xiao Buji | 50 | Jun 2010 to Oct 2010 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 45854 | Zhonghua Xiao Yue Yun | 104 | 2008 to ? | unknown | False | span_unknown;end_date_missing |
| 45855 | Yanwei Xia | 52 | Aug 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 45857 | Wo Shi Bin Guo | 52 | 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 45858 | Yu Qilin Gushi Hui: Jingdian Gushi Zong Dong Yuan | 104 | 2012 | unknown | False | span_unknown;end_date_missing |
| 45862 | Chao Neng Yongshi | 52 | 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 45866 | Wo Men de Jia Yuan | 52 | 1999 to ? | unknown | False | span_unknown;end_date_missing |
| 45872 | Chong Chong | 294 | 2006 to ? | unknown | False | span_unknown;end_date_missing |
| 45874 | Feitian Xiao Hou Wang | 52 | 1996 to ? | unknown | False | span_unknown;end_date_missing |
| 45881 | Konglong Shijie | 152 | Aug 22, 2019 to ? | unknown | False | span_unknown;end_date_missing |
| 45882 | Ju Ping Jiejie Jiang Gushi | 120 | 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 45883 | Jingbao Zhanshi | 130 | Sep 30, 2008 to ? | unknown | False | span_unknown;end_date_missing |
| 45884 | Shuimu Wawa Shi Wan Ge Weisheme | 365 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45886 | Mo Mo | 52 | Jul 9, 2009 to ? | unknown | False | span_unknown;end_date_missing |
| 45889 | Shaonian Direnjie | 52 | 2008 to ? | unknown | False | span_unknown;end_date_missing |
| 45892 | Salad Yingyu Leyuan | 103 | 2007 to ? | unknown | False | span_unknown;end_date_missing |
| 45893 | Huanbao Xiao Weishi | 100 | 2009 to ? | unknown | False | span_unknown;end_date_missing |
| 45894 | Yue Ce Yue Kaixin | 150 | 2008 to ? | unknown | False | span_unknown;end_date_missing |
| 45895 | Dongbei Yijia Ren | 240 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45897 | Mofa Zhu Liye | 52 | 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 45898 | Kong Xiaoru | 52 | Jul 9, 2009 to ? | unknown | False | span_unknown;end_date_missing |
| 45899 | Xiaolong Qiu Qiu | 52 | Mar 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 45903 | Youji Shen Bing | 156 | Jan 19, 2006 to ? | unknown | False | span_unknown;end_date_missing |
| 45905 | Yi Tang Piyingxi Chengyu Gushi | 100 | 2009 to ? | unknown | False | span_unknown;end_date_missing |
| 45908 | Long Wa | 59 | Feb 1, 2009 to ? | unknown | False | span_unknown;end_date_missing |
| 45909 | Du Jiao Leyuan | 104 | 2007 to ? | unknown | False | span_unknown;end_date_missing |
| 45911 | Kala Yuedui | 52 | Apr 28, 2009 to ? | unknown | False | span_unknown;end_date_missing |
| 45912 | Xiaolong Da Kung Fu | 84 | 2009 to ? | unknown | False | span_unknown;end_date_missing |
| 45914 | Xiaolong Da Kung Fu: Shenlong Zhandui | 52 | 2015 to ? | unknown | False | span_unknown;end_date_missing |
| 45915 | Nono Senlin | 104 | Jan 25, 2009 to ? | unknown | False | span_unknown;end_date_missing |
| 45919 | Jia You Ernu | 367 | Apr 10, 2008 to ? | unknown | False | span_unknown;end_date_missing |
| 45920 | Xiaokang Kang | 104 | 2006 to ? | unknown | False | span_unknown;end_date_missing |
| 45921 | Wu Buxiang | 52 | Nov 2009 to ? | unknown | False | span_unknown;end_date_missing |
| 45922 | Jin Pingguo | 60 | 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 45924 | Zhimou Jiazu | 65 | 2007 to ? | unknown | False | span_unknown;end_date_missing |
| 45931 | Longmai Chuanqi | 98 | Jun 28, 2008 to ? | unknown | False | span_unknown;end_date_missing |
| 45932 | Zheng He Xia Xiyang | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45934 | Chaonu Wawa | 160 | 2006 to ? | unknown | False | span_unknown;end_date_missing |
| 45938 | Xiao Shu Ping Ping | 104 | 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 45941 | Xiao Shu Ping Ping: Chengyu Dadian | 52 | Aug 2009 to Jul 2010 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 45944 | Gushi Xuetang | 210 | Jan 1, 2009 to ? | unknown | False | span_unknown;end_date_missing |
| 45946 | Ori Niu He Di Rui Yang | 115 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45954 | Xiao Jie Bie Taoqi | 144 | 2009 to ? | unknown | False | span_unknown;end_date_missing |
| 45957 | Weiba Menghuan Qu: Baike 150 Wen | 75 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45959 | Long Taizi: Yinhe Da Maoxian | 50 | May 2011 to May 2012 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 45960 | Long Taizi: Yanre Xingqiu Zhi Mi | 50 | 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 45962 | Huanbao Jian | 52 | Apr 2004 to ? | unknown | False | span_unknown;end_date_missing |
| 45963 | Guandong Dangpu | 60 | 2009 to ? | unknown | False | span_unknown;end_date_missing |
| 45964 | Qixiang Bai Wen | 100 | 2008 to ? | unknown | False | span_unknown;end_date_missing |
| 45966 | Xiqu Dongman | 97 | 2008 to ? | unknown | False | span_unknown;end_date_missing |
| 45968 | Jinsihou Shenyou Shuxiang Wangguo | 108 | Feb 2008 to ? | unknown | False | span_unknown;end_date_missing |
| 45974 | Kaixin Sishu | 64 | 2009 to ? | unknown | False | span_unknown;end_date_missing |
| 45976 | Tonghua Dongwuyuan | 72 | 2005 to ? | unknown | False | span_unknown;end_date_missing |
| 45977 | Baobei Geda Ding Gua Gua | 52 | 1999 | unknown | False | span_unknown;end_date_missing |
| 45978 | Dou Ding De Kuaile Riji | 104 | May 11, 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 45983 | Shujia Shang De Qimiao Shijie | 110 | 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 45984 | Yundong Xiao Fuxing | 52 | 2005 to ? | unknown | False | span_unknown;end_date_missing |
| 45985 | Xiao Chong Sanbao | 52 | 2009 to ? | unknown | False | span_unknown;end_date_missing |
| 45991 | E Bao Leyuan | 100 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 45994 | Qiu Pao Senlin | 100 | Sep 2009 to ? | unknown | False | span_unknown;end_date_missing |
| 46005 | Ku Bao Fangkuai | 229 | 2007 to 2009 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 46023 | Sanqi Xiao Fuxing | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46037 | Lang Ge Tu Yu Tu Ge Lang | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46041 | Xia Qiao Jie | 100 | 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 46043 | Xingxi Baobei | 52 | 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 46050 | Kuai Kuaile Le Cheng | 365 | Sep 2009 to 2010 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 46051 | Liang Zhi Laoshu de Shenghuo Yijian | 52 | Jul 2009 to ? | unknown | False | span_unknown;end_date_missing |
| 46052 | Zhu Zhu Jili Xiao Caishen | 52 | 2008 to ? | unknown | False | span_unknown;end_date_missing |
| 46053 | Keke Cheng Chang Riji | 104 | 2008 to ? | unknown | False | span_unknown;end_date_missing |
| 46058 | Dodo de Shijie | 365 | 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 46059 | Xiaolong Abu | 52 | 2008 to ? | unknown | False | span_unknown;end_date_missing |
| 46064 | Hengha Bai Le Men | 90 | 2007 to ? | unknown | False | span_unknown;end_date_missing |
| 46070 | Oow: Zhihui Baodian | 100 | 2009 to ? | unknown | False | span_unknown;end_date_missing |
| 46076 | A Fu Man Youji | 80 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46077 | A Fu Man Youji: Wuxi Renjie | 80 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46078 | Shi Wan Ge Weisheme Juchang: Haiyang Ban | 365 | 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 46098 | Du La Jiang Gushi: Tonghua Gushi | 59 | 2014 to ? | unknown | False | span_unknown;end_date_missing |
| 46116 | Yi Tang Gelin Tonghua Gushi | 200 | 2008 to ? | unknown | False | span_unknown;end_date_missing |
| 46117 | Jiaotong Qibing | 52 | 2005 to ? | unknown | False | span_unknown;end_date_missing |
| 46120 | Guai Hu Zaojiao Leyuan Zhi Shizi | 80 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46123 | Guai Hu Zaojiao Leyuan Zhi Ren Zhi | 121 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46132 | Haha Mimi Xiu | 200 | 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 46133 | Haha Xiong Juchang: Diming Gushi | 300 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46134 | Haha Xiong Juchang: Haidi Shijie | 365 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46135 | Haha Xiong Manyou Shijie | 300 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46136 | Haha Xiong Juchang: Zhihui Da Jiangtang | 365 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46137 | Haha Xiong Huanxiang Leyuan | 365 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46142 | Kexue Tansuo Zhi Qimiao Dili | 80 | 2006 to ? | unknown | False | span_unknown;end_date_missing |
| 46144 | Popo Tonghua Shijie | 52 | 2008 to ? | unknown | False | span_unknown;end_date_missing |
| 46145 | Shenghuo Baike: Jiankang Jingsai | 104 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46148 | Qian Qian Wen | 161 | Jun 3, 2002 to ? | unknown | False | span_unknown;end_date_missing |
| 46150 | Da Jili Chedui | 89 | 2003 to ? | unknown | False | span_unknown;end_date_missing |
| 46152 | Hanbagui De Gushi | 52 | Sep 30, 2006 to ? | unknown | False | span_unknown;end_date_missing |
| 46153 | Hanbagui De Gushi: Zhengjiu Wangzi | 52 | Aug 19, 2008 to ? | unknown | False | span_unknown;end_date_missing |
| 46154 | Zhuangzi Shuo | 70 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46156 | Tian Jiang Xiaozi | 52 | Nov 12, 2005 to 2006 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 46159 | Tiantian Xiao | 52 | 2008 to ? | unknown | False | span_unknown;end_date_missing |
| 46168 | Baobei Xianfeng | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46169 | Hubi Xiaozi | 52 | 2009 to ? | unknown | False | span_unknown;end_date_missing |
| 46173 | Qingwa Wangzi | 80 | Aug 2008 to ? | unknown | False | span_unknown;end_date_missing |
| 46175 | Qingwa Wangzi: Wa Wa Tanxian Dui | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46176 | Wa Wa Mofa Xuexiao | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46183 | Women Xiaohai You Liliang | 52 | Dec 2008 to ? | unknown | False | span_unknown;end_date_missing |
| 46189 | Ting Ting Zhishi Chengbao Lixian Ji | 75 | Apr 2008 to ? | unknown | False | span_unknown;end_date_missing |
| 46191 | Zhonghua Wuqian Nian | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46201 | Shikong Ban Ye | 52 | 2008 to ? | unknown | False | span_unknown;end_date_missing |
| 46205 | Daming Wangchao | 200 | 2009 to ? | unknown | False | span_unknown;end_date_missing |
| 46211 | Jiligulu Jiang Gushi | 50 | 2009 to ? | unknown | False | span_unknown;end_date_missing |
| 46214 | Shengxiao Chuanqi: Shi Er Shengxiao Zongdongyuan | 52 | 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 46216 | Shengxiao Chuanqi: Shi Er Shengxiao Chuangjianghu | 52 | May 31, 2009 to ? | unknown | False | span_unknown;end_date_missing |
| 46217 | Shengxiao Chuanqi: Shi Er Shengxiao Kuaile Jie | 208 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46218 | Gang Jia Kakalong | 52 | 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 46220 | Mo Jiao Zhentan | 52 | 2009 to ? | unknown | False | span_unknown;end_date_missing |
| 46221 | Mo Jiao Zhentan 2: Da Sanjiao Jihua | 52 | Jul 23, 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 46225 | Wulin Waizhuan | 100 | 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 46227 | Chunguang Canlan Zhubajie | 52 | 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 46230 | Caomei Leyuan: Kuaile Shenghuo | 52 | 2011 | unknown | False | span_unknown;end_date_missing |
| 46231 | Caomei Leyuan: Xingfu Shiguang | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46232 | Caomei Leyuan: Binfen Mengxiang | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46233 | Caomei Leyuan: Duocai Tongnian | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46236 | Yingxiong Gushi Hui | 64 | Mar 2010 to 2010 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 46239 | Congming Baobao Xue Yingyu | 50 | 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 46240 | Guo Guo Leyuan | 200 | Nov 2009 to ? | unknown | False | span_unknown;end_date_missing |
| 46241 | Kaka He Ta de Pengyoumen | 104 | Nov 2010 to Mar 2011 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 46243 | Alpha de Qimiao Shijie | 120 | 2009 to ? | unknown | False | span_unknown;end_date_missing |
| 46244 | Gonglu Q Che Ba | 100 | 2010 to 2012 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 46247 | Yi Tang Juchang: Shuihu Zhuan | 108 | 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 46249 | Yi Tang Piyingxi Yang Jia Jiang | 138 | 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 46250 | Wo Yao Da Guizi | 99 | 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 46252 | Sheng Shi Qibing | 52 | 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 46254 | Chaoji YoYo | 100 | 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 46255 | Yi Tang Piyingxi Suitang Yanyi | 200 | 2008 to ? | unknown | False | span_unknown;end_date_missing |
| 46256 | Jia You Jiu Shen | 52 | 2008 to ? | unknown | False | span_unknown;end_date_missing |
| 46258 | Daqi He Tonghua Zhen | 200 | Apr 2010 to Jul 2011 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 46259 | Xiha Youji | 100 | 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 46260 | Ji Dou Shi Yun Hui | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46264 | Congming Chongwu Dan | 64 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46265 | Congming Chongwu Dan: Qihuan Lucheng | 64 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46268 | Qi Qu Da Shijie | 90 | 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 46269 | Zhui Feng Shaonu | 60 | 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 46271 | Shuguo Wangguo Lixian Ji | 52 | Jun 1, 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 46274 | Han Han E Yu Gaga Ya | 104 | 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 46276 | E Bao Xiao Zhandui | 96 | 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 46283 | Tian Tian Hao Haizi | 52 | 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 46285 | Chongwu Zhuangyuan Jizhen Shi | 60 | 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 46288 | Jiankang Zhiduoxing | 72 | 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 46291 | Fei Mao Zheng Zhuan | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46292 | Mike Chuanqi | 150 | 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 46296 | Ao Ao Long | 52 | Dec 2010 to Jun 2011 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 46297 | Lan Juxing He Ludou Sha | 120 | 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 46298 | Xingxi Baowei Zhan | 52 | Jun 19, 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 46299 | Mugua Mugua | 104 | 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 46301 | Daomei Xiansheng | 1664 | 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 46302 | Qinhuangdao Chuanqi | 52 | 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 46307 | Shougong Jie | 52 | May 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 46309 | Kaixin Hanzi | 1000 | 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 46310 | Yinyue Qi Xia | 52 | Dec 2010 to 2011 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 46311 | Laoying Zhu Xiao Ji: Zhi Dou Fuhao Cheng | 52 | Sep 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 46312 | Laoying Zhua Xiao Ji: Zhengjiu Meishi Cheng | 52 | 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 46313 | Laoying Zhua Xiao Ji: Mowang Shijie Da Maoxian | 52 | 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 46315 | Dongfang Shaonian: Ji Dou Zhan Che | 52 | 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 46316 | Zhongguo Xiongmao | 156 | 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 46319 | Jiandao Shitou Bu | 52 | 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 46320 | Dica Tejing Dui: Shenghua Weiji | 52 | 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 46322 | Dica Tejing Dui: Jiqi Diguo | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46324 | Malasong Wangzi | 52 | Mar 5, 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 46328 | Xiao Huli Faming Ji | 52 | 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 46340 | Shenyong Meng Meng Tuan | 60 | 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 46341 | Jisu Zhi Xing | 52 | Sep 9, 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 46343 | Tian Tian Hao Xiguan | 57 | 2007 to ? | unknown | False | span_unknown;end_date_missing |
| 46345 | Jingji Xueyuan | 52 | May 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 46346 | Ertong Kexue Guan | 365 | 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 46347 | Tonghua Meng Gongchang | 64 | 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 46350 | Yesheng Dongwu Baobao | 104 | 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 46353 | Kuaile Xinxin | 52 | 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 46354 | Donghan Yanyi | 67 | 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 46356 | Shuo Yue Yingxiong Chuan | 100 | Dec 27, 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 46360 | Kuai Yue Jiating | 100 | 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 46363 | Binggan Jing Zhang | 104 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46364 | Binggan Jing Zhang: Leyuan Jihua | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46368 | Chong Chong Jihua | 52 | 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 46370 | Arnold and Kerry | 50 | 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 46371 | Jin Luohao | 52 | 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 46373 | Shuxue Long | 60 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46376 | Kuangshi Qi Xia | 50 | Apr 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 46378 | Nonodo De Shujia | 60 | 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 46380 | Wudi YoYo | 100 | 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 46385 | Xi Xiao Yijia Qin | 52 | May 2011 to Dec 2011 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 46386 | Bobo Lixian Ji | 52 | 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 46387 | Zhiduo Xingjimu | 72 | Dec 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 46390 | Kaixin Nangua Cun | 200 | 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 46391 | Waixingren Xiao Nano | 52 | Sep 2009 to Jul 2010 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 46393 | Yule Zong Dong Yuan | 101 | 2009 to 2010 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 46400 | Ben Ben You Youji | 50 | 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 46402 | Ben Ben You Youji: Mala Xialingying | 50 | Apr 2012 to Aug 2012 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 46403 | Tunshu Buluo | 52 | 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 46404 | Kuku Xiaoji Zheng Zhuan: Gou Gou Dao | 208 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46405 | Kaixin Guo De Luse Jiayuan: Haha Senlin | 52 | Feb 2011 to Aug 2011 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 46406 | Tu Baobao Yu Hu Xingxing | 50 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46407 | Koala Kai Xue La | 150 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46408 | Gou Gou Xiongxiong Le Fantian | 70 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46409 | Wuxia Liezhuan | 237 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46410 | Qu Yuan Huicui | 247 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46413 | Pao Pao Yu Di Meili Shenghuo | 52 | 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 46423 | Qi Qu Shijie | 50 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46424 | Qi E Buluo | 115 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46425 | Duan Wei Gou: Pangxie Zhanzhu | 60 | 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 46426 | Shenqi De Baoshi | 300 | 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 46427 | Hanzi Da Zuozhan | 104 | 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 46430 | Chaoji Da Lotto | 325 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46432 | Ruyi Daoshang de Xiao Jingling | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46433 | Meishu Guan Zhi Ye: Jindai Zhongguo Meishu Pian | 299 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46434 | Meishu Guan Zhi Ye: Jindai Guowai Meishu Pian | 267 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46435 | Meishu Guan Zhi Ye | 100 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46436 | Zuoyou Nao Zhili Kaifa | 64 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46445 | Ka Le Lala | 60 | 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 46446 | Jimu Zhi Dou Lei Ren Shu | 52 | 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 46448 | Xiao Chong Chong You Da Zhihui | 104 | Nov 18, 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 46456 | Kele Gou | 100 | 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 46457 | Shuihu Yingxiong Liezhuan | 52 | 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 46458 | Zi Baobao Leyuan | 100 | Jul 10, 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 46462 | Shaonian Sima Guang | 78 | Oct 17, 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 46467 | Guoran Yi Ting | 52 | Dec 29, 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 46468 | Yuanlai Shi Zheyang | 104 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46469 | Xiaoyao You Shijie | 52 | Nov 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 46472 | Gushi Zhentou | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46475 | Jiangziya Zhi Shang Hu Chuanshuo | 52 | 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 46478 | Jisu Shaonian | 50 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46479 | Xuanfeng Sudu | 52 | Nov 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 46485 | Huanle Zhi Cheng | 52 | 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 46494 | Yun Qi Feixing Riji | 78 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46495 | Yun Qi Feixing Riji 2 | 78 | 2014 to ? | unknown | False | span_unknown;end_date_missing |
| 46496 | Yun Qi Feixing Riji 3 | 78 | 2020 to ? | unknown | False | span_unknown;end_date_missing |
| 46499 | Hong Hai Er Yu Daxueyuan | 208 | 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 46500 | Hong Hai Er: Papa Wa Xun Shi Ji | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46501 | Cangshu Leyuan | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46503 | Shengri Meng Jingling | 104 | 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 46504 | Tao Donghua Pian | 102 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46505 | Gaotie Xia | 50 | Aug 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 46506 | Guaiwu Shan | 104 | 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 46509 | Bang Bang Quwei Yingyu | 150 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46511 | Congming Lun Wen Xu | 78 | 2009 to ? | unknown | False | span_unknown;end_date_missing |
| 46512 | Kuaile Xiao Fang Lian | 260 | 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 46520 | Shaonian Tejing Dui | 52 | 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 46522 | Kaka Lixian Ji | 52 | 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 46524 | Jueshi Tu: Qihuan Zhi Lu | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46525 | Jueshi Tu II: Yongheng Zhi Qu | 52 | 2014 to ? | unknown | False | span_unknown;end_date_missing |
| 46526 | Haoqi Tan Zhang | 52 | Jan 2012 to Oct 2012 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 46528 | Shaonian Hua Tuo | 52 | 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 46529 | Kaixin Lianlian Kan | 100 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46530 | Xiao Chong Leshi | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46531 | Jimu Xiao Zhandui | 50 | 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 46532 | Rang Xiangxiang Fei | 300 | 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 46536 | Xiongmao Zou Tianya | 104 | 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 46537 | Dazhi You Huashuo | 360 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46539 | Xingqiu Weishi | 52 | Jan 1, 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 46540 | Konglong Baobao Man Youji: Wenming Baodian | 72 | 2014 to ? | unknown | False | span_unknown;end_date_missing |
| 46541 | Konglong Baobao Man Youji: Wo Ai Wojia | 144 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46542 | Hanzi Hu Xiao Xia | 80 | 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 46547 | Chufa Ba Lu Qi | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46548 | Tu Bo Shu de Shenghuo | 52 | 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 46553 | Jiqiren Dou Dou: Dou Dou Tongnian Zhi | 54 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46554 | Jiqiren Dou Dou: Dou Dou Xhengzhang Ji | 54 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46555 | Jiqiren Dou Dou: Huanle Dou Dou Ji | 54 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46556 | Jiqiren Dou Dou: Dou Dou Rizhi Lu | 54 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46557 | Dian Dian Gou | 65 | 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 46559 | Kuaile Yoube | 160 | Jul 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 46560 | Tunshu Jiating Xiaoyuan Anquan Xilie | 75 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46561 | Tunshu Zhen Huwai Anquan Ji Zijiu Zi Hu Xilie | 75 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46562 | Tunshu Xiao Zhen: Le You Da Shijie | 75 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46564 | Tunshu Zhen Kuaile Shenghuo: Yanyu Leyuan | 96 | 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 46565 | Bu Erduo De Gushi | 52 | Jun 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 46566 | Haixing Xiongdi | 68 | 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 46567 | Senlin Hao Huoban: Kuaile Shenghuo | 58 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46576 | Kuaile Baobei: Duo Mi Chengzhang Ji | 80 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46583 | Tunshu Xuetang: Chengyu Gushi | 75 | 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 46584 | Tunshu Xuetang: Jim Baike Changshi | 75 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46595 | Fu Le Xunbao Lixian Ji | 52 | 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 46597 | Feichang Xiaozi Ma Ming Jia | 104 | Jun 2011 to Jun 2012 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 46599 | Xiaohu Da Guanjia | 80 | 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 46600 | Baosheng Dadi: Qi Er Duo Bao | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46602 | Kuaile de Allocca | 60 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46616 | Qin Qin Xiao Ke | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46620 | Tiexue Yang Jia Jiang | 50 | 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 46621 | Gang Zi Tegong Dui | 100 | 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 46623 | Long Gui: Long Xing Tianxia | 52 | 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 46626 | Da Erduo Yeye Lixian Ji | 52 | 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 46627 | Feiyue Wuqian Nian | 50 | 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 46636 | Can Bao | 104 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46637 | Shang Sheng Fanli | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46638 | Zhu Cheng Man Youji | 100 | 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 46640 | Ba Ke Yachi Shai Taiyang | 104 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46646 | Jizhan Qi Lun | 125 | Sep 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 46659 | Shizi | 120 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46683 | Shentong Xiang Tuo | 60 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46688 | Fengkuang Xiao Tang | 52 | Jul 19, 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 46689 | Fengkuang Xiao Tang 2nd Season | 52 | 2015 to ? | unknown | False | span_unknown;end_date_missing |
| 46690 | Fengkuang Xiao Tang 3rd Season | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46695 | Kuaile Meng Duo Duo | 104 | 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 46704 | Lanting Xiao Jingling | 52 | Apr 3, 2014 to ? | unknown | False | span_unknown;end_date_missing |
| 46706 | Tantan Xiao Dongyuan | 104 | Jul 2010 to Jul 2011 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 46709 | Taiji Kedou Chengzhang Ji: Baishi Xi Wu Pian | 52 | 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 46710 | Chaoji Pipico | 52 | 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 46721 | Yi Tang Xiao Gushi | 80 | Nov 2012 to Feb 2013 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 46728 | Babu Dou | 52 | Sep 2, 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 46736 | Zhongwai Mingren Chengzhang Gushi | 56 | 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 46745 | Mumu Xiong Huanqiu Tansuo | 365 | Jan 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 46749 | Tongzi Chuanqi | 52 | 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 46750 | Tongzi Chuanqi: Jixiang Zhongguo | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46751 | Tongzi Chuanqi: Da Nao Zhao Cai Dao | 52 | 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 46752 | Tongzi Chuanqi: Zhao Cai Dao Zongdongyuan | 52 | 2016 to ? | unknown | False | span_unknown;end_date_missing |
| 46753 | Xiao Zhu Waiwai | 52 | Nov 2012 to 2013 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 46754 | Dan Baobao Riji | 85 | Jan 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 46758 | Yi Tang Piyingxi Sunzi Bingfa | 100 | 2009 to ? | unknown | False | span_unknown;end_date_missing |
| 46760 | Caise Dou Yuan | 52 | 2014 to ? | unknown | False | span_unknown;end_date_missing |
| 46763 | Buding Xiao Zhen: Chengyu Juchang | 75 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46764 | Buding Xiao Zhen: Quwei Zhishi Wu | 72 | 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 46765 | Buding Xiao Zhen: Baike Changshi Ketang | 75 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46766 | Buding Xiao Zhen: Anquan Changshi Ketang | 75 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46767 | Fu Guo Xi Mei Kepu Xiao Yuandi | 200 | 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 46769 | Xingxing Muchang: Xingxing de Haizi | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46770 | Xingxing Muchang: Ban Ni Chengzhang | 52 | 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 46771 | Xingxing Muchang: Mengxiang de Liliang | 52 | 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 46772 | Xingxing Muchang: Xingfu Jiayuan | 52 | 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 46773 | Can Wa Yu Tianchi Guaishou | 78 | Sep 2012 to Oct 2014 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 46784 | Zhili Shuxue Da Pengche | 81 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46795 | Man Jie Guoxue Xilie: Yuyan Gushi | 145 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46796 | Man Jie Guoxue Xilie: Chengyu Gushi | 85 | 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 46797 | Xiao Xiaocongming Xing | 72 | 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 46834 | Zhonghua Lizhi Lu | 80 | 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 46857 | Rexue Sanguo: Sanguo Dingli | 140 | 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 46858 | Zheng Cheng Gong | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46860 | Rexue Sanguo: Luanshi Tianxia | 82 | 2014 to ? | unknown | False | span_unknown;end_date_missing |
| 46861 | Rexue Sanguo: Guandu Zhi Zhan | 64 | 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 46862 | Zhugong Zai Na | 52 | Nov 15, 2015 to ? | unknown | False | span_unknown;end_date_missing |
| 46873 | Baoxiao Xiaoyuan | 50 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46879 | Ranshao de Shucai | 52 | 2014 to 2015 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 46881 | Ranshao de Shucai: Jiayuan Baowei Zhan | 52 | 2015 | unknown | False | span_unknown;end_date_missing |
| 46882 | Shi Er Xing Hun: Zhanshi Di Juexing | 52 | Aug 25, 2014 to ? | unknown | False | span_unknown;end_date_missing |
| 46889 | Huanqiu Tonghua Cheng: Antusheng Tonghua | 58 | 2014 to ? | unknown | False | span_unknown;end_date_missing |
| 46898 | Banjiui Bimil-ilgi | 52 | Jul 13, 2017 to ? | unknown | False | span_unknown;end_date_missing |
| 46904 | Mala Fuzi | 100 | 2014 to ? | unknown | False | span_unknown;end_date_missing |
| 46907 | Dongnan Te Weidui | 52 | May 2012 to May 2013 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 46909 | Shanmao Jimi: Kuaile Pian | 108 | 2014 to ? | unknown | False | span_unknown;end_date_missing |
| 46913 | A Fu Xun Gui Ji | 60 | Aug 25, 2014 to ? | unknown | False | span_unknown;end_date_missing |
| 46917 | Manhua Tianxia | 54 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46934 | Shen He DanDan | 100 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46937 | Xiaolong Tianpin Gongfang | 52 | 2014 to ? | unknown | False | span_unknown;end_date_missing |
| 46938 | Feifan Meirenyu | 52 | 2018 to ? | unknown | False | span_unknown;end_date_missing |
| 46940 | Wanpi De Kexue | 84 | 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 46944 | Kuaile Xiong Doudou | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46949 | Shenqi De Da Yunhe | 52 | 2014 to ? | unknown | False | span_unknown;end_date_missing |
| 46963 | Taiyang Baobei: Chengyu Xin Shuo | 150 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46967 | Shengwu Wangguo Qihuan Zhi Lu | 80 | 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 46991 | Fu Guo Xi Mei Kexue Shijie Tanxian Ji | 200 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46994 | Long Dao Xiao Xia | 52 | 2014 to ? | unknown | False | span_unknown;end_date_missing |
| 46997 | Laoshu Biji: Xing You Tianxia | 500 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46998 | Laoshu Biji: Shenhai Tanxian | 300 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 46999 | Laoshu Biji: Tanmi Chengshi | 500 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 47001 | Daode Sanbai Wen: Laozi Dingguagu | 100 | 2015 to ? | unknown | False | span_unknown;end_date_missing |
| 47002 | Renyu Xiao Denglong | 92 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 47010 | Baowei Zhe Chuanqi | 50 | 2014 to ? | unknown | False | span_unknown;end_date_missing |
| 47011 | Shen Yan Tian Lang | 50 | 2014 to ? | unknown | False | span_unknown;end_date_missing |
| 47015 | Cha Gan Hu Xiao Jingling | 104 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 47029 | Batu de Qimiao Lucheng | 60 | 2016 to ? | unknown | False | span_unknown;end_date_missing |
| 47034 | Bang Bang Long Chudong | 52 | Feb 9, 2015 to ? | unknown | False | span_unknown;end_date_missing |
| 47035 | Bang Bang Long Chudong 2nd Season | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 47036 | Bang Bang Long Chudong 3rd Season | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 47037 | Bang Bang Long Chudong 4th Season | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 47058 | Zhonghua Dizi Gui 2nd Season | 120 | 2017 to ? | unknown | False | span_unknown;end_date_missing |
| 47066 | Lingdong Beng Beng Tu | 52 | May 2015 to ? | unknown | False | span_unknown;end_date_missing |
| 47079 | Mengxiang Zongdongyuan | 52 | Mar 11, 2015 to ? | unknown | False | span_unknown;end_date_missing |
| 47082 | Xiaotong Mao: Miao Xing Laike | 52 | Mar 11, 2015 to ? | unknown | False | span_unknown;end_date_missing |
| 47088 | Titi He Kiki: Moli Ketang | 52 | 2016 to ? | unknown | False | span_unknown;end_date_missing |
| 47092 | Tutu Zhi Shenqi Mogu | 52 | 2017 to ? | unknown | False | span_unknown;end_date_missing |
| 47093 | Menghuan Zhuangyuan | 50 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 47097 | Rang Mengxiang Qifei | 104 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 47101 | Mala Xiao Yuanjia | 366 | 2006 to ? | unknown | False | span_unknown;end_date_missing |
| 47104 | Jisu Liu Kong Qiu | 50 | 2015 to ? | unknown | False | span_unknown;end_date_missing |
| 47111 | Peng Peng De Shijie | 78 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 47112 | Xia Xiao Dou | 52 | Oct 8, 2015 to ? | unknown | False | span_unknown;end_date_missing |
| 47113 | Papa Mama Xiaoshihou De Gushi | 55 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 47119 | Lan Se Julebu | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 47120 | Shoguo Xiao Zhen | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 47123 | Bang Bang Tuan Xiang Qian Chong | 50 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 47124 | Qiaopi Da Zui Mao: Youchang Jiaqi | 50 | 2015 to ? | unknown | False | span_unknown;end_date_missing |
| 47125 | Qiaopi Da Zui Mao: Meng Chong Tianxia | 50 | 2015 to ? | unknown | False | span_unknown;end_date_missing |
| 47126 | Qiaopi Da Zui Mao: Chengshi Youxia | 50 | 2015 to ? | unknown | False | span_unknown;end_date_missing |
| 47127 | Qiaopi Da Zui Mao: Chong Fan Chengshi | 50 | 2016 to ? | unknown | False | span_unknown;end_date_missing |
| 47132 | Xingji Paobing Tuan: Hu Hua Shizhe | 52 | 2016 to ? | unknown | False | span_unknown;end_date_missing |
| 47133 | Xingji Paobing Tuan: Zhengjiu Secai | 52 | Jul 26, 2016 to ? | unknown | False | span_unknown;end_date_missing |
| 47138 | Meng Cai Jiadao | 78 | 2015 to ? | unknown | False | span_unknown;end_date_missing |
| 47139 | Baobei Yi Jia | 84 | Jan 1, 2015 to 2017 | partial_max | False | episodes_mismatch;span_partial;partial_span_not_used_episode_count_known |
| 47155 | Xianzi Senlin Di Meili Mimi | 98 | 2015 to ? | unknown | False | span_unknown;end_date_missing |
| 47157 | Zhezhi Zongdongyuan: Zhi Bao Qibing | 52 | 2015 to ? | unknown | False | span_unknown;end_date_missing |
| 47173 | Gui Ma Xiao Jingling: Kexue Changshi Bao Hulu | 80 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 47184 | Xiao Tu Bandy | 52 | 2015 to ? | unknown | False | span_unknown;end_date_missing |
| 47185 | Xiao Tu Bandy 2 | 52 | 2015 to ? | unknown | False | span_unknown;end_date_missing |
| 47186 | Xiao Tu Bandy: Xingji Qi Lu | 52 | 2018 to ? | unknown | False | span_unknown;end_date_missing |
| 47203 | Guaishou Jiazu | 100 | 2015 to ? | unknown | False | span_unknown;end_date_missing |
| 47214 | Zhongguo Minsu Gushi | 196 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 47215 | Feitian Shaonian | 52 | Aug 5, 2016 to ? | unknown | False | span_unknown;end_date_missing |
| 47226 | Tuteng Lingyu | 52 | Sep 3, 2016 to ? | unknown | False | span_unknown;end_date_missing |
| 47227 | Tuteng Lingyu 2nd Season | 52 | Sep 28, 2017 to ? | unknown | False | span_unknown;end_date_missing |
| 47239 | Qi Ji Leyuan | 52 | 2016 to ? | unknown | False | span_unknown;end_date_missing |
| 47240 | Die Di Baobei: Shenqi Ha Ku | 52 | 2016 to ? | unknown | False | span_unknown;end_date_missing |
| 47251 | Maoshan Xiao Daoshi | 52 | 2016 to ? | unknown | False | span_unknown;end_date_missing |
| 47259 | Mengxiang Zhaohuan Wang 2nd Season | 52 | 2018 to ? | unknown | False | span_unknown;end_date_missing |
| 47267 | Cao Jingling | 52 | 2016 to ? | unknown | False | span_unknown;end_date_missing |
| 47272 | Qiao Shou Luban | 208 | Mar 17, 2016 to ? | unknown | False | span_unknown;end_date_missing |
| 47284 | Chun Ya Baobei | 52 | 2016 to ? | unknown | False | span_unknown;end_date_missing |
| 47293 | Piaoyi Dao: Tiankong Lixian Ji | 52 | Feb 22, 2016 to ? | unknown | False | span_unknown;end_date_missing |
| 47302 | Ling Shi Mao Xian Wang | 52 | Jun 20, 2016 to ? | unknown | False | span_unknown;end_date_missing |
| 47321 | Ling Ba Xue Tang | 60 | Oct 17, 2016 to ? | unknown | False | span_unknown;end_date_missing |
| 47322 | Ling Ba Xue Tang: Bei Chi Diao de Chengyu Xilie | 104 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 47323 | Cong Cong Zhihui Dao | 52 | Oct 28, 2016 to ? | unknown | False | span_unknown;end_date_missing |
| 47324 | Bu Fei Tongxue | 52 | Jul 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 47326 | Babo Xiongmao Chengyu Xilie | 60 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 47330 | Zhen Hai Baowei Zhan | 100 | 2016 to ? | unknown | False | span_unknown;end_date_missing |
| 47340 | Zhihui Zhuangyuan | 50 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 47345 | DouDou Yu KuaKe: Shenmi Pengyou | 52 | 2018 to ? | unknown | False | span_unknown;end_date_missing |
| 47348 | Xiao Xing de Zhongguo Mingzhu Zhi Lu | 100 | 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 47355 | Dandan Long He Ta de Xiao Huobanmen | 50 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 47360 | Xiongmao Xiao Rang | 52 | Feb 27, 2017 to ? | unknown | False | span_unknown;end_date_missing |
| 47362 | Baba Bao Bao | 68 | Jun 27, 2016 to ? | unknown | False | span_unknown;end_date_missing |
| 47428 | Xin Chenglong Lixian Ji: Mengjing Shouhu Zhe | 52 | Aug 14, 2017 to ? | unknown | False | span_unknown;end_date_missing |
| 47442 | Wulongyuan: Huobao Chuanqi | 52 | Nov 1, 2017 to ? | unknown | False | span_unknown;end_date_missing |
| 47443 | Wulongyuan: Huobao Chuanqi 2nd Season | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 47448 | Bao Shou Lieren | 52 | Mar 24, 2017 to ? | unknown | False | span_unknown;end_date_missing |
| 47456 | Xingyuan Xiao Bao | 52 | Apr 20, 2017 to ? | unknown | False | span_unknown;end_date_missing |
| 47457 | Xingyuan Xiao Bao 2: Shenyong V5 Dui | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 47459 | Ai Jingling Lelia | 52 | Oct 1, 2017 to ? | unknown | False | span_unknown;end_date_missing |
| 47464 | Dongfang Kurhn: Modern Xueyuan | 52 | Sep 5, 2017 to ? | unknown | False | span_unknown;end_date_missing |
| 47469 | Chao Neng Xiao Xing Tan | 52 | Jan 27, 2017 to ? | unknown | False | span_unknown;end_date_missing |
| 47476 | Maoxian Xiao Wangzi | 52 | 2019 to ? | unknown | False | span_unknown;end_date_missing |
| 47477 | Ji Gao Xia Yu Ali Baba | 52 | 2016 to ? | unknown | False | span_unknown;end_date_missing |
| 47480 | Tiantian Kuaile | 400 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 47484 | Kaixin Senlin | 50 | 2017 to ? | unknown | False | span_unknown;end_date_missing |
| 47485 | Wo de Xiao Xiao Mei Hou Wang | 52 | Mar 9, 2017 to ? | unknown | False | span_unknown;end_date_missing |
| 47489 | Amy & Gollum | 52 | Jul 18, 2017 to ? | unknown | False | span_unknown;end_date_missing |
| 47492 | Xun Ling Da Maoxian | 78 | Jul 4, 2017 to ? | unknown | False | span_unknown;end_date_missing |
| 47494 | DuDu Zhen | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 47498 | Ai You Hei Pi | 104 | Apr 18, 2017 to ? | unknown | False | span_unknown;end_date_missing |
| 47505 | Chao Shikong Da Maoxian | 52 | 2017 to ? | unknown | False | span_unknown;end_date_missing |
| 47513 | Xiao Xiao Huajia Xiong Xiaomi | 50 | Mar 15, 2018 to ? | unknown | False | span_unknown;end_date_missing |
| 47514 | Xiao Xiao Huajia Xiong Xiaomi Dongwu Pian | 250 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 47515 | Wo Men de Pengyou Xiong Xiaomi | 52 | 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 47516 | Xiao Yi Shikong Chuan | 52 | Jun 2017 to ? | unknown | False | span_unknown;end_date_missing |
| 47522 | Caihong Xianzi: Kuaile Mofa Pai | 52 | 2015 to ? | unknown | False | span_unknown;end_date_missing |
| 47525 | Baoxiao Kung Fu | 52 | Sep 25, 2017 to ? | unknown | False | span_unknown;end_date_missing |
| 47526 | Qi Qi Tanxian Dui | 52 | 2017 to ? | unknown | False | span_unknown;end_date_missing |
| 47530 | Kaixin Dongwuyuan | 78 | 2016 to ? | unknown | False | span_unknown;end_date_missing |
| 47532 | Jinpai Bang Bang Bang | 50 | 2016 to ? | unknown | False | span_unknown;end_date_missing |
| 47541 | Chaoji Xiaoxiong BOOMi | 52 | Jul 2017 to ? | unknown | False | span_unknown;end_date_missing |
| 47545 | Taoqi Huaxue | 50 | 2017 to ? | unknown | False | span_unknown;end_date_missing |
| 47546 | Maolu Xiao Zhentan | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 47551 | Guoshu Leyuan | 50 | 2017 to ? | unknown | False | span_unknown;end_date_missing |
| 47554 | Tunshu Zhen Lequ Sanzijing | 100 | 2017 to ? | unknown | False | span_unknown;end_date_missing |
| 47556 | Guai Baobao Ting Gushi | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 47557 | Xiao Gou Pipi | 65 | 2017 to ? | unknown | False | span_unknown;end_date_missing |
| 47564 | Hulu Xiang Dingdang | 52 | 2017 to 2019 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 47566 | Ben Ben Yu Jiling | 52 | 2019 to ? | unknown | False | span_unknown;end_date_missing |
| 47568 | Shentan Si Dou Xing | 52 | May 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 47571 | Huanbao Tegong Dui | 72 | 2017 to ? | unknown | False | span_unknown;end_date_missing |
| 47576 | Dahai Chengzhang Ji: Baowei Jiayuan | 100 | 2017 to ? | unknown | False | span_unknown;end_date_missing |
| 47578 | Tong Ge Wawa: Dou Hei Feng Guai | 50 | Nov 24, 2016 to ? | unknown | False | span_unknown;end_date_missing |
| 47583 | Gan Bu Da Maoxian | 52 | 2018 to ? | unknown | False | span_unknown;end_date_missing |
| 47585 | EggRoy | 104 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 47587 | Bobo Xiongmao Jiji Hu | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 47590 | Xiao Luobo Tou | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 47604 | Chao Mini Zhanshi | 52 | Sep 27, 2017 to ? | unknown | False | span_unknown;end_date_missing |
| 47606 | Chao Mini Zhanshi 2nd Season | 52 | 2019 to ? | unknown | False | span_unknown;end_date_missing |
| 47607 | Chao Mini Zhanshi 3rd Season | 52 | 2020 to ? | unknown | False | span_unknown;end_date_missing |
| 47608 | Chao Mini Zhanshi 4th Season | 52 | 2020 to ? | unknown | False | span_unknown;end_date_missing |
| 47629 | Da Zhonghua Xunbao Ji | 52 | Dec 20, 2018 to 2019 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 47640 | Yuzhou Huwei Dui | 52 | Oct 8, 2018 to 2019 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 47646 | San Zhi Songshu | 52 | 2018 | unknown | False | span_unknown;end_date_missing |
| 47647 | San Zhi Songshu: Songshu Xiao Zhen | 52 | Jan 13, 2019 to ? | unknown | False | span_unknown;end_date_missing |
| 47668 | Xiao Wangzi Yu Tudou Zi | 52 | 2018 to ? | unknown | False | span_unknown;end_date_missing |
| 47671 | Si Lu Chuanqi Teshi Zhangqian | 52 | Oct 8, 2018 to ? | unknown | False | span_unknown;end_date_missing |
| 47673 | Shenmi Di Haidao | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 47675 | Xiaolu Xingren Er 2nd Season | 52 | Feb 8, 2021 to ? | unknown | False | span_unknown;end_date_missing |
| 47683 | Yiqian Ling Yi Ye: Zhengjiu Huangjin Cheng | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 47684 | Chaoji Yi Zi | 52 | Sep 2, 2018 to ? | unknown | False | span_unknown;end_date_missing |
| 47697 | Taikong Xueyuan | 52 | 2018 to ? | unknown | False | span_unknown;end_date_missing |
| 47698 | Goog Ji Lixian Ji | 52 | 2020 to ? | unknown | False | span_unknown;end_date_missing |
| 47702 | Kongsuni Chengzhang Ji | 52 | 2019 to ? | unknown | False | span_unknown;end_date_missing |
| 47703 | Dongwu Hechang Tuan | 52 | Sep 28, 2018 to ? | unknown | False | span_unknown;end_date_missing |
| 47708 | Meng Ji Xiao Xuetang | 52 | 2018 to ? | unknown | False | span_unknown;end_date_missing |
| 47709 | Xiao Zhihui Guoxue Ketang: Zhonghua Mingren Gushi | 60 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 47744 | Huahua Shizhe | 390 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 47753 | Tai Ji Xiong | 52 | 2017 to ? | unknown | False | span_unknown;end_date_missing |
| 47770 | Kuaile Modeng | 50 | Sep 17, 2018 to ? | unknown | False | span_unknown;end_date_missing |
| 47771 | Kuaile Modeng: You Ai Shenghuo | 78 | 2019 | unknown | False | span_unknown;end_date_missing |
| 47773 | Kuaile Modeng: Chengzhang de Lequ | 78 | 2018 to ? | unknown | False | span_unknown;end_date_missing |
| 47800 | Sai Er Hao | 52 | Jan 10, 2012 to 2013 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 47812 | Haitun Bang Bang Hao | 52 | Jan 15, 2019 to ? | unknown | False | span_unknown;end_date_missing |
| 47813 | Haitun Bang Bang Hao 2nd Season | 52 | Sep 29, 2020 to ? | unknown | False | span_unknown;end_date_missing |
| 47830 | Sanxingdui Rongyao Juexing | 52 | Aug 19, 2019 to ? | unknown | False | span_unknown;end_date_missing |
| 47847 | Wo Shi Faming Jia | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 47848 | Shenqi Budai Xiaozi | 52 | Oct 28, 2019 to ? | unknown | False | span_unknown;end_date_missing |
| 47853 | Xiongmao He Luta | 52 | Dec 18, 2019 to ? | unknown | False | span_unknown;end_date_missing |
| 47855 | Jiling Chongwu Che | 52 | Sep 16, 2019 to ? | unknown | False | span_unknown;end_date_missing |
| 47856 | Danche Xia | 52 | 2019 to ? | unknown | False | span_unknown;end_date_missing |
| 47860 | Ben Ben Xiao Feiche | 52 | Jul 2019 to ? | unknown | False | span_unknown;end_date_missing |
| 47884 | Mi Le He Ben Ben | 52 | 2019 to ? | unknown | False | span_unknown;end_date_missing |
| 47888 | Jiqiren Xueyuan | 52 | 2019 to ? | unknown | False | span_unknown;end_date_missing |
| 47891 | Xiong Tuzi Beibei | 65 | 2020 to ? | unknown | False | span_unknown;end_date_missing |
| 47892 | Pao Pao Marin | 52 | 2019 to ? | unknown | False | span_unknown;end_date_missing |
| 47893 | Koudai Senlin | 52 | 2019 to ? | unknown | False | span_unknown;end_date_missing |
| 47899 | Shuimu Zhongguo Tonghua Zhi Ye | 200 | 2008 to ? | unknown | False | span_unknown;end_date_missing |
| 47900 | Bai Bian Ke Xiao Bi | 52 | Jan 25, 2019 to ? | unknown | False | span_unknown;end_date_missing |
| 47925 | Quwei Heshang | 100 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 47927 | Yue Xiao Yue Kaixin | 104 | 2013 to ? | unknown | False | span_unknown;end_date_missing |
| 47934 | Da Zhentan Xiongmao Zhu | 52 | 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 47936 | Keke Ni de Xiatian | 200 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 47943 | Tuo Lei de Wanju Cheng | 50 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 47945 | Jimu Wuqian Nian: Jimu Chunqiu | 68 | 2019 | unknown | False | span_unknown;end_date_missing |
| 47952 | Shi Wan Ge Weisheme Juchang | 365 | 2009 to 2010 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 47954 | Jiligulu He Baba Mao | 108 | 2019 to ? | unknown | False | span_unknown;end_date_missing |
| 47955 | Dai Meng Wai Xing Ren | 78 | 2019 | unknown | False | span_unknown;end_date_missing |
| 47968 | Qimiao Xiao Shijie | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 47969 | Cai Chong Fan Mili | 104 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 47971 | Chuangyi Hao Shaonian | 200 | 2012 to ? | unknown | False | span_unknown;end_date_missing |
| 47976 | Sanqiannian Renwu Zhihui Gushi | 60 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 47986 | Zhongyuan Zhi Xing | 68 | 2019 | unknown | False | span_unknown;end_date_missing |
| 47987 | Xiaodou Pai Pai: Qingshang Pei You | 53 | 2019 | unknown | False | span_unknown;end_date_missing |
| 47988 | Ying Tian Xun Youji | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 47992 | Jia You Dou Ding | 52 | Jun 2011 to Jan 2012 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 48005 | Dan Dan Zong Dong Yuan | 300 | Jun 2009 to ? | unknown | False | span_unknown;end_date_missing |
| 48007 | Bai Shou Zong Dong Yuan | 65 | Feb 28, 2020 to ? | unknown | False | span_unknown;end_date_missing |
| 48009 | Shikong Long Qishi | 52 | Mar 9, 2020 to ? | unknown | False | span_unknown;end_date_missing |
| 48017 | Moguai Che Xiaodui | 52 | Jan 22, 2021 to 2021 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 48021 | Ji Li Yu Gulu | 52 | 2020 | unknown | False | span_unknown;end_date_missing |
| 48022 | Tuzi Bei Bei | 52 | 2020 to ? | unknown | False | span_unknown;end_date_missing |
| 48025 | Xiao Yang Duo Li | 52 | 2020 | unknown | False | span_unknown;end_date_missing |
| 48030 | Bianma Xueyuan | 52 | Dec 3, 2020 to ? | unknown | False | span_unknown;end_date_missing |
| 48032 | Qi Qi He Nu Na | 104 | Nov 6, 2020 to ? | unknown | False | span_unknown;end_date_missing |
| 48035 | Yuzhou Xing Shen | 52 | Nov 2011 to ? | unknown | False | span_unknown;end_date_missing |
| 48037 | Shi Lai Yunzhuan | 52 | Mar 12, 2020 to ? | unknown | False | span_unknown;end_date_missing |
| 48044 | Chao Neng Xiao Yingxiong | 64 | 2020 to ? | unknown | False | span_unknown;end_date_missing |
| 48062 | Baoxiao Haha Zhen | 144 | Mar 23, 2020 to ? | unknown | False | span_unknown;end_date_missing |
| 48076 | Hua Huli Yu Daodan Ya | 60 | Aug 2011 to Aug 2012 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 48077 | Daihao 12348 | 52 | 2010 | unknown | False | span_unknown;end_date_missing |
| 48079 | Bang Bang Yu Qiaqia | 50 | 2019 | unknown | False | span_unknown;end_date_missing |
| 48084 | Shuiguo Yongshi | 103 | Sep 18, 2020 to ? | unknown | False | span_unknown;end_date_missing |
| 48087 | Yi Tang Juchang: Sanguo Yanyi | 108 | 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 48091 | Xiao Ya Jiujiu | 70 | 2020 to ? | unknown | False | span_unknown;end_date_missing |
| 48094 | Ni Hao! Bu Bu | 52 | 2020 to 2021 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 48096 | Gu De Bai Zhi Mengyou Jiadao | 80 | 2020 | unknown | False | span_unknown;end_date_missing |
| 48100 | Xingji Tegong Dui | 52 | 2019 to ? | unknown | False | span_unknown;end_date_missing |
| 48113 | Zhi Pengyou | 52 | 2008 to ? | unknown | False | span_unknown;end_date_missing |
| 48114 | Bao Bao Wo | 52 | 2021 | unknown | False | span_unknown;end_date_missing |
| 48118 | Yin Cha: Guan Ai Shengming | 52 | 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 48142 | Kkoma Nongbu Rabby | 52 | Dec 23, 2016 to ? | unknown | False | span_unknown;end_date_missing |
| 48175 | Ddwiddwibangbang Kujodae | 104 | 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 48189 | Rocket Boy & Toro | 52 | 2008 to 2009 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 48208 | Me & My Robot | 52 | Feb 2013 to Nov 2013 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 48213 | Bubble Bubble Marine | 52 | Feb 2014 to ? | unknown | False | span_unknown;end_date_missing |
| 48221 | Bubble Bubble Cook | 52 | Mar 2010 to May 2011 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 48223 | Boleumdal Gongjang | 52 | Feb 5, 2015 to ? | unknown | False | span_unknown;end_date_missing |
| 48226 | Buleung! Buleung! Beulumijeu | 78 | Jul 14, 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 48255 | Seonmulgonglyong Dibo | 52 | 2004 to 2006 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 48289 | Eori Iyagi | 78 | 2011 to 2012 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 48299 | Udangtangtang Aiku | 52 | 2010 to ? | unknown | False | span_unknown;end_date_missing |
| 48301 | Ulineun Myeong-tam-jeong | 52 | Mar 2009 to Feb 2010 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 48317 | Iyagi Yeohaeng | 96 | 2014 to 2015 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 48334 | Chilingchiling Secret Jouju | 182 | 2014 to 2018 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 49065 | Shuimu Xuetang 2nd Season | 400 | Jul 2009 to Dec 2009 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 49069 | Xiao Zhuren: Zhengyi Lianmeng 2nd Season | 52 | 2017 to ? | unknown | False | span_unknown;end_date_missing |
| 49960 | Jimu Wuqian Nian: Jimu Chunqiu 2nd Season | 57 | 2019 | unknown | False | span_unknown;end_date_missing |
| 49966 | Xiao Yang Duo Li 2nd Season | 52 | 2020 to ? | unknown | False | span_unknown;end_date_missing |
| 52471 | Lyeonglihan Neoguli | 63 | 1987 to 2009 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 52744 | Nae Salang Ddung 2nd Season | 52 | Not available | unknown | False | span_unknown;start_date_missing;end_date_missing |
| 54070 | Deko Boko Friends 3 | 54 | 2003 | unknown | False | span_unknown;end_date_missing |
| 54077 | Deko Boko Friends 4 | 54 | 2005 | unknown | False | span_unknown;end_date_missing |
| 54227 | Iyab! Space Jungle 2nd Season | 52 | 2016 to Aug 26, 2016 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 54873 | Takoru TV | Unknown | 2002 to ? | partial_max | True | episodes_unknown;span_partial |
| 55078 | Bubble Bubble Cook 2nd Season | 52 | Sep 2011 to Oct 2012 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 56498 | Obetomo Gakuen | 200 | Apr 2008 to Mar 2013 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 57317 | Yuzhou Huwei Dui: Gang Jia Bawang Long | 52 | Sep 6, 2021 to ? | unknown | False | span_unknown;end_date_missing |
| 57866 | Jufeng Zhan Hun: Jian Xuan Tuoluo | 52 | Oct 27, 2022 to ? | unknown | False | span_unknown;end_date_missing |
| 58375 | Xiong Chumo: Quaishou Jihua 2 | 52 | Aug 12, 2022 to ? | unknown | False | span_unknown;end_date_missing |
| 58376 | Xiong Chumo: Xiao Xiao Shijie | 52 | Mar 8, 2024 to ? | unknown | False | span_unknown;end_date_missing |
| 58813 | Upapuro | 50 | 2017 to ? | unknown | False | span_unknown;end_date_missing |
| 58940 | Tomoncar | 60 | 2019 to 2020 | partial_max | False | span_partial;partial_span_not_used_episode_count_known |
| 59163 | Robot Trains Season 2 | 52 | Sep 20, 2018 to ? | unknown | False | span_unknown;end_date_missing |
| 59450 | Xiong Chumo: Xiongxiong Bang Bang Tuan | 52 | Dec 10, 2021 to ? | unknown | False | span_unknown;end_date_missing |
| 59451 | Xiong Chumo: Xiongxiong Bang Bang Tuan 2 | 52 | Jul 14, 2023 to ? | unknown | False | span_unknown;end_date_missing |
| 60208 | Changzheng Xianfeng: Xingguo Zhi Jian | 52 | Oct 18, 2021 to ? | unknown | False | span_unknown;end_date_missing |
| 61593 | Xiong Chumo: Xiao Xiao Shijie 2 | 52 | Mar 21, 2025 to ? | unknown | False | span_unknown;end_date_missing |
| 63845 | Xi You Ji (2010) | 52 | Jan 1, 2010 to ? | unknown | False | span_unknown;end_date_missing |

## Reconciliation mismatches

| MAL ID | MAL title | Dataset title | MAL eps | Dataset eps | MAL status | Dataset status | Flags |
|---:|---|---|---:|---:|---|---|---|
| 4598 | Urikupen Kyuujo-tai | Urikupen Kyuujo-tai | 132 | 156 | Finished Airing | FINISHED | episodes_mismatch |
| 6674 | Reporter Blues | Reporter Blues | 26 | 52 | Finished Airing | FINISHED | episodes_mismatch |
| 9947 | Lan Mao Taoqi 3000 Wen | Lan Mao | 3000 | 3000 | Finished Airing | FINISHED | title_mismatch;span_partial;partial_span_not_used_episode_count_known |
| 9956 | Gu Huo Xiang Jia Tou | The Primitives: Bongo and Grunge | 52 | 52 | Finished Airing | FINISHED | title_mismatch;span_partial;partial_span_not_used_episode_count_known |
| 23067 | Tenkai Knights | Tenkai Knights | 51 | 52 | Finished Airing | FINISHED | episodes_mismatch |
| 37096 | Puzzle & Dragon | Puzzle & Dragon | 406 | 411 | Finished Airing | ONGOING | episodes_mismatch;status_mismatch |
| 42295 | Fushigi Dagashiya: Zenitendou | Fushigi Dagashiya: Zenitendou | 148 | 137 | Finished Airing | ONGOING | episodes_mismatch;status_mismatch |
| 45133 | Jingling Meng Yeluoli | Jingling Meng Ye Luoli | 312 | 234 | Currently Airing | FINISHED | type_mismatch;episodes_mismatch;status_mismatch |
| 45464 | Baba Qu Nar | Baba Qu Na Er | 26 | 52 | Finished Airing | FINISHED | title_mismatch;episodes_mismatch |
| 45465 | Baba Qu Nar 2 | Baba Qu Na Er 2 | 52 | 52 | Finished Airing | FINISHED | title_mismatch;span_unknown;end_date_missing |
| 47139 | Baobei Yi Jia | Baobei Yi Jia | 84 | 83 | Finished Airing | FINISHED | episodes_mismatch;span_partial;partial_span_not_used_episode_count_known |
| 53876 | Pokemon (2023) | Pokemon (2023) | 162 | 141 | Finished Airing | ONGOING | episodes_mismatch;status_mismatch |

## Fetch failures

| MAL ID | Dataset title | Fetch status | Error |
|---:|---|---|---|
| 43868 | Baiyu Tang | not_found | HTTP 404 |

## Composition of valid MAL TV entries

Status:

- finished: 1976
- ongoing: 23

Episode duration class:

- short (<=10 min): 545
- standard (11-30 min): 1438
- unknown: 16

Start decade:

- 1960s: 48
- 1970s: 77
- 1980s: 124
- 1990s: 151
- 2000s: 407
- 2010s: 880
- 2020s: 117
- unknown: 195

Flag counts:

- `end_date_missing`: 935
- `episodes_mal_unknown_dataset_used`: 17
- `episodes_mismatch`: 9
- `episodes_unknown`: 6
- `fetch_not_found`: 1
- `invalid_span_range`: 1
- `partial_span_not_used_episode_count_known`: 132
- `span_partial`: 133
- `span_unknown`: 935
- `start_date_missing`: 195
- `status_mismatch`: 4
- `title_mismatch`: 4
- `type_mismatch`: 1

