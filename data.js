// Battle of the Bulge: all story data. Coordinates are [lat, lon].
// Time `t` = days since 16 Dec 1944 00:00 (fractions = time of day). t=-1 is 15 Dec.
// Places: ArcGIS World Geocoder, town-centre candidates (Dec 2026).
// Front lines: approximated from the Wikimedia "Wacht am Rhein" map (fronts of 16/20/25 Dec)
// and the US Army CMH map "The Ardennes Counteroffensive 3-28 Jan 1945" (fronts of 3/16/28 Jan);
// the frames in between are interpolated. They are illustrative, not survey-accurate.

// Exact clock time on a battle day: hm(1, "12:30") = 17 Dec 12:30.
const hm = (day, hhmm) => { const [h, m] = hhmm.split(":").map(Number); return day + (h * 60 + m) / 1440; };

export const T_START = -1;
export const T_END = 43.5;

export const P = {
  Antwerp: [51.2595, 4.3717], Brussels: [50.8467, 4.3525], Liege: [50.6318, 5.5905], Namur: [50.4604, 4.8726],
  Huy: [50.5194, 5.2389], Aachen: [50.7735, 6.0848], Eupen: [50.6286, 6.0364], Monschau: [50.5553, 6.2393],
  Hofen: [50.5375, 6.2518], Elsenborn: [50.4717, 6.229], Krinkelt: [50.4309, 6.2974], Losheimergraben: [50.3905, 6.3239],
  Losheim: [50.3609, 6.3733], Lanzerath: [50.3494, 6.3413], Honsfeld: [50.3857, 6.278], Bullingen: [50.4083, 6.2556],
  Butgenbach: [50.4269, 6.205], Baugnez: [50.41, 6.068], Malmedy: [50.4269, 6.0279], Ligneuville: [50.3771, 6.0543],
  Stavelot: [50.395, 5.9312], TroisPonts: [50.3713, 5.8715], LaGleize: [50.412, 5.849], Stoumont: [50.4067, 5.8084],
  Cheneux: [50.3958, 5.8171], Werbomont: [50.3881, 5.6805], Spa: [50.492, 5.864], Dinant: [50.26, 4.912],
  Givet: [50.1364, 4.8245], Celles: [50.2231, 5.0071], Foy: [50.2396, 4.9878], Ciney: [50.294, 5.1],
  Rochefort: [50.1631, 5.2216], Marche: [50.2268, 5.3442], Hargimont: [50.1847, 5.3114], Hotton: [50.2674, 5.4461],
  LaRoche: [50.1836, 5.5755], Manhay: [50.2922, 5.6756], BaraqueFraiture: [50.2501, 5.7367], Vielsalm: [50.2845, 5.9161],
  Houffalize: [50.1324, 5.7896], Bastogne: [50.0035, 5.7184], Noville: [50.0662, 5.7607], Assenois: [49.964, 5.672],
  Sibret: [49.9764, 5.6288], Chenogne: [49.987, 5.62], Wardin: [49.994, 5.7782], Harlange: [49.9314, 5.79],
  StVith: [50.2815, 6.1272], Wereth: [50.3458, 6.2378], Schonberg: [50.2809, 6.2555], Prum: [50.208, 6.4203],
  Clervaux: [50.0562, 6.0255], Hosingen: [50.0171, 6.0953], Wiltz: [49.9623, 5.9372], Ettelbruck: [49.8498, 6.1056],
  Diekirch: [49.8707, 6.1531], Vianden: [49.9346, 6.2082], Echternach: [49.8118, 6.4217], Wasserbillig: [49.7195, 6.4937],
  Arlon: [49.6833, 5.8167], Martelange: [49.8319, 5.7366], StHubert: [50.0267, 5.374], Ortheuville: [50.0802, 5.528],
  Luxembourg: [49.6116, 6.1319], Neufchateau: [49.841, 5.4353], BaraqueMichel: [50.5191, 6.063], Bitburg: [49.9758, 6.5248],
};

export const PLACE_NAMES = {
  Liege: "Liège", Hofen: "Höfen", Bullingen: "Büllingen", Butgenbach: "Bütgenbach", TroisPonts: "Trois-Ponts",
  LaGleize: "La Gleize", Foy: "Foy-Notre-Dame", LaRoche: "La Roche", BaraqueFraiture: "Baraque de Fraiture",
  StVith: "St. Vith", Schonberg: "Schönberg", Prum: "Prüm", StHubert: "St-Hubert", Neufchateau: "Neufchâteau",
  BaraqueMichel: "Baraque Michel",
};

// Towns drawn on the map. major = always visible; others only when zoomed in.
export const LABELS = {
  major: ["Bastogne", "StVith", "Malmedy", "Houffalize", "Dinant", "Namur", "Liege", "Marche", "Celles", "Elsenborn",
    "Monschau", "Clervaux", "Wiltz", "Echternach", "Luxembourg", "Arlon", "Stavelot", "Losheim", "Spa", "Aachen",
    "Antwerp", "Brussels", "Rochefort", "StHubert", "Givet", "Ettelbruck"],
  minor: ["LaGleize", "Stoumont", "TroisPonts", "Lanzerath", "Honsfeld", "Bullingen", "Krinkelt", "Butgenbach", "Baugnez",
    "Hotton", "Manhay", "Vielsalm", "Noville", "Assenois", "Wardin", "Harlange", "Foy", "Ciney", "Hargimont",
    "LaRoche", "Werbomont", "Cheneux", "Wereth", "Schonberg", "Prum", "Martelange", "Diekirch", "Vianden", "Hosingen",
    "Ortheuville", "Chenogne", "Sibret", "BaraqueFraiture", "BaraqueMichel", "Hofen", "Ligneuville", "Eupen", "Huy", "Neufchateau", "Bitburg"],
};

export const COUNTRIES = [
  { name: "BELGIUM", at: [50.62, 5.05] }, { name: "GERMANY", at: [50.32, 6.82] },
  { name: "LUXEMBOURG", at: [49.73, 5.98] }, { name: "FRANCE", at: [49.78, 4.75] },
];

// The Meuse: Hitler's first objective. Drawn as a highlighted river.
export const MEUSE = [[49.9943, 4.7062], [50.08, 4.79], [50.1364, 4.8245], [50.215, 4.828], [50.26, 4.912], [50.33, 4.88],
  [50.375, 4.873], [50.462, 4.87], [50.49, 5.095], [50.5194, 5.2389], [50.55, 5.32], [50.6, 5.5], [50.64, 5.58], [50.735, 5.69], [50.85, 5.69]];

