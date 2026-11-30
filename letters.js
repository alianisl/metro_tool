// Letter definitions: which stations each letter's path rides through.
// One section per city (boston / paris / tokyo, matching CITIES in main.js).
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
        // one line (Orange), straight north-south
        I: [
            ['Oak Grove', 'Malden Center', 'Wellington', 'Assembly', 'Sullivan Square'],
        ],

        // transfer at Ashmont: Red Line south, then the Mattapan trolley west
        J: [
            ['Savin Hill', 'Fields Corner', 'Shawmut', 'Ashmont',
             'Cedar Grove', 'Butler', 'Milton', 'Central Avenue', 'Valley Road', 'Capen Street', 'Mattapan'],
        ],

        // two strokes, two colors: Orange top-to-bottom, then Red west-to-east
        t: [
            ['Sullivan Square', 'Community College', 'North Station', 'Haymarket', 'State',
             'Downtown Crossing', 'Chinatown', 'Tufts Medical Center'],
            ['Central', 'Kendall/MIT', 'Charles/MGH', 'Park Street', 'Downtown Crossing', 'South Station'],
        ],

        // shorthand: only the end stations, the in-between Red Line stops are filled in
        7: [
            ['Alewife', 'Harvard'],
        ],
    },

    paris: {
        // placeholder: Line 4, north to south
        I: [
            ['Porte de Clignancourt', 'Châtelet', 'Montparnasse Bienvenue'],
        ],
    },

    tokyo: {
        // placeholder: Toei Mita Line, Sugamo (巣鴨) south to Hibiya (日比谷)
        I: [
            ['巣鴨', '日比谷'],
        ],
    },
};
