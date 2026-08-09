const labels = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L"];

const pits = [
  { x: 13, y: 13 }, { x: 38, y: 13 }, { x: 63, y: 13 }, { x: 88, y: 13 },
  { x: 88, y: 38 }, { x: 88, y: 63 },
  { x: 88, y: 88 }, { x: 63, y: 88 }, { x: 38, y: 88 }, { x: 13, y: 88 },
  { x: 13, y: 63 }, { x: 13, y: 38 },
];

const sides = {
  top: ["A", "B", "C", "D"],
  right: ["D", "E", "F", "G"],
  bottom: ["G", "H", "I", "J"],
  left: ["J", "K", "L", "A"],
};

const sideLabels = {
  top: "Atas",
  right: "Kanan",
  bottom: "Bawah",
  left: "Kiri",
};

const colorRings = {
  A: "blue", E: "blue", I: "blue",
  B: "red", F: "red", J: "red",
  C: "green", G: "green", K: "green",
  D: "violet", H: "violet", L: "violet",
};

const requiredSideColors = ["blue", "red", "green", "violet"];
const cornerLabels = ["A", "D", "G", "J"];
const edgeLabels = labels.filter((label) => !cornerLabels.includes(label));

const gameLevels = [
  {
    id: 1,
    name: "Seimbang Asas",
    nameEn: "Basic Balance",
    target: stateFromValues([3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3]),
    instruction: "Setiap mangkuk bermula dengan 3 guli. Sistem keluarkan 1 guli ke mangkuk tengah, kemudian seimbangkan semua sisi.",
    instructionEn: "Every bowl starts with 3 marbles. The system removes 1 marble to the center bowl, then you balance all sides.",
    conditionText: "Syarat menang: Atas = Kanan = Bawah = Kiri.",
    conditionTextEn: "Win condition: Top = Right = Bottom = Left.",
    checks: ["balanced"],
    scrambleMoves: 1,
    previewMs: 0,
  },
  {
    id: 2,
    name: "Bucu Berkuasa",
    nameEn: "Power Corners",
    target: stateFromValues([3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3]),
    instruction: "Perhatikan mangkuk bucu. Sistem hanya mengeluarkan guli daripada A, D, G atau J.",
    instructionEn: "Watch the corner bowls. The system only removes marbles from A, D, G or J.",
    conditionText: "Syarat menang: seimbangkan semua sisi untuk 5 pusingan. Satu bucu boleh mengubah dua sisi serentak.",
    conditionTextEn: "Win condition: balance all sides for 5 rounds. One corner can change two sides at once.",
    checks: ["balanced"],
    scrambleMoves: 1,
    scrambleGroup: "corners",
    removalGroup: "corners",
    roundGoal: 5,
    previewMs: 0,
  },
  {
    id: 3,
    name: "Bucu Terkunci",
    nameEn: "Locked Corners",
    target: stateFromValues([3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3]),
    instruction: "Bucu A, D, G dan J dikunci. Sistem keluarkan guli daripada mangkuk sisi, kemudian pemain perlu seimbangkan tanpa menyentuh bucu.",
    instructionEn: "Corners A, D, G and J are locked. The system removes a marble from an edge bowl, then you balance without touching corners.",
    conditionText: "Syarat menang: semua sisi seimbang. A, D, G dan J tidak boleh dipilih sebagai sumber atau destinasi.",
    conditionTextEn: "Win condition: all sides must balance. A, D, G and J cannot be selected as source or destination.",
    checks: ["balanced"],
    lockedPits: cornerLabels,
    scrambleMoves: 2,
    minimumRepairMoves: 2,
    scrambleGroup: "edges",
    removalGroup: "edges",
    roundGoal: 5,
    resetEachRound: true,
    previewMs: 0,
  },
  {
    id: 4,
    name: "Had Langkah",
    nameEn: "Move Limit",
    target: stateFromValues([3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3]),
    instruction: "Seimbangkan semua sisi dengan maksimum 3 gerakan bagi setiap pusingan.",
    instructionEn: "Balance all sides with a maximum of 3 moves for each round.",
    conditionText: "Syarat menang: semua sisi seimbang dalam 3 gerakan atau kurang untuk 5 pusingan.",
    conditionTextEn: "Win condition: all sides must balance in 3 moves or fewer for 5 rounds.",
    checks: ["balanced"],
    maxMoves: 3,
    scrambleMoves: 3,
    minimumRepairMoves: 3,
    roundGoal: 5,
    resetEachRound: true,
    previewMs: 0,
  },
  {
    id: 5,
    name: "Guli Empat Warna",
    nameEn: "Four-Color Marbles",
    target: stateFromValues([1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]),
    instruction: "Susun guli biru, merah, hijau dan ungu supaya setiap sisi mempunyai empat warna lengkap.",
    instructionEn: "Arrange the blue, red, green, and violet marbles so every side has all four colors.",
    conditionText: "Syarat menang: semua sisi seimbang, setiap mangkuk ada 1 guli, dan setiap sisi ada biru, merah, hijau serta ungu.",
    conditionTextEn: "Win condition: all sides balance, every bowl has 1 marble, and every side has blue, red, green, and violet.",
    checks: ["balanced", "target", "sideColors"],
    colorPattern: true,
    scrambleMoves: 2,
    minimumRepairMoves: 2,
    roundGoal: 3,
    resetEachRound: true,
  },
  {
    id: 6,
    name: "Mangkuk Rahsia",
    nameEn: "Secret Bowls",
    target: stateFromValues([3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3]),
    instruction: "Satu mangkuk sisi diterbalikkan secara rawak. Bilangan guli dalam mangkuk rahsia dan jumlah sisi disembunyikan. Gunakan petunjuk sisi yang sama untuk mencari imbangan.",
    instructionEn: "One side bowl is randomly flipped. The secret bowl count and side totals are hidden. Use the equal-side clues to find balance.",
    conditionText: "Syarat menang: semua sisi seimbang. Sistem hanya memberitahu sisi mana yang mempunyai jumlah sama.",
    conditionTextEn: "Win condition: all sides must balance. The system only tells you which sides currently have equal totals.",
    checks: ["balanced"],
    hideSums: true,
    secretBowl: true,
    blindFeedback: true,
    scrambleMoves: 3,
    minimumRepairMoves: 2,
    roundGoal: 3,
    resetEachRound: true,
    previewMs: 0,
  },
];

const board = document.querySelector("#board");
const boardWrap = document.querySelector(".board-wrap");
const welcomeScreen = document.querySelector("#welcomeScreen");
const gameScreen = document.querySelector("#gameScreen");
const statusText = document.querySelector("#status");
const timerText = document.querySelector("#timer");
const challengeInfo = document.querySelector("#challengeInfo");
const levelNumber = document.querySelector("#levelNumber");
const levelName = document.querySelector("#levelName");
const missionText = document.querySelector("#missionText");
const winCondition = document.querySelector("#winCondition");
const startBtn = document.querySelector("#startBtn");
const checkBtn = document.querySelector("#checkBtn");
const solveBtn = document.querySelector("#solveBtn");
const undoBtn = document.querySelector("#undoBtn");
const resetBtn = document.querySelector("#resetBtn");
const levelSelectBtn = document.querySelector("#levelSelectBtn");
const backBtn = document.querySelector("#backBtn");
const languageToggleBtn = document.querySelector("#languageToggleBtn");
const levelGrid = document.querySelector("#levelGrid");
const progressText = document.querySelector("#progressText");
const moveCount = document.querySelector("#moveCount");
const playCount = document.querySelector("#playCount");
const scoreValue = document.querySelector("#scoreValue");
const patternStatus = document.querySelector("#patternStatus");
const removedBowl = document.querySelector("#removedBowl");
const removedBowlLabel = document.querySelector("#removedBowlLabel");
const removedMarbles = document.querySelector("#removedMarbles");
const removedCount = document.querySelector("#removedCount");
const resultModal = document.querySelector("#resultModal");
const modalTitle = document.querySelector("#modalTitle");
const modalText = document.querySelector("#modalText");
const nextLevelBtn = document.querySelector("#nextLevelBtn");
const modalReplayBtn = document.querySelector("#modalReplayBtn");
const modalLevelsBtn = document.querySelector("#modalLevelsBtn");
const confettiLayer = document.querySelector("#confettiLayer");
const welcomeModeLabel = document.querySelector(".welcome-copy .eyebrow");
const welcomeLead = document.querySelector(".welcome-copy .lead");
const progressModeLabel = document.querySelector(".level-select-head .eyebrow");
const chooseMissionTitle = document.querySelector(".level-select-head h2");
const modalEyebrow = document.querySelector(".result-card .eyebrow");

const sumEls = {
  top: document.querySelector("#sumTop"),
  right: document.querySelector("#sumRight"),
  bottom: document.querySelector("#sumBottom"),
  left: document.querySelector("#sumLeft"),
};

const sumLabelEls = Object.fromEntries(
  Object.entries(sumEls).map(([key, el]) => [key, el.parentElement.querySelector("span")])
);

const metaLabelEls = {
  moves: moveCount.parentElement.querySelector("span"),
  score: scoreValue.parentElement.querySelector("span"),
  solved: playCount.parentElement.querySelector("span"),
  patternStatus: patternStatus.parentElement.querySelector("span"),
};

const storageKey = "congkakAjaibModePolaUnlocked";
const completionStorageKey = "congkakAjaibModePolaCompletions";
const scoresStorageKey = "congkakAjaibScores";
const languageStorageKey = "congkakAjaibLanguage";
const localPlayerId = "local-player";
const prototypeUnlockAllLevels = true;

let unlockedLevel = prototypeUnlockAllLevels
  ? gameLevels.length
  : clamp(Number(localStorage.getItem(storageKey)) || 1, 1, gameLevels.length);
let completionCounts = loadCompletionCounts();
let language = localStorage.getItem(languageStorageKey) === "en" ? "en" : "bm";
let currentLevelIndex = 0;
let counts = stateToCounts(gameLevels[currentLevelIndex].target);
let removedMarbleCount = 0;
let pitMarbleColors = createColorState(countsToState());
let removedMarbleColors = [];
let selectedLabel = null;
let phase = "idle";
let gameOver = false;
let moveHistory = [];
let moves = 0;
let elapsed = 0;
let timerId = null;
let previewTimerId = null;
let resizeTimerId = null;
let animationTimerIds = [];
let autoSolving = false;
let autoSolveTimerId = null;
let autoSolveStep = 0;
let autoSolveTotal = 0;
let currentRound = null;
let currentSessionRounds = 0;
let lastRoundSignatureByLevel = {};
let lastTargetIndexByLevel = {};
let audioContext = null;
let backgroundMusicTimerId = null;
let musicGainNode = null;
let lastScore = 0;