// Briefing arrows: the plan (Wacht am Rhein).
export const PLAN_ARROWS = [
  { label: "6th Panzer Army", side: "de", path: [[50.42, 6.45], [50.4, 6.0], [50.55, 5.65], [50.85, 5.1], [51.2, 4.45]] },
  { label: "5th Panzer Army", side: "de", path: [[50.12, 6.3], [50.1, 5.8], [50.3, 5.2], [50.45, 4.88], [50.82, 4.42], [51.15, 4.4]] },
  { label: "7th Army: shield the south flank", side: "de", path: [[49.86, 6.4], [49.86, 6.0], [49.85, 5.6]] },
];

// Fixed parts of the German-held polygon beyond the Ardennes sector.
export const FRONT_PREFIX = [[52.2, 5.9], [51.84, 5.95], [51.37, 6.17], [50.88, 6.4], [50.66, 6.35]];
export const FRONT_SUFFIX = [[49.55, 6.4], [49.3, 6.6], [49.1, 7.0], [48.8, 7.6]];
export const FRONT_EAST = 11;

// Front line keyframes: a line from Monschau (north shoulder) to Wasserbillig (south),
// running around the western edge of German-held ground.
export const FRONTS = [
  { t: -1, pts: [[50.555, 6.24], [50.52, 6.28], [50.47, 6.33], [50.42, 6.37, "e"], [50.37, 6.39], [50.32, 6.4], [50.28, 6.43],
    [50.24, 6.42, "v"], [50.2, 6.33], [50.16, 6.16], [50.13, 6.14, "t"], [50.06, 6.14], [50.0, 6.13], [49.94, 6.18, "b"], [49.9, 6.22], [49.86, 6.3], [49.82, 6.45], [49.79, 6.47], [49.72, 6.5]] },
  { t: 0.2, pts: [[50.555, 6.24], [50.52, 6.28], [50.47, 6.33], [50.42, 6.37, "e"], [50.37, 6.39], [50.32, 6.4], [50.28, 6.43],
    [50.24, 6.42, "v"], [50.2, 6.33], [50.16, 6.16], [50.13, 6.14, "t"], [50.06, 6.14], [50.0, 6.13], [49.94, 6.18, "b"], [49.9, 6.22], [49.86, 6.3], [49.82, 6.45], [49.79, 6.47], [49.72, 6.5]] },
  { t: 1.95, pts: [[50.555, 6.24], [50.52, 6.28], [50.46, 6.33], [50.43, 6.31], [50.41, 6.24, "e"], [50.4, 6.1], [50.385, 5.97], [50.37, 6.03], [50.36, 6.18],
    [50.33, 6.24], [50.28, 6.25], [50.22, 6.2, "v"], [50.12, 6.05, "t"], [50.04, 6.03], [49.97, 6.07], [49.92, 6.14, "b"], [49.87, 6.24], [49.83, 6.33], [49.82, 6.45], [49.79, 6.47], [49.72, 6.5]] },
  { t: 2.95, pts: [[50.555, 6.24], [50.52, 6.28], [50.46, 6.3], [50.43, 6.27], [50.42, 6.21, "e"], [50.4, 6.08], [50.395, 5.97], [50.4, 5.88], [50.405, 5.82],
    [50.39, 5.84], [50.385, 5.94], [50.36, 6.02], [50.34, 6.06], [50.33, 6.13], [50.31, 6.21], [50.27, 6.23], [50.22, 6.15, "v"], [50.18, 6.0], [50.13, 5.88, "t"],
    [50.07, 5.84], [50.02, 5.84], [49.97, 5.9], [49.94, 6.0, "b"], [49.91, 6.1], [49.88, 6.2], [49.84, 6.3], [49.82, 6.45], [49.79, 6.47], [49.72, 6.5]] },
  { t: 3.95, pts: [[50.555, 6.24], [50.52, 6.27], [50.45, 6.27], [50.42, 6.21, "e"], [50.4, 6.06], [50.4, 5.97], [50.41, 5.88], [50.415, 5.8], [50.395, 5.82],
    [50.385, 5.92], [50.37, 6.0], [50.33, 6.04], [50.33, 6.12], [50.31, 6.2], [50.26, 6.21], [50.22, 6.12, "v"], [50.22, 6.0], [50.24, 5.9], [50.2, 5.8],
    [50.15, 5.7, "t"], [50.07, 5.74], [50.03, 5.79], [49.98, 5.8], [49.94, 5.88, "b"], [49.92, 5.98], [49.89, 6.08], [49.86, 6.2], [49.83, 6.33], [49.82, 6.45], [49.79, 6.47], [49.72, 6.5]] },
  { t: 4.95, pts: [[50.555, 6.24], [50.52, 6.27], [50.45, 6.27], [50.42, 6.21, "e"], [50.4, 6.05], [50.39, 5.98], [50.37, 5.95],
    [50.33, 6.03], [50.33, 6.12], [50.31, 6.2], [50.26, 6.2], [50.22, 6.1, "v"], [50.22, 5.98], [50.25, 5.88], [50.25, 5.74], [50.2, 5.6], [50.12, 5.5, "t"],
    [50.06, 5.56], [49.98, 5.58], [49.93, 5.66], [49.88, 5.71], [49.83, 5.74, "b"], [49.82, 5.9], [49.83, 6.05], [49.84, 6.2], [49.82, 6.35], [49.82, 6.45], [49.79, 6.47], [49.72, 6.5]] },
  { t: 6.95, pts: [[50.555, 6.24], [50.52, 6.27], [50.45, 6.27], [50.42, 6.21, "e"], [50.4, 6.04], [50.385, 5.96], [50.36, 5.94], [50.32, 5.93], [50.28, 5.83, "v"],
    [50.28, 5.7], [50.26, 5.55], [50.245, 5.47], [50.19, 5.4], [50.13, 5.3, "t"], [50.05, 5.37], [49.97, 5.5], [49.93, 5.62], [49.88, 5.7], [49.84, 5.74, "b"],
    [49.83, 5.9], [49.84, 6.05], [49.84, 6.2], [49.82, 6.35], [49.82, 6.45], [49.79, 6.47], [49.72, 6.5]] },
  { t: 8.95, pts: [[50.555, 6.24], [50.52, 6.27], [50.45, 6.27], [50.42, 6.21, "e"], [50.4, 6.04], [50.385, 5.95],
    [50.36, 5.89], [50.32, 5.8, "v"], [50.29, 5.67], [50.26, 5.5], [50.245, 5.45], [50.2, 5.36], [50.2, 5.16], [50.245, 5.02], [50.235, 4.975], [50.2, 4.97, "t"],
    [50.12, 5.04], [49.99, 5.245], [49.925, 5.44], [49.925, 5.6], [49.9, 5.7], [49.87, 5.77, "b"], [49.87, 5.95], [49.86, 6.08], [49.84, 6.22], [49.82, 6.35], [49.82, 6.45], [49.79, 6.47], [49.72, 6.5]] },
  { t: 10.95, pts: [[50.555, 6.24], [50.52, 6.27], [50.45, 6.27], [50.42, 6.21, "e"], [50.4, 6.04], [50.385, 5.95], [50.36, 5.89], [50.32, 5.8, "v"], [50.29, 5.67],
    [50.26, 5.5], [50.245, 5.45], [50.2, 5.36], [50.19, 5.24], [50.2, 5.12], [50.15, 5.08, "t"], [50.05, 5.22], [49.97, 5.42], [49.93, 5.6],
    [49.95, 5.65], [49.99, 5.665], [50.035, 5.69], [50.04, 5.745], [50.01, 5.775], [49.97, 5.715], [49.93, 5.715], [49.88, 5.77, "b"], [49.87, 5.95],
    [49.86, 6.08], [49.84, 6.22], [49.82, 6.35], [49.82, 6.45], [49.79, 6.47], [49.72, 6.5]] },
  { t: 18, pts: [[50.555, 6.24], [50.52, 6.27], [50.45, 6.27], [50.42, 6.21, "e"], [50.41, 6.15], [50.39, 5.93], [50.37, 5.89],
    [50.32, 5.7, "v"], [50.26, 5.47], [50.21, 5.37], [50.15, 5.22, "t"], [50.01, 5.32], [50.0, 5.4], [50.03, 5.51], [50.06, 5.59], [50.03, 5.64], [50.06, 5.68],
    [50.05, 5.765], [50.03, 5.8], [49.99, 5.765], [49.97, 5.71], [49.93, 5.73, "b"], [49.92, 5.82], [49.95, 5.92], [49.92, 5.96], [49.9, 6.05], [49.87, 6.15],
    [49.85, 6.32], [49.82, 6.45], [49.79, 6.47], [49.72, 6.5]] },
  { t: 23, pts: [[50.555, 6.24], [50.52, 6.27], [50.45, 6.27], [50.42, 6.21, "e"], [50.41, 6.15], [50.39, 5.93], [50.36, 5.88], [50.3, 5.72, "v"], [50.24, 5.58],
    [50.2, 5.5], [50.15, 5.42, "t"], [50.08, 5.44], [50.05, 5.55], [50.07, 5.65], [50.07, 5.75], [50.04, 5.8], [49.99, 5.79], [49.95, 5.8, "b"], [49.95, 5.92],
    [49.92, 5.96], [49.9, 6.05], [49.87, 6.15], [49.85, 6.32], [49.82, 6.45], [49.79, 6.47], [49.72, 6.5]] },
  { t: 27, pts: [[50.555, 6.24], [50.52, 6.27], [50.45, 6.27], [50.42, 6.21, "e"], [50.41, 6.15], [50.38, 5.95], [50.34, 5.88], [50.3, 5.8, "v"], [50.22, 5.7],
    [50.18, 5.62, "t"], [50.14, 5.66], [50.1, 5.72], [50.08, 5.8], [50.03, 5.84], [49.97, 5.85, "b"], [49.95, 5.93], [49.92, 5.97], [49.9, 6.05], [49.87, 6.15],
    [49.85, 6.32], [49.82, 6.45], [49.79, 6.47], [49.72, 6.5]] },
  { t: 31, pts: [[50.555, 6.24], [50.52, 6.27], [50.45, 6.27], [50.42, 6.21, "e"], [50.41, 6.146], [50.355, 6.08],
    [50.34, 6.01], [50.3, 5.94], [50.25, 5.92, "v"], [50.18, 5.87], [50.135, 5.795, "t"], [50.07, 5.81], [50.03, 5.86], [49.98, 5.86, "b"], [49.95, 5.92],
    [49.92, 5.97], [49.9, 6.05], [49.87, 6.15], [49.85, 6.32], [49.82, 6.45], [49.79, 6.47], [49.72, 6.5]] },
  { t: 38, pts: [[50.555, 6.24], [50.52, 6.27], [50.46, 6.3], [50.42, 6.26, "e"], [50.38, 6.2], [50.3, 6.17], [50.28, 6.165], [50.2, 6.08, "v"], [50.12, 6.02, "t"],
    [50.05, 6.0], [49.98, 6.02, "b"], [49.93, 6.1], [49.89, 6.18], [49.85, 6.32], [49.82, 6.45], [49.79, 6.47], [49.72, 6.5]] },
  { t: 43, pts: [[50.555, 6.24], [50.52, 6.28], [50.46, 6.32], [50.41, 6.27, "e"], [50.3, 6.235], [50.276, 6.18], [50.15, 6.12, "v"],
    [50.08, 6.08, "t"], [50.01, 6.09], [49.95, 6.15, "b"], [49.89, 6.21], [49.85, 6.32], [49.82, 6.45], [49.79, 6.47], [49.72, 6.5]] },
];

