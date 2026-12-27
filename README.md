## MAL People Page Enhancer

This Firefox add-on improves the presentation on the website [MyAnimeList](https://myanimelist.net/).
It targets voice actors' list of roles on their people page, e.g. [Rie Kugimiya's page](https://myanimelist.net/people/8/Rie_Kugimiya).

<img src="screenshots/before.png" alt="before" width="400"> → <img src="screenshots/after-v1.5b.png" alt="after" width="400">


To install it, just download the .xpi at [this link](https://github.com/DeathBurst/MAL_People_Enhancer_FFaddon/releases/download/v1.5/mal_people_page_enhancer-1.5.0.xpi) and accept Firefox pop-up. Future versions should auto-update.

### Description 
The main goal is to avoid repeated entries in the same franchise (every season, movie, OVA, etc.) clogging the list with the same character appearing again and again.
Instead, a new table presents the different appearances grouped with a single line for each character, with their portrait, their name, and the series/franchise they are coming from indicated below their name.

> Franchise detection works based on complex heuristics and is not perfect. Please document failure cases when you find them to help me improve the heuristics.

Some minor data analysis is also performed:
- character-level classification as Main/Supporting/Mixed role, based on the entry-level data provided by MAL.
- first and latest appearance for a given character.
- actor-level count of total appearances and distinct-character roles, with the fraction of Main.
- career span<sup>†</sup> and duration, plus an "ongoing" indicator.
- date of first Main role, and time to first Main from career start.

<sup>†</sup> career start detection does not count supporting roles in long-running non-seasonal series, because MAL only reports the series starting date, not the date of the supporting role's first appearance, and this can artificially inflate the career start. Please report failure cases where this instead artificially delay the reported career start by a significant period. 

The new enhanced table is sortable by clicking on the column headers. 
- Character, Franchise, and Role alternate between the classic descending and ascending orders.
- The "Role" column also offers some filters to show/hide roles by their type (Main/Mixed/Supporting).
- Other columns offer more specialised sorting orders with clickable descriptive labels.

### Future features considered (not in active development):
- improved career summary above the table  
(feel free to suggest ideas)
- similar treatment to the "Staff position" list to group together theme songs performances for the main franchise

### Version history (no new version planned):

- v1: basic table with sortable headers, Character, Favorites, foldable Appearances list, First and Last Appearances.
- v1.1: added character-level role classification and a short career summary above the table. The Role column acts as a filter.  
**First version with auto-updates enabled.**
- v1.2: added character-level franchise detection -> avoid opening the appearances list just to check the franchise.
- v1.3: **first version with mobile support**. Also added a few more infos to the career summary above the table itself.
- v1.4: full redesign of the UI, with less columns, grouping together info on the same topic, and much better control headers.
  * v1.4.5: correction of some edge-cases where a long running non-seasonal series could mistakenly count as an early career start. This is done via heuristics and could still fail, but less often than before. Do document failures.
- v1.5: added interaction with the "My List" controls to filter the list of appearances