const uiText = {
  bm: {
    mode: "Mode Pola Ajaib",
    lead: "Pilih level yang dibuka. Setiap level ada strategi berbeza: imbangan asas, bucu berkuasa, bucu terkunci, had langkah, ingat pola, dan cabaran master.",
    progressLabel: "Progress Level",
    chooseMission: "Pilih Misi",
    level: "Level",
    unlocked: "dibuka",
    locked: "Dikunci",
    completed: "kali selesai",
    bestScore: "skor terbaik",
    moves: "Gerakan",
    score: "Skor",
    solved: "Selesai",
    patternStatus: "Status Pola",
    notYet: "Belum Tepat",
    success: "Berjaya",
    failed: "Gagal",
    startLevel: "Mula Level",
    restart: "Mula Semula",
    check: "Semak",
    solve: "Selesaikan",
    undo: "Undo",
    reset: "Reset",
    chooseLevel: "Pilih Level",
    nextLevel: "Level Seterusnya",
    replay: "Main Lagi Level Ini",
    removedBowl: "Guli Keluar",
    top: "Atas",
    right: "Kanan",
    bottom: "Bawah",
    left: "Kiri",
    time: "Masa",
    times: "kali",
    bowl: "Mangkuk",
    marbles: "guli",
    targetPattern: "Pola sasaran",
    originalPattern: "Pola asal",
    levelOneStart: "Mula 3 guli setiap mangkuk",
    remainingPattern: "Pola baki guli",
    targetTotal: "Jumlah sisi sasaran",
    balanceGoal: "Seimbangkan semua sisi",
    hiddenTotals: "Jumlah disembunyikan",
    same: "SAMA",
    sameWith: "SAMA",
    notSame: "TIDAK SAMA",
    lockedCorners: "Bucu terkunci",
    hiddenNumbers: "Nombor disembunyikan",
    colorPatternRule: "Pola warna",
    fourColorRule: "Guli 4 warna",
    secretBowlsRule: "Mangkuk rahsia",
    moveLimit: "Had {n} gerakan",
    pressStart: "Tekan Mula Level.",
    preview: "Susunan awal sebelum guli keluar sedang dipaparkan.",
    taking: "Sebiji guli sedang dikeluarkan ke mangkuk tengah.",
    waitPreview: "Tunggu pola sasaran dan kesan guli dikeluarkan selesai dahulu.",
    pressStartFirst: "Tekan Mula Level dahulu.",
    solveUnavailable: "Tekan Mula Level dahulu sebelum guna Selesaikan.",
    solveNoPath: "Apps tidak jumpa laluan penyelesaian untuk keadaan ini.",
    solveMoveLimit: "Tidak cukup baki gerakan untuk demonstrasi automatik.",
    solveAlready: "Susunan ini sudah tepat.",
    solvingStart: "Apps sedang tunjuk cara menyelesaikan dalam {total} gerakan.",
    solvingHud: "Selesaikan automatik {step}/{total}",
    solveInvalidMove: "Demonstrasi terhenti kerana guli tidak cukup di mangkuk sumber.",
    emptyPit: "Lubang itu kosong. Pilih lubang yang ada guli.",
    lockedPit: "Mangkuk {label} dikunci dalam level ini.",
    selectedPit: "Mangkuk {label} dipilih. Pilih mangkuk destinasi.",
    cancelled: "Pilihan dibatalkan.",
    moved: "Satu guli dipindahkan dari {from} ke {to}.",
    notBalanced: "Jumlah sisi belum seimbang",
    targetWrong: "Pola belum tepat",
    colorsWrong: "Warna guli belum tepat",
    sideColorsWrong: "Warna setiap sisi belum lengkap",
    pairsWrong: "Pasangan bertentangan belum lengkap",
    rotationWrong: "Pola rotasi belum tepat",
    neighbourDifferenceWrong: "Beza lubang berjiran belum tepat",
    neighboursWrong: "Masih ada lubang berjiran yang sama",
    moveLimitExceeded: "Had {n} gerakan telah melebihi",
    notExact: "Belum Tepat: {message}.",
    levelFailed: "Level sudah gagal. Tekan Mula Semula untuk cuba lagi.",
    limitEnded: "Had {n} gerakan tamat. {message}.",
    lostHud: "Gagal. Had gerakan tamat. Tekan Mula Semula.",
    previewStatus: "Susunan awal dipaparkan sebentar. Selepas itu hanya satu guli akan keluar ke mangkuk tengah.",
    removedStatus: "Guli dari mangkuk {source} telah dikeluarkan ke mangkuk tengah. Guli tengah tidak dikira dalam jumlah sisi. Seimbangkan baki guli dalam 12 mangkuk.",
    levelOneRoundSolved: "Pusingan {count} berjaya. Kedudukan guli dikekalkan. Satu lagi guli akan dikeluarkan.",
    levelOneFinalRound: "Tahniah, anda berjaya sampai pusingan akhir.",
    levelOneFinalModal: "Tahniah, anda berjaya sampai pusingan akhir. Baki 2 guli masih boleh diseimbangkan, jadi Level 1 tamat di sini.",
    levelRoundSolved: "Pusingan {round}/{goal} berjaya. Pusingan seterusnya akan bermula.",
    levelRoundGoalComplete: "Tahniah! Anda berjaya menyelesaikan Level {level} selepas {goal} pusingan.",
    levelRoundGoalModal: "Anda berjaya menyelesaikan {goal} pusingan Level {level}. Strategi imbangan semakin mantap.",
    cornerRemoval: "Guli keluar dari bucu",
    edgeRemoval: "Guli keluar dari sisi",
    equalSidesNone: "Tiada sisi yang sama lagi",
    equalSidesSome: "Sisi sama: {pairs}",
    equalSidesAll: "Semua sisi sudah seimbang",
    roundGoal: "{n} pusingan",
    resetStatus: "Tekan Mula Level. Hanya satu guli akan keluar ke mangkuk tengah.",
    undoStatus: "Langkah terakhir dibatalkan.",
    solvedHud: "Selesai dalam {moves} gerakan dan {time}.",
    congrats: "Tahniah!",
    modalEyebrow: "Berjaya",
    modalText: "Anda berjaya menyelesaikan Level {level}. Skor anda: {score}. Level ini sudah selesai {count} kali. Main lagi untuk pusingan baharu, atau naik ke level seterusnya.",
    wonStatus: "Berjaya! Level {level} selesai.",
    localPlayer: "Pemain Tempatan",
    welcomeAria: "Halaman alu-aluan Congkak Ajaib",
    levelSelectAria: "Pemilihan level",
    gameAria: "Permainan Congkak Ajaib",
    actionsAria: "Kawalan permainan",
    boardAria: "Papan permainan Congkak Ajaib",
    infoAria: "Maklumat permainan",
    sumsAria: "Jumlah sisi",
    removedBowlAria: "Mangkuk guli yang dikeluarkan",
    switchLanguageAria: "Tukar bahasa ke English",
    lockedBadge: "KUNCI",
  },
  en: {
    mode: "Magic Pattern Mode",
    lead: "Choose an unlocked level. Each level uses a different strategy: basic balance, power corners, locked corners, move limit, memory pattern, and master challenge.",
    progressLabel: "Level Progress",
    chooseMission: "Choose Mission",
    level: "Level",
    unlocked: "unlocked",
    locked: "Locked",
    completed: "completed",
    bestScore: "best score",
    moves: "Moves",
    score: "Score",
    solved: "Solved",
    patternStatus: "Pattern Status",
    notYet: "Not Yet",
    success: "Success",
    failed: "Failed",
    startLevel: "Start Level",
    restart: "Restart",
    check: "Check",
    solve: "Solve",
    undo: "Undo",
    reset: "Reset",
    chooseLevel: "Choose Level",
    nextLevel: "Next Level",
    replay: "Play This Level Again",
    removedBowl: "Removed Marble",
    top: "Top",
    right: "Right",
    bottom: "Bottom",
    left: "Left",
    time: "Time",
    times: "times",
    bowl: "Bowl",
    marbles: "marbles",
    targetPattern: "Target pattern",
    originalPattern: "Original pattern",
    levelOneStart: "Start with 3 marbles each",
    remainingPattern: "Remaining-marble pattern",
    targetTotal: "Target side total",
    balanceGoal: "Balance all sides",
    hiddenTotals: "Totals hidden",
    same: "SAME",
    sameWith: "SAME",
    notSame: "NOT SAME",
    lockedCorners: "Locked corners",
    hiddenNumbers: "Numbers hidden",
    colorPatternRule: "Color pattern",
    fourColorRule: "4-color marbles",
    secretBowlsRule: "Secret bowls",
    moveLimit: "{n}-move limit",
    pressStart: "Press Start Level.",
    preview: "The starting arrangement before removal is being shown.",
    taking: "One marble is being removed into the center bowl.",
    waitPreview: "Wait until the target pattern and removal effect finish first.",
    pressStartFirst: "Press Start Level first.",
    solveUnavailable: "Press Start Level before using Solve.",
    solveNoPath: "The app could not find a solving path for this position.",
    solveMoveLimit: "There are not enough moves left for the automatic demo.",
    solveAlready: "This arrangement is already correct.",
    solvingStart: "The app is showing the solution in {total} moves.",
    solvingHud: "Auto solving {step}/{total}",
    solveInvalidMove: "The demo stopped because the source bowl has no marble.",
    emptyPit: "That bowl is empty. Choose a bowl with marbles.",
    lockedPit: "Bowl {label} is locked in this level.",
    selectedPit: "Bowl {label} selected. Choose a destination bowl.",
    cancelled: "Selection cancelled.",
    moved: "One marble moved from {from} to {to}.",
    notBalanced: "Side totals are not balanced yet",
    targetWrong: "Pattern is not correct yet",
    colorsWrong: "Marble colors are not correct yet",
    sideColorsWrong: "Each side does not have all colors yet",
    pairsWrong: "Opposite pairs are not complete yet",
    rotationWrong: "Rotation pattern is not correct yet",
    neighbourDifferenceWrong: "Neighbouring bowl difference is not correct yet",
    neighboursWrong: "There are still equal neighbouring bowls",
    moveLimitExceeded: "{n}-move limit exceeded",
    notExact: "Not Yet: {message}.",
    levelFailed: "This level has failed. Press Restart to try again.",
    limitEnded: "{n}-move limit ended. {message}.",
    lostHud: "Failed. Move limit ended. Press Restart.",
    previewStatus: "The starting arrangement is shown briefly. Then only one marble will move to the center bowl.",
    removedStatus: "A marble from bowl {source} was removed into the center bowl. The center marble is not counted in side totals. Balance the remaining marbles in the 12 bowls.",
    levelOneRoundSolved: "Round {count} solved. The marble positions stay in place. One more marble will be removed.",
    levelOneFinalRound: "Congratulations, you reached the final round.",
    levelOneFinalModal: "Congratulations, you reached the final round. The last 2 marbles can still be balanced, so Level 1 ends here.",
    levelRoundSolved: "Round {round}/{goal} solved. The next round will begin.",
    levelRoundGoalComplete: "Congratulations! You completed Level {level} after {goal} rounds.",
    levelRoundGoalModal: "You completed {goal} rounds of Level {level}. Your balance strategy is getting stronger.",
    cornerRemoval: "Corner removal",
    edgeRemoval: "Edge removal",
    equalSidesNone: "No sides match yet",
    equalSidesSome: "Equal sides: {pairs}",
    equalSidesAll: "All sides are balanced",
    roundGoal: "{n} rounds",
    resetStatus: "Press Start Level. Only one marble will move to the center bowl.",
    undoStatus: "Last move undone.",
    solvedHud: "Solved in {moves} moves and {time}.",
    congrats: "Congratulations!",
    modalEyebrow: "Success",
    modalText: "You solved Level {level}. Your score: {score}. This level has been completed {count} times. Play a new round or go to the next level.",
    wonStatus: "Success! Level {level} completed.",
    localPlayer: "Local Player",
    welcomeAria: "Congkak Ajaib welcome page",
    levelSelectAria: "Level selection",
    gameAria: "Congkak Ajaib game",
    actionsAria: "Game controls",
    boardAria: "Congkak Ajaib game board",
    infoAria: "Game information",
    sumsAria: "Side totals",
    removedBowlAria: "Bowl for the removed marble",
    switchLanguageAria: "Switch language to Malay",
    lockedBadge: "LOCKED",
  },
};

function t(key, replacements = {}) {
  const template = uiText[language][key] || uiText.bm[key] || key;
  return Object.entries(replacements).reduce((text, [name, value]) => {
    return text.replaceAll(`{${name}}`, value);
  }, template);
}

function levelText(level, key) {
  if (language === "en" && level[`${key}En`]) return level[`${key}En`];
  return level[key];
}

function stateFromValues(values) {
  return labels.reduce((state, label, index) => {
    state[label] = values[index];
    return state;
  }, {});
}

function stateToCounts(boardState) {
  return labels.map((label) => boardState[label]);
}

function countsToState(sourceCounts = counts) {
  return labels.reduce((state, label, index) => {
    state[label] = sourceCounts[index] || 0;
    return state;
  }, {});
}

function createColorState(boardState, fallbackColor = "black") {
  return labels.map((label) => Array.from({ length: boardState[label] || 0 }, () => fallbackColor));
}

function cloneColorState(colorState) {
  return labels.map((_, index) => [...(colorState?.[index] || [])]);
}

function createPatternColorState(boardState, colorMap = colorRings) {
  return labels.map((label) => {
    const color = colorMap[label] || "black";
    return Array.from({ length: boardState[label] || 0 }, () => color);
  });
}

function getMarbleColor(pitIndex, marbleIndex) {
  return pitMarbleColors?.[pitIndex]?.[marbleIndex] || "black";
}

function getTopMarbleColor(pitIndex) {
  const colors = pitMarbleColors?.[pitIndex] || [];
  return colors[colors.length - 1] || "black";
}

function syncMarbleColorsToState(boardState, colorState = null) {
  pitMarbleColors = colorState ? cloneColorState(colorState) : createColorState(boardState);
}

function getSideTotals(boardState) {
  return {
    top: sides.top.reduce((total, label) => total + boardState[label], 0),
    right: sides.right.reduce((total, label) => total + boardState[label], 0),
    bottom: sides.bottom.reduce((total, label) => total + boardState[label], 0),
    left: sides.left.reduce((total, label) => total + boardState[label], 0),
  };
}

function getTotalMarbles(boardState) {
  return labels.reduce((total, label) => total + boardState[label], 0);
}

function areSidesBalanced(boardState) {
  const { top, right, bottom, left } = getSideTotals(boardState);
  return top === right && right === bottom && bottom === left;
}

function matchesTarget(boardState, target) {
  return Object.keys(target).every((key) => boardState[key] === target[key]);
}

function matchesColorTarget(colorState, targetColors) {
  if (!targetColors) return true;
  return labels.every((label, index) => {
    const current = colorState?.[index] || [];
    const target = targetColors[index] || [];
    if (current.length !== target.length) return false;

    const currentCounts = current.reduce((totals, color) => {
      totals[color] = (totals[color] || 0) + 1;
      return totals;
    }, {});
    const targetCounts = target.reduce((totals, color) => {
      totals[color] = (totals[color] || 0) + 1;
      return totals;
    }, {});

    const colors = new Set([...Object.keys(currentCounts), ...Object.keys(targetCounts)]);
    return [...colors].every((color) => (currentCounts[color] || 0) === (targetCounts[color] || 0));
  });
}

function checkSideColors(colorState, requiredColors = requiredSideColors) {
  return Object.values(sides).every((side) => {
    const colorsOnSide = new Set();
    side.forEach((label) => {
      const pitIndex = labels.indexOf(label);
      (colorState?.[pitIndex] || []).forEach((color) => colorsOnSide.add(color));
    });
    return requiredColors.every((color) => colorsOnSide.has(color));
  });
}