// Encircled forces. side = who is trapped.
export const POCKETS = [
  { id: "schnee", side: "us", name: "Schnee Eifel: 106th Div trapped", at: [50.255, 6.37], km: 5, t0: 1.0, t1: 3.6 },
  { id: "peiper", side: "de", name: "Peiper cut off at La Gleize", at: [50.405, 5.84], km: 3.2, t0: 4.3, t1: 7.2 },
  { id: "bastogne", side: "us", name: "Bastogne: surrounded", at: [50.0035, 5.7184], km: 7, t0: 4.6, t1: 10.75 },
  { id: "celles", side: "de", name: "2nd Panzer trapped near Celles", at: [50.225, 5.03], km: 4, t0: 9.6, t1: 11.3 },
];

// Units: side de|us|uk, type armor|inf|abn|para|special. track = [[t, place|[lat,lon]], ...]
export const UNITS = [
  // German
  { id: "kgp", side: "de", type: "armor", name: "Kampfgruppe Peiper", sub: "1st SS Panzer Div", desc: "About 4,800 men and 600 vehicles. Spearhead of the 6th Panzer Army. Its Tiger IIs used about 2 US gallons per mile. It had fuel for only 90 to 100 miles.",
    track: [[0, [50.4, 6.46]], [hm(0, "16:00"), "Losheim"], [hm(1, "04:30"), "Lanzerath"], [1.3, "Honsfeld"], [1.36, "Bullingen"], [hm(1, "12:30"), "Baugnez"], [1.62, "Ligneuville"],
      [2.2, [50.392, 5.95]], [hm(2, "11:30"), "TroisPonts"], [2.62, "Cheneux"], [hm(3, "10:30"), "Stoumont"], [5.6, "LaGleize"], [7.0, "LaGleize"], [7.6, [50.33, 5.98]]] },
  { id: "ss12", side: "de", type: "armor", name: "12th SS Panzer", sub: "\"Hitlerjugend\"", desc: "Was to break through at Krinkelt-Rocherath and on the Elsenborn Ridge. It failed there, then moved south to Bastogne in January.",
    track: [[0, [50.44, 6.42]], [1.5, "Krinkelt"], [3.0, [50.418, 6.25]], [4.5, [50.415, 6.215]], [6.5, [50.415, 6.215]], [10, [50.3, 6.18]], [16, [49.99, 5.81]], [21, [49.99, 5.81]], [26, [50.1, 5.97]], [32, [50.25, 6.35]]] },
  { id: "ss2", side: "de", type: "armor", name: "2nd SS Panzer", sub: "\"Das Reich\"", desc: "Committed later. It struck at Baraque de Fraiture and Manhay around Christmas.",
    track: [[3, [50.3, 6.36]], [4.5, [50.2, 6.2]], [6.5, [50.2, 5.86]], [7.6, "BaraqueFraiture"], [8.9, "Manhay"], [12, [50.28, 5.72]], [20, [50.27, 5.8]], [28, [50.25, 6.0]]] },
  { id: "vg18", side: "de", type: "inf", name: "18th & 62nd Volksgrenadier", sub: "LXVI Corps", desc: "Encircled two regiments of the 106th Division on the Schnee Eifel, then attacked St. Vith.",
    track: [[0, [50.27, 6.49]], [1.5, "Schonberg"], [5.5, "StVith"], [7, "Vielsalm"], [20, [50.3, 5.95]], [31, [50.28, 6.05]], [38, [50.28, 6.2]]] },
  { id: "pz116", side: "de", type: "armor", name: "116th Panzer", sub: "LVIII Panzer Corps", desc: "Drove through Houffalize toward the Ourthe. It was stopped at Hotton and Marche.",
    track: [[0, [50.16, 6.26]], [2.9, [50.14, 5.95]], [3.6, "Houffalize"], [4.7, [50.2, 5.62]], [6.6, [50.255, 5.48]], [9, [50.22, 5.41]], [20, [50.2, 5.5]], [28, [50.15, 5.75]], [34, [50.15, 6.05]]] },
  { id: "pz2", side: "de", type: "armor", name: "2nd Panzer", sub: "XLVII Panzer Corps", desc: "Deepest German thrust. It bypassed Bastogne, crossed the Ourthe and saw the Meuse at Foy-Notre-Dame on 24 Dec. Out of fuel, it was trapped and destroyed near Celles.",
    track: [[0, [50.08, 6.22]], [1.6, "Clervaux"], [2.9, [50.06, 5.87]], [3.4, "Noville"], [4.6, "Ortheuville"], [7.0, "Hargimont"], [8.55, [50.245, 5.07]], [8.8, "Foy"], [10.6, [50.225, 5.03]], [11.0, [50.21, 5.06]]] },
  { id: "lehr", side: "de", type: "armor", name: "Panzer Lehr", sub: "XLVII Panzer Corps", desc: "Fought at Bastogne, then swung west through St-Hubert and Rochefort. It took Celles on 24 Dec.",
    track: [[0, [49.99, 6.22]], [2, [49.98, 6.04]], [3.4, [50.0, 5.82]], [5.5, [50.02, 5.6]], [6.5, "StHubert"], [7.8, "Rochefort"], [8.6, [50.215, 5.05]], [10.5, "Rochefort"], [14, [50.05, 5.45]], [22, [50.1, 5.7]], [30, [50.1, 5.96]], [38, [50.05, 6.15]]] },
  { id: "vg26", side: "de", type: "inf", name: "26th Volksgrenadier", sub: "Bastogne siege force", desc: "Surrounded Bastogne. Its Christmas Day assault on the western perimeter failed.",
    track: [[0, [50.02, 6.21]], [2, "Hosingen"], [4, [49.99, 5.8]], [8, [50.0, 5.655]], [9.3, [50.0, 5.67]], [12, [50.045, 5.67]], [24, [50.06, 5.75]], [32, [50.03, 5.96]]] },
  { id: "fj5", side: "de", type: "para", name: "5th Fallschirmjäger", sub: "7th Army", desc: "Advanced about 19 km on the inner flank to screen Bastogne from the south.",
    track: [[0, [49.92, 6.25]], [3.5, "Wiltz"], [5, [49.9, 5.75]], [9, [49.895, 5.73]], [11, [49.94, 5.8]], [18, "Harlange"], [21, [49.93, 5.88]], [27, [49.93, 5.99]], [36, [49.92, 6.15]]] },
  { id: "army7", side: "de", type: "inf", name: "7th Army infantry", sub: "352nd, 276th, 212th VG", desc: "Brandenberger's infantry. VIII Corps held its advance to about 6.4 km.",
    track: [[0, [49.84, 6.37]], [3, [49.86, 6.22]], [9, [49.85, 6.13]], [25, [49.87, 6.16]], [38, [49.86, 6.3]]] },
  { id: "greif", side: "de", type: "special", name: "150th Panzer Brigade", sub: "Skorzeny: Operation Greif", desc: "English-speaking commandos in US uniforms caused confusion. A German attack led by Skorzeny on Malmedy on 21 Dec was repelled.",
    track: [[0, [50.38, 6.41]], [1.2, [50.4, 6.2]], [5.0, [50.41, 6.07]], [5.4, [50.415, 6.05]], [6.2, [50.4, 6.12]]] },
  { id: "stosser", side: "de", type: "para", name: "von der Heydte's paratroops", sub: "Operation Stösser", desc: "A night drop near Baraque Michel. About 800 men were allocated, about 300 landed, and about 100 got back to German lines.",
    track: [[1.05, "BaraqueMichel"], [4, [50.51, 6.1]], [5.5, [50.5, 6.16]]] },
  // Allied
  { id: "id99", side: "us", type: "inf", name: "99th Infantry Div", sub: "V Corps", desc: "A green division in a quiet sector. It held at Höfen and Lanzerath and on the Elsenborn Ridge. It lost more than 3,000 men.",
    track: [[-1, [50.4, 6.355]], [1.5, [50.42, 6.3]], [2.8, [50.455, 6.25]], [43, [50.455, 6.25]]] },
  { id: "id2", side: "us", type: "inf", name: "2nd Infantry Div", sub: "\"Indianhead\"", desc: "Held Krinkelt-Rocherath, then the Elsenborn Ridge. It lost more than 1,000 killed or unaccounted for.",
    track: [[-1, [50.5, 6.34]], [1, [50.44, 6.3]], [2.9, [50.468, 6.275]], [30, [50.468, 6.275]], [38, [50.42, 6.28]], [43, [50.43, 6.3]]] },
  { id: "id1", side: "us", type: "inf", name: "1st Infantry Div", sub: "\"Big Red One\": 26th Inf.", desc: "Held Dom Bütgenbach against the 12th SS from 20 to 22 Dec.",
    track: [[2.5, [50.5, 6.12]], [3.5, [50.425, 6.19]], [30, [50.425, 6.19]], [38, [50.39, 6.22]], [43, [50.39, 6.22]]] },
  { id: "id30", side: "us", type: "inf", name: "30th Infantry Div", sub: "\"Old Hickory\"", desc: "Rushed south. It retook Stavelot, cut Peiper off and attacked him at Stoumont and La Gleize.",
    track: [[2.0, [50.55, 5.95]], [2.6, "Malmedy"], [3.2, [50.4, 5.9]], [5, [50.392, 5.885]], [20, [50.4, 5.93]], [27, [50.4, 5.93]], [31, [50.34, 6.0]], [38, [50.3, 6.1]]] },
  { id: "abn82", side: "us", type: "abn", name: "82nd Airborne", sub: "Gavin", desc: "Trucked from France. It blocked Peiper at Werbomont and Cheneux, then held the Salm line.",
    track: [[2.5, [50.3, 5.3]], [3.1, "Werbomont"], [4.5, [50.385, 5.83]], [6, [50.345, 5.84]], [9, [50.34, 5.8]], [18, [50.35, 5.8]], [23, [50.36, 5.86]], [28, [50.36, 5.92]]] },
  { id: "ad7", side: "us", type: "armor", name: "7th Armored Div", sub: "Hasbrouck: St. Vith", desc: "Held the vital St. Vith road hub for 6 days instead of the 1 day the German plan allowed. It took St. Vith back on 23 Jan.",
    track: [[0.5, [50.45, 5.97]], [1.3, "StVith"], [5.5, "StVith"], [7.2, [50.33, 5.84]], [12, [50.36, 5.75]], [27, [50.36, 5.85]], [31, [50.31, 5.92]], [38, "StVith"], [43, "StVith"]] },
  { id: "id106", side: "us", type: "inf", name: "106th Infantry Div", sub: "Schnee Eifel", desc: "Newly arrived. Two regiments were encircled. The official history estimates that at least 7,000, probably 8,000 to 9,000, were lost in the surrender.",
    track: [[-1, [50.255, 6.385]], [3.6, [50.255, 6.375]]] },
  { id: "id28", side: "us", type: "inf", name: "28th Infantry Div", sub: "\"Keystone\"", desc: "Spread thin along the Our. It fought delaying actions at Clervaux, Hosingen and Wiltz that cost the panzers precious time.",
    track: [[-1, [50.05, 6.12]], [1.5, "Clervaux"], [2.6, "Wiltz"], [3.9, [49.96, 5.8]]] },
  { id: "abn101", side: "us", type: "abn", name: "101st Airborne", sub: "McAuliffe: Bastogne", desc: "Arrived by truck on 19 Dec. With CCB 10th Armored and the all-Black 969th Artillery Battalion, it held Bastogne.",
    track: [[2.6, [49.85, 5.4]], [3.2, "Bastogne"], [18, "Bastogne"], [28, [50.05, 5.745]], [31, [50.05, 5.745]]] },
  { id: "ad10", side: "us", type: "armor", name: "10th Armored CCB", sub: "Bastogne", desc: "Reached Bastogne on 18 Dec, a day before the 101st. Its teams fought at Noville, Longvilly and Wardin.",
    track: [[1.8, [49.8, 5.86]], [2.7, [50.015, 5.745]], [10.8, [50.015, 5.745]]] },
  { id: "ad4", side: "us", type: "armor", name: "4th Armored Div", sub: "Patton's Third Army", desc: "Turned north after the Verdun meeting. Company D, 37th Tank Battalion, broke into Bastogne at 16:50 on 26 Dec.",
    track: [[6.5, "Arlon"], [7.6, "Martelange"], [9.5, [49.925, 5.69]], [10.6, "Assenois"], [hm(10, "16:50"), [49.99, 5.7]], [14, [49.975, 5.72]]] },
  { id: "id26", side: "us", type: "inf", name: "26th Infantry Div", sub: "\"Yankee\"", desc: "Attacked north beside the 4th Armored. It helped open the corridor and then cleared the Harlange Pocket.",
    track: [[6.5, [49.75, 5.96]], [9, [49.86, 5.88]], [18, [49.9, 5.86]], [24, [49.92, 5.8]], [30, [49.94, 5.96]], [38, [49.92, 6.1]]] },
  { id: "ad6", side: "us", type: "armor", name: "6th Armored Div", sub: "Third Army", desc: "East of Bastogne. On 2 Jan, Tiger IIs and the 12th SS knocked out 15 of its Shermans at Wardin.",
    track: [[12, [49.85, 5.7]], [15, [49.99, 5.735]], [22, [50.0, 5.76]], [28, [50.02, 5.82]], [33, [50.02, 5.88]], [36, [50.03, 5.93]]] },
  { id: "ad11", side: "us", type: "armor", name: "11th Armored Div", sub: "Third Army", desc: "Attacked west of Bastogne at New Year. On 16 Jan its patrols met the First Army at Houffalize.",
    track: [[14, [49.86, 5.5]], [16, [49.975, 5.6]], [22, [50.06, 5.68]], [30, [50.12, 5.78]], [31, "Houffalize"], [33, "Houffalize"]] },
  { id: "ad2", side: "us", type: "armor", name: "2nd Armored Div", sub: "\"Hell on Wheels\"", desc: "Struck the 2nd Panzer's spearhead from Ciney on Christmas Eve and trapped it near Celles. In January it drove south to Houffalize.",
    track: [[6.5, [50.36, 5.3]], [8.0, "Ciney"], [9.2, [50.255, 5.07]], [10.5, [50.235, 5.06]], [12, [50.23, 5.2]], [18, [50.28, 5.55]], [24, [50.25, 5.6]], [27, [50.2, 5.66]], [30, [50.15, 5.76]], [31, [50.14, 5.79]]] },
  { id: "ad3", side: "us", type: "armor", name: "3rd Armored Div", sub: "VII Corps", desc: "Blocked the 116th Panzer and 2nd SS between Hotton and Manhay. In January it attacked south toward the Salm.",
    track: [[3.5, [50.45, 5.7]], [5.5, [50.28, 5.55]], [9, [50.3, 5.62]], [18, [50.31, 5.62]], [25, [50.29, 5.74]], [31, [50.24, 5.88]]] },
  { id: "id84", side: "us", type: "inf", name: "84th Infantry Div", sub: "VII Corps", desc: "Held Marche-en-Famenne against the Fifth Panzer Army.",
    track: [[5.5, [50.3, 5.3]], [6.5, "Marche"], [18, "Marche"], [24, [50.2, 5.55]], [30, [50.2, 5.75]]] },
  { id: "id4", side: "us", type: "inf", name: "4th Infantry Div", sub: "Southern shoulder", desc: "Held the southern shoulder around Echternach with the 9th Armored's CCA.",
    track: [[-1, [49.81, 6.385]], [43, [49.81, 6.37]]] },
  { id: "br29", side: "uk", type: "armor", name: "British 29th Armoured Bde", sub: "XXX Corps", desc: "Guarded the Dinant crossings. It ambushed Panthers near Foy-Notre-Dame on 24 Dec.",
    track: [[3.5, [50.36, 4.86]], [5, "Dinant"], [8.5, [50.245, 4.955]], [13, [50.25, 5.0]]] },
  { id: "brxxx", side: "uk", type: "inf", name: "British XXX Corps", sub: "51st & 53rd Div, 6th Airborne", desc: "Montgomery's reserve on the Meuse at Namur, Dinant and Givet. It attacked into the western tip in January.",
    track: [[5, [50.48, 4.95]], [10, [50.32, 5.1]], [18, [50.2, 5.3]], [24, [50.18, 5.52]], [29, [50.18, 5.58]]] },
];

