// Letter definitions: which stations each letter's path rides through.
// One section per city (boston / paris / tokyo, matching CITIES in main.js).
//
// Easiest way to make one: "Build a letter" in the panel, then paste what it copies here.
//
// A letter is a list of strokes. A stroke is one continuous ride, written as
// the stations you pass through in order. Starting a new stroke = "get off the
// train and start again at step 1" from the rules.
//
//   A: [
//       ['Station 1', 'Station 2', 'Station 3'],   // stroke 1
//       ['Station 4', 'Station 5'],                // stroke 2
//   ],
//
// Station names must match `stop_name` in that city's data files exactly
// (Tokyo's are in Japanese, e.g. '新橋').
// You can skip stations that sit between two others on the SAME line,
// e.g. ['Alewife', 'Harvard'] fills in Davis and Porter for you
// (the browser console tells you what it filled in).
//
// The entries below are placeholders that exercise the code paths
// (one line, a transfer, two strokes in two colors). Swap in the real
// alphabet as you design it.

export const LETTERS = {
    boston: {
        // A
        A: [
            ['Boylston', 'Park Street', 'Government Center', 'State', 'Downtown Crossing', 'Park Street', 'Downtown Crossing', 'Chinatown']
        ],
        // B
        // C
        // D
        // E
        // F
        // G
        // H
        // I
        // J
        // K
        // L
        L: [
            ["Charles/MGH", "Park Street", "Government Center"],
        ],
        // M
        // N
        // O
        // P
        // Q
        // R
        // S
        // T
        // U
        // V
        // W
        // X
        // Y
        // Z
    },

    paris: {
        // O
        O: [
            ["Jussieu", "Gare d'Austerlitz", "Saint-Marcel", "Campo-Formio", "Place d'Italie", "Les Gobelins", "Censier - Daubenton", "Place Monge", "Jussieu"],
        ],
    },

    tokyo: {
        // placeholder: Toei Mita Line, Sugamo (巣鴨) south to Hibiya (日比谷)
        I: [
            ['巣鴨', '日比谷'],
        ],
        F: [
            ["春日", "飯田橋", "九段下", "神保町", "九段下", "竹橋"],
        ],
    },
};