function getOppositePairTargets(boardState) {
  return {
    AG: boardState.A + boardState.G,
    BH: boardState.B + boardState.H,
    CI: boardState.C + boardState.I,
    DJ: boardState.D + boardState.J,
    EK: boardState.E + boardState.K,
    FL: boardState.F + boardState.L,
  };
}

function checkOppositePairs(boardState, pairTargets = null) {
  const targets = pairTargets || { AG: 5, BH: 5, CI: 5, DJ: 5, EK: 5, FL: 5 };
  return (
    boardState.A + boardState.G === targets.AG &&
    boardState.B + boardState.H === targets.BH &&
    boardState.C + boardState.I === targets.CI &&
    boardState.D + boardState.J === targets.DJ &&
    boardState.E + boardState.K === targets.EK &&
    boardState.F + boardState.L === targets.FL
  );
}

function checkNeighbourDifferenceOne(boardState) {
  return labels.every((key, index) => {
    const nextKey = labels[(index + 1) % labels.length];
    return Math.abs(boardState[key] - boardState[nextKey]) === 1;
  });
}

function checkNoEqualNeighbours(boardState) {
  return labels.every((key, index) => {
    const nextKey = labels[(index + 1) % labels.length];
    return boardState[key] !== boardState[nextKey];
  });
}

function checkRotations(boardState) {
  const required = [
    [["A", "B", "C", "D"], [1, 2, 3, 4]],
    [["D", "E", "F", "G"], [4, 1, 2, 3]],
    [["G", "H", "I", "J"], [3, 4, 1, 2]],
    [["J", "K", "L", "A"], [2, 3, 4, 1]],
  ];

  return required.every(([side, pattern]) => (
    side.every((label, index) => boardState[label] === pattern[index])
  ));
}

function checkWin(level, boardState, options = {}) {
  const levelData = resolveLevel(level);
  const targetForCheck = options.target || levelData.target;
  const pairTargets = options.oppositePairTargets || null;
  const targetColors = options.targetColors || currentRound?.targetColors || levelData.targetColors || null;
  const colorStateForCheck = options.colorState || pitMarbleColors;
  const reasons = [];
  const moveCountForCheck = Number.isFinite(options.moves) ? options.moves : moves;

  if (levelData.checks.includes("balanced") && !areSidesBalanced(boardState)) {
    reasons.push(t("notBalanced"));
  }

  if (levelData.checks.includes("target") && !matchesTarget(boardState, targetForCheck)) {
    reasons.push(t("targetWrong"));
  }

  if (levelData.checks.includes("colors") && !matchesColorTarget(colorStateForCheck, targetColors)) {
    reasons.push(t("colorsWrong"));
  }

  if (levelData.checks.includes("sideColors") && !checkSideColors(colorStateForCheck, levelData.requiredSideColors)) {
    reasons.push(t("sideColorsWrong"));
  }

  if (levelData.checks.includes("oppositePairs") && !checkOppositePairs(boardState, pairTargets)) {
    reasons.push(t("pairsWrong"));
  }

  if (levelData.checks.includes("rotations") && !checkRotations(boardState)) {
    reasons.push(t("rotationWrong"));
  }

  if (levelData.checks.includes("neighbourDifferenceOne") && !checkNeighbourDifferenceOne(boardState)) {
    reasons.push(t("neighbourDifferenceWrong"));
  }

  if (levelData.checks.includes("noEqualNeighbours") && !checkNoEqualNeighbours(boardState)) {
    reasons.push(t("neighboursWrong"));
  }

  if (levelData.maxMoves && moveCountForCheck > levelData.maxMoves) {
    reasons.push(t("moveLimitExceeded", { n: levelData.maxMoves }));
  }

  return {
    success: reasons.length === 0,
    reasons,
    message: reasons[0] || t("success"),
  };
}

function resolveLevel(level) {
  if (typeof level === "number") {
    return gameLevels.find((item) => item.id === level) || gameLevels[0];
  }
  return level || gameLevels[currentLevelIndex];
}

function getScores() {
  try {
    const scores = JSON.parse(localStorage.getItem(scoresStorageKey) || "[]");
    return Array.isArray(scores) ? scores : [];
  } catch {
    return [];
  }
}

function saveScores(scores) {
  localStorage.setItem(scoresStorageKey, JSON.stringify(scores));
}

function createId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function normalizeCompletionCounts(source = {}) {
  return gameLevels.reduce((countsByLevel, level) => {
    countsByLevel[level.id] = Math.max(0, Number(source[level.id]) || 0);
    return countsByLevel;
  }, {});
}

function persistProgress() {
  localStorage.setItem(storageKey, String(unlockedLevel));
  localStorage.setItem(completionStorageKey, JSON.stringify(completionCounts));
}

function getLockedPits(level = currentLevel()) {
  return level.lockedPits || [];
}

function isPitLocked(label, level = currentLevel()) {
  return getLockedPits(level).includes(label);
}

function shouldHideNumbers(level = currentLevel()) {
  return level.hideNumbers && phase === "playing";
}

function shouldHideSums(level = currentLevel()) {
  if (level.blindFeedback) return Boolean(level.hideSums);
  return level.hideSums && phase === "playing";
}

function shouldHideMarbles(level = currentLevel()) {
  return Boolean(level.hideMarbles);
}

function isSecretBowl(label, level = currentLevel()) {
  return Boolean(level.secretBowl && currentRound?.secretLabel === label && !shouldRevealSecretBowl());
}

function shouldRevealSecretBowl() {
  return phase === "roundComplete" || phase === "won";
}

function getScrambleLabels(level) {
  if (level.scrambleGroup === "corners") return cornerLabels;
  if (level.scrambleGroup === "edges") return edgeLabels;
  return labels.filter((label) => !isPitLocked(label, level));
}

function getRemovalLabels(level) {
  if (level.removalGroup === "corners") return cornerLabels;
  if (level.removalGroup === "edges") return edgeLabels;
  return labels;
}

function getLevelRuleSummary(level) {
  const parts = [];
  if (level.roundGoal) parts.push(t("roundGoal", { n: level.roundGoal }));
  if (level.removalGroup === "corners") parts.push(t("cornerRemoval"));
  if (level.removalGroup === "edges") parts.push(t("edgeRemoval"));
  if (level.checks.includes("sideColors")) {
    parts.push(t("fourColorRule"));
  } else if (level.colorPattern) {
    parts.push(t("colorPatternRule"));
  }
  if (level.blindFeedback) parts.push(t("secretBowlsRule"));
  if (level.maxMoves) parts.push(t("moveLimit", { n: level.maxMoves }));
  if (getLockedPits(level).length) parts.push(t("lockedCorners"));
  if (level.hideNumbers || level.hideSums) parts.push(t("hiddenNumbers"));
  return parts.join(" | ");
}

function renderLevelGrid() {
  levelGrid.innerHTML = "";
  const totalCompleted = Object.values(completionCounts).reduce((total, value) => total + value, 0);
  progressText.textContent = prototypeUnlockAllLevels
    ? `${gameLevels.length} ${t("unlocked")} | ${totalCompleted} ${t("completed")}`
    : `${t("level")} ${unlockedLevel} ${t("unlocked")} | ${totalCompleted} ${t("completed")}`;

  gameLevels.forEach((level) => {
    const isLocked = !prototypeUnlockAllLevels && level.id > unlockedLevel;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "level-card";
    button.dataset.level = level.id;
    button.disabled = isLocked;
    button.classList.toggle("locked", isLocked);
    button.classList.toggle("active", level.id === currentLevel().id);
    const bestScore = getBestScoreForLevel(level.id);
    const scoreText = bestScore ? ` | ${t("bestScore")} ${formatScore(bestScore)}` : "";
    const ruleText = getLevelRuleSummary(level);
    button.innerHTML = `
      <span>${t("level")} ${level.id}${isLocked ? ` | ${t("locked")}` : ""}</span>
      <strong>${levelText(level, "name")}</strong>
      <em>${levelText(level, "instruction")}</em>
      <small>${getCompletionCount(level.id)} ${t("completed")}${scoreText}${ruleText ? ` | ${ruleText}` : ""}</small>
    `;
    button.addEventListener("click", () => chooseLevel(level.id));
    levelGrid.appendChild(button);
  });
}

function render() {
  const level = currentLevel();
  board.innerHTML = "";
  boardWrap.classList.toggle("previewing", phase === "preview");

  pits.forEach((pit, index) => {
    const label = labels[index];
    const count = counts[index];
    const locked = isPitLocked(label, level);
    const secret = isSecretBowl(label, level);
    const hideNumber = shouldHideNumbers(level) || secret;
    const hideMarbles = shouldHideMarbles(level) || secret;
    const pitEl = document.createElement("button");
    pitEl.type = "button";
    pitEl.className = "pit";
    pitEl.dataset.index = index;
    pitEl.dataset.label = label;
    pitEl.style.left = `${pit.x}%`;
    pitEl.style.top = `${pit.y}%`;
    pitEl.setAttribute("aria-label", `${t("bowl")} ${label}, ${count} ${t("marbles")}${locked ? `, ${t("locked").toLowerCase()}` : ""}`);
    pitEl.dataset.lockedText = t("lockedBadge");

    if (selectedLabel === label) pitEl.classList.add("selected");
    if (locked) pitEl.classList.add("locked");
    if (hideNumber) pitEl.classList.add("count-hidden");
    if (hideMarbles) pitEl.classList.add("covered");
    if (secret) pitEl.classList.add("secret-bowl");
    if (level.colorRings && level.colorRings[label]) pitEl.classList.add(`ring-${level.colorRings[label]}`);

    const labelEl = document.createElement("span");
    labelEl.className = "pit-label";
    labelEl.textContent = label;
    pitEl.appendChild(labelEl);

    const marbles = document.createElement("span");
    marbles.className = "marbles";
    marbles.classList.add(`marble-count-${count}`);

    for (let i = 0; i < (hideMarbles ? 0 : count); i += 1) {
      const marble = document.createElement("span");
      const pile = getPitMarblePosition(i, count, index);
      marble.className = `marble pit-marble marble-${getMarbleColor(index, i)}`;
      marble.style.setProperty("--pile-x", `${pile.x}%`);
      marble.style.setProperty("--pile-y", `${pile.y}%`);
      marble.style.setProperty("--pile-rotate", `${pile.rotate}deg`);
      marble.style.setProperty("--pile-scale", pile.scale);
      marble.style.setProperty("--pile-z", pile.z);
      marbles.appendChild(marble);
    }
    pitEl.appendChild(marbles);

    const badge = document.createElement("span");
    badge.className = "pit-count";
    badge.textContent = hideNumber ? "?" : count;
    pitEl.appendChild(badge);

    pitEl.addEventListener("click", () => onPitClick(label));
    board.appendChild(pitEl);
  });

  renderRemovedBowl();
  updateSums();
  updateHud();
  updateButtons();
}

function renderRemovedBowl() {
  removedBowl.classList.toggle("has-marble", removedMarbleCount > 0);
  removedCount.textContent = removedMarbleCount;
  removedMarbles.innerHTML = "";

  for (let i = 0; i < removedMarbleCount; i += 1) {
    const marble = document.createElement("span");
    const pile = getRemovedPilePosition(i, removedMarbleCount);
    marble.className = `marble removed-marble marble-${removedMarbleColors[i] || "black"}`;
    marble.style.setProperty("--pile-x", `${pile.x}%`);
    marble.style.setProperty("--pile-y", `${pile.y}%`);
    marble.style.setProperty("--pile-rotate", `${pile.rotate}deg`);
    marble.style.setProperty("--pile-scale", pile.scale);
    marble.style.setProperty("--pile-z", pile.z);
    removedMarbles.appendChild(marble);
  }
}

function getRemovedPilePosition(index, total) {
  return getCircularMarblePosition(index, total, 11);
}

function getPitMarblePosition(index, total, pitIndex = 0) {
  return getCircularMarblePosition(index, total, pitIndex);
}

function getCircularMarblePosition(index, total, variant = 0) {
  const outerCapacity = 6;
  const innerCapacity = 4;
  let position;

  if (total <= outerCapacity) {
    position = ringSlotsByCount[total][index];
  } else if (index < outerCapacity) {
    position = ringSlotsByCount[outerCapacity][index];
  } else if (index < outerCapacity + innerCapacity) {
    const innerTotal = Math.min(total - outerCapacity, innerCapacity);
    position = innerSlotsByCount[innerTotal][index - outerCapacity];
  } else {
    const centerSlots = [[50, 52], [43, 52], [57, 52], [50, 45], [50, 59]];
    position = centerSlots[(index - outerCapacity - innerCapacity) % centerSlots.length];
  }

  return {
    x: clamp(position[0], 12, 88),
    y: clamp(position[1], 12, 88),
    rotate: (((index + variant) * 31) % 42) - 21,
    scale: "1",
    z: index + 1,
  };
}

const ringSlotsByCount = {
  1: [[50, 52]],
  2: [[36, 52], [64, 52]],
  3: [[50, 35], [36, 60], [64, 60]],
  4: [[50, 32], [70, 52], [50, 72], [30, 52]],
  5: [[50, 28], [73, 45], [64, 75], [36, 75], [27, 45]],
  6: [[50, 24], [74, 38], [74, 66], [50, 80], [26, 66], [26, 38]],
};