// Story chapters. cam = [lon, lat, zoom]
export const PHASES = [
  { t: -1, title: "The Plan: Wacht am Rhein", cam: [5.45, 50.55, 8.4],
    text: "Autumn 1944. The Allies are at Germany's border, but they are short of supplies. Antwerp, their key port, will only open on 28 Nov. Hitler plans one last blow in the West. He will strike through the thinly held Ardennes forest in bad weather, when Allied aircraft cannot fly. He wants to cross the Meuse by day 3, take Antwerp by day 4, and split the British from the Americans. His generals think it is too ambitious. They are overruled." },
  { t: 0, title: "Storm in the Fog", cam: [6.12, 50.3, 9.8],
    text: "05:30, 16 Dec. About 1,600 guns open fire along a 130 km front. More than 400,000 Germans attack about 229,000 Americans, many of them green or worn-out divisions in a 'quiet' sector. Snow and fog keep Allied aircraft on the ground. But tiny American units cost the attackers hours. So do blown bridges and clogged forest roads." },
  { t: 2, title: "The Shoulders Hold", cam: [6.0, 50.33, 9.9],
    text: "In the north, the 2nd and 99th Divisions fall back to the Elsenborn Ridge, and the ridge does not break. It blocks the 6th Panzer Army's best roads to Liège. Peiper's spearhead finds bridges blown in its face, and it runs short of fuel. At St. Vith, the 7th Armored holds a horseshoe around a vital road hub for 6 days. The German timetable collapses." },
  { t: 5, title: "Bastogne Surrounded", cam: [5.72, 50.12, 9.6],
    text: "Seven roads meet at Bastogne. The 101st Airborne arrives just in time, and by 20 to 21 Dec the town is surrounded. Eisenhower gives Montgomery command of the northern flank. Patton turns his Third Army 90 degrees to attack north. St. Vith falls on 21 Dec, but its defenders get out west of the Salm." },
  { t: 7, title: "High-Water Mark", cam: [5.35, 50.12, 9.4],
    text: "On 23 Dec the skies clear. Allied fighter-bombers pound the road columns, and parachutes drop supplies into Bastogne. The 2nd Panzer Division gets within sight of the Meuse at Foy-Notre-Dame, but it has no fuel. US and British armour stop and trap it near Celles. On 26 Dec, Patton's 4th Armored breaks through to Bastogne." },
  { t: 11, title: "The Last Gamble", cam: [5.6, 50.12, 9.5],
    text: "The offensive is effectively broken by 27 Dec. Hitler tries again. On 1 Jan the Luftwaffe hits Allied airfields (Operation Bodenplatte), and a second offensive, Nordwind, strikes Alsace. The fighting around Bastogne becomes the most savage of the campaign." },
  { t: 18, title: "Erasing the Bulge", cam: [5.75, 50.15, 9.6],
    text: "3 Jan. In deep snow and bitter cold, the First Army attacks from the north and the Third Army from the south. Their aim is to pinch the salient at Houffalize. On 7 to 8 Jan, Hitler allows a gradual withdrawal from the tip. On 12 Jan, the Soviets open a huge offensive in the East." },
  { t: 31, title: "Back to the Start Line", cam: [6.0, 50.2, 9.6],
    text: "16 Jan. The First and Third Armies meet at Houffalize. The Germans fall back east under constant air attack, and St. Vith is retaken on 23 Jan. By late January the front is back where it was on 16 Dec. Germany has spent its last reserves in the West." },
];

