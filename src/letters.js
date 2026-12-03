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
            ],
            lines: [
                []
            ],
        },
        b: {
            bearing: 26.3,
            strokes: [
                ["Haymarket", "Park Street", "Downtown Crossing", "State", "Government Center"],
            ],
            lines: [
                []
            ],
        },
        C: {
            bearing: 18.4,
            strokes: [
                ["Aquarium", "Government Center", "Park Street", "South Station"],
            ],
            lines: [
                []
            ],
        },
        d: {
            bearing: -5.7,
            strokes: [
                ["North Station", "Downtown Crossing", "Park Street", "Government Center", "State"],
            ],
            lines: [
                []
            ],
        },
        e: {
            bearing: 22.6, 
            strokes: [
                ["Government Center", "State", "Haymarket", "Government Center", "Park Street", "Downtown Crossing"],
            ],
            lines: [
                []
            ],
        },
        F: {
            bearing: -58.2, 
            strokes: [
                ["Government Center", "Park Street", "South Station", "Downtown Crossing", "State"],
            ],
            lines: [
                []
            ],
        },
        g: {
            bearing: 28.3, 
            strokes: [
                ["Downtown Crossing", "State", "Government Center", "Park Street", "Downtown Crossing", "Back Bay"],
            ],
            lines: [
                []
            ],
        },
        h: {
            bearing: -65.5, 
            strokes: [
                ["Kendall/MIT", "South Station", "Downtown Crossing", "Park Street", "Government Center", "Aquarium"],
            ],
            lines: [
                [null, "Red", "Red", "Red", "Green-E", "Blue"],
            ]
        },
        I: {
            bearing: 24.7, 
            strokes: [
                ["Government Center", "Aquarium", "State", "Downtown Crossing", "Park Street", "Downtown Crossing", "South Station"],
            ],
            lines: [
                []
            ],
        },
        J: {
            bearing: 0,
            strokes: [
                ["Fields Corner", "Ashmont", "Central Avenue"],
            ],
            lines: [
                []
            ],
        },
        K: {
            bearing: -58.3,
            strokes: [
                ["Charles/MGH", "Downtown Crossing", "North Station", "State", "Aquarium", "State", "Downtown Crossing", "South Station"],
            ],
            lines: [
                []
            ],
        },
        L: {
            bearing: -58.2,
            strokes: [
                ["Charles/MGH", "Park Street", "Government Center"],
            ],
            lines: [
                []
            ],
        },
        M: {
            bearing: 74.2,
            strokes: [
                ["Babcock Street", "Kenmore", "Coolidge Corner", "Kenmore", "Brookline Village"],
            ],
            lines: [
                []
            ],
        },
        n: {
            bearing: 28.9, 
            strokes: [
                ["Tufts Medical Center", "Downtown Crossing", "Broadway"],
            ],
            lines: [
                []
            ],
        },
        O: {
            bearing: 25.1,
            strokes: [
                ["Government Center", "State", "Downtown Crossing", "Park Street", "Government Center"],
            ],
            lines: [
                []
            ],
        },
        P: {
            bearing: -60.9,
            strokes: [
                ["South Station", "Park Street", "Government Center", "State", "Downtown Crossing"],
            ],
            lines: [
                []
            ],
        },
        q: {
            bearing: 23.3,
            strokes: [
                ["State", "Government Center", "Park Street", "Downtown Crossing", "Tufts Medical Center", "Downtown Crossing", "State"],
            ],
            lines: [
                []
            ],
        },
        R: {
            bearing: 26.2,
            strokes: [
                ["Copley", "Government Center", "State", "Downtown Crossing", "Park Street", "Downtown Crossing", "Broadway"],
            ],
            lines: [
                []
            ],
        },
        S: {
            bearing: -31.1,
            strokes: [
                ["Government Center", "Park Street", "Broadway"],
            ],
            lines: [
                []
            ],
        },
        T: {
            bearing: 32.9, 
            strokes: [
                ["Park Street", "Downtown Crossing", "Tufts Medical Center", "Downtown Crossing", "South Station"],
            ],
            lines: [
                []
            ],
        },
        u: {
            bearing: -22.8, 
            strokes: [
                ["Charles/MGH", "Park Street", "North Station", "State"],
            ],
            lines: [
                []
            ],
        },
        V: {
            bearing: -22.6,
            strokes: [
                ["Charles/MGH", "Downtown Crossing", "North Station"],
            ],
            lines: [
                []
            ],
        },
        w: {
            bearing: -70.0,
            strokes: [
                ["Mattapan", "Ashmont", "Savin Hill", "Andrew"],
            ],
            lines: [
                []
            ],
        },
        X: {
            bearing: -15.9,
            strokes: [
                ["Charles/MGH", "South Station", "Downtown Crossing", "Tufts Medical Center", "Haymarket"],
            ],
            lines: [
                []
            ],
        },
        y: {
            bearing: -44.8,
            strokes: [
                ["Lechmere", "North Station", "Government Center", "North Station", "Community College"],
            ],
            lines: [
                []
            ],
        },
        Z: {
            bearing: 8.5,
            strokes: [
                ["Science Park/West End", "Haymarket", "Park Street", "South Station"],
            ],
            lines: [
                []
            ],
        },
    },

    paris: {
        A: { // need to redo
            bearing: -133.6,
            strokes: [
                ["Riquet", "Stalingrad", "Louis Blanc", "Jaurès", "Stalingrad", "Jaurès", "Laumière"],
            ],
            lines: [
                []
            ],
        },
        b: {
            bearing: 130.9,
            strokes: [
                ["Raspail", "Edgar Quinet", "Montparnasse Bienvenue", "Falguière", "Pasteur", "Montparnasse Bienvenue"],
            ],
            lines: [
                []
            ],
        },
        C: {
            bearing: 2.6,
            strokes: [
                ["Saint-Lazare", "Miromesnil", "Champs-Élysées - Clemenceau", "Concorde"],
            ],
            lines: [
                []
            ],
        },
        d: {
            bearing: 0,
            strokes: [
                ["Lamarck - Caulaincourt", "Abbesses", "Pigalle", "Saint-Georges", "Notre-Dame-de-Lorette", "Trinité - d'Estienne d'Orves", "Saint-Lazare", "Liège", "Place de Clichy", "Blanche", "Pigalle"],
            ],
            lines: [
                []
            ],
        },
        e: {
            bearing: -10.1,
            strokes: [
                ["Opéra", "Richelieu - Drouot", "Chaussée d'Antin - La Fayette", "Opéra", "Quatre Septembre"],
            ],
            lines: [
                []
            ],
        },
        F: {
            bearing: -28.6,
            strokes: [
                ["Reuilly - Diderot", "Gare de Lyon", "Bercy", "Dugommier", "Bercy", "Cour Saint-Emilion"],
            ],
            lines: [
                []
            ],
        },
        g: {
            bearing: 60.9,
            strokes: [
                ["Place des Fêtes", "Pré-Saint-Gervais", "Danube", "Botzaris", "Place des Fêtes", "Jourdain", "Pyrénées", "Belleville", "Colonel Fabien"],
            ],
            lines: [
                []
            ],
        },
        h: {
            bearing: 32.2,
            strokes: [
                ["Crimée", "Riquet", "Stalingrad", "Louis Blanc", "Stalingrad", "Jaurès", "Colonel Fabien"],
            ],
            lines: [
                []
            ],
        },
        I: {
            bearing: 0,
            strokes: [
                ["Jules Joffrin", "Marcadet - Poissonniers", "Marx Dormoy", "Marcadet - Poissonniers", "Château Rouge", "Barbès - Rochechouart", "Anvers", "Barbès - Rochechouart", "La Chapelle"],
            ],
            lines: [
                []
            ],
        },
        // J
        // K
        // L
        // M
        // N
        O: {
            bearing: 9.6,
            strokes: [
                ["Jussieu", "Gare d'Austerlitz", "Saint-Marcel", "Campo-Formio", "Place d'Italie", "Les Gobelins", "Censier - Daubenton", "Place Monge", "Jussieu"],
            ],
            lines: [
                []
            ],
        },
        // P
        // Q
        R: {
            bearing: 0,
            strokes: [
                ["Montparnasse Bienvenue", "Notre-Dame-des-Champs", "Assemblée Nationale", "Concorde", "Châtelet", "Odéon", "Sèvres - Babylone", "Jussieu"],
            ],
            lines: [
                []
            ],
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
        A: {
            bearing: 0.0, 
            strokes: [
                ["四ツ谷", "飯田橋", "九段下", "市ヶ谷", "九段下", "大手町"],
            ],
            lines: [
                []
            ],
        },
        // B
        // C
        // D
        // E
        F: {
            bearing: -9.8,
            strokes: [
                ["大手町", "神保町", "春日", "本郷三丁目", "上野御徒町", "春日", "神保町", "小川町"],
            ],
            lines: [
                []
            ],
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
        Z: {
            bearing: -11.5, 
            strokes: [
                ["市ヶ谷", "九段下", "半蔵門", "永田町", "桜田門"],
            ],
            lines: [
                []
            ],
        },
    },
    nyc: {
        // A
        // B
        // C
        // D
        // E
        F: {
            bearing: 28.9, 
            strokes: [
                ["Bay Ridge-95 St", "36 St #2", "Fort Hamilton Pkwy", "36 St #2", "59 St", "8 Av #2", "Fort Hamilton Pkwy #3"],
            ],
            lines: [
                []
            ],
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