const innerSlotsByCount = {
  1: [[50, 52]],
  2: [[41, 52], [59, 52]],
  3: [[50, 40], [40, 60], [60, 60]],
  4: [[50, 39], [61, 52], [50, 65], [39, 52]],
};

function onPitClick(label) {
  unlockAudio();
  if (phase !== "playing" || gameOver || autoSolving) return;

  if (isPitLocked(label)) {
    playFailSound();
    setStatus(t("lockedPit", { label }));
    return;
  }

  const index = labels.indexOf(label);
  if (selectedLabel === null) {
    if (counts[index] === 0) {
      playFailSound();
      setStatus(t("emptyPit"));
      return;
    }
    selectedLabel = label;
    setStatus(t("selectedPit", { label }));
    render();
    return;
  }

  if (selectedLabel === label) {
    selectedLabel = null;
    setStatus(t("cancelled"));
    render();
    return;
  }

  const fromLabel = selectedLabel;
  moveMarble(fromLabel, label);
  selectedLabel = null;
  render();
  flashPit(label, "changed");
  checkAutoWin();
}

function moveMarble(fromLabel, toLabel) {
  const from = labels.indexOf(fromLabel);
  const to = labels.indexOf(toLabel);
  const marbleColor = pitMarbleColors[from]?.pop() || "black";
  if (!pitMarbleColors[to]) pitMarbleColors[to] = [];
  pitMarbleColors[to].push(marbleColor);
  counts[from] -= 1;
  counts[to] += 1;
  moves += 1;
  moveHistory.push({ fromLabel, toLabel, marbleColor });
  playMoveSound();
  setStatus(t("moved", { from: fromLabel, to: toLabel }));
}

function updateSums() {
  const level = currentLevel();
  const boardState = countsToState();
  const sums = getSideTotals(boardState);
  const balanced = areSidesBalanced(boardState);
  const hideSums = shouldHideSums(level);

  Object.entries(sumEls).forEach(([key, el]) => {
    const showBlindStatus = hideSums && level.blindFeedback;
    const blindStatus = getBlindSideStatus(key, sums);
    const hasEqualSide = blindStatus.matches.length > 0;
    el.textContent = showBlindStatus ? blindStatus.text : (hideSums ? "?" : sums[key]);
    el.classList.toggle("status-word", showBlindStatus);
    el.parentElement.classList.toggle("match", showBlindStatus ? hasEqualSide : balanced);
    el.parentElement.classList.toggle("miss", phase === "playing" && (showBlindStatus ? !hasEqualSide : !balanced));
    el.parentElement.setAttribute("aria-label", `${t(key)} ${showBlindStatus ? el.textContent : sums[key]}`);
    el.parentElement.classList.toggle("hidden-value", hideSums);
  });
}

function getBlindSideStatus(sideKey, sums) {
  const matches = Object.entries(sums)
    .filter(([otherKey, otherTotal]) => otherKey !== sideKey && otherTotal === sums[sideKey])
    .map(([otherKey]) => t(otherKey).toUpperCase());

  return {
    matches,
    text: matches.length ? `${t("sameWith")}: ${matches.join(", ")}` : t("notSame"),
  };
}

function getEqualSideFeedback(boardState = countsToState()) {
  const sums = getSideTotals(boardState);
  const entries = Object.entries(sums);
  const uniqueTotals = new Set(Object.values(sums));
  if (uniqueTotals.size === 1) return t("equalSidesAll");

  const pairs = [];
  for (let first = 0; first < entries.length; first += 1) {
    for (let second = first + 1; second < entries.length; second += 1) {
      const [firstKey, firstValue] = entries[first];
      const [secondKey, secondValue] = entries[second];
      if (firstValue === secondValue) pairs.push(`${t(firstKey)}=${t(secondKey)}`);
    }
  }

  return pairs.length ? t("equalSidesSome", { pairs: pairs.join(", ") }) : t("equalSidesNone");
}

function calculateCurrentScore() {
  const level = currentLevel();
  const base = level.id * 1000;
  const timeBonus = Math.max(0, 900 - elapsed * 10);
  const moveBonus = Math.max(0, 700 - moves * 35);
  return Math.max(base + 100, base + timeBonus + moveBonus);
}

function formatScore(score) {
  return Math.max(0, Number(score) || 0).toLocaleString("ms-MY");
}

function getBestScoreForLevel(levelId) {
  return getScores()
    .filter((score) => score.userId === localPlayerId && score.levelId === levelId)
    .reduce((best, score) => Math.max(best, Number(score.score) || 0), 0);
}

function saveScoreRecord() {
  const level = currentLevel();
  const score = calculateCurrentScore();
  const record = {
    id: createId("score"),
    userId: localPlayerId,
    name: t("localPlayer"),
    state: "-",
    levelId: level.id,
    levelName: levelText(level, "name"),
    score,
    moves,
    elapsed,
    completedAt: new Date().toISOString(),
  };

  const scores = getScores();
  scores.push(record);
  saveScores(scores);
  lastScore = score;
  return record;
}

function getActiveWinOptions(extra = {}) {
  return {
    moves,
    target: currentRound?.target,
    oppositePairTargets: currentRound?.oppositePairTargets,
    targetColors: currentRound?.targetColors,
    colorState: pitMarbleColors,
    ...extra,
  };
}

function updateHud() {
  const level = currentLevel();
  const result = checkWin(level, countsToState(), getActiveWinOptions());
  const shouldShowSuccess = (phase === "playing" || phase === "won" || phase === "roundComplete") && result.success;
  const scoreToShow = phase === "idle"
    ? getBestScoreForLevel(level.id)
    : (lastScore || calculateCurrentScore());
  const ruleText = getLevelRuleSummary(level);
  moveCount.textContent = moves;
  playCount.textContent = level.roundGoal && phase !== "idle"
    ? `${currentSessionRounds}/${level.roundGoal} ${t("times")}`
    : `${getCompletionCount(level.id)} ${t("times")}`;
  if (scoreValue) scoreValue.textContent = formatScore(scoreToShow);
  timerText.textContent = formatTime(elapsed);
  updatePatternStatus(shouldShowSuccess, phase === "lost" ? t("failed") : undefined);

  if (phase === "idle") {
    challengeInfo.textContent = `${t("pressStart")}${ruleText ? ` ${ruleText}.` : ""}`;
  } else if (phase === "preview") {
    const targetText = currentRound ? `${currentRound.targetName}: ${currentRound.targetSum}` : t("targetPattern");
    challengeInfo.textContent = `${t("preview")} ${targetText}.${ruleText ? ` ${ruleText}.` : ""}`;
  } else if (phase === "taking") {
    challengeInfo.textContent = t("taking");
  } else if (phase === "playing") {
    if (autoSolving) {
      challengeInfo.textContent = t("solvingHud", { step: autoSolveStep, total: autoSolveTotal });
      return;
    }
    if (level.blindFeedback) {
      const moveText = level.maxMoves ? `${t("moves")} ${moves}/${level.maxMoves}` : `${t("moves")} ${moves}`;
      challengeInfo.textContent = `${moveText} | ${t("time")} ${formatTime(elapsed)} | ${getEqualSideFeedback()}`;
      return;
    }
    const targetText = currentRound && level.checks.includes("target")
      ? `${t("targetTotal")} ${currentRound.targetSum}`
      : t("balanceGoal");
    const moveText = level.maxMoves ? `${t("moves")} ${moves}/${level.maxMoves}` : `${t("moves")} ${moves}`;
    challengeInfo.textContent = `${moveText} | ${t("time")} ${formatTime(elapsed)} | ${targetText}${level.hideSums ? ` | ${t("hiddenTotals")}` : ""}`;
  } else if (phase === "lost") {
    challengeInfo.textContent = t("lostHud");
  } else if (phase === "roundComplete") {
    challengeInfo.textContent = level.roundGoal
      ? t("levelRoundSolved", { round: currentSessionRounds, goal: level.roundGoal })
      : t("levelOneRoundSolved", { count: getCompletionCount(1) });
  } else {
    challengeInfo.textContent = t("solvedHud", { moves, time: formatTime(elapsed) });
  }
}

function updatePatternStatus(success, label = undefined) {
  patternStatus.textContent = label || (success ? t("success") : t("notYet"));
  patternStatus.parentElement.classList.toggle("success", success);
  patternStatus.parentElement.classList.toggle("warning", !success);
}

function checkAutoWin() {
  const level = currentLevel();
  const result = checkWin(level, countsToState(), getActiveWinOptions());
  updatePatternStatus(result.success);

  if (result.success) {
    completeLevel();
    return;
  }

  if (level.maxMoves && moves >= level.maxMoves) {
    failLevel(t("limitEnded", { n: level.maxMoves, message: result.message }));
    return;
  }

  playFailSound(0.032);
  setStatus(level.blindFeedback ? getEqualSideFeedback() : t("notExact", { message: result.message }));
}

function manualCheck() {
  unlockAudio();
  if (autoSolving) return;
  if (phase === "idle") {
    playFailSound();
    setStatus(t("pressStartFirst"));
    return;
  }

  if (phase === "preview" || phase === "taking") {
    playFailSound();
    setStatus(t("waitPreview"));
    return;
  }

  if (phase === "lost") {
    playFailSound();
    setStatus(t("levelFailed"));
    return;
  }

  const result = checkWin(currentLevel(), countsToState(), getActiveWinOptions());
  if (result.success) {
    completeLevel();
    return;
  }

  playFailSound();
  setStatus(currentLevel().blindFeedback ? getEqualSideFeedback() : t("notExact", { message: result.message }));
  updatePatternStatus(false);
}

function startAutoSolve() {
  unlockAudio();
  if (autoSolving) return;

  if (phase !== "playing" || gameOver) {
    playFailSound();
    setStatus(t("solveUnavailable"));
    challengeInfo.textContent = t("solveUnavailable");
    return;
  }

  const currentResult = checkWin(currentLevel(), countsToState(), getActiveWinOptions());
  if (currentResult.success) {
    playSuccessSound();
    setStatus(t("solveAlready"));
    completeLevel();
    return;
  }

  const plan = buildAutoSolvePlan();
  if (!plan.moves.length) {
    playFailSound();
    const message = plan.message || t("solveNoPath");
    setStatus(message);
    challengeInfo.textContent = message;
    return;
  }

  autoSolving = true;
  autoSolveStep = 0;
  autoSolveTotal = plan.moves.length;
  selectedLabel = null;
  setStatus(t("solvingStart", { total: autoSolveTotal }));
  render();
  runAutoSolveMove(plan.moves, 0);
}

function buildAutoSolvePlan() {
  const level = currentLevel();
  const boardState = countsToState();
  const target = findAutoSolveTarget(level, boardState);
  if (!target) return { moves: [], message: t("solveNoPath") };

  const candidateMoves = level.colorPattern && currentRound?.targetColors
    ? (buildColorSolveMoves(boardState, target, pitMarbleColors, currentRound.targetColors, level) || buildReplaySolveMoves())
    : buildCountSolveMoves(boardState, target, level);

  if (!candidateMoves.length) return { moves: [], message: t("solveNoPath") };

  if (level.maxMoves && moves + candidateMoves.length > level.maxMoves) {
    return { moves: [], message: t("solveMoveLimit") };
  }

  const simulation = simulateSolveMoves(boardState, pitMarbleColors, candidateMoves, level);
  if (!simulation.ok) return { moves: [], message: t("solveNoPath") };

  const result = checkWin(level, simulation.state, getActiveWinOptions({
    moves: moves + candidateMoves.length,
    target,
    colorState: simulation.colors,
  }));

  if (!result.success) {
    return {
      moves: [],
      message: result.reasons.includes(t("moveLimitExceeded", { n: level.maxMoves }))
        ? t("solveMoveLimit")
        : t("solveNoPath"),
    };
  }

  return { moves: candidateMoves };
}

function findAutoSolveTarget(level, boardState) {
  if (!currentRound) return null;

  if (level.checks.includes("target") || level.checks.includes("colors") || level.checks.includes("sideColors")) {
    return currentRound.target || level.target;
  }

  if (areSidesBalanced(boardState)) return { ...boardState };
  return findNearestBalancedTarget(boardState, level) || currentRound.target || level.target;
}

function buildCountSolveMoves(boardState, target, level) {
  const locked = new Set(getLockedPits(level));
  const working = { ...boardState };
  const solveMoves = [];

  for (let guard = 0; guard < 240; guard += 1) {
    const fromLabel = labels.find((label) => working[label] > target[label] && !locked.has(label));
    const toLabel = labels.find((label) => working[label] < target[label] && !locked.has(label));
    if (!fromLabel || !toLabel) break;

    working[fromLabel] -= 1;
    working[toLabel] += 1;
    solveMoves.push({ fromLabel, toLabel });
  }

  const solved = labels.every((label) => working[label] === target[label]);
  return solved ? solveMoves : [];
}

function buildReplaySolveMoves() {
  const undoPlayerMoves = [...moveHistory]
    .reverse()
    .map((move) => ({ fromLabel: move.toLabel, toLabel: move.fromLabel }));
  const undoScrambleMoves = [...(currentRound?.transfers || [])]
    .reverse()
    .map((move) => ({ fromLabel: move.destination, toLabel: move.source }));
  return [...undoPlayerMoves, ...undoScrambleMoves];
}