// Events. key = story mode pauses here. kind: attack|defense|atrocity|air|command|relief|note
export const EVENTS = [
  { t: -0.95, at: "Antwerp", kind: "command", key: true, title: "Target: Antwerp",
    text: "The 6th Panzer Army (Dietrich) strikes in the north toward Liège and Antwerp. The 5th Panzer Army (Manteuffel) strikes in the centre toward Namur and Dinant. The 7th Army (Brandenberger) guards the southern flank. Two special operations support the attack: Operation Greif (commandos in US uniforms) and Operation Stösser (a night paratroop drop)." },
  { t: hm(0, "05:30"), at: "Losheim", kind: "attack", key: true, title: "05:30: The barrage",
    text: "A 90-minute barrage from about 1,600 guns opens the offensive. At first, the Americans think it is a local attack. The snowstorm that grounds Allied aircraft also clogs German roads." },
  { t: 0.42, at: "Lanzerath", kind: "defense", key: true, title: "Lanzerath: 18 men against a battalion",
    text: "An 18-man intelligence platoon of the 99th Division and four air controllers hold off a paratroop battalion of about 500 until about 16:00. This stops Peiper's route for most of the day." },
  { t: 0.5, at: "Hofen", kind: "defense", title: "Höfen holds",
    text: "The 3rd Battalion, 395th Infantry, holds off the 326th Volksgrenadier Division. By 18 Dec, 554 Germans are dead for 5 Americans killed." },
  { t: 0.6, at: "Antwerp", kind: "note", title: "V-2 hits Antwerp",
    text: "About 10 hours into the battle, a V-2 rocket destroys the Cine Rex cinema in Antwerp and kills 567 people." },
  { t: 0.67, at: "Losheim", kind: "attack", title: "Peiper starts 16 hours late",
    text: "Two collapsed overpasses block the Losheim road, so Kampfgruppe Peiper is rerouted via Lanzerath. It starts more than 16 hours behind schedule." },
  { t: 1.05, at: "BaraqueMichel", kind: "air", title: "Operation Stösser",
    text: "Von der Heydte's paratroops jump at night near Baraque Michel. Of about 800 men allocated, about 300 land and about 100 get back to German lines. Rumours of paratroops tie up American reserves." },
  { t: 1.3, at: "Honsfeld", kind: "attack", title: "Honsfeld & Büllingen",
    text: "Peiper overruns Honsfeld and captures about 50,000 US gallons of fuel. At Honsfeld and Büllingen, Waffen-SS troops murder dozens of American prisoners." },
  { t: 1.4, at: "Krinkelt", kind: "defense", key: true, title: "Krinkelt-Rocherath",
    text: "The 12th SS attacks the twin villages. The 2nd and 99th Divisions fight house to house for three days. This buys the time to build a defence on the Elsenborn Ridge behind them." },
  { t: hm(1, "12:30"), at: "Baugnez", kind: "atrocity", key: true, title: "Malmedy massacre",
    text: "12:30, Baugnez crossroads. Peiper's column captures about 150 men, many of them from the 285th Field Artillery Observation Battalion. Troops of the column then shoot them in a field. At least 84 are murdered. The killing hardens American resistance. It was tried after the war." },
  { t: 1.6, at: "Wereth", kind: "atrocity", title: "Wereth",
    text: "Eleven Black American soldiers surrender and are then tortured and shot by men of Schnellgruppe Knittel. The killers were never punished." },
  { t: 1.65, at: "StVith", kind: "defense", key: true, title: "The St. Vith horseshoe",
    text: "The German plan wanted St. Vith by 18:00 on 17 Dec. The 7th Armored, with remnants of the 106th, 28th and 9th Armored, holds it until 21 Dec." },
  { t: 1.75, at: "Malmedy", kind: "note", title: "Operation Greif: phantom enemies",
    text: "Skorzeny's English-speaking commandos in US uniforms cause confusion behind the lines. GIs stop and question one another at checkpoints. Captured infiltrators are shot as spies." },
  { t: 1.85, at: "Spa", kind: "command", title: "Eisenhower reacts",
    text: "By 17 Dec, Eisenhower sees that this is a major offensive, not a local attack. He orders the 82nd and 101st Airborne and the 7th and 10th Armored into the Ardennes." },
  { t: hm(2, "11:30"), at: "TroisPonts", kind: "defense", key: true, title: "Trois-Ponts: bridge blown",
    text: "At 11:30 Peiper's advance group reaches the bridge, and US engineers blow it up in his face. He turns north. Fighter-bombers catch him near Cheneux, and the Lienne bridge is blown as well. Peiper is stuck in the Amblève valley." },
  { t: 2.9, at: "Elsenborn", kind: "defense", key: true, title: "Elsenborn Ridge: the decisive shoulder",
    text: "The 2nd and 99th Divisions break contact and dig in on the ridge, behind a wall of artillery. The 6th Panzer Army never takes it. Historians call this northern action the most decisive part of the battle." },
  { t: 3.25, at: "Bastogne", kind: "relief", key: true, title: "The 101st reaches Bastogne",
    text: "The 101st Airborne is trucked in from France. It arrives on the morning of 19 Dec, without winter clothing and short of ammunition, and joins CCB of the 10th Armored, which arrived the day before." },
  { t: hm(3, "10:30"), at: "Stoumont", kind: "attack", title: "Stoumont: Peiper's high point",
    text: "At 10:30, after a two-hour tank battle, Peiper takes Stoumont. It is as far west as the 6th Panzer Army will get. That night the US retakes Stavelot behind him." },
  { t: 3.5, at: "Schonberg", kind: "attack", key: true, title: "Surrender on the Schnee Eifel",
    text: "Two regiments of the 106th Division are surrounded. They surrender: at least 7,000 men, probably 8,000 to 9,000. It is the largest US surrender in Europe in the war." },
  { t: 3.55, at: "Arlon", kind: "command", key: true, title: "Verdun: Patton's promise",
    text: "At a crisis meeting in Verdun, Patton says he can attack north with two divisions within 48 hours. His Third Army turns 90 degrees in midwinter." },
  { t: 3.7, at: "Dinant", kind: "defense", title: "Holding the Meuse",
    text: "Montgomery guards the Meuse bridges at Givet, Dinant and Namur, first with rear-area troops, then with British XXX Corps and the 29th Armoured Brigade." },
  { t: hm(4, "10:30"), at: "Spa", kind: "command", key: true, title: "Command split",
    text: "At 10:30 Eisenhower places the US First and Ninth Armies under Montgomery's 21st Army Group for the northern half. The decision steadies the front, but it causes lasting bitterness between the Allies." },
  { t: 4.65, at: "Bastogne", kind: "attack", key: true, title: "Bastogne is cut off",
    text: "Panzer columns flow around Bastogne without taking it. The 101st, CCB 10th Armored and the all-Black 969th Artillery Battalion are surrounded. Sources differ: 'cut off on 20 Dec' or 'surrounded by 21 Dec'." },
  { t: 5.5, at: "StVith", kind: "attack", key: true, title: "St. Vith falls",
    text: "St. Vith is evacuated on Montgomery's orders. By 23 Dec the defenders are back west of the Salm. They are battered but intact, having held for 6 days instead of 1. That same day, the Germans cross the Ourthe at Ortheuville." },
  { t: 5.6, at: "Malmedy", kind: "defense", title: "Malmedy holds",
    text: "A German attack on Malmedy led by Skorzeny is repelled (date from the Malmedy town article)." },
  { t: 6.5, at: "Bastogne", kind: "defense", key: true, title: "\"NUTS!\"",
    text: "German emissaries demand Bastogne's surrender. Brig. Gen. McAuliffe replies with one word: \"NUTS!\" His guns are limited to 10 rounds per day. (The date, 22 Dec, comes from the Bastogne town article. The battle article does not date it.)" },
  { t: 7.2, at: "LaGleize", kind: "attack", title: "Peiper escapes on foot",
    text: "Out of fuel and surrounded at La Gleize, Peiper abandons his vehicles. About 800 of his 4,800 men slip out on foot." },
  { t: 7.35, at: "Bastogne", kind: "air", key: true, title: "The skies clear",
    text: "High pressure brings clear, freezing weather. Fighter-bombers strike German columns, and C-47s drop supplies over Bastogne on 4 of the next 5 days. Sources differ: the lead of the article says 'on and after 24 Dec'." },
  { t: 8.6, at: "Foy", kind: "attack", key: true, title: "High-water mark: the Meuse in sight",
    text: "Panzer Lehr takes Celles. The 2nd Panzer Division's spearhead reaches Foy-Notre-Dame, a few km from the Meuse at Dinant, but it has no fuel. The British 29th Armoured Brigade ambushes its Panthers, and the US 2nd Armored attacks from Ciney. (Sources credit both.)" },
  { t: 8.85, at: "Marche", kind: "command", title: "Hitler refuses to halt",
    text: "Manteuffel recommends stopping and withdrawing to the Westwall. Hitler rejects it." },
  { t: 9.25, at: "Bastogne", kind: "attack", key: true, title: "Christmas assault on Bastogne",
    text: "The 26th Volksgrenadiers, reinforced with a panzergrenadier regiment, attack the western perimeter. The tanks break in, but they are destroyed. The line holds." },
  { t: 10.0, at: "Celles", kind: "attack", title: "The Celles pocket",
    text: "The US 2nd Armored traps the 2nd Panzer Division's spearhead near Celles. On 26 and 27 Dec the trapped units break out twice, abandoning most of their equipment." },
  { t: hm(10, "16:50"), at: "Assenois", kind: "relief", key: true, title: "16:50: Bastogne relieved",
    text: "Company D, 37th Tank Battalion, 4th Armored Division, smashes through Assenois into Bastogne. The siege is broken. A narrow corridor now links the town to Patton's army." },
  { t: 11.2, at: "Houffalize", kind: "note", title: "The offensive is broken",
    text: "By 27 Dec the German offensive is effectively over. The battle goes on for another month as the Allies push the bulge back." },
  { t: 16.1, at: "Chenogne", kind: "atrocity", title: "Chenogne",
    text: "On New Year's Day, soldiers of the US 11th Armored Division execute about 60 German prisoners near Chenogne, 8 km from Bastogne." },
  { t: hm(16, "09:15"), at: "Liege", kind: "air", key: true, title: "Operation Bodenplatte",
    text: "At 09:15 the Luftwaffe strikes Allied airfields in the Low Countries. About 465 Allied aircraft are destroyed or damaged. Germany loses 277 aircraft (the infobox says 280), pilots it cannot replace. The Luftwaffe is shattered." },
  { t: 16.45, at: "Luxembourg", kind: "attack", title: "Operation Nordwind",
    text: "Off this map, in Alsace, a second German offensive strikes the US Seventh Army's 110 km line. It ends on 25 Jan." },
  { t: 17.2, at: "Wardin", kind: "attack", title: "Wardin",
    text: "Tiger IIs of Heavy Tank Battalion 506 and the 12th SS knock out 15 Shermans of the 6th Armored. The fighting east of Bastogne becomes the most savage of the campaign." },
  { t: 18.1, at: "Manhay", kind: "attack", key: true, title: "Counteroffensive",
    text: "The First Army attacks south from the northern flank (Montgomery began on 3 Jan; Eisenhower had wanted 1 Jan). Patton's Third Army attacks north from Bastogne. The two armies are about 40 km apart." },
  { t: 20.5, at: "Houffalize", kind: "air", title: "Houffalize bombed",
    text: "On the night of 5 to 6 Jan, 90 RAF Lancasters flatten Houffalize to block the German retreat through its crossroads (date from the Houffalize town article)." },
  { t: 22.5, at: "Rochefort", kind: "command", key: true, title: "Hitler allows a withdrawal",
    text: "On 7 to 8 Jan, Hitler agrees to a gradual withdrawal from the tip of the salient. On 7 Jan, Montgomery's press conference angers American commanders." },
  { t: 27.0, at: "Bitburg", kind: "note", title: "The Soviets attack",
    text: "On 12 Jan the Soviet Vistula-Oder offensive opens, earlier than its planned date of 20 Jan. Germany must send forces east." },
  { t: 31.0, at: "Houffalize", kind: "relief", key: true, title: "Linkup at Houffalize",
    text: "Patrols of the First and Third Armies meet at Houffalize. The bulge is cut in two. On 17 Jan, the First Army returns to Bradley's 12th Army Group." },
  { t: 37.0, at: "StVith", kind: "note", title: "6th Panzer Army leaves",
    text: "The 6th Panzer Army leaves the Ardennes and hands its sector to the 5th Panzer Army." },
  { t: 38.0, at: "StVith", kind: "relief", key: true, title: "St. Vith retaken",
    text: "The 7th Armored, the division that defended St. Vith in December, takes back the ruined town." },
  { t: 40.0, at: "Clervaux", kind: "note", key: true, title: "The battle ends",
    text: "The article gives 25 Jan as the end of the battle, and its infobox gives 28 Jan. The front is roughly back to where it stood on 16 Dec." },
  { t: 43.2, at: "Bastogne", kind: "note", key: true, title: "The cost",
    text: "US casualties: about 81,000, including at least 8,400 to 8,600 killed. British: about 1,400. German: 63,000 to 104,000 by different counts (OKW: 81,834). About 3,000 civilians were killed. It was the largest and bloodiest US battle of WWII. Germany lost about 550 tanks and assault guns and about 800 aircraft. It had no reserves left to stop the Allied advance into Germany." },
];

// Strength by date (Wikipedia force tables). day -> values
export const FORCES = [
  { t: 0, al: 228741, alT: 483, de: 406342, deT: 557 },
  { t: 8, al: 541000, alT: 1616, de: 449000, deT: 423 },
  { t: 17, al: 705000, alT: 2409, de: 401000, deT: 287 },
  { t: 31, al: 700520, alT: 2428, de: 383016, deT: 216 },
];

// Weather bands
export const WEATHER = [
  { t: -1, icon: "🌫️", text: "Fog & snow: Allied aircraft grounded" },
  { t: 7.2, icon: "☀️", text: "Clear & freezing: Allied air power returns" },
  { t: 12, icon: "❄️", text: "Snow & bitter cold" },
];
