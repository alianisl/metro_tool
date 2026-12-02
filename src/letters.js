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
        A: {
            bearing: 25.9,
            strokes: [
                ['Boylston', 'Park Street', 'Government Center', 'State', 'Downtown Crossing', 'Park Street', 'Downtown Crossing', 'Chinatown']
            ]
        },
        b: {
            bearing: 26.3,
            strokes: [
                ["Haymarket", "Park Street", "Downtown Crossing", "State", "Government Center"],
            ]
        },
        C: {
            bearing: 18.4,
            strokes: [
                ["Aquarium", "Government Center", "Park Street", "South Station"],
            ]
        },
        d: {
            bearing: -5.7,
            strokes: [
                ["North Station", "Downtown Crossing", "Park Street", "Government Center", "State"],
            ]
        },
        e: {
            bearing: 22.6, 
            strokes: [
                    ["Government Center", 
                    "State", 
                    "Haymarket", 
                    "Government Center", 
                    "Park Street", 
                    "Downtown Crossing"],
                    ]
        },
        F: {
            bearing: -58.2, 
            strokes: [
                    ["Government Center", 
                    "Park Street", 
                    "South Station", 
                    "Downtown Crossing", 
                    "State"],
                    ]
        },
        g: {
            bearing: 0,
            strokes: [
                ["Downtown Crossing", "State", "Government Center", "Park Street", "Downtown Crossing", "Back Bay"],
            ]
        },
        h: {
            bearing: -65.5, 
            strokes: [
                    ["Kendall/MIT", 
                    "South Station", 
                    "Downtown Crossing", 
                    "Park Street", 
                    "Government Center", 
                    "Aquarium"],
                    ]
        },
        I: {
            bearing: 0,
            strokes: [
                ["Government Center", "Aquarium", "State", "Downtown Crossing", "Park Street", "Downtown Crossing", "South Station"],
            ]
        },
        J: {
            bearing: 0,
            strokes: [
                ["Fields Corner", "Ashmont", "Central Avenue"],
            ]
        },
        K: {
            bearing: 0,
            strokes: [
                ["Charles/MGH", "Downtown Crossing", "North Station", "State", "Aquarium", "State", "Downtown Crossing", "South Station"],
            ]
        },
        L: {
            bearing: 0,
            strokes: [
                ["Charles/MGH", "Park Street", "Government Center"],
            ]
        },
        M: {
            bearing: 0,
            strokes: [
                ["Babcock Street", "Kenmore", "Coolidge Corner", "Kenmore", "Brookline Village"],
            ]
        },
        n: {
            bearing: 0,
            strokes: [
                ["Longwood", "Copley", "Museum of Fine Arts"],
            ]
        },
        O: {
            bearing: 0,
            strokes: [
                ["Government Center", "State", "Downtown Crossing", "Park Street", "Government Center"],
            ]
        },
        P: {
            bearing: 0,
            strokes: [
                ["South Station", "Park Street", "Government Center", "State", "Downtown Crossing"],
            ]
        },
        q: {
            bearing: 0,
            strokes: [
                ["State", "Government Center", "Park Street", "Downtown Crossing", "Tufts Medical Center", "Downtown Crossing", "State"],
            ]
        },
        R: {
            bearing: 0,
            strokes: [
                ["Copley", "Government Center", "State", "Downtown Crossing", "Park Street", "Downtown Crossing", "Broadway"],
            ]
        },
        S: {
            bearing: 0,
            strokes: [
                ["Government Center", "Park Street", "Broadway"],
            ]
        },
        T: {
            bearing: 0,
            strokes: [
                ["Kenmore", "Copley", "Fenwood Road", "Copley", "Boylston"],
            ]
        },
        u: {
            bearing: 0,
            strokes: [
                ["Charles/MGH", "Park Street", "North Station", "State"],
            ]
        },
        V: {
            bearing: 0,
            strokes: [
                ["Charles/MGH", "Downtown Crossing", "North Station"],
            ]
        },
        w: {
            bearing: 0,
            strokes: [
                ["Mattapan", "Ashmont", "Savin Hill", "Andrew"],
            ]
        },
        X: {
            bearing: 0,
            strokes: [
                ["Charles/MGH", "South Station", "Downtown Crossing", "Tufts Medical Center", "Haymarket"],
            ]
        },
        y: {
            bearing: 0,
            strokes: [
                ["Lechmere", "North Station", "Government Center", "North Station", "Community College"],
            ]
        },
        Z: {
            bearing: 0,
            strokes: [
                ["Science Park/West End", "Haymarket", "Park Street", "South Station"],
            ]
        },
    },

    paris: {
        A: {
            bearing: 0,
            strokes: [
                ["Riquet", "Stalingrad", "Louis Blanc", "Jaurès", "Stalingrad", "Jaurès", "Laumière"],
            ]
        },
        b: {
            bearing: 0,
            strokes: [
                ["Raspail", "Edgar Quinet", "Montparnasse Bienvenue", "Falguière", "Pasteur", "Montparnasse Bienvenue"],
            ]
        },
        C: {
            bearing: 0,
            strokes: [
                ["Saint-Lazare", "Miromesnil", "Champs-Élysées - Clemenceau", "Concorde"],
            ]
        },
        d: {
            bearing: 0,
            strokes: [
                ["Lamarck - Caulaincourt", "Abbesses", "Pigalle", "Saint-Georges", "Notre-Dame-de-Lorette", "Trinité - d'Estienne d'Orves", "Saint-Lazare", "Liège", "Place de Clichy", "Blanche", "Pigalle"],
            ]
        },
        e: {
            bearing: 0,
            strokes: [
                ["Opéra", "Richelieu - Drouot", "Chaussée d'Antin - La Fayette", "Opéra", "Quatre Septembre"],
            ]
        },
        F: {
            bearing: 0,
            strokes: [
                ["Reuilly - Diderot", "Gare de Lyon", "Bercy", "Dugommier", "Bercy", "Cour Saint-Emilion"],
            ]
        },
        g: {
            bearing: 0,
            strokes: [
                ["Place des Fêtes", "Pré-Saint-Gervais", "Danube", "Botzaris", "Place des Fêtes", "Jourdain", "Pyrénées", "Belleville", "Colonel Fabien"],
            ]
        },
        h: {
            bearing: 0,
            strokes: [
                ["Crimée", "Riquet", "Stalingrad", "Louis Blanc", "Stalingrad", "Jaurès", "Colonel Fabien"],
            ]
        },
        I: {
            bearing: 0,
            strokes: [
                ["Jules Joffrin", "Marcadet - Poissonniers", "Marx Dormoy", "Marcadet - Poissonniers", "Château Rouge", "Barbès - Rochechouart", "Anvers", "Barbès - Rochechouart", "La Chapelle"],
            ]
        },
        // J
        // K
        // L
        // M
        // N
        O: {
            bearing: 0,
            strokes: [
                ["Jussieu", "Gare d'Austerlitz", "Saint-Marcel", "Campo-Formio", "Place d'Italie", "Les Gobelins", "Censier - Daubenton", "Place Monge", "Jussieu"],
            ]
        },
        // P
        // Q
        R: {
            bearing: 0,
            strokes: [
                ["Montparnasse Bienvenue", "Notre-Dame-des-Champs", "Assemblée Nationale", "Concorde", "Châtelet", "Odéon", "Sèvres - Babylone", "Jussieu"],
            ]
        },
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
        // A
        // B
        // C
        // D
        // E
        F: {
            bearing: -9.8,
            strokes: [
                ["大手町", "神保町", "春日", "本郷三丁目", "上野御徒町", "春日", "神保町", "小川町"],
            ]
        },
        // G
        // H
        // I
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
    nyc: {
        // A
        // B
        // C
        // D
        // E
        F: {
            bearing: 0,
            strokes: [
                ["86 St", "77 St"],
            ]
        },
        // G
        // H
        // I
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