function buildColorSolveMoves(boardState, target, colorState, targetColors, level) {
  const locked = new Set(getLockedPits(level));
  const targetCounts = labels.map((label) => target[label] || 0);
  const firstStacks = cloneColorState(colorState);

  if (colorStacksMatchTarget(firstStacks, target, targetColors)) return [];

  const maxDepth = 10;
  const beamLimit = 260;
  const firstKey = getColorStackKey(firstStacks);
  const seen = new Set([firstKey]);
  let frontier = [{
    stacks: firstStacks,
    moves: [],
    score: colorSolveHeuristic(firstStacks, targetCounts, targetColors),
  }];

  for (let depth = 0; depth < maxDepth; depth += 1) {
    const nextFrontier = [];

    frontier.forEach((node) => {
      const lastMove = node.moves[node.moves.length - 1] || null;

      labels.forEach((fromLabel, from) => {
        if (locked.has(fromLabel) || node.stacks[from].length === 0) return;

        labels.forEach((toLabel, to) => {
          if (from === to || locked.has(toLabel)) return;
          if (lastMove && lastMove.fromLabel === toLabel && lastMove.toLabel === fromLabel) return;
          if (node.stacks[to].length > targetCounts[to] + 2) return;

          const nextStacks = node.stacks.map((stack, stackIndex) => (
            stackIndex === from || stackIndex === to ? [...stack] : stack
          ));
          const marbleColor = nextStacks[from].pop();
          nextStacks[to].push(marbleColor);

          const key = getColorStackKey(nextStacks);
          if (seen.has(key)) return;
          seen.add(key);

          const nextMoves = [...node.moves, { fromLabel, toLabel }];
          if (colorStacksMatchTarget(nextStacks, target, targetColors)) {
            nextFrontier.push({ stacks: nextStacks, moves: nextMoves, score: -1 });
            return;
          }

          nextFrontier.push({
            stacks: nextStacks,
            moves: nextMoves,
            score: colorSolveHeuristic(nextStacks, targetCounts, targetColors),
          });
        });
      });
    });

    const winningNode = nextFrontier.find((node) => node.score === -1);
    if (winningNode) return winningNode.moves;

    nextFrontier.sort((first, second) => (
      first.score - second.score || first.moves.length - second.moves.length
    ));
    frontier = nextFrontier.slice(0, beamLimit);
    if (!frontier.length) break;
  }

  return null;
}

function colorStacksMatchTarget(colorStacks, target, targetColors) {
  const simulatedState = labels.reduce((state, label, index) => {
    state[label] = colorStacks[index].length;
    return state;
  }, {});
  return matchesTarget(simulatedState, target) && matchesColorTarget(colorStacks, targetColors);
}

function getColorStackKey(colorStacks) {
  return colorStacks.map((stack) => stack.join(".")).join("|");
}

function colorSolveHeuristic(colorStacks, targetCounts, targetColors) {
  return colorStacks.reduce((score, stack, index) => {
    const targetStack = targetColors[index] || [];
    const sizePenalty = Math.abs(stack.length - targetCounts[index]) * 3;
    const currentColors = countColors(stack);
    const requiredColors = countColors(targetStack);
    const allColors = new Set([...Object.keys(currentColors), ...Object.keys(requiredColors)]);
    const colorPenalty = [...allColors].reduce((total, color) => (
      total + Math.abs((currentColors[color] || 0) - (requiredColors[color] || 0))
    ), 0);
    return score + sizePenalty + colorPenalty;
  }, 0);
}

function countColors(colors) {
  return colors.reduce((totals, color) => {
    totals[color] = (totals[color] || 0) + 1;
    return totals;
  }, {});
}

function simulateSolveMoves(boardState, colorState, solveMoves, level) {
  const locked = new Set(getLockedPits(level));
  const simulationState = { ...boardState };
  const simulationColors = cloneColorState(colorState);

  for (const move of solveMoves) {
    if (locked.has(move.fromLabel) || locked.has(move.toLabel)) return { ok: false };

    const from = labels.indexOf(move.fromLabel);
    const to = labels.indexOf(move.toLabel);
    if (from < 0 || to < 0 || simulationState[move.fromLabel] <= 0) return { ok: false };

    const marbleColor = simulationColors[from]?.pop() || "black";
    if (!simulationColors[to]) simulationColors[to] = [];
    simulationColors[to].push(marbleColor);
    simulationState[move.fromLabel] -= 1;
    simulationState[move.toLabel] += 1;
  }

  return {
    ok: true,
    state: simulationState,
    colors: simulationColors,
  };
}

function findNearestBalancedTarget(boardState, level) {
  const total = getTotalMarbles(boardState);
  const locked = new Set(getLockedPits(level));
  const cornerOrder = ["A", "D", "G", "J"];
  let bestTarget = null;
  let bestCost = Infinity;
  let bestMaxPit = Infinity;

  for (let sideSum = 0; sideSum <= total; sideSum += 1) {
    const cornerSum = 4 * sideSum - total;
    if (cornerSum < 0 || cornerSum > total) continue;

    enumerateCornerAssignments(cornerOrder, cornerSum, sideSum, boardState, locked, (corners) => {
      const pairSums = {
        top: sideSum - corners.A - corners.D,
        right: sideSum - corners.D - corners.G,
        bottom: sideSum - corners.G - corners.J,
        left: sideSum - corners.J - corners.A,
      };
      if (Object.values(pairSums).some((value) => value < 0)) return;

      const topEdges = chooseBestPairValues(pairSums.top, "B", "C", boardState, locked);
      const rightEdges = chooseBestPairValues(pairSums.right, "E", "F", boardState, locked);
      const bottomEdges = chooseBestPairValues(pairSums.bottom, "H", "I", boardState, locked);
      const leftEdges = chooseBestPairValues(pairSums.left, "K", "L", boardState, locked);
      if (!topEdges || !rightEdges || !bottomEdges || !leftEdges) return;

      const candidate = {
        A: corners.A,
        B: topEdges[0],
        C: topEdges[1],
        D: corners.D,
        E: rightEdges[0],
        F: rightEdges[1],
        G: corners.G,
        H: bottomEdges[0],
        I: bottomEdges[1],
        J: corners.J,
        K: leftEdges[0],
        L: leftEdges[1],
      };

      if (getTotalMarbles(candidate) !== total || !areSidesBalanced(candidate)) return;
      if ([...locked].some((label) => candidate[label] !== boardState[label])) return;

      const cost = countRepairMoves(candidate, boardState);
      const maxPit = Math.max(...labels.map((label) => candidate[label]));
      if (cost < bestCost || (cost === bestCost && maxPit < bestMaxPit)) {
        bestTarget = candidate;
        bestCost = cost;
        bestMaxPit = maxPit;
      }
    });
  }

  return bestTarget;
}

function enumerateCornerAssignments(cornerOrder, remaining, sideSum, boardState, locked, onAssignment) {
  const values = {};

  function visit(index, totalLeft) {
    if (index === cornerOrder.length) {
      if (totalLeft === 0) onAssignment({ ...values });
      return;
    }

    const label = cornerOrder[index];
    if (locked.has(label)) {
      const fixedValue = boardState[label];
      if (fixedValue > totalLeft || fixedValue > sideSum) return;
      values[label] = fixedValue;
      visit(index + 1, totalLeft - fixedValue);
      return;
    }

    const maxValue = Math.min(totalLeft, sideSum);
    for (let value = 0; value <= maxValue; value += 1) {
      values[label] = value;
      visit(index + 1, totalLeft - value);
    }
  }

  visit(0, remaining);
}

function chooseBestPairValues(sum, firstLabel, secondLabel, boardState, locked) {
  if (sum < 0) return null;
  let bestValues = null;
  let bestCost = Infinity;
  let bestMax = Infinity;

  for (let firstValue = 0; firstValue <= sum; firstValue += 1) {
    const secondValue = sum - firstValue;
    if (locked.has(firstLabel) && firstValue !== boardState[firstLabel]) continue;
    if (locked.has(secondLabel) && secondValue !== boardState[secondLabel]) continue;

    const cost = Math.max(0, boardState[firstLabel] - firstValue)
      + Math.max(0, boardState[secondLabel] - secondValue);
    const maxValue = Math.max(firstValue, secondValue);
    if (cost < bestCost || (cost === bestCost && maxValue < bestMax)) {
      bestValues = [firstValue, secondValue];
      bestCost = cost;
      bestMax = maxValue;
    }
  }

  return bestValues;
}

function runAutoSolveMove(solveMoves, index) {
  if (!autoSolving || phase !== "playing" || gameOver) return;

  if (index >= solveMoves.length) {
    finishAutoSolve();
    return;
  }

  const move = solveMoves[index];
  const fromIndex = labels.indexOf(move.fromLabel);
  if (fromIndex < 0 || counts[fromIndex] <= 0) {
    autoSolving = false;
    autoSolveStep = 0;
    autoSolveTotal = 0;
    playFailSound();
    setStatus(t("solveInvalidMove"));
    challengeInfo.textContent = t("solveInvalidMove");
    render();
    return;
  }

  autoSolveStep = index + 1;
  selectedLabel = move.fromLabel;
  render();
  flashPit(move.fromLabel, "selected");

  autoSolveTimerId = window.setTimeout(() => {
    if (!autoSolving || phase !== "playing" || gameOver) return;
    moveMarble(move.fromLabel, move.toLabel);
    selectedLabel = null;
    render();
    flashPit(move.fromLabel, "changed");
    flashPit(move.toLabel, "changed");

    autoSolveTimerId = window.setTimeout(() => {
      runAutoSolveMove(solveMoves, index + 1);
    }, 560);
  }, 260);
}

function finishAutoSolve() {
  autoSolving = false;
  autoSolveTimerId = null;
  autoSolveStep = 0;
  autoSolveTotal = 0;
  selectedLabel = null;
  render();
  checkAutoWin();
}

function failLevel(message) {
  if (gameOver) return;
  autoSolving = false;
  if (autoSolveTimerId) window.clearTimeout(autoSolveTimerId);
  autoSolveTimerId = null;
  autoSolveStep = 0;
  autoSolveTotal = 0;
  gameOver = true;
  phase = "lost";
  selectedLabel = null;
  stopTimer();
  stopBackgroundMusic();
  playFailSound();
  setStatus(message);
  updatePatternStatus(false, t("failed"));
  render();
}

function completeLevel() {
  if (gameOver) return;
  if (currentLevel().id === 1 && phase === "playing") {
    completeLevelOneRound();
    return;
  }
  if (currentLevel().roundGoal && phase === "playing") {
    completeRoundGoalLevel();
    return;
  }

  gameOver = true;
  autoSolving = false;
  if (autoSolveTimerId) window.clearTimeout(autoSolveTimerId);
  autoSolveTimerId = null;
  phase = "won";
  selectedLabel = null;
  stopTimer();
  stopBackgroundMusic();
  const scoreRecord = saveScoreRecord();
  recordLevelCompletion(currentLevel().id);
  unlockNextLevel();
  playSuccessSound();
  setStatus(t("wonStatus", { level: currentLevel().id }));
  updatePatternStatus(true);
  renderLevelGrid();
  render();
  showSuccessModal(scoreRecord);
  launchConfetti();
}

function completeLevelOneRound() {
  const level = currentLevel();
  autoSolving = false;
  if (autoSolveTimerId) window.clearTimeout(autoSolveTimerId);
  autoSolveTimerId = null;
  selectedLabel = null;
  moveHistory = [];
  phase = "roundComplete";
  const scoreRecord = saveScoreRecord();
  recordLevelCompletion(level.id);
  unlockNextLevel();
  playSuccessSound();

  if (getTotalMarbles(countsToState()) <= 2) {
    gameOver = true;
    phase = "won";
    stopTimer();
    stopBackgroundMusic();
    setStatus(t("levelOneFinalRound"));
    updatePatternStatus(true);
    renderLevelGrid();
    render();
    showSuccessModal(scoreRecord, t("levelOneFinalModal"));
    launchConfetti();
    return scoreRecord;
  }

  setStatus(t("levelOneRoundSolved", { count: getCompletionCount(level.id) }));
  updatePatternStatus(true);
  renderLevelGrid();
  render();

  animationTimerIds.push(window.setTimeout(() => {
    if (currentLevel().id !== 1 || phase !== "roundComplete") return;
    beginNextLevelOneRemoval();
  }, 1050));

  return scoreRecord;
}

function completeRoundGoalLevel() {
  const level = currentLevel();
  autoSolving = false;
  if (autoSolveTimerId) window.clearTimeout(autoSolveTimerId);
  autoSolveTimerId = null;
  currentSessionRounds += 1;
  selectedLabel = null;
  moveHistory = [];
  playSuccessSound();
  updatePatternStatus(true);

  if (currentSessionRounds >= level.roundGoal) {
    gameOver = true;
    phase = "won";
    stopTimer();
    stopBackgroundMusic();
    const scoreRecord = saveScoreRecord();
    recordLevelCompletion(level.id);
    unlockNextLevel();
    setStatus(t("levelRoundGoalComplete", { level: level.id, goal: level.roundGoal }));
    renderLevelGrid();
    render();
    showSuccessModal(scoreRecord, t("levelRoundGoalModal", { level: level.id, goal: level.roundGoal }));
    launchConfetti();
    return scoreRecord;
  }

  phase = "roundComplete";
  setStatus(t("levelRoundSolved", { round: currentSessionRounds, goal: level.roundGoal }));
  render();

  animationTimerIds.push(window.setTimeout(() => {
    if (currentLevel().id !== level.id || phase !== "roundComplete") return;
    beginNextRoundGoalRemoval(level);
  }, 1050));

  return null;
}

