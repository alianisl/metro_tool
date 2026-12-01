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
        A: [
            ['Boylston', 'Park Street', 'Government Center', 'State', 'Downtown Crossing', 'Park Street', 'Downtown Crossing', 'Chinatown']
        ],
        b: [
            ["Haymarket", "Park Street", "Downtown Crossing", "State", "Government Center"],
        ],
        C: [
            ["Aquarium", "Government Center", "Park Street", "South Station"],
        ],
        d: [
            ["North Station", "Downtown Crossing", "Park Street", "Government Center", "State"],
        ],
        e: [
            ["Government Center", "State", "Haymarket", "Government Center", "Park Street", "Downtown Crossing"],
        ],
        F: [
            ["Government Center", "Park Street", "South Station", "Downtown Crossing", "State"],
        ],
        g: [
            ["Downtown Crossing", "State", "Government Center", "Park Street", "Downtown Crossing", "Back Bay"],
        ],
        h: [
            ["Kendall/MIT", "South Station", "Downtown Crossing", "State", "Aquarium"],
        ],
        I: [
            ["Government Center", "Aquarium", "State", "Downtown Crossing", "Park Street", "Downtown Crossing", "South Station"],
        ],
        J: [
            ["Fields Corner", "Ashmont", "Central Avenue"],
        ],
        K: [
            ["Charles/MGH", "Downtown Crossing", "North Station", "State", "Aquarium", "State", "Downtown Crossing", "South Station"],
        ],
        L: [
            ["Charles/MGH", "Park Street", "Government Center"],
        ],
        M: [
            ["Babcock Street", "Kenmore", "Coolidge Corner", "Kenmore", "Brookline Village"],
        ],
        n: [
            ["Longwood", "Copley", "Museum of Fine Arts"],
        ],
        O: [
            ["Government Center", "State", "Downtown Crossing", "Park Street", "Government Center"],
        ],
        P: [
            ["South Station", "Park Street", "Government Center", "State", "Downtown Crossing"],
        ],
        q: [
            ["State", "Government Center", "Park Street", "Downtown Crossing", "Tufts Medical Center", "Downtown Crossing", "State"],
        ],
        R: [
            ["Copley", "Government Center", "State", "Downtown Crossing", "Park Street", "Downtown Crossing", "Broadway"],
        ],
        S: [
            ["Government Center", "Park Street", "Broadway"],
        ],
        T: [
            ["Kenmore", "Copley", "Fenwood Road", "Copley", "Boylston"],
        ],
        u: [
            ["Charles/MGH", "Park Street", "North Station", "State"],
        ],
        V: [
            ["Charles/MGH", "Downtown Crossing", "North Station"],
        ],
        w: [
            ["Mattapan", "Ashmont", "Savin Hill", "Andrew"],
        ],
        X: [
            ["Charles/MGH", "South Station", "Downtown Crossing", "Tufts Medical Center", "Haymarket"],
        ],
        y: [
            ["Lechmere", "North Station", "Government Center", "North Station", "Community College"],
        ],
        Z: [
            ["Science Park/West End", "Haymarket", "Park Street", "South Station"],
        ],
    },

    paris: {
        // A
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
        // M
        // N
        O: [
            ["Jussieu", "Gare d'Austerlitz", "Saint-Marcel", "Campo-Formio", "Place d'Italie", "Les Gobelins", "Censier - Daubenton", "Place Monge", "Jussieu"],
        ],
        // P
        // Q
        R: [
            ["Montparnasse Bienvenue", "Notre-Dame-des-Champs", "Assemblée Nationale", "Concorde", "Châtelet", "Odéon", "Sèvres - Babylone", "Jussieu"],
        ],
        // S
        // T
        // U
        // V
        // W
        // X
        // Y
        // Z
    },

    tokyo: {
        // placeholder: Toei Mita Line, Sugamo (巣鴨) south to Hibiya (日比谷)
        // A
        // B
        // C
        // D
        // E
        F: [
            ["大手町", "神保町", "春日", "本郷三丁目", "上野御徒町", "春日", "神保町", "小川町"],
        ],
        // G
        // H
        I: [
            ['巣鴨', '日比谷'],
        ],
        // J
        // K
        // L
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
};
