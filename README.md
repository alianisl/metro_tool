# metro_tool

Alphabet letters traced along subway lines in Boston (MBTA), Paris (RATP) and Tokyo (Toei + Tokyo Metro).

## Run it

1. Install Node.js (the LTS version) from https://nodejs.org if you don't have it.
2. Open this folder in VS Code, open a terminal (Terminal → New Terminal), and run:
   ```
   npm install
   npm run dev
   ```
3. Open http://localhost:5173/ in **Chrome**. Don't use VS Code's built-in browser; the map doesn't draw there.

Stop the server with **Ctrl + C**. Next time you only need `npm run dev`.

Switch cities with the Boston / Paris / Tokyo buttons in the panel (or add `?city=paris` to the address).

Never copy or commit `node_modules`. It's built for each computer (a Windows copy won't run on a Mac), so everyone runs `npm install` on their own. `.gitignore` keeps it out of the repo.

## If it doesn't work

| What you see | Fix |
| --- | --- |
| `vite: Permission denied` | `node_modules` came from another computer. Delete it (`rm -rf node_modules`) and run `npm install`. |
| Console error: `does not provide an export named 'default'`, or a gray map with no lines | Wrong map library version (needs version 5). Run `npm install maplibre-gl@5`, then `npx vite --force`. |
| Map shows but no lines or letter buttons | Check the data folders are `public/boston_data`, `public/paris_data`, `public/tokyo_data`. |
| Blank page | Make sure the address is `localhost:5173` in Chrome, and the terminal running `npm run dev` is still open. |

## Making letters

Letters live in `src/letters.js`, with one section per city. A letter is a list of strokes, and a stroke is the stations you ride through, in order:

```js
L: [
    ['Harvard', 'Porter', 'Davis'],   // stroke 1
    ['Davis', 'Alewife'],             // stroke 2
],
```

- Station names must match `stop_name` in that city's data files exactly. Tokyo's are in Japanese (e.g. `'新橋'`).
- You can skip stations on the same line: `['Alewife', 'Harvard']` fills in Davis and Porter.
- Mistakes (misspelled station, stations no line connects) show up as an error in the panel.

### Build mode (easiest way to make a letter)

1. Pick the city, then click **Build a letter** in the panel.
2. Click stations in the order you'd ride them. Hover a station to see its name.
   Yellow stations are the ones you can reach from where you are without changing trains, so every letter follows the rules.
3. **New stroke** = get off the train and start somewhere else. **Undo** removes the last station.
4. Type the letter's name, click **Copy for letters.js**, and paste it inside that city's section of `src/letters.js`.

To edit an existing letter: click its button, then **Build a letter** (with an empty draft; use **Clear** first if needed).

You can also try letters from the browser console (Cmd + Option + J) without editing files:

```js
metro.drawLetter(['Alewife', 'Davis', 'Porter'])
metro.animateLetter([['Oak Grove', 'Wellington'], ['Central', 'Park Street']])
metro.route_segments.get('Park Street')   // where can you ride from this station?
```

## Files

- `src/main.js`: city settings (`CITIES`), loads the data, draws the network, and has the letter + animation functions
- `src/letters.js`: the letter definitions
- `src/export.js`: "Record video" (.webm) and "Save SVG" buttons
- `public/boston_data/`, `public/paris_data/`, `public/tokyo_data/`: one JSON file per line plus `routes.json` for line colors

## Adding a city

Put its data in `public/<city>_data/` in the same format as the others, then add an entry to `CITIES` at the top of `src/main.js` and a section in `src/letters.js`.