function beginNextRoundGoalRemoval(level) {
  const round = level.resetEachRound
    ? createRound(level)
    : createContinuationRemovalRound(level, countsToState());
  if (!round) {
    gameOver = true;
    phase = "won";
    stopTimer();
    stopBackgroundMusic();
    const scoreRecord = saveScoreRecord();
    recordLevelCompletion(level.id);
    unlockNextLevel();
    setStatus(t("levelRoundGoalComplete", { level: level.id, goal: currentSessionRounds }));
    renderLevelGrid();
    render();
    showSuccessModal(scoreRecord, t("levelRoundGoalModal", { level: level.id, goal: currentSessionRounds }));
    launchConfetti();
    return;
  }

  currentRound = round;
  selectedLabel = null;
  moveHistory = [];
  if (level.maxMoves) moves = 0;
  phase = "taking";
  if (level.resetEachRound) {
    removedMarbleCount = 0;
    removedMarbleColors = [];
  }
  counts = stateToCounts(currentRound.beforeRemovalState);
  syncMarbleColorsToState(currentRound.beforeRemovalState, currentRound.beforeRemovalColors);
  setStatus(t("taking"));
  render();
  animateVanish(currentRound.source, () => {
    if (currentLevel().id !== level.id) return;
    phase = "playing";
    counts = stateToCounts(currentRound.playableState);
    syncMarbleColorsToState(currentRound.playableState, currentRound.playableColors);
    setStatus(t("removedStatus", { source: currentRound.source }));
    render();
  });
}

function beginNextLevelOneRemoval() {
  if (getTotalMarbles(countsToState()) <= 2) {
    gameOver = true;
    phase = "won";
    stopTimer();
    stopBackgroundMusic();
    setStatus(t("levelOneFinalRound"));
    updatePatternStatus(true);
    render();
    showSuccessModal({ score: lastScore || calculateCurrentScore() }, t("levelOneFinalModal"));
    launchConfetti();
    return;
  }

  const round = createLevelOneContinuationRound(currentLevel(), countsToState());
  if (!round) {
    gameOver = true;
    phase = "won";
    stopTimer();
    stopBackgroundMusic();
    setStatus(t("wonStatus", { level: currentLevel().id }));
    render();
    showSuccessModal({ score: lastScore || calculateCurrentScore() });
    launchConfetti();
    return;
  }

  currentRound = round;
  selectedLabel = null;
  moveHistory = [];
  phase = "taking";
  counts = stateToCounts(currentRound.beforeRemovalState);
  setStatus(t("taking"));
  render();
  animateVanish(currentRound.source, () => {
    if (currentLevel().id !== 1) return;
    phase = "playing";
    counts = stateToCounts(currentRound.playableState);
    setStatus(t("removedStatus", { source: currentRound.source }));
    render();
  });
}

function showSuccessModal(scoreRecord = null, customText = null) {
  const level = currentLevel();
  const count = getCompletionCount(level.id);
  modalTitle.textContent = t("congrats");
  modalText.textContent = customText || t("modalText", {
    level: level.id,
    score: formatScore(scoreRecord ? scoreRecord.score : lastScore),
    count,
  });
  nextLevelBtn.classList.toggle("hidden", level.id >= gameLevels.length);
  resultModal.classList.remove("hidden");
}

function hideSuccessModal() {
  resultModal.classList.add("hidden");
}

function launchConfetti() {
  confettiLayer.innerHTML = "";
  const colors = ["#2f73ee", "#0eaa78", "#e54848", "#744bd9", "#f4c52a", "#ffffff"];

  for (let i = 0; i < 72; i += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = `${randomInt(2, 98)}%`;
    piece.style.background = colors[randomInt(0, colors.length - 1)];
    piece.style.animationDelay = `${randomInt(0, 320)}ms`;
    piece.style.transform = `rotate(${randomInt(0, 180)}deg)`;
    confettiLayer.appendChild(piece);
  }

  window.setTimeout(() => {
    confettiLayer.innerHTML = "";
  }, 1900);
}

function unlockNextLevel() {
  const next = Math.min(currentLevel().id + 1, gameLevels.length);
  if (next > unlockedLevel) {
    unlockedLevel = next;
    persistProgress();
  }
}

function createRound(level) {
  if (level.id === 1) {
    return createLevelOneRound(level);
  }
  if (level.id === 2) {
    return createDirectRemovalRound(level);
  }
  if (level.secretBowl) {
    return createSecretBowlRound(level);
  }
  if (level.colorPattern) {
    return createColorPatternRound(level);
  }

  const targetInfo = chooseLevelTarget(level);
  const target = createRemainingTarget(level, targetInfo.target);
  const oppositePairTargets = getOppositePairTargets(target);
  const lastSignature = lastRoundSignatureByLevel[level.id];
  const removalLabels = getRemovalLabels(level);
  let fallbackRound = null;

  for (let attempt = 0; attempt < 80; attempt += 1) {
    const roundDraft = buildScrambledRound(level, target);
    if (!roundDraft) continue;
    const { playableState, transfers } = roundDraft;
    const requiredRepairMoves = Math.min(level.minimumRepairMoves || level.scrambleMoves || 1, level.maxMoves || level.scrambleMoves || 1);
    if (countRepairMoves(target, playableState) < requiredRepairMoves) continue;

    const source = chooseRemovalSource(playableState, removalLabels);
    if (!source) continue;
    const beforeRemovalState = { ...playableState };
    beforeRemovalState[source] += 1;
    const signature = `${targetInfo.name}-${source}-${transfers.map((move) => `${move.source}-${move.destination}`).join(",")}`;

    if (!checkWin(level, playableState, { moves: 0, target, oppositePairTargets }).success) {
      const round = {
        initialState: { ...beforeRemovalState },
        beforeRemovalState,
        playableState,
        source,
        transfers,
        target: { ...target },
        oppositePairTargets,
        targetName: targetInfo.name,
        targetSum: getSideTotals(target).top,
      };

      if (!fallbackRound) fallbackRound = round;
      if (signature !== lastSignature || attempt > 20) {
        lastRoundSignatureByLevel[level.id] = signature;
        return round;
      }
    }
  }

  if (fallbackRound) {
    lastRoundSignatureByLevel[level.id] = `${targetInfo.name}-${fallbackRound.source}-${fallbackRound.transfers.map((move) => `${move.source}-${move.destination}`).join(",")}`;
    return fallbackRound;
  }

  const allowedLabels = getScrambleLabels(level);
  const source = allowedLabels.find((label) => target[label] > 0) || labels.find((label) => target[label] > 0) || "A";
  const destination = allowedLabels.find((label) => label !== source) || labels.find((label) => label !== source) || "B";
  const playableState = { ...target };
  playableState[source] -= 1;
  playableState[destination] += 1;
  const removalSource = chooseRemovalSource(playableState, removalLabels) || chooseRemovalSource(playableState);
  const beforeRemovalState = { ...playableState };
  beforeRemovalState[removalSource] += 1;
  lastRoundSignatureByLevel[level.id] = `${targetInfo.name}-${removalSource}-${source}-${destination}`;
  return {
    initialState: { ...beforeRemovalState },
    beforeRemovalState,
    playableState,
    source: removalSource,
    transfers: [{ source, destination }],
    target: { ...target },
    oppositePairTargets,
    targetName: targetInfo.name,
    targetSum: getSideTotals(target).top,
  };
}

function createLevelOneRound(level) {
  const beforeRemovalState = { ...level.target };
  const source = labels[randomInt(0, labels.length - 1)];
  const playableState = { ...beforeRemovalState };
  playableState[source] -= 1;
  const target = generateBalancedTarget(getTotalMarbles(playableState), {
    avoidState: playableState,
  }) || stateFromValues([1, 4, 4, 1, 4, 4, 1, 3, 4, 2, 3, 4]);

  return {
    initialState: { ...beforeRemovalState },
    beforeRemovalState,
    playableState,
    source,
    transfers: [],
    target: { ...target },
    oppositePairTargets: getOppositePairTargets(target),
    targetName: t("levelOneStart"),
    targetSum: getSideTotals(target).top,
  };
}

function createLevelOneContinuationRound(level, boardState) {
  const source = chooseRandomSource(boardState);
  if (!source) return null;

  const beforeRemovalState = { ...boardState };
  const playableState = { ...boardState };
  playableState[source] -= 1;
  const target = generateBalancedTarget(getTotalMarbles(playableState), {
    avoidState: playableState,
  }) || { ...playableState };

  return {
    initialState: { ...beforeRemovalState },
    beforeRemovalState,
    playableState,
    source,
    transfers: [],
    target: { ...target },
    oppositePairTargets: getOppositePairTargets(target),
    targetName: t("balanceGoal"),
    targetSum: getSideTotals(target).top,
  };
}

function createDirectRemovalRound(level, boardState = level.target) {
  const beforeRemovalState = { ...boardState };
  const source = chooseRemovalSource(beforeRemovalState, getRemovalLabels(level));
  if (!source) return null;

  const playableState = { ...beforeRemovalState };
  playableState[source] -= 1;
  const target = generateBalancedTarget(getTotalMarbles(playableState), {
    avoidState: playableState,
  }) || { ...playableState };

  return {
    initialState: { ...beforeRemovalState },
    beforeRemovalState,
    playableState,
    source,
    transfers: [],
    target: { ...target },
    oppositePairTargets: getOppositePairTargets(target),
    targetName: t("balanceGoal"),
    targetSum: getSideTotals(target).top,
  };
}

function createSecretBowlRound(level) {
  const targetInfo = chooseLevelTarget(level);
  const target = createRemainingTarget(level, targetInfo.target);
  const oppositePairTargets = getOppositePairTargets(target);
  const lastSignature = lastRoundSignatureByLevel[level.id];
  let fallbackRound = null;

  for (let attempt = 0; attempt < 80; attempt += 1) {
    const roundDraft = buildScrambledRound(level, target);
    if (!roundDraft) continue;
    const { playableState, transfers } = roundDraft;
    const requiredRepairMoves = Math.min(level.minimumRepairMoves || level.scrambleMoves || 1, level.maxMoves || level.scrambleMoves || 1);
    if (countRepairMoves(target, playableState) < requiredRepairMoves) continue;

    const source = chooseRemovalSource(playableState, getRemovalLabels(level));
    if (!source) continue;
    const beforeRemovalState = { ...playableState };
    beforeRemovalState[source] += 1;
    const secretLabel = chooseSecretBowl(playableState, source);
    const signature = `${source}-${secretLabel}-${transfers.map((move) => `${move.source}-${move.destination}`).join(",")}`;

    if (!checkWin(level, playableState, { moves: 0, target, oppositePairTargets }).success) {
      const round = {
        initialState: { ...beforeRemovalState },
        beforeRemovalState,
        playableState,
        source,
        secretLabel,
        transfers,
        target: { ...target },
        oppositePairTargets,
        targetName: t("secretBowlsRule"),
        targetSum: getSideTotals(target).top,
      };

      if (!fallbackRound) fallbackRound = round;
      if (signature !== lastSignature || attempt > 20) {
        lastRoundSignatureByLevel[level.id] = signature;
        return round;
      }
    }
  }

  if (fallbackRound) return fallbackRound;

  const fallback = createDirectRemovalRound(level);
  if (fallback) fallback.secretLabel = chooseSecretBowl(fallback.playableState, fallback.source);
  return fallback;
}

function chooseSecretBowl(boardState, source = null) {
  const candidates = labels.filter((label) => label !== source && boardState[label] > 0);
  if (!candidates.length) return labels.find((label) => label !== source) || "A";
  return candidates[randomInt(0, candidates.length - 1)];
}

function createContinuationRemovalRound(level, boardState) {
  if (level.secretBowl) return createSecretBowlRound(level);
  return createDirectRemovalRound(level, boardState);
}

