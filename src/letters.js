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
                ["Boylston", "Park Street", "Government Center", "State", "Downtown Crossing", "Park Street", "Downtown Crossing", "Chinatown"],
            ],
            lines: [
                [null, "Green-E", "Green-E", "Blue", "Orange", "Red", "Red", "Orange"],
            ]
        },
        b: {
            bearing: 26.3,
            strokes: [
                ["Haymarket", "Park Street", "Downtown Crossing", "State", "Government Center"],
            ],
            lines: [
                [null, "Green-E", "Red", "Orange", "Blue"],
            ]
        },
        C: {
            bearing: 18.4,
            strokes: [
                ["Aquarium", "Government Center", "Park Street", "South Station"],
            ],
            lines: [
                [null, "Blue", "Green-E", "Red"],
            ]
        },
        d: {
            bearing: -5.7,
            strokes: [
                ["North Station", "Downtown Crossing", "Park Street", "Government Center", "State"],
            ],
            lines: [
                [null, "Orange", "Red", "Green-E", "Blue"],
            ]
        },
        e: {
            bearing: 22.6,
            strokes: [
                ["Government Center", "State", "Haymarket", "Government Center", "Park Street", "Downtown Crossing"],
            ],
            lines: [
                [null, "Blue", "Orange", "Green-E", "Green-E", "Red"],
            ]
        },
        F: {
            bearing: -58.2,
            strokes: [
                ["Government Center", "Park Street", "South Station", "Downtown Crossing", "State"],
            ],
            lines: [
                [null, "Green-E", "Red", "Red", "Orange"],
            ]
        },
        g: {
            bearing: 28.3,
            strokes: [
                ["Downtown Crossing", "State", "Government Center", "Park Street", "Downtown Crossing", "Back Bay"],
            ],
            lines: [
                [null, "Orange", "Blue", "Green-E", "Red", "Orange"],
            ]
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
                [null, "Blue", "Blue", "Orange", "Red", "Red", "Red"],
            ]
        },
        J: {
            bearing: 0.0,
            strokes: [
                ["Fields Corner", "Ashmont", "Central Avenue"],
            ],
            lines: [
                [null, "Red", "Mattapan"],
            ]
        },
        k: {
            bearing: -58.3,
            strokes: [
                ["Charles/MGH", "Downtown Crossing", "North Station", "State", "Aquarium", "State", "Downtown Crossing", "South Station"],
            ],
            lines: [
                [null, "Red", "Orange", "Orange", "Blue", "Blue", "Orange", "Red"],
            ]
        },
        L: {
            bearing: -58.2,
            strokes: [
                ["Charles/MGH", "Park Street", "Government Center"],
            ],
            lines: [
                [null, "Red", "Green-E"],
            ]
        },
        M: {
            bearing: 74.2,
            strokes: [
                ["Babcock Street", "Kenmore", "Coolidge Corner", "Kenmore", "Brookline Village"],
            ],
            lines: [
                [null, "Green-B", "Green-C", "Green-C", "Green-D"],
            ]
        },
        n: {
            bearing: 28.9,
            strokes: [
                ["Tufts Medical Center", "Downtown Crossing", "Broadway"],
            ],
            lines: [
                [null, "Orange", "Red"],
            ]
        },
        O: {
            bearing: 25.1,
            strokes: [
                ["Government Center", "State", "Downtown Crossing", "Park Street", "Government Center"],
            ],
            lines: [
                [null, "Blue", "Orange", "Red", "Green-E"],
            ]
        },
        P: {
            bearing: -60.9,
            strokes: [
                ["South Station", "Park Street", "Government Center", "State", "Downtown Crossing"],
            ],
            lines: [
                [null, "Red", "Green-E", "Blue", "Orange"],
            ]
        },
        q: {
            bearing: 23.3,
            strokes: [
                ["State", "Government Center", "Park Street", "Downtown Crossing", "Tufts Medical Center", "Downtown Crossing", "State"],
            ],
            lines: [
                [null, "Blue", "Green-E", "Red", "Orange", "Orange", "Orange"],
            ]
        },
        R: {
            bearing: 26.2,
            strokes: [
                ["Copley", "Government Center", "State", "Downtown Crossing", "Park Street", "Downtown Crossing", "Broadway"],
            ],
            lines: [
                [null, "Green-E", "Blue", "Orange", "Red", "Red", "Red"],
            ]
        },
        S: {
            bearing: -31.1,
            strokes: [
                ["Government Center", "Park Street", "Broadway"],
            ],
            lines: [
                [null, "Green-E", "Red"],
            ]
        },
        T: {
            bearing: 32.9,
            strokes: [
                ["Park Street", "Downtown Crossing", "Tufts Medical Center", "Downtown Crossing", "South Station"],
            ],
            lines: [
                [null, "Red", "Orange", "Orange", "Red"],
            ]
        },
        u: {
            bearing: -22.8,
            strokes: [
                ["Charles/MGH", "Park Street", "North Station", "State"],
            ],
            lines: [
                [null, "Red", "Green-E", "Orange"],
            ]
        },
        V: {
            bearing: -22.6,
            strokes: [
                ["Charles/MGH", "Downtown Crossing", "North Station"],
            ],
            lines: [
                [null, "Red", "Orange"],
            ]
        },
        w: {
            bearing: -70.0,
            strokes: [
                ["Mattapan", "Ashmont", "Savin Hill", "Andrew"],
            ],
            lines: [
                [null, "Mattapan", "Red", "Red"],
            ]
        },
        X: {
            bearing: -15.9,
            strokes: [
                ["Charles/MGH", "South Station", "Downtown Crossing", "Tufts Medical Center", "Haymarket"],
            ],
            lines: [
                [null, "Red", "Red", "Orange", "Orange"],
            ]
        },
        y: {
            bearing: -44.8,
            strokes: [
                ["Lechmere", "North Station", "Government Center", "North Station", "Community College"],
            ],
            lines: [
                [null, "Green-E", "Green-E", "Green-E", "Orange"],
            ]
        },
        Z: {
            bearing: 8.5,
            strokes: [
                ["Science Park/West End", "Haymarket", "Park Street", "South Station"],
            ],
            lines: [
                [null, "Green-E", "Green-E", "Red"],
            ]
        },
    },

    paris: {
        A: {
            bearing: -67.2,
            strokes: [
                ["Richelieu - Drouot", "Chaussée d'Antin - La Fayette", "Havre-Caumartin", "Opéra", "Chaussée d'Antin - La Fayette", "Opéra", "Quatre Septembre"],
            ],
            lines: [
                [null, "9", "9", "3", "7", "7", "3"],
            ]
        },
        b: {
            bearing: 0.0,
            strokes: [
                ["Porte de Clichy", "Brochant", "La Fourche", "Place de Clichy", "Liège", "Saint-Lazare", "Trinité - d'Estienne d'Orves", "Notre-Dame-de-Lorette", "Saint-Georges", "Pigalle", "Blanche", "Place de Clichy"],
            ],
            lines: [
                [null, "13", "13", "13", "13", "13", "12", "12", "12", "12", "2", "2"],
            ]
        },
        C: {
            bearing: 2.6,
            strokes: [
                ["Saint-Lazare", "Miromesnil", "Champs-Élysées - Clemenceau", "Concorde"],
            ],
            lines: [
                [null, "13", "13", "1"],
            ]
        },
        d: {
            bearing: 0.0,
            strokes: [
                ["Lamarck - Caulaincourt", "Abbesses", "Pigalle", "Saint-Georges", "Notre-Dame-de-Lorette", "Trinité - d'Estienne d'Orves", "Saint-Lazare", "Liège", "Place de Clichy", "Blanche", "Pigalle"],
            ],
            lines: [
                [null, "12", "12", "12", "12", "12", "12", "13", "13", "2", "2"],
            ]
        },
        e: {
            bearing: -10.1,
            strokes: [
                ["Opéra", "Richelieu - Drouot", "Chaussée d'Antin - La Fayette", "Opéra", "Quatre Septembre"],
            ],
            lines: [
                [null, "8", "9", "7", "3"],
            ]
        },
        F: {
            bearing: -28.6,
            strokes: [
                ["Reuilly - Diderot", "Gare de Lyon", "Bercy", "Dugommier", "Bercy", "Cour Saint-Emilion"],
            ],
            lines: [
                [null, "1", "14", "6", "6", "14"],
            ]
        },
        g: {
            bearing: 60.9,
            strokes: [
                ["Place des Fêtes", "Pré-Saint-Gervais", "Danube", "Botzaris", "Place des Fêtes", "Jourdain", "Pyrénées", "Belleville", "Colonel Fabien"],
            ],
            lines: [
                [null, "7B", "7B", "7B", "7B", "11", "11", "11", "2"],
            ]
        },
        h: {
            bearing: 32.2,
            strokes: [
                ["Crimée", "Riquet", "Stalingrad", "Louis Blanc", "Stalingrad", "Jaurès", "Colonel Fabien"],
            ],
            lines: [
                [null, "7", "7", "7", "7", "5", "2"],
            ]
        },
        I: {
            bearing: 0.0,
            strokes: [
                ["Jules Joffrin", "Marcadet - Poissonniers", "Marx Dormoy", "Marcadet - Poissonniers", "Château Rouge", "Barbès - Rochechouart", "Anvers", "Barbès - Rochechouart", "La Chapelle"],
            ],
            lines: [
                [null, "12", "12", "12", "4", "4", "2", "2", "2"],
            ]
        },
        J: {
            bearing: 0.0,
            strokes: [
                ["Miromesnil", "Saint-Lazare", "Trinité - d'Estienne d'Orves", "Saint-Lazare", "Madeleine", "Concorde", "Champs-Élysées - Clemenceau"],
            ],
            lines: [
                [null, "13", "12", "12", "14", "12", "1"],
            ]
        },
        K: {
            bearing: 51.4,
            strokes: [
                ["Belleville", "Goncourt", "République", "Parmentier", "Rue Saint-Maur", "Parmentier", "République", "Filles du Calvaire", "Saint-Sébastien - Froissart", "Chemin Vert", "Saint-Sébastien - Froissart", "Filles du Calvaire", "République", "Temple", "Arts et Métiers"],
            ],
            lines: [
                [null, "11", "11", "3", "3", "3", "3", "8", "8", "8", "8", "8", "8", "3", "3"],
            ]
        },
        L: {
            bearing: -66.1,
            strokes: [
                ["George V", "Franklin D. Roosevelt", "Saint-Philippe-du-Roule"],
            ],
            lines: [
                [null, "1", "9"],
            ]
        },
        M: {
            bearing: -18.8,
            strokes: [
                ["Saint-Lazare", "Liège", "Place de Clichy", "Blanche", "Pigalle", "Abbesses", "Lamarck - Caulaincourt", "Jules Joffrin", "Marcadet - Poissonniers", "Marx Dormoy"],
            ],
            lines: [
                [null, "13", "13", "2", "2", "12", "12", "12", "12", "12"],
            ]
        },
        n: {
            bearing: 0.0,
            strokes: [
                ["Pigalle", "Abbesses", "Lamarck - Caulaincourt", "Marcadet - Poissonniers", "Barbès - Rochechouart"],
            ],
            lines: [
                [null, "12", "12", "12", "4"],
            ]
        },
        O: {
            bearing: 9.6,
            strokes: [
                ["Jussieu", "Gare d'Austerlitz", "Saint-Marcel", "Campo-Formio", "Place d'Italie", "Les Gobelins", "Censier - Daubenton", "Place Monge", "Jussieu"],
            ],
            lines: [
                [null, "10", "5", "5", "5", "7", "7", "7", "7"],
            ]
        },
        P: {
            bearing: -75.3,
            strokes: [
                ["Pigalle", "Abbesses", "Lamarck - Caulaincourt", "Jules Joffrin", "Marcadet - Poissonniers", "Château Rouge", "Barbès - Rochechouart", "Anvers", "Pigalle", "Anvers", "Barbès - Rochechouart", "La Chapelle"],
            ],
            lines: [
                [null, "12", "12", "12", "12", "4", "4", "2", "2", "2", "2", "2"],
            ]
        },
        q: {
            bearing: 66.5,
            strokes: [
                ["Place des Fêtes", "Pré-Saint-Gervais", "Botzaris", "Place des Fêtes", "Belleville", "Couronnes"],
            ],
            lines: [
                [null, "7B", "7B", "7B", "11", "2"],
            ]
        },
        R: {
            bearing: 0.0,
            strokes: [
                ["Montparnasse Bienvenue", "Notre-Dame-des-Champs", "Assemblée Nationale", "Concorde", "Châtelet", "Odéon", "Sèvres - Babylone", "Jussieu"],
            ],
            lines: [
                [null, "12", "12", "12", "1", "4", "10", "10"],
            ]
        },
        S: {
            bearing: -63.8,
            strokes: [
                ["Saint-Lazare", "Madeleine", "Opéra", "Chaussée d'Antin - La Fayette", "Richelieu - Drouot", "Grands Boulevards", "Strasbourg - Saint-Denis", "Les Halles"],
            ],
            lines: [
                [null, "14", "8", "7", "9", "8", "8", "4"],
            ]
        },
        T: {
            bearing: -32.5,
            strokes: [
                ["Gare de Lyon", "Reuilly - Diderot", "Nation", "Reuilly - Diderot", "Montgallet", "Daumesnil"],
            ],
            lines: [
                [null, "1", "1", "1", "8", "8"],
            ]
        },
        U: {
            bearing: -32.5,
            strokes: [
                ["Voltaire", "Charonne", "Rue des Boulets", "Nation", "Avron", "Alexandre Dumas", "Philippe Auguste", "Père Lachaise"],
            ],
            lines: [
                [null, "9", "9", "9", "2", "2", "2", "2"],
            ]
        },
        V: {
            bearing: 57.4,
            strokes: [
                ["Gare de l'Est", "Château d'Eau", "Strasbourg - Saint-Denis", "République"],
            ],
            lines: [
                [null, "4", "4", "9"],
            ]
        },
        W: {
            bearing: 31.6,
            strokes: [
                ["Saint-Sébastien - Froissart", "Chemin Vert", "Bastille", "Ledru-Rollin", "Faidherbe - Chaligny", "Reuilly - Diderot", "Nation"],
            ],
            lines: [
                [null, "8", "8", "8", "8", "8", "1"],
            ]
        },
        X: {
            bearing: 31.6,
            strokes: [
                ["Colonel Fabien", "Belleville", "Couronnes", "Ménilmontant", "Belleville", "Jourdain", "République"],
            ],
            lines: [
                [null, "2", "2", "2", "2", "11", "11"],
            ]
        },
        Y: {
            bearing: 87.8,
            strokes: [
                ["Belleville", "République", "Père Lachaise", "Arts et Métiers", "Réaumur - Sébastopol"],
            ],
            lines: [
                [null, "11", "3", "3", "3"],
            ]
        },
        Z: {
            bearing: -72.1,
            strokes: [
                ["Concorde", "Madeleine", "Pyramides", "Opéra"],
            ],
            lines: [
                [null, "12", "14", "7"],
            ]
        },
    },

    tokyo: {
        A: {
            bearing: 3.1,
            strokes: [
                ["四ツ谷", "飯田橋", "春日", "神保町", "市ヶ谷", "神保町", "大手町"],
            ],
            lines: [
                [null, "tokyometro_8", "tokyometro_8", "toei_2", "toei_3", "toei_3", "tokyometro_7"],
            ]
        },
        B: {
            bearing: 0.0,
            strokes: [
                ["新宿三丁目", "明治神宮前〈原宿〉", "表参道", "溜池山王", "四ツ谷", "新宿三丁目", "東新宿", "飯田橋", "四ツ谷"],
            ],
            lines: [
                [null, "tokyometro_9", "tokyometro_5", "tokyometro_5", "tokyometro_2", "tokyometro_2", "tokyometro_9", "toei_4", "tokyometro_8"],
            ]
        },
        C: {
            bearing: 19.9,
            strokes: [
                ["竹橋", "九段下", "市ヶ谷", "麴町", "永田町", "桜田門"],
            ],
            lines: [
                [null, "tokyometro_4", "toei_3", "tokyometro_6", "tokyometro_6", "tokyometro_6"],
            ]
        },
        D: {
            bearing: 82.1,
            strokes: [
                ["青山一丁目", "赤坂見附", "日比谷", "宝町", "新橋", "大門", "麻布十番", "青山一丁目"],
            ],
            lines: [
                [null, "tokyometro_7", "tokyometro_6", "tokyometro_6", "tokyometro_1", "toei_4", "toei_4", "toei_4"],
            ]
        },
        E: {
            bearing: 0.0,
            strokes: [
                ["上野御徒町", "本郷三丁目", "春日", "神保町", "小川町", "神保町", "大手町", "三越前", "人形町"],
            ],
            lines: [
                [null, "toei_4", "tokyometro_2", "toei_2", "toei_3", "toei_3", "tokyometro_7", "tokyometro_7", "tokyometro_7"],
            ]
        },
        F: {
            bearing: -9.8,
            strokes: [
                ["大手町", "神保町", "春日", "本郷三丁目", "上野御徒町", "春日", "神保町", "小川町"],
            ],
            lines: [
                [null, "tokyometro_7", "toei_2", "toei_4", "toei_4", "toei_4", "toei_2", "toei_3"],
            ]
        },
        G: {
            bearing: 13.4,
            strokes: [
                ["人形町", "清澄白河", "勝どき", "築地市場", "日比谷", "大手町", "小川町", "本郷三丁目", "上野御徒町", "浅草", "本所吾妻橋"],
            ],
            lines: [
                [null, "tokyometro_7", "toei_4", "toei_4", "tokyometro_3", "tokyometro_5", "tokyometro_5", "tokyometro_2", "toei_4", "tokyometro_1", "toei_1"],
            ]
        },
        H: {
            bearing: -40.3,
            strokes: [
                ["日比谷", "築地市場", "勝どき", "築地市場", "茅場町", "門前仲町", "茅場町", "大手町"],
            ],
            lines: [
                [null, "tokyometro_3", "toei_4", "toei_4", "tokyometro_3", "tokyometro_4", "tokyometro_4", "tokyometro_4"],
            ]
        },
        I: {
            bearing: 32.1,
            strokes: [
                ["江戸川橋", "飯田橋", "九段下", "飯田橋", "四ツ谷", "四谷三丁目", "四ツ谷", "永田町"],
            ],
            lines: [
                [null, "tokyometro_6", "tokyometro_4", "tokyometro_4", "tokyometro_8", "tokyometro_2", "tokyometro_2", "tokyometro_8"],
            ]
        },
        J: {
            bearing: -39.5,
            strokes: [
                ["市ヶ谷", "飯田橋", "春日", "飯田橋", "大手町", "日比谷", "桜田門"],
            ],
            lines: [
                [null, "tokyometro_6", "tokyometro_8", "tokyometro_8", "tokyometro_4", "tokyometro_5", "tokyometro_6"],
            ]
        },
        K: {
            bearing: -39.5,
            strokes: [
                ["虎ノ門", "赤坂見附", "四ツ谷", "赤坂見附", "市ヶ谷", "赤坂見附", "桜田門"],
            ],
            lines: [
                [null, "tokyometro_1", "tokyometro_2", "tokyometro_2", "tokyometro_6", "tokyometro_6", "tokyometro_6"],
            ]
        },
        L: {
            bearing: -40.6,
            strokes: [
                ["日比谷", "築地市場", "勝どき", "月島"],
            ],
            lines: [
                [null, "tokyometro_3", "toei_4", "toei_4"],
            ]
        },
        M: {
            bearing: 19.4,
            strokes: [
                ["四ツ谷", "飯田橋", "九段下", "小川町", "日比谷"],
            ],
            lines: [
                [null, "tokyometro_8", "tokyometro_4", "toei_3", "tokyometro_5"],
            ]
        },
        N: {
            bearing: 7.3,
            strokes: [
                ["四ツ谷", "飯田橋", "大手町", "小川町", "湯島"],
            ],
            lines: [
                [null, "tokyometro_8", "tokyometro_4", "tokyometro_2", "tokyometro_5"],
            ]
        },
        O: {
            bearing: -40.6,
            strokes: [
                ["築地市場", "新橋", "虎ノ門", "赤坂見附", "九段下", "東日本橋", "人形町", "築地市場"],
            ],
            lines: [
                [null, "toei_4", "tokyometro_1", "tokyometro_1", "tokyometro_7", "toei_3", "toei_1", "tokyometro_3"],
            ]
        },
        P: {
            bearing: 21.3,
            strokes: [
                ["茅場町", "人形町", "東日本橋", "蔵前", "森下", "東日本橋"],
            ],
            lines: [
                [null, "tokyometro_3", "toei_1", "toei_1", "toei_4", "toei_3"],
            ]
        },
        Q: {
            bearing: -22.6,
            strokes: [
                ["日本橋", "大手町", "竹橋", "大手町", "小川町", "本郷三丁目", "春日", "飯田橋", "市ヶ谷", "麴町", "赤坂見附", "溜池山王", "霞ケ関", "日比谷", "大手町"],
            ],
            lines: [
                [null, "tokyometro_4", "tokyometro_4", "tokyometro_4", "tokyometro_5", "tokyometro_2", "tokyometro_2", "tokyometro_8", "tokyometro_8", "tokyometro_6", "tokyometro_6", "tokyometro_8", "tokyometro_5", "tokyometro_5", "tokyometro_5"],
            ]
        },
        R: {
            bearing: 90.8,
            strokes: [
                ["東高円寺", "中野坂上", "都庁前", "西新宿五丁目", "中野坂上", "中野新橋", "中野富士見町", "方南町"],
            ],
            lines: [
                [null, "tokyometro_2", "tokyometro_2", "toei_4", "toei_4", "tokyometro_2", "tokyometro_2", "tokyometro_2"],
            ]
        },
        S: {
            bearing: 34.6,
            strokes: [
                ["日本橋", "大手町", "日比谷", "銀座", "新橋", "虎ノ門"],
            ],
            lines: [
                [null, "tokyometro_4", "tokyometro_5", "tokyometro_3", "tokyometro_1", "tokyometro_1"],
            ]
        },
        T: {
            bearing: 0.0,
            strokes: [
                ["銀座", "小川町", "神保町", "小川町", "岩本町", "小川町"],
            ],
            lines: [
                [null, "tokyometro_2", "toei_3", "toei_3", "toei_3", "toei_3"],
            ]
        },
        U: {
            bearing: -89.6,
            strokes: [
                ["大手町", "清澄白河", "住吉", "押上", "浅草", "稲荷町", "上野御徒町", "本郷三丁目"],
            ],
            lines: [
                [null, "tokyometro_7", "tokyometro_7", "tokyometro_7", "toei_1", "tokyometro_1", "tokyometro_1", "toei_4"],
            ]
        },
        V: {
            bearing: 12.2,
            strokes: [
                ["神保町", "大手町", "銀座", "京橋", "日本橋", "人形町"],
            ],
            lines: [
                [null, "tokyometro_7", "tokyometro_2", "tokyometro_1", "tokyometro_1", "toei_1"],
            ]
        },
        W: {
            bearing: -22.5,
            strokes: [
                ["国立競技場", "麻布十番", "溜池山王", "新橋", "銀座", "小川町"],
            ],
            lines: [
                [null, "toei_4", "tokyometro_8", "tokyometro_1", "tokyometro_1", "tokyometro_2"],
            ]
        },
        X: {
            bearing: -40.6,
            strokes: [
                ["中野坂上", "四ツ谷", "新宿三丁目", "西早稲田", "明治神宮前〈原宿〉"],
            ],
            lines: [
                [null, "tokyometro_2", "tokyometro_2", "tokyometro_9", "tokyometro_9"],
            ]
        },
        Y: {
            bearing: -40.6,
            strokes: [
                ["赤坂見附", "日比谷", "築地市場", "勝どき", "築地市場", "日比谷", "小川町"],
            ],
            lines: [
                [null, "tokyometro_6", "tokyometro_3", "toei_4", "toei_4", "tokyometro_3", "tokyometro_5"],
            ]
        },
        Z: {
            bearing: -11.5,
            strokes: [
                ["市ヶ谷", "九段下", "半蔵門", "永田町", "桜田門"],
            ],
            lines: [
                [null, "toei_3", "tokyometro_7", "tokyometro_7", "tokyometro_6"],
            ]
        },
    },
    nyc: {
        A: {
            bearing: -42.2, 
            strokes: [
                ["Botanic Garden", "Prospect Park", "Church Av", "Prospect Park", "7 Av #2", "Atlantic Av-Barclays Ctr", "Botanic Garden", "Crown Hts-Utica Av"],
            ],
            lines: [
                [null, "FS", "Q", "Q", "Q", "Q", "5", "5"],
            ]
        },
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
