# Sheikah+ — Quick Guide

[http://mike-zheng.github.io/botwx](http://mike-zheng.github.io/botwx)

Sheikah+ is an interactive object map and reference tool for *The Legend of Zelda: Breath of the Wild*. It runs entirely in the browser. There is no backend and no account, and everything you change is saved in the browser's local storage.

## Map basics

- **Pan and zoom** with the mouse, touch or the zoom buttons. Nearby markers merge into numbered bubbles when zoomed out; click a bubble to zoom in.
- **Click a marker** to open its details card: name, position, drops, shop stock, Korok puzzle, shrine info and similar.
- **Right-click a marker** for its context menu.
- **Layers** (map control) lists everything currently on the map. Click a name to remove it, Alt+click to show only that one, or use *Hide all* / *Clear*.

## Toolbar panels

| Panel | What it does |
| --- | --- |
| **Search** | Finds any object placed in the game. *Add to map* keeps the results as a group on the map. Press `/` anywhere to jump here. |
| **Filter** | Turns marker types on or off (shrines, towers, Koroks, locations and more), with presets and clickable compendium and landmark tiles. |
| **Compendium** | Monsters, creatures, materials, equipment and NPCs. Click an entry to mark every location where it appears. |
| **Recipes** | Cooking effects, dishes, ingredients and the cooking rules, with values taken from the game data. |
| **Armor** | Great Fairy upgrade materials per level, defense, set bonuses and the total materials still needed. |
| **Weapons** | Weapons, bows and arrows, shields, and Korok seeds needed to expand the inventory. Underlined names put their locations on the map. |
| **amiibo** | What each amiibo can drop. |
| **100% Checklist** | Main, side and shrine quests, shrines, Korok seeds, locations, and a "true 100%" list. Supports resets per category or for everything. |
| **Tools** | *Advanced save editing*: a `game_data.sav` editor (see below). |
| **Settings** | Language, game content, game mode and how objects are displayed. |

## Search syntax (short version)

Names can be typed in English, Japanese or Traditional Chinese, whatever the interface language is.

| Query | Meaning |
| --- | --- |
| `lynel bow` | All words must match |
| `"blue bokoblin"` | Exact phrase |
| `-bow` / `NOT bow` | Exclude |
| `a OR b` / `a \| b` | Either |
| `field:word` | Search one field, e.g. `region:hebra`, `drop:"star fragment"` |
| `^word` | The field starts with it |
| `word~` | Allow typos (automatic when nothing matches) |
| `0x1a2b3c` | Hash ID |

Examples: `hinox OR lynel region:hebra`, `actor:Npc_HiddenKorok region:hebra`. The **Help** button in the Search panel lists every field.

## Collection mode

Collection mode is on while the **100% Checklist** panel is open, or all the time once it is pinned with the badge above the details card.

- Items still to find are drawn **hollow**; items already found are **solid**, as on the in-game map.
- **Click** a hollow marker to tick it. Clicking a solid marker opens its details instead. To untick, use the right-click menu. **Shift+click** always opens the details.
- A short note after each tick lets you undo it. The last 30 ticks can be undone one after another.

## Settings worth knowing

- **Language**: English, 日本語 or 繁體中文. The first visit follows the browser's language.
- **Use amiibo / Have the DLC**: turn these off to hide that content everywhere in the app.
- **Master Mode**, **LastBoss Mode** and **One-Hit Obliterator** change which objects are shown. Master Mode and One-Hit Obliterator need the DLC.
- **Object Display**: internal actor names, hex hash IDs, coordinates and heights in tooltips, unload radius, and marker grouping. Some of these apply after a reload.

## Save editor

**Tools → Advanced save editing** opens a near-full-screen editor for a `game_data.sav` file. It edits items, weapon modifiers (including 105 recommended presets), horses, rupees, Korok seeds, map pins and raw flags.

- The file is handled only in your browser and is never uploaded.
- **Back up your save before editing it.**
- Close the editor with the **X** in the top-right corner. Clicking outside or pressing Esc does not close it. An open save stays loaded if you reopen the editor.

## Where your data lives

Settings, checklist progress, the collection-mode pin and the panel state are all stored in `localStorage`. Clearing the site data in your browser resets them.