function createColorPatternRound(level) {
  const target = { ...level.target };
  const targetColors = createPatternColorState(target, level.colorRings || colorRings);
  const targetName = level.checks.includes("sideColors") ? t("fourColorRule") : t("colorPatternRule");
  let fallbackRound = null;

  for (let attempt = 0; attempt < 80; attempt += 1) {
    const roundDraft = buildScrambledColorRound(level, target, targetColors);
    if (!roundDraft) continue;
    const { playableState, playableColors, transfers } = roundDraft;
    const requiredRepairMoves = Math.min(level.minimumRepairMoves || level.scrambleMoves || 1, level.maxMoves || level.scrambleMoves || 1);
    if (countRepairMoves(target, playableState) < requiredRepairMoves) continue;

    const source = chooseRemovalSource(playableState, getRemovalLabels(level));
    if (!source) continue;
    const sourceIndex = labels.indexOf(source);
    const beforeRemovalState = { ...playableState };
    beforeRemovalState[source] += 1;
    const beforeRemovalColors = cloneColorState(playableColors);
    beforeRemovalColors[sourceIndex].push((level.colorRings || colorRings)[source] || "black");
    const signature = `${source}-${transfers.map((move) => `${move.source}-${move.destination}`).join(",")}`;

    const round = {
      initialState: { ...beforeRemovalState },
      beforeRemovalState,
      playableState,
      source,
      transfers,
      target: { ...target },
      oppositePairTargets: getOppositePairTargets(target),
      targetColors: cloneColorState(targetColors),
      initialColors: cloneColorState(beforeRemovalColors),
      beforeRemovalColors: cloneColorState(beforeRemovalColors),
      playableColors: cloneColorState(playableColors),
      targetName,
      targetSum: getSideTotals(target).top,
    };

    if (!fallbackRound) fallbackRound = round;
    if (signature !== lastRoundSignatureByLevel[level.id] || attempt > 20) {
      lastRoundSignatureByLevel[level.id] = signature;
      return round;
    }
  }

  if (fallbackRound) return fallbackRound;

  return {
    initialState: { ...target },
    beforeRemovalState: { ...target },
    playableState: { ...target },
    source: labels[0],
    transfers: [],
    target: { ...target },
    oppositePairTargets: getOppositePairTargets(target),
    targetColors: cloneColorState(targetColors),
    initialColors: cloneColorState(targetColors),
    beforeRemovalColors: cloneColorState(targetColors),
    playableColors: cloneColorState(targetColors),
    targetName,
    targetSum: getSideTotals(target).top,
  };
}

function createRemainingTarget(level, baseTarget) {
  const remainingTotal = Math.max(0, getTotalMarbles(baseTarget) - 1);
  const generated = generateBalancedTarget(remainingTotal, {
    noEqualNeighbours: level.checks.includes("noEqualNeighbours"),
    avoidState: baseTarget,
  });

  return generated || makeFallbackRemainingTarget(remainingTotal, level);
}

function generateBalancedTarget(total, options = {}) {
  const minValue = 1;
  const maxValue = 5;
  const possibleSideSums = [];

  for (let sideSum = 4; sideSum <= 20; sideSum += 1) {
    const cornerSum = (4 * sideSum) - total;
    if (cornerSum >= minValue * 4 && cornerSum <= maxValue * 4) {
      possibleSideSums.push(sideSum);
    }
  }

  if (!possibleSideSums.length) return null;

  for (let attempt = 0; attempt < 2400; attempt += 1) {
    const sideSum = possibleSideSums[randomInt(0, possibleSideSums.length - 1)];
    const cornerSum = (4 * sideSum) - total;
    const corners = randomValuesWithSum(cornerSum, 4, minValue, maxValue);
    if (!corners) continue;

    const [A, D, G, J] = corners;
    const edgePairSums = [
      sideSum - A - D,
      sideSum - D - G,
      sideSum - G - J,
      sideSum - J - A,
    ];

    if (edgePairSums.some((sum) => sum < minValue * 2 || sum > maxValue * 2)) continue;

    const topEdges = randomValuesWithSum(edgePairSums[0], 2, minValue, maxValue);
    const rightEdges = randomValuesWithSum(edgePairSums[1], 2, minValue, maxValue);
    const bottomEdges = randomValuesWithSum(edgePairSums[2], 2, minValue, maxValue);
    const leftEdges = randomValuesWithSum(edgePairSums[3], 2, minValue, maxValue);
    if (!topEdges || !rightEdges || !bottomEdges || !leftEdges) continue;

    const state = {
      A,
      B: topEdges[0],
      C: topEdges[1],
      D,
      E: rightEdges[0],
      F: rightEdges[1],
      G,
      H: bottomEdges[0],
      I: bottomEdges[1],
      J,
      K: leftEdges[0],
      L: leftEdges[1],
    };

    if (getTotalMarbles(state) !== total) continue;
    if (!areSidesBalanced(state)) continue;
    if (options.noEqualNeighbours && !checkNoEqualNeighbours(state)) continue;
    if (options.avoidState && matchesTarget(state, options.avoidState)) continue;
    return state;
  }

  return null;
}

function randomValuesWithSum(total, count, min, max) {
  const values = [];
  let remaining = total;

  for (let index = 0; index < count; index += 1) {
    const slotsLeft = count - index - 1;
    const low = Math.max(min, remaining - slotsLeft * max);
    const high = Math.min(max, remaining - slotsLeft * min);
    if (low > high) return null;
    const value = randomInt(low, high);
    values.push(value);
    remaining -= value;
  }

  return remaining === 0 ? values : null;
}

function makeFallbackRemainingTarget(total, level) {
  if (total >= 35) {
    return stateFromValues([4, 2, 3, 3, 3, 3, 3, 3, 3, 3, 2, 3]);
  }

  if (level.checks.includes("noEqualNeighbours")) {
    return stateFromValues([1, 2, 5, 1, 2, 5, 1, 3, 1, 4, 1, 3]);
  }

  return stateFromValues([3, 2, 2, 3, 2, 2, 3, 2, 3, 2, 2, 3]);
}

function chooseRemovalSource(boardState, allowedLabels = labels) {
  const candidates = allowedLabels.filter((label) => boardState[label] > 0);
  if (!candidates.length) return null;
  return candidates[randomInt(0, candidates.length - 1)];
}

function buildScrambledRound(level, target) {
  const allowedLabels = getScrambleLabels(level);
  if (allowedLabels.length < 2) return null;

  const playableState = { ...target };
  const transfers = [];
  const moveCount = Math.max(1, level.scrambleMoves || 1);

  for (let moveIndex = 0; moveIndex < moveCount; moveIndex += 1) {
    const source = chooseRandomSource(playableState, allowedLabels);
    if (!source) return null;
    const destination = chooseRandomDestination(source, allowedLabels);
    if (!destination) return null;

    playableState[source] -= 1;
    playableState[destination] += 1;
    transfers.push({ source, destination });
  }

  return { playableState, transfers };
}

function buildScrambledColorRound(level, target, targetColors) {
  const allowedLabels = getScrambleLabels(level);
  if (allowedLabels.length < 2) return null;

  const playableState = { ...target };
  const playableColors = cloneColorState(targetColors);
  const transfers = [];
  const moveCount = Math.max(1, level.scrambleMoves || 1);

  for (let moveIndex = 0; moveIndex < moveCount; moveIndex += 1) {
    const source = chooseRandomSource(playableState, allowedLabels);
    if (!source) return null;
    const destination = chooseRandomDestination(source, allowedLabels);
    if (!destination) return null;
    const sourceIndex = labels.indexOf(source);
    const destinationIndex = labels.indexOf(destination);
    const color = playableColors[sourceIndex].pop() || (level.colorRings || colorRings)[source] || "black";

    playableState[source] -= 1;
    playableState[destination] += 1;
    playableColors[destinationIndex].push(color);
    transfers.push({ source, destination });
  }

  return { playableState, playableColors, transfers };
}

function countRepairMoves(target, boardState) {
  return labels.reduce((total, label) => {
    return total + Math.max(0, boardState[label] - target[label]);
  }, 0);
}

function chooseLevelTarget(level) {
  if (!level.targets || level.targets.length === 0) {
    return {
      name: t("remainingPattern"),
      target: { ...level.target },
      sum: getSideTotals(level.target).top,
    };
  }

  let index = randomInt(0, level.targets.length - 1);
  const lastIndex = lastTargetIndexByLevel[level.id];
  if (level.targets.length > 1 && index === lastIndex) {
    index = (index + randomInt(1, level.targets.length - 1)) % level.targets.length;
  }

  lastTargetIndexByLevel[level.id] = index;
  const variant = level.targets[index];
  return {
    name: variant.name,
    target: { ...variant.target },
    sum: getSideTotals(variant.target).top,
  };
}

function chooseRandomSource(target, allowedLabels = labels) {
  const candidates = allowedLabels.filter((label) => target[label] > 0);
  if (!candidates.length) return null;
  return candidates[randomInt(0, candidates.length - 1)];
}

function chooseRandomDestination(source, allowedLabels = labels) {
  const candidates = allowedLabels.filter((label) => label !== source);
  if (!candidates.length) return null;
  return candidates[randomInt(0, candidates.length - 1)];
}

function startLevel() {
  unlockAudio();
  startBackgroundMusic();
  clearRoundTimers();
  hideSuccessModal();
  const level = currentLevel();
  if (!currentRound || phase !== "idle") {
    currentRound = createRound(level);
  }
  counts = stateToCounts(currentRound.initialState);
  syncMarbleColorsToState(currentRound.initialState, currentRound.initialColors);
  removedMarbleCount = 0;
  removedMarbleColors = [];
  selectedLabel = null;
  moveHistory = [];
  moves = 0;
  elapsed = 0;
  lastScore = 0;
  currentSessionRounds = 0;
  gameOver = false;
  phase = "preview";
  setStatus(t("previewStatus"));
  render();

  const beginRemoval = () => {
    phase = "taking";
    counts = stateToCounts(currentRound.beforeRemovalState);
    syncMarbleColorsToState(currentRound.beforeRemovalState, currentRound.beforeRemovalColors);
    setStatus(t("taking"));
    render();
    animateVanish(currentRound.source, () => {
      phase = "playing";
      counts = stateToCounts(currentRound.playableState);
      syncMarbleColorsToState(currentRound.playableState, currentRound.playableColors);
      setStatus(t("removedStatus", { source: currentRound.source }));
      startTimer();
      render();
    });
  };

  const previewMs = Number.isFinite(level.previewMs) ? level.previewMs : 3000;
  if (previewMs > 0) {
    previewTimerId = window.setTimeout(beginRemoval, previewMs);
  } else {
    beginRemoval();
  }
}

function animateVanish(sourceLabel, callback) {
  const sourceIndex = labels.indexOf(sourceLabel);
  playVanishSound();
  createVanishEffect(sourceLabel);
  flashPit(sourceLabel, "vanishing");

  animationTimerIds.push(window.setTimeout(() => {
    const removedColor = pitMarbleColors[sourceIndex]?.pop() || "black";
    counts[sourceIndex] = Math.max(0, counts[sourceIndex] - 1);
    removedMarbleCount += 1;
    removedMarbleColors.push(removedColor);
    playBowlHitSound(0, 0.9);
    playMarbleClackSound(0.055, 0.55);
    render();
    flashPit(sourceLabel, "removed");
    flashRemovedBowl();
  }, 620));

  animationTimerIds.push(window.setTimeout(() => {
    animationTimerIds = [];
    callback();
  }, 1120));
}

function createVanishEffect(label) {
  const index = labels.indexOf(label);
  const pit = pits[index];
  const effect = document.createElement("div");
  effect.className = "vanish-effect";
  effect.style.left = `${pit.x}%`;
  effect.style.top = `${pit.y}%`;

  const ring = document.createElement("span");
  ring.className = "vanish-ring";
  effect.appendChild(ring);

  const marble = document.createElement("span");
  marble.className = "vanish-marble";
  effect.appendChild(marble);

  for (let i = 0; i < 10; i += 1) {
    const spark = document.createElement("span");
    spark.className = "vanish-spark";
    spark.style.setProperty("--angle", `${i * 36}deg`);
    spark.style.setProperty("--distance", `${randomInt(34, 56)}px`);
    spark.style.animationDelay = `${randomInt(0, 90)}ms`;
    effect.appendChild(spark);
  }

  boardWrap.appendChild(effect);
  animationTimerIds.push(window.setTimeout(() => effect.remove(), 1250));
}

function resetGame() {
  clearRoundTimers();
  stopBackgroundMusic();
  hideSuccessModal();
  const level = currentLevel();
  currentRound = createRound(level);
  counts = stateToCounts(currentRound.initialState);
  syncMarbleColorsToState(currentRound.initialState, currentRound.initialColors);
  selectedLabel = null;
  phase = "idle";
  gameOver = false;
  moveHistory = [];
  moves = 0;
  elapsed = 0;
  lastScore = 0;
  currentSessionRounds = 0;
  removedMarbleCount = 0;
  removedMarbleColors = [];
  setStatus(t("resetStatus"));
  render();
}

function undoMove() {
  if (!moveHistory.length || phase !== "playing" || gameOver) return;
  const last = moveHistory.pop();
  const from = labels.indexOf(last.fromLabel);
  const to = labels.indexOf(last.toLabel);
  const marbleColor = pitMarbleColors[to]?.pop() || last.marbleColor || "black";
  if (!pitMarbleColors[from]) pitMarbleColors[from] = [];
  pitMarbleColors[from].push(marbleColor);
  counts[from] += 1;
  counts[to] -= 1;
  moves = Math.max(0, moves - 1);
  selectedLabel = null;
  playMoveSound();
  setStatus(t("undoStatus"));
  render();
}

function startTimer() {
  stopTimer();
  timerText.textContent = formatTime(elapsed);
  timerId = window.setInterval(() => {
    elapsed += 1;
    timerText.textContent = formatTime(elapsed);
    updateHud();
  }, 1000);
}

function stopTimer() {
  if (timerId) window.clearInterval(timerId);
  timerId = null;
}

function clearRoundTimers() {
  stopTimer();
  if (previewTimerId) window.clearTimeout(previewTimerId);
  previewTimerId = null;
  if (autoSolveTimerId) window.clearTimeout(autoSolveTimerId);
  autoSolveTimerId = null;
  autoSolving = false;
  autoSolveStep = 0;
  autoSolveTotal = 0;
  animationTimerIds.forEach((id) => window.clearTimeout(id));
  animationTimerIds = [];
  boardWrap.querySelectorAll(".vanish-effect").forEach((effect) => effect.remove());
}

function formatTime(total) {
  const minutes = String(Math.floor(total / 60)).padStart(2, "0");
  const seconds = String(total % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function flashPit(label, className) {
  const pitEl = board.querySelector(`[data-label="${label}"]`);
  if (!pitEl) return;
  pitEl.classList.add(className);
  window.setTimeout(() => pitEl.classList.remove(className), 800);
}

function flashRemovedBowl() {
  removedBowl.classList.add("receiving");
  window.setTimeout(() => removedBowl.classList.remove("receiving"), 820);
}

function updateButtons() {
  const busy = phase === "preview" || phase === "taking" || phase === "roundComplete" || autoSolving;
  startBtn.disabled = busy;
  startBtn.textContent = phase === "playing" || phase === "lost" ? t("restart") : t("startLevel");
  checkBtn.textContent = t("check");
  solveBtn.textContent = t("solve");
  undoBtn.textContent = t("undo");
  resetBtn.textContent = t("reset");
  backBtn.textContent = t("chooseLevel");
  levelSelectBtn.textContent = t("chooseLevel");
  nextLevelBtn.textContent = t("nextLevel");
  modalReplayBtn.textContent = t("replay");
  modalLevelsBtn.textContent = t("chooseLevel");
  checkBtn.disabled = phase !== "playing" || gameOver || autoSolving;
  solveBtn.disabled = phase !== "playing" || gameOver || autoSolving;
  undoBtn.disabled = phase !== "playing" || gameOver || moveHistory.length === 0 || autoSolving;
  resetBtn.disabled = busy;
  backBtn.disabled = autoSolving;
  levelSelectBtn.disabled = autoSolving;
}

function unlockAudio() {
  const AudioEngine = window.AudioContext || window.webkitAudioContext;
  if (!AudioEngine) return null;
  if (!audioContext) audioContext = new AudioEngine();
  if (audioContext.state === "suspended") audioContext.resume();
  return audioContext;
}

function playTone(frequency, startOffset, duration, options = {}) {
  const context = unlockAudio();
  if (!context) return;

  const oscillator = context.createOscillator();
  const gain = context.createGain();
  const start = context.currentTime + startOffset;
  const end = start + duration;
  const endFrequency = Math.max(1, options.endFrequency || frequency);
  const volume = options.volume || 0.12;

  oscillator.type = options.type || "sine";
  oscillator.frequency.setValueAtTime(Math.max(1, frequency), start);
  oscillator.frequency.exponentialRampToValueAtTime(endFrequency, end);

  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.018);
  gain.gain.exponentialRampToValueAtTime(0.0001, end);

  oscillator.connect(gain);
  gain.connect(options.destination || context.destination);
  oscillator.start(start);
  oscillator.stop(end + 0.03);
}

function playNoise(startOffset, duration, volume = 0.06) {
  const context = unlockAudio();
  if (!context) return;

  const sampleCount = Math.max(1, Math.floor(context.sampleRate * duration));
  const buffer = context.createBuffer(1, sampleCount, context.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < sampleCount; i += 1) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / sampleCount);
  }

  const source = context.createBufferSource();
  const gain = context.createGain();
  const start = context.currentTime + startOffset;
  const end = start + duration;
  source.buffer = buffer;
  gain.gain.setValueAtTime(volume, start);
  gain.gain.exponentialRampToValueAtTime(0.0001, end);
  source.connect(gain);
  gain.connect(context.destination);
  source.start(start);
  source.stop(end + 0.02);
}

function playMarbleClackSound(startOffset = 0, intensity = 1) {
  playTone(1180, startOffset, 0.045, { endFrequency: 1760, type: "sine", volume: 0.075 * intensity });
  playTone(1760, startOffset + 0.018, 0.035, { endFrequency: 1320, type: "triangle", volume: 0.052 * intensity });
  playTone(940, startOffset + 0.042, 0.038, { endFrequency: 1240, type: "sine", volume: 0.034 * intensity });
  playNoise(startOffset, 0.032, 0.026 * intensity);
}

function playBowlHitSound(startOffset = 0, intensity = 1) {
  playTone(210, startOffset, 0.15, { endFrequency: 118, type: "triangle", volume: 0.075 * intensity });
  playTone(470, startOffset + 0.012, 0.08, { endFrequency: 330, type: "sine", volume: 0.04 * intensity });
  playNoise(startOffset + 0.006, 0.075, 0.04 * intensity);
}

function playMoveSound() {
  playMarbleClackSound(0, 1);
  playBowlHitSound(0.075, 0.85);
}

function playVanishSound() {
  playNoise(0, 0.18, 0.08);
  playTone(820, 0, 0.18, { endFrequency: 1320, type: "sine", volume: 0.12 });
  playTone(430, 0.05, 0.36, { endFrequency: 120, type: "triangle", volume: 0.11 });
  playTone(1500, 0.2, 0.12, { endFrequency: 1960, type: "sine", volume: 0.08 });
}

function playSuccessSound() {
  [523.25, 659.25, 783.99, 1046.5].forEach((frequency, index) => {
    playTone(frequency, index * 0.09, 0.18, { endFrequency: frequency * 1.01, type: "triangle", volume: 0.13 });
  });
}

function playFailSound(volume = 0.12) {
  playTone(220, 0, 0.16, { endFrequency: 185, type: "sawtooth", volume });
  playTone(164.81, 0.12, 0.18, { endFrequency: 130.81, type: "triangle", volume: volume * 0.85 });
}

function startBackgroundMusic() {
  const context = unlockAudio();
  if (!context || backgroundMusicTimerId) return;
  const musicOutput = getMusicOutput();
  if (!musicOutput) return;
  musicOutput.gain.cancelScheduledValues(context.currentTime);
  musicOutput.gain.setValueAtTime(0.0001, context.currentTime);
  musicOutput.gain.linearRampToValueAtTime(0.72, context.currentTime + 0.45);
  scheduleBackgroundMusicBar();
  backgroundMusicTimerId = window.setInterval(scheduleBackgroundMusicBar, 6400);
}

function stopBackgroundMusic() {
  if (backgroundMusicTimerId) window.clearInterval(backgroundMusicTimerId);
  backgroundMusicTimerId = null;
  if (!audioContext || !musicGainNode) return;
  musicGainNode.gain.cancelScheduledValues(audioContext.currentTime);
  musicGainNode.gain.setValueAtTime(musicGainNode.gain.value || 0.0001, audioContext.currentTime);
  musicGainNode.gain.linearRampToValueAtTime(0.0001, audioContext.currentTime + 0.18);
}

function scheduleBackgroundMusicBar() {
  const musicOutput = getMusicOutput();
  if (!musicOutput) return;
  const melody = [392, 523.25, 587.33, 523.25, 440, 523.25, 392, 349.23];
  melody.forEach((frequency, index) => {
    const offset = index * 0.48;
    playTone(frequency, offset, 0.32, {
      endFrequency: frequency * 1.002,
      type: "sine",
      volume: index % 2 === 0 ? 0.026 : 0.021,
      destination: musicOutput,
    });
  });

  [196, 220, 174.61, 196].forEach((frequency, index) => {
    playTone(frequency, index * 1.28, 0.85, {
      endFrequency: frequency * 0.995,
      type: "triangle",
      volume: 0.018,
      destination: musicOutput,
    });
  });
}

function getMusicOutput() {
  const context = unlockAudio();
  if (!context) return null;
  if (!musicGainNode) {
    musicGainNode = context.createGain();
    musicGainNode.gain.value = 0.0001;
    musicGainNode.connect(context.destination);
  }
  return musicGainNode;
}

function setStatus(message) {
  if (!statusText) return;
  statusText.textContent = message;
}

function currentLevel() {
  return gameLevels[currentLevelIndex];
}

function chooseLevel(levelId) {
  if (!prototypeUnlockAllLevels && levelId > unlockedLevel) return;
  currentLevelIndex = gameLevels.findIndex((level) => level.id === levelId);
  if (currentLevelIndex < 0) currentLevelIndex = 0;
  applyLevelCopy();
  renderLevelGrid();
  welcomeScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");
  window.scrollTo(0, 0);
  resetGame();
}

function applyLevelCopy() {
  const level = currentLevel();
  levelNumber.textContent = `${t("level")} ${level.id}`;
  levelName.textContent = levelText(level, "name");
  missionText.textContent = levelText(level, "instruction");
  winCondition.textContent = levelText(level, "conditionText");
}

function updateStaticCopy() {
  document.documentElement.lang = language === "en" ? "en" : "ms";
  languageToggleBtn.textContent = "BM / EN";
  languageToggleBtn.setAttribute("aria-label", t("switchLanguageAria"));
  welcomeScreen.setAttribute("aria-label", t("welcomeAria"));
  gameScreen.setAttribute("aria-label", t("gameAria"));
  document.querySelector(".level-select-panel").setAttribute("aria-label", t("levelSelectAria"));
  document.querySelector(".actions").setAttribute("aria-label", t("actionsAria"));
  boardWrap.setAttribute("aria-label", t("boardAria"));
  document.querySelector(".info-panel").setAttribute("aria-label", t("infoAria"));
  document.querySelector(".sums").setAttribute("aria-label", t("sumsAria"));
  removedBowl.setAttribute("aria-label", t("removedBowlAria"));

  if (welcomeModeLabel) welcomeModeLabel.textContent = t("mode");
  if (welcomeLead) welcomeLead.textContent = t("lead");
  if (progressModeLabel) progressModeLabel.textContent = t("progressLabel");
  if (chooseMissionTitle) chooseMissionTitle.textContent = t("chooseMission");
  if (modalEyebrow) modalEyebrow.textContent = t("modalEyebrow");
  removedBowlLabel.textContent = t("removedBowl");

  Object.entries(sumLabelEls).forEach(([key, el]) => {
    if (el) el.textContent = t(key);
  });

  Object.entries(metaLabelEls).forEach(([key, el]) => {
    if (el) el.textContent = t(key);
  });

  updateButtons();
}

function setLanguage(nextLanguage) {
  language = nextLanguage === "en" ? "en" : "bm";
  localStorage.setItem(languageStorageKey, language);
  updateStaticCopy();
  applyLevelCopy();
  renderLevelGrid();
  render();
  if (!resultModal.classList.contains("hidden")) {
    showSuccessModal(lastScore ? { score: lastScore } : null);
  }
}

function showWelcome() {
  clearRoundTimers();
  stopBackgroundMusic();
  hideSuccessModal();
  selectedLabel = null;
  phase = "idle";
  gameOver = false;
  renderLevelGrid();
  welcomeScreen.classList.remove("hidden");
  gameScreen.classList.add("hidden");
  window.scrollTo(0, 0);
}

function replayCurrentLevel() {
  startLevel();
}

function goToNextLevel() {
  const nextLevel = currentLevel().id + 1;
  if (nextLevel <= gameLevels.length && nextLevel <= unlockedLevel) {
    chooseLevel(nextLevel);
    startLevel();
  }
}

function loadCompletionCounts() {
  try {
    const parsed = JSON.parse(localStorage.getItem(completionStorageKey) || "{}");
    return normalizeCompletionCounts(parsed);
  } catch {
    return normalizeCompletionCounts();
  }
}

function getCompletionCount(levelId) {
  return completionCounts[levelId] || 0;
}

function recordLevelCompletion(levelId) {
  completionCounts[levelId] = getCompletionCount(levelId) + 1;
  persistProgress();
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function initApp() {
  updateStaticCopy();
  applyLevelCopy();
  renderLevelGrid();
  render();
  showWelcome();
}

startBtn.addEventListener("click", startLevel);
resetBtn.addEventListener("click", resetGame);
undoBtn.addEventListener("click", undoMove);
checkBtn.addEventListener("click", manualCheck);
solveBtn.addEventListener("click", startAutoSolve);
backBtn.addEventListener("click", showWelcome);
nextLevelBtn.addEventListener("click", goToNextLevel);
modalReplayBtn.addEventListener("click", replayCurrentLevel);
modalLevelsBtn.addEventListener("click", showWelcome);
levelSelectBtn.addEventListener("click", showWelcome);
languageToggleBtn.addEventListener("click", () => {
  setLanguage(language === "bm" ? "en" : "bm");
});
window.addEventListener("resize", () => {
  window.clearTimeout(resizeTimerId);
  resizeTimerId = window.setTimeout(render, 120);
});

window.checkWin = checkWin;
window.areSidesBalanced = areSidesBalanced;
window.matchesTarget = matchesTarget;
window.checkSideColors = checkSideColors;
window.checkOppositePairs = checkOppositePairs;
window.checkNeighbourDifferenceOne = checkNeighbourDifferenceOne;
window.checkNoEqualNeighbours = checkNoEqualNeighbours;

initApp();
