(() => {
  'use strict';

  // ==================== CONSTANTS & DATABASES ====================
  const DB_NAME = 'MyDailyTrackerDB';
  const DB_VERSION = 2;
  const STORES = [
    'dietEntries',
    'waterEntries',
    'customFoods',
    'workouts',
    'workoutTemplates',
    'expenses',
    'recurringExpenses',
    'weightEntries'
  ];

  const LS_SETTINGS = 'mdt_settings_v1';
  const LS_PROFILE = 'mdt_profile_v1';
  const LS_REC_PROMPT = 'mdt_recurring_prompted_v1';
  const LS_ACTIVE_TAB = 'mdt_active_tab_v1';
  const LS_THEME = 'mdt_theme_v1';

  const MEALS = ['Breakfast', 'Lunch', 'Dinner', 'Snacks'];
  const EXPENSE_CATEGORIES = [
    'Groceries',
    'Food Outside',
    'Transport and Fuel',
    'Bills',
    'Home and Family',
    'Health and Gym',
    'Shopping',
    'Work',
    'Mobile and Internet',
    'Other'
  ];
  const PAYMENT_METHODS = ['Cash', 'Card', 'Mobile Wallet', 'Bank', 'Other'];

  // Nutrition values are per 100g edible portion.
  // byPiece: true defaults the Food modal & smart quick-log to piece counting.
  const BUILTIN_FOODS = [
    { id: 'f_orange', name: 'Orange / Kinu', aliases: ['orange', 'oranges', 'kinu', 'kinnow', 'malta'], kcal: 47, p: 0.9, c: 11.8, f: 0.1, fib: 2.4, serving: 131, pieceG: 131, yieldPct: 73, quick: true, byPiece: true },
    { id: 'f_banana', name: 'Banana', aliases: ['banana', 'bananas', 'kela'], kcal: 89, p: 1.1, c: 22.8, f: 0.3, fib: 2.6, serving: 118, pieceG: 118, yieldPct: 64, quick: true, byPiece: true },
    { id: 'f_apple', name: 'Apple', aliases: ['apple', 'apples', 'seb'], kcal: 52, p: 0.3, c: 13.8, f: 0.2, fib: 2.4, serving: 162, pieceG: 162, yieldPct: 90, quick: true, byPiece: true },
    { id: 'f_mango', name: 'Mango', aliases: ['mango', 'mangoes', 'aam'], kcal: 60, p: 0.8, c: 15.0, f: 0.4, fib: 1.6, serving: 170, pieceG: 170, yieldPct: 69, byPiece: true },
    { id: 'f_dates', name: 'Dates', aliases: ['date', 'dates', 'khajoor'], kcal: 282, p: 2.5, c: 75.0, f: 0.4, fib: 8.0, serving: 24, pieceG: 8, yieldPct: 87, quick: true, byPiece: true },
    { id: 'f_boiled_egg', name: 'Boiled Egg', aliases: ['egg', 'eggs', 'boiled egg', 'boiled eggs', 'anda', 'anday'], kcal: 155, p: 12.6, c: 1.1, f: 10.6, fib: 0, serving: 50, pieceG: 50, yieldPct: 88, quick: true, byPiece: true },
    { id: 'f_fried_egg', name: 'Fried Egg', aliases: ['fried egg', 'fried eggs', 'omelette', 'omelet'], kcal: 196, p: 13.6, c: 0.8, f: 15.0, fib: 0, serving: 55, pieceG: 55, yieldPct: 100, byPiece: true },
    { id: 'f_chicken_breast', name: 'Chicken Breast (Cooked)', aliases: ['chicken breast', 'chicken'], kcal: 165, p: 31.0, c: 0, f: 3.6, fib: 0, serving: 150, pieceG: 150, yieldPct: 100, hasState: true },
    { id: 'f_chicken_thigh', name: 'Chicken Thigh (Cooked)', aliases: ['chicken thigh', 'thigh'], kcal: 209, p: 26.0, c: 0, f: 10.9, fib: 0, serving: 120, pieceG: 120, yieldPct: 75, hasState: true },
    { id: 'f_beef', name: 'Beef (Cooked)', aliases: ['beef', 'steak'], kcal: 250, p: 26.0, c: 0, f: 15.0, fib: 0, serving: 150, pieceG: 150, yieldPct: 100, hasState: true },
    { id: 'f_fish', name: 'Fish (Cooked)', aliases: ['fish', 'machli'], kcal: 140, p: 22.0, c: 0, f: 5.5, fib: 0, serving: 150, pieceG: 150, yieldPct: 80, hasState: true },
    { id: 'f_roti', name: 'Roti (Chapati)', aliases: ['roti', 'rotis', 'chapati', 'chapatis', 'phulka'], kcal: 297, p: 9.0, c: 56.0, f: 3.7, fib: 6.0, serving: 60, pieceG: 60, yieldPct: 100, byPiece: true },
    { id: 'f_white_bread', name: 'White Bread', aliases: ['white bread', 'bread', 'slice', 'slices', 'toast'], kcal: 265, p: 9.0, c: 49.0, f: 3.2, fib: 2.7, serving: 28, pieceG: 28, yieldPct: 100, byPiece: true },
    { id: 'f_brown_bread', name: 'Brown Bread', aliases: ['brown bread', 'whole wheat bread'], kcal: 247, p: 11.0, c: 43.0, f: 3.4, fib: 6.0, serving: 30, pieceG: 30, yieldPct: 100, byPiece: true },
    { id: 'f_rice', name: 'Cooked Rice', aliases: ['rice', 'chawal'], kcal: 130, p: 2.7, c: 28.2, f: 0.3, fib: 0.4, serving: 180, pieceG: 180, yieldPct: 100, hasState: true },
    { id: 'f_pasta', name: 'Cooked Pasta', aliases: ['pasta', 'macaroni', 'spaghetti'], kcal: 131, p: 5.0, c: 25.0, f: 1.1, fib: 1.8, serving: 180, pieceG: 180, yieldPct: 100, hasState: true },
    { id: 'f_daal', name: 'Daal (Cooked)', aliases: ['daal', 'dal', 'lentils'], kcal: 116, p: 8.0, c: 18.0, f: 1.5, fib: 5.5, serving: 200, pieceG: 200, yieldPct: 100, hasState: true },
    { id: 'f_chickpeas', name: 'Chickpeas (Cooked)', aliases: ['chickpeas', 'chana', 'cholay'], kcal: 164, p: 8.9, c: 27.4, f: 2.6, fib: 7.6, serving: 150, pieceG: 150, yieldPct: 100, hasState: true },
    { id: 'f_kidney_beans', name: 'Kidney Beans (Cooked)', aliases: ['kidney beans', 'rajma', 'lobia'], kcal: 127, p: 8.7, c: 22.8, f: 0.5, fib: 6.4, serving: 150, pieceG: 150, yieldPct: 100, hasState: true },
    { id: 'f_potato_boiled', name: 'Potato (Boiled)', aliases: ['boiled potato', 'potato', 'aloo'], kcal: 87, p: 1.9, c: 20.1, f: 0.1, fib: 1.8, serving: 150, pieceG: 150, yieldPct: 85, hasState: true },
    { id: 'f_potato_fried', name: 'Potato (Fried)', aliases: ['fried potato', 'fries', 'chips'], kcal: 312, p: 3.4, c: 41.4, f: 14.7, fib: 3.8, serving: 120, pieceG: 120, yieldPct: 100 },
    { id: 'f_milk', name: 'Milk', aliases: ['milk', 'doodh'], kcal: 61, p: 3.2, c: 4.8, f: 3.3, fib: 0, serving: 250, pieceG: 250, yieldPct: 100 },
    { id: 'f_dahi', name: 'Dahi / Yogurt', aliases: ['dahi', 'yogurt', 'curd'], kcal: 61, p: 3.5, c: 4.7, f: 3.3, fib: 0, serving: 150, pieceG: 150, yieldPct: 100 },
    { id: 'f_cheese', name: 'Cheese', aliases: ['cheese'], kcal: 402, p: 25.0, c: 1.3, f: 33.0, fib: 0, serving: 30, pieceG: 25, yieldPct: 100, byPiece: true },
    { id: 'f_butter', name: 'Butter', aliases: ['butter', 'makhan'], kcal: 717, p: 0.9, c: 0.1, f: 81.1, fib: 0, serving: 10, pieceG: 10, yieldPct: 100 },
    { id: 'f_oil', name: 'Cooking Oil', aliases: ['oil', 'cooking oil'], kcal: 884, p: 0, c: 0, f: 100.0, fib: 0, serving: 14, pieceG: 14, yieldPct: 100 },
    { id: 'f_ghee', name: 'Ghee', aliases: ['ghee', 'desi ghee'], kcal: 900, p: 0, c: 0, f: 100.0, fib: 0, serving: 14, pieceG: 14, yieldPct: 100 },
    { id: 'f_sugar', name: 'Sugar', aliases: ['sugar', 'cheeni'], kcal: 387, p: 0, c: 100.0, f: 0, fib: 0, serving: 5, pieceG: 5, yieldPct: 100 },
    { id: 'f_honey', name: 'Honey', aliases: ['honey', 'shahad'], kcal: 304, p: 0.3, c: 82.4, f: 0, fib: 0.2, serving: 20, pieceG: 20, yieldPct: 100 },
    { id: 'f_chai', name: 'Chai (Milk & Sugar)', aliases: ['chai', 'tea', 'milk tea'], kcal: 60, p: 1.8, c: 8.5, f: 2.0, fib: 0, serving: 200, pieceG: 200, yieldPct: 100, quick: true, byPiece: true },
    { id: 'f_black_tea', name: 'Black Tea', aliases: ['black tea', 'kahwa', 'green tea'], kcal: 1, p: 0, c: 0.3, f: 0, fib: 0, serving: 200, pieceG: 200, yieldPct: 100, byPiece: true },
    { id: 'f_coffee', name: 'Coffee', aliases: ['coffee', 'black coffee'], kcal: 2, p: 0.1, c: 0, f: 0, fib: 0, serving: 200, pieceG: 200, yieldPct: 100, byPiece: true },
    { id: 'f_peanuts', name: 'Peanuts', aliases: ['peanuts', 'peanut', 'moongphali'], kcal: 567, p: 25.8, c: 16.1, f: 49.2, fib: 8.5, serving: 30, pieceG: 30, yieldPct: 70, quick: true },
    { id: 'f_almonds', name: 'Almonds', aliases: ['almonds', 'almond', 'badam'], kcal: 579, p: 21.2, c: 21.6, f: 49.9, fib: 12.5, serving: 20, pieceG: 1.2, yieldPct: 100, byPiece: true },
    { id: 'f_walnuts', name: 'Walnuts', aliases: ['walnuts', 'walnut', 'akhrot'], kcal: 654, p: 15.2, c: 13.7, f: 65.2, fib: 6.7, serving: 20, pieceG: 4, yieldPct: 45, byPiece: true },
    { id: 'f_oats', name: 'Oats (Dry)', aliases: ['oats', 'oatmeal', 'daliya'], kcal: 389, p: 16.9, c: 66.3, f: 6.9, fib: 10.6, serving: 50, pieceG: 50, yieldPct: 100, hasState: true },
    { id: 'f_whey', name: 'Whey Protein Scoop', aliases: ['whey', 'protein scoop', 'whey scoop', 'protein shake'], kcal: 400, p: 80.0, c: 8.0, f: 5.0, fib: 1.0, serving: 30, pieceG: 30, yieldPct: 100, byPiece: true },
    { id: 'f_protein_bar', name: 'Protein Bar', aliases: ['protein bar'], kcal: 360, p: 33.0, c: 35.0, f: 10.0, fib: 6.0, serving: 60, pieceG: 60, yieldPct: 100, byPiece: true },
    { id: 'f_biscuit', name: 'Biscuit', aliases: ['biscuit', 'biscuits', 'cookie', 'cookies'], kcal: 480, p: 6.5, c: 68.0, f: 20.0, fib: 2.0, serving: 20, pieceG: 10, yieldPct: 100, quick: true, byPiece: true },
    { id: 'f_cake', name: 'Cake Slice', aliases: ['cake', 'cake slice'], kcal: 370, p: 4.5, c: 53.0, f: 15.5, fib: 1.0, serving: 70, pieceG: 70, yieldPct: 100, byPiece: true },
    { id: 'f_samosa', name: 'Samosa', aliases: ['samosa', 'samosas'], kcal: 262, p: 5.0, c: 32.0, f: 13.0, fib: 2.5, serving: 65, pieceG: 65, yieldPct: 100, quick: true, byPiece: true },
    { id: 'f_pakora', name: 'Pakora', aliases: ['pakora', 'pakoras', 'pakoray'], kcal: 285, p: 6.5, c: 30.0, f: 15.5, fib: 3.0, serving: 60, pieceG: 20, yieldPct: 100, byPiece: true },
    { id: 'f_burger', name: 'Burger', aliases: ['burger', 'burgers'], kcal: 255, p: 13.0, c: 26.0, f: 11.0, fib: 1.5, serving: 200, pieceG: 200, yieldPct: 100, byPiece: true },
    { id: 'f_pizza', name: 'Pizza Slice', aliases: ['pizza', 'pizza slice'], kcal: 266, p: 11.0, c: 33.0, f: 10.0, fib: 2.3, serving: 110, pieceG: 110, yieldPct: 100, byPiece: true },
    { id: 'f_shawarma', name: 'Shawarma', aliases: ['shawarma'], kcal: 235, p: 14.0, c: 24.0, f: 9.0, fib: 2.0, serving: 220, pieceG: 220, yieldPct: 100, byPiece: true },
    { id: 'f_biryani', name: 'Biryani', aliases: ['biryani'], kcal: 185, p: 8.5, c: 23.0, f: 6.5, fib: 1.5, serving: 300, pieceG: 300, yieldPct: 100 },
    { id: 'f_pulao', name: 'Pulao', aliases: ['pulao', 'pilaf'], kcal: 165, p: 6.5, c: 24.0, f: 4.8, fib: 1.2, serving: 280, pieceG: 280, yieldPct: 100 },
    { id: 'f_karahi', name: 'Karahi Chicken', aliases: ['karahi', 'chicken karahi', 'karahi chicken'], kcal: 180, p: 16.5, c: 4.5, f: 10.5, fib: 1.0, serving: 200, pieceG: 200, yieldPct: 82 },
    { id: 'f_sabzi', name: 'Mixed Sabzi', aliases: ['sabzi', 'mixed sabzi', 'vegetables'], kcal: 85, p: 2.5, c: 9.5, f: 4.2, fib: 3.2, serving: 180, pieceG: 180, yieldPct: 100 },
    { id: 'f_salad', name: 'Salad (Cucumber & Tomato)', aliases: ['salad', 'cucumber', 'tomato'], kcal: 18, p: 0.8, c: 3.8, f: 0.2, fib: 0.9, serving: 120, pieceG: 120, yieldPct: 92 },
    { id: 'f_carrot', name: 'Carrot', aliases: ['carrot', 'carrots', 'gajar'], kcal: 41, p: 0.9, c: 9.6, f: 0.2, fib: 2.8, serving: 80, pieceG: 70, yieldPct: 85, hasState: true, byPiece: true },
    { id: 'f_guava', name: 'Guava', aliases: ['guava', 'amrood'], kcal: 68, p: 2.6, c: 14.3, f: 1.0, fib: 5.4, serving: 100, pieceG: 100, yieldPct: 95, byPiece: true },
    { id: 'f_watermelon', name: 'Watermelon', aliases: ['watermelon', 'tarbooz'], kcal: 30, p: 0.6, c: 7.6, f: 0.2, fib: 0.4, serving: 200, pieceG: 200, yieldPct: 52 },
    { id: 'f_grapes', name: 'Grapes', aliases: ['grapes', 'angoor'], kcal: 69, p: 0.7, c: 18.1, f: 0.2, fib: 0.9, serving: 100, pieceG: 5, yieldPct: 96 },
    { id: 'f_peanut_butter', name: 'Peanut Butter', aliases: ['peanut butter', 'pb'], kcal: 588, p: 25.0, c: 20.0, f: 50.0, fib: 6.0, serving: 16, pieceG: 16, yieldPct: 100 },
    { id: 'f_jam', name: 'Jam', aliases: ['jam'], kcal: 278, p: 0.4, c: 69.0, f: 0.1, fib: 1.1, serving: 20, pieceG: 20, yieldPct: 100 },
    { id: 'f_mayo', name: 'Mayonnaise', aliases: ['mayo', 'mayonnaise'], kcal: 680, p: 1.0, c: 0.6, f: 75.0, fib: 0, serving: 15, pieceG: 15, yieldPct: 100 },
    { id: 'f_ketchup', name: 'Ketchup', aliases: ['ketchup'], kcal: 112, p: 1.3, c: 27.4, f: 0.1, fib: 0.3, serving: 15, pieceG: 15, yieldPct: 100 }
  ];

  const BUILTIN_EXERCISES = [
    { name: 'Bench Press', mode: 'strength' },
    { name: 'Incline Dumbbell Press', mode: 'strength' },
    { name: 'Shoulder Press', mode: 'strength' },
    { name: 'Lateral Raise', mode: 'strength' },
    { name: 'Triceps Pushdown', mode: 'strength' },
    { name: 'Lat Pulldown', mode: 'strength' },
    { name: 'Seated Row', mode: 'strength' },
    { name: 'Barbell Row', mode: 'strength' },
    { name: 'Deadlift', mode: 'strength' },
    { name: 'Squat', mode: 'strength' },
    { name: 'Leg Press', mode: 'strength' },
    { name: 'Romanian Deadlift', mode: 'strength' },
    { name: 'Leg Curl', mode: 'strength' },
    { name: 'Calf Raise', mode: 'strength' },
    { name: 'Bicep Curl', mode: 'strength' },
    { name: 'Hammer Curl', mode: 'strength' },
    { name: 'Push Ups', mode: 'bodyweight', unit: 'reps' },
    { name: 'Pull Ups', mode: 'bodyweight', unit: 'reps' },
    { name: 'Plank', mode: 'bodyweight', unit: 'seconds' },
    { name: 'Treadmill Walk', mode: 'cardio' },
    { name: 'Cycling', mode: 'cardio' },
    { name: 'Running', mode: 'cardio' }
  ];

  // ==================== STATE ====================
  let db = null;
  let state = {
    activeTab: 'home',
    theme: 'mountain',
    selectedDate: localDateStr(),
    settings: {
      calorieTarget: null,
      proteinTarget: null,
      monthlyBudget: null,
      waterGoal: null,
      setupDone: false
    },
    dietEntries: [],
    waterEntries: [],
    customFoods: [],
    workouts: [],
    workoutTemplates: [],
    expenses: [],
    recurringExpenses: [],
    weightEntries: [],
    profile: {
      name: '',
      bio: '',
      age: null,
      heightCm: null,
      goalWeight: null,
      gender: '',
      activity: ''
    },
    foodModal: {
      editingId: null,
      selectedFood: null,
      qtyMethod: 'grams',
      listTab: 'all'
    },
    expenseFilter: {
      month: localDateStr().slice(0, 7),
      search: '',
      category: 'ALL'
    },
    expenseQuickEssential: true,
    expenseEditEssential: true,
    dismissedSuggestions: {},
    timer: {
      remaining: 0,
      running: false,
      intervalId: null,
      finished: false
    },
    toastTimeout: null,
    undoAction: null
  };

  // ==================== HELPERS ====================
  function $(id) { return document.getElementById(id); }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function uid(prefix = 'id') {
    return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  }

  function localDateStr(d = new Date()) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function nowTimeStr() {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }

  function defaultMealByHour() {
    const h = new Date().getHours();
    if (h < 11) return 'Breakfast';
    if (h < 16) return 'Lunch';
    if (h < 19) return 'Snacks';
    return 'Dinner';
  }

  function parseLocalDate(dateStr) {
    const [y, m, d] = dateStr.split('-').map(Number);
    return new Date(y, m - 1, d, 12, 0, 0);
  }

  function addDays(dateStr, delta) {
    const d = parseLocalDate(dateStr);
    d.setDate(d.getDate() + delta);
    return localDateStr(d);
  }

  function getWeekRange(dateStr) {
    const d = parseLocalDate(dateStr);
    const day = d.getDay();
    const diffToMon = day === 0 ? -6 : 1 - day;
    const mon = new Date(d);
    mon.setDate(d.getDate() + diffToMon);
    const sun = new Date(mon);
    sun.setDate(mon.getDate() + 6);
    return { start: localDateStr(mon), end: localDateStr(sun) };
  }

  function formatDateDisplay(dateStr) {
    const today = localDateStr();
    const d = parseLocalDate(dateStr);
    const opts = { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' };
    const formatted = d.toLocaleDateString('en-GB', opts);
    if (dateStr === today) return `Today, ${d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}`;
    if (dateStr === addDays(today, -1)) return `Yesterday, ${d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}`;
    return formatted;
  }

  function formatMonthLabel(ym) {
    const [y, m] = ym.split('-').map(Number);
    return new Date(y, m - 1, 1, 12, 0, 0).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
  }

  function daysInMonth(ym) {
    const [y, m] = ym.split('-').map(Number);
    return new Date(y, m, 0).getDate();
  }

  function formatRs(val) {
    const num = Number(val) || 0;
    const rounded = Math.round(num * 100) / 100;
    return `Rs ${rounded.toLocaleString('en-US', { maximumFractionDigits: 2 })}`;
  }

  function round1(n) {
    return Math.round((Number(n) || 0) * 10) / 10;
  }

  function numOrNull(v) {
    if (v === '' || v == null) return null;
    const n = Number(v);
    return Number.isFinite(n) && n > 0 ? n : null;
  }

  // ==================== STORAGE: LOCALSTORAGE & THEME ====================
  function loadSettings() {
    try {
      const raw = localStorage.getItem(LS_SETTINGS);
      if (raw) state.settings = { ...state.settings, ...JSON.parse(raw) };
      const rawProf = localStorage.getItem(LS_PROFILE);
      if (rawProf) state.profile = { ...state.profile, ...JSON.parse(rawProf) };
      const savedTab = localStorage.getItem(LS_ACTIVE_TAB);
      if (savedTab && ['home', 'diet', 'exercise', 'expenses', 'profile'].includes(savedTab)) state.activeTab = savedTab;
      const savedTheme = localStorage.getItem(LS_THEME);
      if (['marble', 'titanium', 'mountain'].includes(savedTheme)) {
        state.theme = savedTheme;
      } else {
        state.theme = 'mountain';
      }
    } catch (_) { /* ignore */ }
  }

  function saveSettings() {
    try {
      localStorage.setItem(LS_SETTINGS, JSON.stringify(state.settings));
    } catch (_) { /* ignore */ }
  }

  function saveProfile() {
    try {
      localStorage.setItem(LS_PROFILE, JSON.stringify(state.profile));
    } catch (_) { /* ignore */ }
  }

  const TAB_ORDER = ['home', 'diet', 'exercise', 'expenses', 'profile'];

  const THEME_META = {
    marble: { label: 'Marble', sub: 'Stoic Stone', metaColor: '#09090A' },
    titanium: { label: 'Titanium', sub: 'Brushed Metal', metaColor: '#060E0A' },
    mountain: { label: 'Mountain', sub: 'Alpine Dusk', metaColor: '#0B0F14' }
  };

  function renderThemePickerCards() {
    const checkSvg = '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>';
    const cardsHtml = `
      <button type="button" class="theme-card ${state.theme === 'marble' ? 'active' : ''}" data-set-theme="marble">
        <div class="theme-preview-box marble">
          <span class="theme-check-badge">${checkSvg}</span>
          <div class="theme-swatch-row">
            <span class="theme-swatch" style="background:#19191C"></span>
            <span class="theme-swatch" style="background:#F5F2EA"></span>
          </div>
        </div>
        <div class="theme-card-name">Marble</div>
        <div class="theme-card-sub">Stoic Stone</div>
      </button>
      <button type="button" class="theme-card ${state.theme === 'titanium' ? 'active' : ''}" data-set-theme="titanium">
        <div class="theme-preview-box titanium">
          <span class="theme-check-badge">${checkSvg}</span>
          <div class="theme-swatch-row">
            <span class="theme-swatch" style="background:#111E17"></span>
            <span class="theme-swatch" style="background:#8FE3B0"></span>
          </div>
        </div>
        <div class="theme-card-name">Titanium</div>
        <div class="theme-card-sub">Brushed Metal</div>
      </button>
      <button type="button" class="theme-card ${state.theme === 'mountain' ? 'active' : ''}" data-set-theme="mountain">
        <div class="theme-preview-box mountain">
          <span class="theme-check-badge">${checkSvg}</span>
          <div class="theme-swatch-row">
            <span class="theme-swatch" style="background:#141A22"></span>
            <span class="theme-swatch" style="background:#F5F7F8"></span>
          </div>
        </div>
        <div class="theme-card-name">Mountain</div>
        <div class="theme-card-sub">Alpine Dusk</div>
      </button>`;

    ['modal-theme-grid', 'profile-theme-grid', 'settings-theme-grid'].forEach((id) => {
      const el = $(id);
      if (el) el.innerHTML = cardsHtml;
    });
    const lbl = $('profile-theme-label');
    if (lbl) lbl.textContent = (THEME_META[state.theme] || THEME_META.mountain).label;
  }

  function applyTheme(theme) {
    state.theme = ['marble', 'titanium', 'mountain'].includes(theme) ? theme : 'mountain';
    try { localStorage.setItem(LS_THEME, state.theme); } catch (_) { /* ignore */ }
    document.documentElement.setAttribute('data-theme', state.theme);
    document.body.setAttribute('data-theme', state.theme);
    const meta = $('meta-theme-color');
    if (meta) meta.setAttribute('content', THEME_META[state.theme].metaColor);
    renderThemePickerCards();
  }

  function getRecurringPromptedMap() {
    try {
      return JSON.parse(localStorage.getItem(LS_REC_PROMPT) || '{}');
    } catch (_) {
      return {};
    }
  }

  function markRecurringPrompted(ym) {
    const map = getRecurringPromptedMap();
    map[ym] = true;
    localStorage.setItem(LS_REC_PROMPT, JSON.stringify(map));
  }

  // ==================== STORAGE: INDEXEDDB ====================
  function openDB() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = (e) => {
        const database = e.target.result;
        if (!database.objectStoreNames.contains('dietEntries')) {
          const s = database.createObjectStore('dietEntries', { keyPath: 'id' });
          s.createIndex('date', 'date', { unique: false });
        }
        if (!database.objectStoreNames.contains('waterEntries')) {
          const s = database.createObjectStore('waterEntries', { keyPath: 'id' });
          s.createIndex('date', 'date', { unique: false });
        }
        if (!database.objectStoreNames.contains('customFoods')) {
          database.createObjectStore('customFoods', { keyPath: 'id' });
        }
        if (!database.objectStoreNames.contains('workouts')) {
          database.createObjectStore('workouts', { keyPath: 'date' });
        }
        if (!database.objectStoreNames.contains('workoutTemplates')) {
          database.createObjectStore('workoutTemplates', { keyPath: 'id' });
        }
        if (!database.objectStoreNames.contains('expenses')) {
          const s = database.createObjectStore('expenses', { keyPath: 'id' });
          s.createIndex('date', 'date', { unique: false });
        }
        if (!database.objectStoreNames.contains('recurringExpenses')) {
          database.createObjectStore('recurringExpenses', { keyPath: 'id' });
        }
        if (!database.objectStoreNames.contains('weightEntries')) {
          const s = database.createObjectStore('weightEntries', { keyPath: 'id' });
          s.createIndex('date', 'date', { unique: false });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  function idbGetAll(storeName) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readonly');
      const req = tx.objectStore(storeName).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  }

  function idbPut(storeName, value) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite');
      tx.objectStore(storeName).put(value);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  function idbDelete(storeName, key) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite');
      tx.objectStore(storeName).delete(key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  function idbClear(storeName) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite');
      tx.objectStore(storeName).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async function loadAllData() {
    const [
      dietEntries,
      waterEntries,
      customFoods,
      workouts,
      workoutTemplates,
      expenses,
      recurringExpenses,
      weightEntries
    ] = await Promise.all(STORES.map((s) => idbGetAll(s)));

    state.dietEntries = dietEntries;
    state.waterEntries = waterEntries;
    state.customFoods = customFoods;
    state.workouts = workouts;
    state.workoutTemplates = workoutTemplates;
    state.expenses = expenses;
    state.recurringExpenses = recurringExpenses;
    state.weightEntries = weightEntries;
  }

  // ==================== TOAST & CONFIRM MODAL ====================
  function showToast(message, undoFn = null) {
    const toast = $('toast');
    const text = $('toast-text');
    const undoBtn = $('toast-undo');
    text.textContent = message;
    state.undoAction = undoFn;
    if (undoFn) {
      undoBtn.classList.remove('hidden');
    } else {
      undoBtn.classList.add('hidden');
    }
    toast.classList.remove('hidden');
    clearTimeout(state.toastTimeout);
    state.toastTimeout = setTimeout(() => {
      toast.classList.add('hidden');
      state.undoAction = null;
    }, undoFn ? 6500 : 2800);
  }

  function openConfirm({ title, message, okText = 'Confirm', requireText = null }) {
    return new Promise((resolve) => {
      $('confirm-title').textContent = title;
      $('confirm-message').textContent = message;
      $('btn-confirm-ok').textContent = okText;

      const wrap = $('confirm-input-wrap');
      const input = $('confirm-text-input');
      input.value = '';
      if (requireText) {
        $('confirm-input-label').textContent = `Type ${requireText} to confirm`;
        wrap.classList.remove('hidden');
      } else {
        wrap.classList.add('hidden');
      }

      const modal = $('modal-confirm');
      modal.classList.remove('hidden');

      const cleanup = (result) => {
        modal.classList.add('hidden');
        $('btn-confirm-ok').onclick = null;
        $('btn-confirm-cancel').onclick = null;
        resolve(result);
      };

      $('btn-confirm-cancel').onclick = () => cleanup(false);
      $('btn-confirm-ok').onclick = () => {
        if (requireText && input.value.trim().toUpperCase() !== requireText.toUpperCase()) {
          input.focus();
          showToast(`Please type ${requireText} to continue.`);
          return;
        }
        cleanup(true);
      };
    });
  }

  // ==================== NAVIGATION & DATE ====================
  function setActiveTab(tab, swipeDir = 0) {
    const prevIdx = TAB_ORDER.indexOf(state.activeTab);
    const nextIdx = TAB_ORDER.indexOf(tab);
    const dir = swipeDir !== 0 ? swipeDir : (prevIdx !== -1 && nextIdx !== -1 && prevIdx !== nextIdx ? (nextIdx > prevIdx ? 1 : -1) : 0);

    state.activeTab = tab;
    localStorage.setItem(LS_ACTIVE_TAB, tab);
    document.body.setAttribute('data-tab', tab);

    TAB_ORDER.forEach((t) => {
      const el = $(`tab-${t}`);
      el.classList.toggle('hidden', t !== tab);
      el.classList.remove('anim-right', 'anim-left');
      if (t === tab && dir !== 0) {
        void el.offsetWidth;
        el.classList.add(dir > 0 ? 'anim-right' : 'anim-left');
      }
    });
    document.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.nav === tab);
    });
    window.scrollTo(0, 0);
    renderAll();
  }

  function setSelectedDate(dateStr) {
    state.selectedDate = dateStr;
    $('date-display').textContent = formatDateDisplay(dateStr);
    $('date-input').value = dateStr;
    $('exp-date').value = dateStr;
    if ($('weight-date-input')) $('weight-date-input').value = dateStr;
    state.expenseFilter.month = dateStr.slice(0, 7);
    $('exp-month-filter').value = state.expenseFilter.month;
    renderAll();
  }

  function renderAll() {
    $('date-display').textContent = formatDateDisplay(state.selectedDate);
    $('date-input').value = state.selectedDate;
    updateHeaderAvatar();
    if (state.activeTab === 'home') renderHomeTab();
    if (state.activeTab === 'diet') renderDietTab();
    if (state.activeTab === 'exercise') renderExerciseTab();
    if (state.activeTab === 'expenses') renderExpensesTab();
    if (state.activeTab === 'profile') renderProfileTab();
  }

  // ==================== TAB 0: HOME DASHBOARD ====================
  function renderHomeTab() {
    const sel = state.selectedDate;
    const todayStr = localDateStr();
    const dObj = parseLocalDate(sel);

    // Header title + full date
    let heroTitle = dObj.toLocaleDateString('en-GB', { weekday: 'long' });
    if (sel === todayStr) heroTitle = 'Today';
    else if (sel === addDays(todayStr, -1)) heroTitle = 'Yesterday';
    $('home-hero-title').textContent = heroTitle;
    $('home-hero-date').textContent = dObj.toLocaleDateString('en-GB', {
      weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
    });

    // Weekly workout stats (Mon-Sun containing selectedDate)
    const week = getWeekRange(sel);
    const weekDates = [];
    for (let i = 0; i < 7; i++) weekDates.push(addDays(week.start, i));
    const dayLetters = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

    let weekWorkoutCount = 0;
    let weekMinutes = 0;
    let weekVolumeKg = 0;
    const trainedDaySet = new Set();

    state.workouts.forEach((w) => {
      if (w.date >= week.start && w.date <= week.end) {
        const hasActivity = (w.exercises || []).length > 0 && w.workoutType !== 'Rest';
        if (hasActivity) {
          weekWorkoutCount++;
          trainedDaySet.add(w.date);
        }
        (w.exercises || []).forEach((ex) => {
          (ex.sets || []).forEach((s) => {
            if (ex.mode === 'cardio') {
              weekMinutes += Number(s.minutes) || 0;
            } else if (ex.mode === 'strength' && s.done) {
              weekVolumeKg += (Number(s.weight) || 0) * (Number(s.reps) || 0);
            }
          });
        });
      }
    });

    const weeklyGoal = 4;
    $('home-hero-status-text').textContent = `${weekWorkoutCount} of ${weeklyGoal} workouts`;

    // 1. Nutrition Card Data (real dietEntries for selectedDate)
    const dayDiet = state.dietEntries.filter((e) => e.date === sel);
    const nutr = dayDiet.reduce((acc, e) => {
      acc.kcal += Number(e.kcal) || 0;
      acc.p += Number(e.p) || 0;
      acc.c += Number(e.c) || 0;
      acc.f += Number(e.f) || 0;
      return acc;
    }, { kcal: 0, p: 0, c: 0, f: 0 });

    const calTarget = state.settings.calorieTarget;
    const eaten = Math.round(nutr.kcal);
    const ringPct = calTarget ? Math.min(1, eaten / calTarget) : (eaten > 0 ? 0.65 : 0);
    const R = 44;
    const C = 2 * Math.PI * R;
    const dashOffset = round1(C * (1 - ringPct));
    const ringSubText = calTarget
      ? (calTarget - eaten >= 0 ? `${calTarget - eaten} left` : `${eaten - calTarget} over`)
      : 'kcal eaten';

    // 2. Program Card Data (real workout for selectedDate)
    const todayW = state.workouts.find((w) => w.date === sel);
    const progName = todayW
      ? (todayW.workoutType === 'Custom' && todayW.customType ? todayW.customType : todayW.workoutType)
      : 'No workout set';
    const exCount = todayW ? (todayW.exercises || []).length : 0;
    const setCount = todayW ? (todayW.exercises || []).reduce((s, ex) => s + (ex.sets || []).length, 0) : 0;
    const progMeta = exCount > 0
      ? `${exCount} ${exCount === 1 ? 'exercise' : 'exercises'} &middot; ${setCount} ${setCount === 1 ? 'set' : 'sets'}`
      : 'Tap Start to log training';

    // 3. This Week Card Dots
    const dotsHtml = weekDates.map((dt, idx) => `
      <div class="week-day-col">
        <span class="week-day-lbl">${dayLetters[idx]}</span>
        <span class="week-day-dot ${trainedDaySet.has(dt) ? 'done' : ''}"></span>
      </div>`).join('');

    // 4. Weight Card Data (real weightEntries + 30-day change + thin sparkline)
    const ascW = getSortedWeightsAsc();
    const latestW = ascW.length ? ascW[ascW.length - 1] : null;
    const cutoff30 = addDays(sel, -30);
    const recent30 = ascW.filter((w) => w.date >= cutoff30 && w.date <= sel);
    let weightDeltaText = 'Tap to log weight';
    if (recent30.length >= 2) {
      const diff30 = round1(recent30[recent30.length - 1].weight - recent30[0].weight);
      weightDeltaText = `${diff30 > 0 ? '+' : ''}${diff30} kg in 30d`;
    } else if (ascW.length >= 2) {
      const diffAll = round1(ascW[ascW.length - 1].weight - ascW[0].weight);
      weightDeltaText = `${diffAll > 0 ? '+' : ''}${diffAll} kg overall`;
    } else if (latestW) {
      weightDeltaText = `Logged ${latestW.date}`;
    }

    let sparkHtml = '<div class="muted small mt-12">Log 2+ weigh-ins for trend</div>';
    if (ascW.length >= 2) {
      const pts = ascW.slice(-14);
      const vals = pts.map((x) => Number(x.weight));
      const minV = Math.min(...vals);
      const maxV = Math.max(...vals);
      const pad = Math.max(0.4, (maxV - minV) * 0.25);
      const lo = minV - pad;
      const hi = maxV + pad;
      const coords = pts.map((pt, i) => {
        const x = 6 + (i / (pts.length - 1)) * 148;
        const y = 50 - ((Number(pt.weight) - lo) / (hi - lo)) * 42;
        return `${round1(x)},${round1(y)}`;
      }).join(' ');
      sparkHtml = `
        <svg class="sparkline-svg" viewBox="0 0 160 56" preserveAspectRatio="none" aria-hidden="true">
          <polyline fill="none" stroke="var(--graph-line)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${coords}" />
        </svg>`;
    }

    $('home-bento-grid').innerHTML = `
      <!-- 1. Nutrition Card -->
      <div class="bento-card" data-home-go="diet" role="button" tabindex="0">
        <div class="bento-label">Nutrition</div>
        <div class="ring-wrap">
          <svg class="ring-svg" viewBox="0 0 108 108" aria-hidden="true">
            <defs>
              <linearGradient id="nutr-ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#4DA3FF"/>
                <stop offset="50%" stop-color="#FF9F43"/>
                <stop offset="100%" stop-color="#FF6B9D"/>
              </linearGradient>
            </defs>
            <circle cx="54" cy="54" r="${R}" fill="none" stroke="var(--track)" stroke-width="8" />
            <circle cx="54" cy="54" r="${R}" fill="none" stroke="url(#nutr-ring-grad)" stroke-width="8" stroke-linecap="round"
              stroke-dasharray="${round1(C)}" stroke-dashoffset="${dashOffset}" />
          </svg>
          <div class="ring-center">
            <div class="ring-kcal">${eaten}</div>
            <div class="ring-sub">${esc(ringSubText)}</div>
          </div>
        </div>
        <div class="macro-mini-list">
          <div class="macro-mini-row">
            <span class="macro-dot-name"><span class="macro-dot p"></span>Protein</span>
            <strong>${round1(nutr.p)}g</strong>
          </div>
          <div class="macro-mini-row">
            <span class="macro-dot-name"><span class="macro-dot c"></span>Carbs</span>
            <strong>${round1(nutr.c)}g</strong>
          </div>
          <div class="macro-mini-row">
            <span class="macro-dot-name"><span class="macro-dot f"></span>Fat</span>
            <strong>${round1(nutr.f)}g</strong>
          </div>
        </div>
      </div>

      <!-- 2. Program Card -->
      <div class="bento-card" data-home-go="exercise" role="button" tabindex="0">
        <div>
          <div class="bento-label">Today in your program</div>
          <div class="program-title">${esc(progName)}</div>
          <div class="program-meta">${progMeta}</div>
        </div>
        <button type="button" class="btn-pill-start" data-home-go="exercise"><svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"></polygon></svg><span>Start</span></button>
      </div>

      <!-- 3. This Week Card -->
      <div class="bento-card" data-home-go="exercise" role="button" tabindex="0">
        <div>
          <div class="bento-label">This week</div>
          <div class="week-count-big">${weekWorkoutCount} ${weekWorkoutCount === 1 ? 'workout' : 'workouts'}</div>
          <div class="week-dots-row">${dotsHtml}</div>
        </div>
        <div class="week-stats-foot">
          <div class="week-stat-line"><span class="muted">Time</span><strong>${Math.round(weekMinutes)} min</strong></div>
          <div class="week-stat-line"><span class="muted">Lifted</span><strong>${Math.round(weekVolumeKg).toLocaleString('en-US')} kg</strong></div>
        </div>
      </div>

      <!-- 4. Weight Card -->
      <div class="bento-card" data-home-go="profile" role="button" tabindex="0">
        <div>
          <div class="bento-label">Weight</div>
          ${latestW
            ? `<div class="weight-big">${round1(latestW.weight)} kg</div>
               <div class="weight-delta-sub">${esc(weightDeltaText)}</div>`
            : `<div class="muted small mt-12">No weight logged yet</div>`}
        </div>
        ${latestW ? sparkHtml : ''}
      </div>`;

    // Compact Expenses strip below Bento Grid
    const todayExp = state.expenses.filter((e) => e.date === sel).reduce((s, e) => s + (Number(e.amount) || 0), 0);
    const ym = sel.slice(0, 7);
    const monthExp = state.expenses.filter((e) => e.date.startsWith(ym)).reduce((s, e) => s + (Number(e.amount) || 0), 0);
    $('home-expense-strip').innerHTML = `
      <div>
        <div class="bento-label">Expenses</div>
        <div style="font-size:16px;font-weight:700;margin-top:2px;font-variant-numeric:tabular-nums;">${formatRs(todayExp)} today</div>
      </div>
      <div style="text-align:right;">
        <div class="muted small">${formatMonthLabel(ym)}</div>
        <div style="font-size:13.5px;font-weight:600;font-variant-numeric:tabular-nums;">${formatRs(monthExp)}</div>
      </div>`;
  }

  // ==================== TAB 1: DIET & SMART QUICK LOG ====================
  function getAllFoods() {
    return [...state.customFoods, ...BUILTIN_FOODS];
  }

  function calcNutrition(food, edibleGrams) {
    const g = Math.max(0, Number(edibleGrams) || 0);
    const factor = g / 100;
    return {
      grams: round1(g),
      kcal: Math.round(food.kcal * factor),
      p: round1(food.p * factor),
      c: round1(food.c * factor),
      f: round1(food.f * factor),
      fib: round1((food.fib || 0) * factor)
    };
  }

  function parseSmartFoodInput(rawText) {
    const text = (rawText || '').trim().toLowerCase();
    if (!text) return null;

    // Match optional leading quantity + unit: e.g. "4 eggs", "150g chicken", "1.5 roti", "200 ml milk"
    const m = text.match(/^(\d+(?:\.\d+)?)\s*(g|gm|gms|grams|ml|kg|pcs|pc|pieces|piece|cup|cups|scoop|scoops|slice|slices)?\s*(.*)$/i);
    let qty = null;
    let unit = '';
    let query = text;

    if (m && m[3].trim()) {
      qty = parseFloat(m[1]);
      unit = (m[2] || '').toLowerCase();
      query = m[3].trim();
    }

    const foods = getAllFoods();
    let best = null;
    let bestScore = -1;

    for (const f of foods) {
      const nameL = f.name.toLowerCase();
      const aliases = (f.aliases || []).map((a) => a.toLowerCase());
      let score = -1;

      if (aliases.includes(query) || nameL === query) {
        score = 100;
      } else if (aliases.some((a) => a.startsWith(query)) || nameL.startsWith(query)) {
        score = 80;
      } else if (nameL.includes(query) || aliases.some((a) => a.includes(query))) {
        score = 60;
      } else if (query.split(/\s+/).every((tok) => nameL.includes(tok) || aliases.some((a) => a.includes(tok)))) {
        score = 45;
      }

      if (score > bestScore) {
        bestScore = score;
        best = f;
      }
    }

    if (!best) return null;

    let grams = best.serving;
    let qtyMethod = 'grams';
    let piecesCount = 1;
    let label = `${best.serving}g ${best.name}`;

    if (qty !== null && qty > 0) {
      if (unit === 'kg') {
        grams = round1(qty * 1000);
        label = `${grams}g ${best.name}`;
      } else if (['g', 'gm', 'gms', 'grams', 'ml'].includes(unit)) {
        grams = round1(qty);
        label = `${grams}g ${best.name}`;
      } else if (['pcs', 'pc', 'pieces', 'piece', 'cup', 'cups', 'scoop', 'scoops', 'slice', 'slices'].includes(unit) || best.byPiece || qty <= 12) {
        qtyMethod = 'pieces';
        piecesCount = qty;
        grams = round1(qty * (best.pieceG || best.serving));
        label = `${qty} × ${best.name} (${grams}g)`;
      } else {
        grams = round1(qty);
        label = `${grams}g ${best.name}`;
      }
    }

    return {
      food: best,
      grams,
      qtyMethod,
      piecesCount,
      calc: calcNutrition(best, grams),
      label
    };
  }

  function updateSmartFoodPreview() {
    const val = $('smart-food-input').value;
    const preview = $('smart-food-preview');
    const parsed = parseSmartFoodInput(val);
    if (!val.trim()) {
      preview.classList.add('hidden');
      return;
    }
    preview.classList.remove('hidden');
    if (!parsed) {
      preview.innerHTML = '<span>No built-in match — press Log to search or add custom</span>';
      return;
    }
    preview.innerHTML = `
      <span>${esc(parsed.label)}</span>
      <span>${parsed.calc.kcal} kcal &middot; ${parsed.calc.p}g P</span>`;
  }

  async function submitSmartFood() {
    const raw = $('smart-food-input').value.trim();
    const meal = $('smart-meal-select').value;
    if (!raw) {
      openFoodModal(meal);
      return;
    }
    const parsed = parseSmartFoodInput(raw);
    if (!parsed) {
      openFoodModal(meal);
      $('food-search-input').value = raw;
      renderFoodPickerList();
      return;
    }
    const { food, calc, qtyMethod, piecesCount } = parsed;
    const entry = {
      id: uid('diet'),
      date: state.selectedDate,
      time: nowTimeStr(),
      meal,
      foodId: food.id,
      foodName: food.name,
      qtyMethod,
      grams: calc.grams,
      piecesCount,
      pieceG: food.pieceG || food.serving,
      state: 'As listed',
      note: '',
      kcal: calc.kcal,
      p: calc.p,
      c: calc.c,
      f: calc.f,
      fib: calc.fib,
      per100: { kcal: food.kcal, p: food.p, c: food.c, f: food.f, fib: food.fib || 0 },
      createdAt: Date.now(),
      isSample: false
    };
    await idbPut('dietEntries', entry);
    state.dietEntries.push(entry);
    $('smart-food-input').value = '';
    $('smart-food-preview').classList.add('hidden');
    renderDietTab();
    showToast(`Logged ${parsed.label} to ${meal}`, async () => {
      await idbDelete('dietEntries', entry.id);
      state.dietEntries = state.dietEntries.filter((x) => x.id !== entry.id);
      renderDietTab();
    });
  }

  function renderDietTab() {
    const dayEntries = state.dietEntries
      .filter((e) => e.date === state.selectedDate)
      .sort((a, b) => (a.time || '').localeCompare(b.time || ''));
    const dayWater = state.waterEntries.filter((w) => w.date === state.selectedDate);
    const yesterday = addDays(state.selectedDate, -1);

    const totals = dayEntries.reduce((acc, e) => {
      acc.kcal += Number(e.kcal) || 0;
      acc.p += Number(e.p) || 0;
      acc.c += Number(e.c) || 0;
      acc.f += Number(e.f) || 0;
      acc.fib += Number(e.fib) || 0;
      return acc;
    }, { kcal: 0, p: 0, c: 0, f: 0, fib: 0 });
    const totalWater = dayWater.reduce((s, w) => s + (Number(w.ml) || 0), 0);

    const calTarget = state.settings.calorieTarget;
    const protTarget = state.settings.proteinTarget;
    let progressHtml = '';
    if (calTarget) {
      const rem = Math.round(calTarget - totals.kcal);
      const pct = Math.min(100, Math.round((totals.kcal / calTarget) * 100));
      progressHtml += `
        <div class="progress-block">
          <div class="progress-head">
            <span>Calories: ${Math.round(totals.kcal)} / ${calTarget} kcal</span>
            <span>${rem >= 0 ? `${rem} left` : `${Math.abs(rem)} over`}</span>
          </div>
          <div class="progress-track"><div class="progress-fill ${rem < 0 ? 'over' : ''}" style="width:${pct}%"></div></div>
        </div>`;
    }
    if (protTarget) {
      const remP = round1(protTarget - totals.p);
      const pctP = Math.min(100, Math.round((totals.p / protTarget) * 100));
      progressHtml += `
        <div class="progress-block">
          <div class="progress-head">
            <span>Protein: ${round1(totals.p)} / ${protTarget} g</span>
            <span>${remP >= 0 ? `${remP} g left` : `${Math.abs(remP)} g over`}</span>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${pctP}%"></div></div>
        </div>`;
    }

    $('diet-totals-card').innerHTML = `
      <div class="card-header-row">
        <h2>Daily Totals</h2>
        <span class="pill">${Math.round(totals.kcal)} kcal</span>
      </div>
      ${progressHtml}
      <div class="metric-grid">
        <div class="metric-box"><div class="metric-val">${Math.round(totals.kcal)}</div><div class="metric-lbl">Calories</div></div>
        <div class="metric-box"><div class="metric-val">${round1(totals.p)} g</div><div class="metric-lbl">Protein</div></div>
        <div class="metric-box"><div class="metric-val">${round1(totals.c)} g</div><div class="metric-lbl">Carbs</div></div>
        <div class="metric-box"><div class="metric-val">${round1(totals.f)} g</div><div class="metric-lbl">Fat</div></div>
        <div class="metric-box"><div class="metric-val">${round1(totals.fib)} g</div><div class="metric-lbl">Fiber</div></div>
        <div class="metric-box"><div class="metric-val">${totalWater} ml</div><div class="metric-lbl">Water</div></div>
      </div>`;

    const quickFoods = BUILTIN_FOODS.filter((f) => f.quick);
    $('quick-snacks-bar').innerHTML = quickFoods.map((f) => `
      <button type="button" class="chip" data-quick-food="${esc(f.id)}">+ ${esc(f.name.split(' ')[0])} (${Math.round(f.kcal * f.serving / 100)} kcal)</button>
    `).join('');

    const mealsHtml = MEALS.map((meal) => {
      const items = dayEntries.filter((e) => e.meal === meal);
      const yItems = state.dietEntries.filter((e) => e.date === yesterday && e.meal === meal);
      const mKcal = items.reduce((s, e) => s + (Number(e.kcal) || 0), 0);
      const mProt = round1(items.reduce((s, e) => s + (Number(e.p) || 0), 0));
      const rows = items.length ? items.map((e) => `
        <div class="entry-row" data-edit-diet="${esc(e.id)}" role="button" tabindex="0">
          <div class="entry-main">
            <div class="entry-title">
              <span>${esc(e.foodName)}</span>
              ${e.qtyMethod === 'pieces' && e.piecesCount ? `<span class="pill pill-muted">${e.piecesCount} pc</span>` : ''}
              ${e.state && e.state !== 'As listed' ? `<span class="pill pill-muted">${esc(e.state)}</span>` : ''}
              ${e.isSample ? '<span class="pill pill-sample">Sample</span>' : ''}
            </div>
            <div class="entry-meta">
              ${esc(e.time || '')} &bull; ${round1(e.grams)} g edible${e.note ? ` &bull; ${esc(e.note)}` : ''}
            </div>
          </div>
          <div class="entry-right">
            <div class="entry-kcal">${Math.round(e.kcal)} kcal</div>
            <div class="entry-meta">${round1(e.p)} g protein</div>
          </div>
        </div>
      `).join('') : '<div class="empty-state">No entries yet</div>';

      return `
        <div class="card meal-card">
          <div class="card-header-row">
            <div>
              <h2>${meal}</h2>
              <div class="muted small">${Math.round(mKcal)} kcal &bull; ${mProt} g protein</div>
            </div>
            <div class="inline-actions">
              ${yItems.length ? `<button type="button" class="btn btn-outline btn-sm" data-repeat-inline="${meal}">Same as Yesterday</button>` : ''}
              <button type="button" class="btn btn-soft btn-sm" data-add-meal="${meal}">+ Add</button>
            </div>
          </div>
          <div class="mt-8">${rows}</div>
        </div>`;
    }).join('');
    $('diet-meals-container').innerHTML = mealsHtml;

    const waterGoal = state.settings.waterGoal;
    let waterBar = '';
    if (waterGoal) {
      const wpct = Math.min(100, Math.round((totalWater / waterGoal) * 100));
      const wrem = Math.max(0, waterGoal - totalWater);
      waterBar = `
        <div class="progress-block">
          <div class="progress-head">
            <span>${totalWater} / ${waterGoal} ml</span>
            <span>${wrem > 0 ? `${wrem} ml left` : 'Goal reached'}</span>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${wpct}%"></div></div>
        </div>`;
    }
    $('water-card').innerHTML = `
      <div class="card-header-row">
        <h2>Water</h2>
        <span class="pill">${totalWater} ml</span>
      </div>
      ${waterBar}
      <div class="water-controls">
        <button type="button" class="btn btn-soft btn-sm" data-add-water="250">+250 ml</button>
        <button type="button" class="btn btn-soft btn-sm" data-add-water="500">+500 ml</button>
        <button type="button" class="btn btn-outline btn-sm" id="btn-undo-water" ${dayWater.length ? '' : 'disabled'}>Undo Last</button>
      </div>
      <div class="water-custom-row">
        <input id="water-custom-input" class="input" type="number" inputmode="numeric" min="1" placeholder="Custom ml (e.g. 300)">
        <button type="button" class="btn btn-primary" id="btn-add-custom-water">Add</button>
      </div>`;

    const proteinByMeal = MEALS.map((m) => {
      const p = round1(dayEntries.filter((e) => e.meal === m).reduce((s, e) => s + (Number(e.p) || 0), 0));
      return `${m}: ${p}g`;
    }).join(' &bull; ');
    const snackKcal = Math.round(dayEntries.filter((e) => e.meal === 'Snacks').reduce((s, e) => s + (Number(e.kcal) || 0), 0));

    $('diet-summary-card').innerHTML = `
      <h2>Daily Summary</h2>
      <div class="stack-sm mt-8 small">
        <div><strong>Total Intake:</strong> ${Math.round(totals.kcal)} kcal (${round1(totals.p)}g P, ${round1(totals.c)}g C, ${round1(totals.f)}g F, ${round1(totals.fib)}g Fiber)</div>
        <div><strong>Protein per Meal:</strong> ${proteinByMeal}</div>
        <div><strong>Snack Calories:</strong> ${snackKcal} kcal</div>
        <div><strong>Water:</strong> ${totalWater} ml</div>
      </div>`;
  }

  function openFoodModal(meal = 'Breakfast', existingEntry = null) {
    state.foodModal.editingId = existingEntry ? existingEntry.id : null;
    state.foodModal.listTab = 'all';
    $('food-modal-title').textContent = existingEntry ? 'Edit Food Entry' : 'Add Food';
    $('food-meal-select').value = existingEntry ? existingEntry.meal : meal;
    $('entry-meal-select').value = existingEntry ? existingEntry.meal : meal;
    $('food-search-input').value = '';

    document.querySelectorAll('#food-list-tabs .subtab').forEach((b) => {
      b.classList.toggle('active', b.dataset.foodTab === 'all');
    });

    if (existingEntry) {
      const matched = getAllFoods().find((f) => f.id === existingEntry.foodId) || {
        id: existingEntry.foodId || uid('food'),
        name: existingEntry.foodName,
        kcal: existingEntry.per100 ? existingEntry.per100.kcal : (existingEntry.grams > 0 ? (existingEntry.kcal / existingEntry.grams) * 100 : 0),
        p: existingEntry.per100 ? existingEntry.per100.p : (existingEntry.grams > 0 ? (existingEntry.p / existingEntry.grams) * 100 : 0),
        c: existingEntry.per100 ? existingEntry.per100.c : (existingEntry.grams > 0 ? (existingEntry.c / existingEntry.grams) * 100 : 0),
        f: existingEntry.per100 ? existingEntry.per100.f : (existingEntry.grams > 0 ? (existingEntry.f / existingEntry.grams) * 100 : 0),
        fib: existingEntry.per100 ? existingEntry.per100.fib : (existingEntry.grams > 0 ? (existingEntry.fib / existingEntry.grams) * 100 : 0),
        serving: existingEntry.grams || 100,
        pieceG: existingEntry.pieceG || existingEntry.grams || 100,
        yieldPct: existingEntry.yieldPct || 100,
        hasState: true
      };
      selectFoodForDetail(matched, existingEntry);
    } else {
      $('food-picker-view').classList.remove('hidden');
      $('food-detail-view').classList.add('hidden');
      renderFoodPickerList();
    }
    $('modal-food').classList.remove('hidden');
  }

  function renderFoodPickerList() {
    const q = $('food-search-input').value.trim().toLowerCase();
    const tab = state.foodModal.listTab;
    const allFoods = getAllFoods();
    let list = [];

    if (tab === 'all') {
      list = allFoods;
    } else if (tab === 'custom') {
      list = state.customFoods;
    } else if (tab === 'recent') {
      const seen = new Set();
      const sorted = [...state.dietEntries].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      for (const e of sorted) {
        if (!seen.has(e.foodId)) {
          seen.add(e.foodId);
          const f = allFoods.find((x) => x.id === e.foodId);
          if (f) list.push(f);
        }
      }
    } else if (tab === 'frequent') {
      const counts = {};
      state.dietEntries.forEach((e) => { counts[e.foodId] = (counts[e.foodId] || 0) + 1; });
      list = Object.entries(counts)
        .sort((a, b) => b[1] - a[1])
        .map(([fid]) => allFoods.find((x) => x.id === fid))
        .filter(Boolean);
    }

    if (q) {
      list = list.filter((f) => f.name.toLowerCase().includes(q) || (f.aliases || []).some((a) => a.includes(q)));
    }

    if (!list.length) {
      $('food-search-results').innerHTML = '<div class="empty-state">No matching foods found. Use "+ Custom Food" to add one.</div>';
      return;
    }

    $('food-search-results').innerHTML = list.map((f) => `
      <button type="button" class="picker-item" data-pick-food="${esc(f.id)}">
        <div>
          <strong>${esc(f.name)}</strong>
          <div class="muted small">${f.kcal} kcal &bull; ${f.p}g P per 100g${f.yieldPct < 100 ? ` &bull; ${f.yieldPct}% edible` : ''}</div>
        </div>
        <span class="pill">${f.serving}g</span>
      </button>
    `).join('');
  }

  function selectFoodForDetail(food, existingEntry = null) {
    state.foodModal.selectedFood = food;
    $('food-picker-view').classList.add('hidden');
    $('food-detail-view').classList.remove('hidden');

    $('selected-food-name').textContent = food.name;
    $('selected-food-per100').textContent = `Per 100g: ${food.kcal} kcal, ${food.p}g P, ${food.c}g C, ${food.f}g F, ${food.fib || 0}g Fiber`;

    $('entry-meal-select').value = existingEntry ? existingEntry.meal : $('food-meal-select').value;
    $('entry-time-input').value = existingEntry ? (existingEntry.time || nowTimeStr()) : nowTimeStr();
    $('entry-state-select').value = existingEntry ? (existingEntry.state || 'As listed') : 'As listed';
    $('entry-note-input').value = existingEntry ? (existingEntry.note || '') : '';
    $('raw-cooked-wrap').classList.toggle('hidden', !food.hasState && !existingEntry);

    const method = existingEntry ? (existingEntry.qtyMethod || 'grams') : (food.byPiece ? 'pieces' : 'grams');
    setQtyMethod(method);

    $('qty-grams-input').value = existingEntry ? existingEntry.grams : food.serving;
    $('qty-pieces-count').value = existingEntry && existingEntry.piecesCount ? existingEntry.piecesCount : 1;
    $('qty-pieces-grams').value = existingEntry && existingEntry.pieceG ? existingEntry.pieceG : (food.pieceG || food.serving);
    $('qty-whole-grams').value = existingEntry && existingEntry.wholeGrams ? existingEntry.wholeGrams : Math.round((food.serving / ((food.yieldPct || 100) / 100)));
    $('qty-yield-pct').value = existingEntry && existingEntry.yieldPct ? existingEntry.yieldPct : (food.yieldPct || 100);
    $('qty-edible-override').value = existingEntry && existingEntry.edibleOverride != null ? existingEntry.edibleOverride : '';

    $('food-edit-actions').classList.toggle('hidden', !existingEntry);
    updateFoodCalcPreview();
  }

  function setQtyMethod(method) {
    state.foodModal.qtyMethod = method;
    document.querySelectorAll('#qty-method-toggle .seg-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.qtyMethod === method);
    });
    $('qty-panel-grams').classList.toggle('hidden', method !== 'grams');
    $('qty-panel-pieces').classList.toggle('hidden', method !== 'pieces');
    $('qty-panel-peel').classList.toggle('hidden', method !== 'peel');
    updateFoodCalcPreview();
  }

  function getCurrentEdibleGrams() {
    const method = state.foodModal.qtyMethod;
    if (method === 'grams') {
      return Math.max(0, Number($('qty-grams-input').value) || 0);
    }
    if (method === 'pieces') {
      const count = Math.max(0, Number($('qty-pieces-count').value) || 0);
      const perPiece = Math.max(0, Number($('qty-pieces-grams').value) || 0);
      return round1(count * perPiece);
    }
    const whole = Math.max(0, Number($('qty-whole-grams').value) || 0);
    const yieldPct = Math.min(100, Math.max(1, Number($('qty-yield-pct').value) || 100));
    const computed = Math.round(whole * (yieldPct / 100));
    const overrideRaw = $('qty-edible-override').value;
    const override = overrideRaw !== '' ? Math.max(0, Number(overrideRaw) || 0) : null;
    $('peel-formula-box').textContent = `${whole} g whole × ${yieldPct}% edible yield = ${computed} g edible${override !== null ? ` (overridden to ${override} g)` : ''}`;
    return override !== null ? override : computed;
  }

  function updateFoodCalcPreview() {
    const food = state.foodModal.selectedFood;
    if (!food) return;
    const grams = getCurrentEdibleGrams();
    const calc = calcNutrition(food, grams);
    $('food-calc-preview').innerHTML = `
      <div><strong>Calculation Preview:</strong> ${calc.grams} g edible &divide; 100 &times; per-100g values</div>
      <div class="mt-8">
        <strong>${calc.kcal} kcal</strong> &bull;
        Protein: <strong>${calc.p}g</strong> &bull;
        Carbs: ${calc.c}g &bull;
        Fat: ${calc.f}g &bull;
        Fiber: ${calc.fib}g
      </div>`;
  }

  async function saveFoodEntry() {
    const food = state.foodModal.selectedFood;
    if (!food) return;
    const grams = getCurrentEdibleGrams();
    if (grams <= 0) {
      showToast('Please enter a quantity greater than 0.');
      return;
    }
    const calc = calcNutrition(food, grams);
    const existing = state.foodModal.editingId
      ? state.dietEntries.find((e) => e.id === state.foodModal.editingId)
      : null;

    const overrideRaw = $('qty-edible-override').value;
    const entry = {
      id: existing ? existing.id : uid('diet'),
      date: existing ? existing.date : state.selectedDate,
      time: $('entry-time-input').value || nowTimeStr(),
      meal: $('entry-meal-select').value,
      foodId: food.id,
      foodName: food.name,
      qtyMethod: state.foodModal.qtyMethod,
      grams: calc.grams,
      piecesCount: Number($('qty-pieces-count').value) || 1,
      pieceG: Number($('qty-pieces-grams').value) || food.pieceG || food.serving,
      wholeGrams: Number($('qty-whole-grams').value) || 0,
      yieldPct: Number($('qty-yield-pct').value) || food.yieldPct || 100,
      edibleOverride: overrideRaw !== '' ? Number(overrideRaw) : null,
      state: $('entry-state-select').value,
      note: $('entry-note-input').value.trim(),
      kcal: calc.kcal,
      p: calc.p,
      c: calc.c,
      f: calc.f,
      fib: calc.fib,
      per100: { kcal: food.kcal, p: food.p, c: food.c, f: food.f, fib: food.fib || 0 },
      createdAt: existing ? existing.createdAt : Date.now(),
      isSample: existing ? !!existing.isSample : false
    };

    await idbPut('dietEntries', entry);
    if (existing) {
      state.dietEntries = state.dietEntries.map((x) => (x.id === entry.id ? entry : x));
    } else {
      state.dietEntries.push(entry);
    }
    $('modal-food').classList.add('hidden');
    renderDietTab();
    showToast(existing ? 'Food entry updated' : `Added ${food.name}`);
  }

  async function quickAddSnack(foodId) {
    const food = BUILTIN_FOODS.find((f) => f.id === foodId);
    if (!food) return;
    const calc = calcNutrition(food, food.serving);
    const entry = {
      id: uid('diet'),
      date: state.selectedDate,
      time: nowTimeStr(),
      meal: 'Snacks',
      foodId: food.id,
      foodName: food.name,
      qtyMethod: food.byPiece ? 'pieces' : 'grams',
      piecesCount: 1,
      pieceG: food.pieceG || food.serving,
      grams: calc.grams,
      state: 'As listed',
      note: 'Quick add',
      kcal: calc.kcal,
      p: calc.p,
      c: calc.c,
      f: calc.f,
      fib: calc.fib,
      per100: { kcal: food.kcal, p: food.p, c: food.c, f: food.f, fib: food.fib || 0 },
      createdAt: Date.now(),
      isSample: false
    };
    await idbPut('dietEntries', entry);
    state.dietEntries.push(entry);
    renderDietTab();
    showToast(`Added ${food.name} to Snacks`, async () => {
      await idbDelete('dietEntries', entry.id);
      state.dietEntries = state.dietEntries.filter((x) => x.id !== entry.id);
      renderDietTab();
    });
  }

  async function deleteDietEntry(id) {
    const entry = state.dietEntries.find((e) => e.id === id);
    if (!entry) return;
    await idbDelete('dietEntries', id);
    state.dietEntries = state.dietEntries.filter((e) => e.id !== id);
    $('modal-food').classList.add('hidden');
    renderDietTab();
    showToast(`Deleted ${entry.foodName}`, async () => {
      await idbPut('dietEntries', entry);
      state.dietEntries.push(entry);
      renderDietTab();
    });
  }

  async function copyDietEntryToToday(id) {
    const entry = state.dietEntries.find((e) => e.id === id);
    if (!entry) return;
    const copy = {
      ...entry,
      id: uid('diet'),
      date: localDateStr(),
      time: nowTimeStr(),
      createdAt: Date.now(),
      isSample: false
    };
    await idbPut('dietEntries', copy);
    state.dietEntries.push(copy);
    $('modal-food').classList.add('hidden');
    renderDietTab();
    showToast(`Copied ${entry.foodName} to Today`);
  }

  function openRepeatYesterdayModal() {
    const yest = addDays(state.selectedDate, -1);
    const yEntries = state.dietEntries.filter((e) => e.date === yest);
    const body = $('repeat-meal-body');
    if (!yEntries.length) {
      body.innerHTML = `<div class="empty-state">No food entries logged on ${esc(yest)}.</div>`;
    } else {
      body.innerHTML = MEALS.map((meal) => {
        const items = yEntries.filter((e) => e.meal === meal);
        if (!items.length) return '';
        const kcal = Math.round(items.reduce((s, e) => s + e.kcal, 0));
        return `
          <button type="button" class="btn btn-soft btn-full" data-repeat-meal="${meal}">
            Repeat ${meal} (${items.length} items, ${kcal} kcal)
          </button>`;
      }).join('');
    }
    $('modal-repeat-meal').classList.remove('hidden');
  }

  async function repeatYesterdayMeal(meal) {
    const yest = addDays(state.selectedDate, -1);
    const items = state.dietEntries.filter((e) => e.date === yest && e.meal === meal);
    const addedIds = [];
    for (const item of items) {
      const copy = {
        ...item,
        id: uid('diet'),
        date: state.selectedDate,
        time: nowTimeStr(),
        createdAt: Date.now(),
        isSample: false
      };
      await idbPut('dietEntries', copy);
      state.dietEntries.push(copy);
      addedIds.push(copy.id);
    }
    $('modal-repeat-meal').classList.add('hidden');
    renderDietTab();
    showToast(`Repeated yesterday's ${meal}`, async () => {
      for (const id of addedIds) await idbDelete('dietEntries', id);
      state.dietEntries = state.dietEntries.filter((x) => !addedIds.includes(x.id));
      renderDietTab();
    });
  }

  async function addWater(ml) {
    const amount = Math.round(Number(ml) || 0);
    if (amount <= 0) return;
    const entry = {
      id: uid('water'),
      date: state.selectedDate,
      ml: amount,
      createdAt: Date.now(),
      isSample: false
    };
    await idbPut('waterEntries', entry);
    state.waterEntries.push(entry);
    renderDietTab();
    showToast(`+${amount} ml water`);
  }

  async function undoLastWater() {
    const dayWater = state.waterEntries
      .filter((w) => w.date === state.selectedDate)
      .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    if (!dayWater.length) return;
    const last = dayWater[0];
    await idbDelete('waterEntries', last.id);
    state.waterEntries = state.waterEntries.filter((w) => w.id !== last.id);
    renderDietTab();
    showToast(`Removed ${last.ml} ml water`);
  }

  // ==================== TAB 2: EXERCISE ====================
  function getOrCreateWorkout(dateStr) {
    let w = state.workouts.find((x) => x.date === dateStr);
    if (!w) {
      w = {
        date: dateStr,
        workoutType: 'Push',
        customType: '',
        note: '',
        exercises: [],
        isSample: false
      };
    }
    return w;
  }

  async function saveWorkout(workout) {
    await idbPut('workouts', workout);
    const idx = state.workouts.findIndex((x) => x.date === workout.date);
    if (idx >= 0) state.workouts[idx] = workout;
    else state.workouts.push(workout);
  }

  function findLastTimeExercise(exName, beforeDate) {
    const key = exName.trim().toLowerCase();
    const prior = state.workouts
      .filter((w) => w.date < beforeDate)
      .sort((a, b) => b.date.localeCompare(a.date));

    for (const w of prior) {
      const match = (w.exercises || []).find(
        (ex) => ex.name.trim().toLowerCase() === key && (ex.sets || []).length > 0
      );
      if (match) {
        return { date: w.date, exercise: match };
      }
    }
    return null;
  }

  function getBestSet(ex) {
    if (!ex.sets || !ex.sets.length) return null;
    if (ex.mode === 'cardio') {
      return ex.sets.reduce((best, s) => ((Number(s.minutes) || 0) > (Number(best.minutes) || 0) ? s : best), ex.sets[0]);
    }
    if (ex.mode === 'bodyweight') {
      return ex.sets.reduce((best, s) => ((Number(s.reps) || 0) > (Number(best.reps) || 0) ? s : best), ex.sets[0]);
    }
    return ex.sets.reduce((best, s) => {
      const scoreA = (Number(s.weight) || 0) * 1000 + (Number(s.reps) || 0);
      const scoreB = (Number(best.weight) || 0) * 1000 + (Number(best.reps) || 0);
      return scoreA > scoreB ? s : best;
    }, ex.sets[0]);
  }

  function formatSetBrief(s, mode, unit) {
    if (mode === 'cardio') {
      const parts = [];
      if (s.minutes) parts.push(`${s.minutes} min`);
      if (s.distance) parts.push(`${s.distance} km`);
      if (s.steps) parts.push(`${s.steps} steps`);
      return parts.join(', ') || '0 min';
    }
    if (mode === 'bodyweight') {
      const u = unit === 'seconds' ? 'sec' : 'reps';
      return `${s.reps || 0} ${u}${s.weight ? ` (+${s.weight} kg)` : ''}`;
    }
    return `${s.weight || 0} kg × ${s.reps || 0}`;
  }

  function renderExerciseTab() {
    const workout = getOrCreateWorkout(state.selectedDate);
    $('workout-type-select').value = workout.workoutType || 'Push';
    $('custom-workout-type-wrap').classList.toggle('hidden', workout.workoutType !== 'Custom');
    $('custom-workout-type-input').value = workout.customType || '';
    $('workout-day-note').value = workout.note || '';

    const container = $('exercise-list-container');
    if (!workout.exercises.length) {
      container.innerHTML = `<div class="card empty-state">No exercises added for ${esc(formatDateDisplay(state.selectedDate))}. Tap "+ Add Exercise" or load a template.</div>`;
    } else {
      container.innerHTML = workout.exercises.map((ex, exIdx) => {
        const last = findLastTimeExercise(ex.name, state.selectedDate);
        let lastHtml = '';
        if (last) {
          const best = getBestSet(last.exercise);
          const allSetsText = last.exercise.sets.map((s) => formatSetBrief(s, last.exercise.mode, last.exercise.unit)).join(' | ');
          const allDone = last.exercise.sets.length > 0 && last.exercise.sets.every((s) => s.done);
          const sugKey = `${state.selectedDate}_${ex.id}`;
          let suggestionHtml = '';
          if (allDone && !state.dismissedSuggestions[sugKey] && ex.mode !== 'cardio') {
            const idea = ex.mode === 'strength'
              ? 'Optional: all sets done last time — try +1 rep or +2.5 kg.'
              : 'Optional: all sets done last time — try +1 rep or +5 sec.';
            suggestionHtml = `
              <div class="suggestion-box">
                <span>${idea}</span>
                <button type="button" class="btn btn-outline btn-sm" data-dismiss-sug="${esc(sugKey)}">Ignore</button>
              </div>`;
          }
          lastHtml = `
            <div class="last-time-box">
              <div><strong>Last Time (${esc(last.date)}):</strong> Best ${esc(formatSetBrief(best, last.exercise.mode, last.exercise.unit))}</div>
              <div class="muted mt-8">Sets: ${esc(allSetsText)}</div>
              ${suggestionHtml}
            </div>`;
        }

        let setsHtml = '';
        if (ex.mode === 'cardio') {
          setsHtml = `
            <div class="set-table">
              <div class="set-row set-row-header"><span>#</span><span>Min</span><span>km</span><span>Steps</span><span>Done</span><span></span></div>
              ${ex.sets.map((s, sIdx) => `
                <div class="set-row">
                  <span class="set-num">${sIdx + 1}</span>
                  <input class="input set-input" type="number" inputmode="decimal" min="0" step="any" value="${s.minutes ?? ''}" placeholder="0" data-ex="${exIdx}" data-set="${sIdx}" data-field="minutes">
                  <input class="input set-input" type="number" inputmode="decimal" min="0" step="any" value="${s.distance ?? ''}" placeholder="0" data-ex="${exIdx}" data-set="${sIdx}" data-field="distance">
                  <input class="input set-input" type="number" inputmode="numeric" min="0" step="1" value="${s.steps ?? ''}" placeholder="0" data-ex="${exIdx}" data-set="${sIdx}" data-field="steps">
                  <input class="set-check" type="checkbox" ${s.done ? 'checked' : ''} data-ex="${exIdx}" data-set="${sIdx}" data-field="done" aria-label="Done">
                  <button type="button" class="btn-del-mini" data-del-set="${exIdx}:${sIdx}" aria-label="Delete set">&times;</button>
                </div>
              `).join('')}
            </div>`;
        } else {
          const isBw = ex.mode === 'bodyweight';
          const repLabel = isBw && ex.unit === 'seconds' ? 'Sec' : 'Reps';
          const weightLabel = isBw ? '+kg' : 'kg';
          setsHtml = `
            ${isBw ? `
              <div class="segmented mt-8" style="max-width:220px;">
                <button type="button" class="seg-btn ${ex.unit !== 'seconds' ? 'active' : ''}" data-bw-unit="${exIdx}:reps">Reps</button>
                <button type="button" class="seg-btn ${ex.unit === 'seconds' ? 'active' : ''}" data-bw-unit="${exIdx}:seconds">Seconds</button>
              </div>` : ''}
            <div class="set-table">
              <div class="set-row set-row-header"><span>#</span><span>${weightLabel}</span><span>${repLabel}</span><span>Effort</span><span>Done</span><span></span></div>
              ${ex.sets.map((s, sIdx) => `
                <div class="set-row">
                  <span class="set-num">${sIdx + 1}</span>
                  <input class="input set-input" type="number" inputmode="decimal" min="0" step="0.5" value="${s.weight ?? ''}" placeholder="0" data-ex="${exIdx}" data-set="${sIdx}" data-field="weight">
                  <input class="input set-input" type="number" inputmode="numeric" min="0" step="1" value="${s.reps ?? ''}" placeholder="0" data-ex="${exIdx}" data-set="${sIdx}" data-field="reps">
                  <input class="input set-input" type="number" inputmode="numeric" min="1" max="10" step="1" value="${s.effort ?? ''}" placeholder="1-10" data-ex="${exIdx}" data-set="${sIdx}" data-field="effort">
                  <input class="set-check" type="checkbox" ${s.done ? 'checked' : ''} data-ex="${exIdx}" data-set="${sIdx}" data-field="done" aria-label="Done">
                  <button type="button" class="btn-del-mini" data-del-set="${exIdx}:${sIdx}" aria-label="Delete set">&times;</button>
                </div>
              `).join('')}
            </div>`;
        }

        return `
          <div class="card exercise-card ${ex.finished ? 'finished' : ''}">
            <div class="card-header-row">
              <div>
                <h2>${esc(ex.name)} ${ex.finished ? '<span class="pill">Done</span>' : ''} ${workout.isSample ? '<span class="pill pill-sample">Sample</span>' : ''}</h2>
              </div>
              <button type="button" class="btn btn-outline btn-sm" data-del-exercise="${exIdx}">Remove</button>
            </div>
            ${lastHtml}
            ${setsHtml}
            <div class="mt-8">
              <input class="input" type="text" value="${esc(ex.note || '')}" placeholder="Note (pain, form, machine setting...)" data-ex-note="${exIdx}">
            </div>
            <div class="action-row-wrap">
              <button type="button" class="btn btn-soft btn-sm" data-add-set="${exIdx}">+ Add Set</button>
              <button type="button" class="btn btn-soft btn-sm" data-copy-set="${exIdx}">Copy Prev Set</button>
              <button type="button" class="btn ${ex.finished ? 'btn-outline' : 'btn-primary'} btn-sm" data-finish-ex="${exIdx}">${ex.finished ? 'Reopen' : 'Finish Exercise'}</button>
            </div>
          </div>`;
      }).join('');
    }

    renderExerciseWeeklySummary();
  }

  function renderExerciseWeeklySummary() {
    const { start, end } = getWeekRange(state.selectedDate);
    const weekWorkouts = state.workouts.filter((w) => w.date >= start && w.date <= end);

    let sessions = 0;
    let totalSets = 0;
    let totalVolume = 0;
    let cardioMinutes = 0;

    weekWorkouts.forEach((w) => {
      const hasSets = (w.exercises || []).some((e) => (e.sets || []).length > 0);
      if (w.workoutType !== 'Rest' && hasSets) sessions++;
      (w.exercises || []).forEach((ex) => {
        (ex.sets || []).forEach((s) => {
          totalSets++;
          if (ex.mode === 'cardio') {
            cardioMinutes += Number(s.minutes) || 0;
          } else {
            totalVolume += (Number(s.weight) || 0) * (Number(s.reps) || 0);
          }
        });
      });
    });

    const prs = {};
    state.workouts.forEach((w) => {
      (w.exercises || []).forEach((ex) => {
        if (ex.mode !== 'strength') return;
        (ex.sets || []).forEach((s) => {
          const wt = Number(s.weight) || 0;
          const reps = Number(s.reps) || 0;
          if (wt <= 0 && reps <= 0) return;
          const cur = prs[ex.name];
          if (!cur || wt > cur.weight || (wt === cur.weight && reps > cur.reps)) {
            prs[ex.name] = { weight: wt, reps, date: w.date };
          }
        });
      });
    });

    const prList = Object.entries(prs).sort((a, b) => a[0].localeCompare(b[0]));
    const prHtml = prList.length
      ? prList.map(([name, pr]) => `<div class="entry-row"><strong>${esc(name)}</strong><span>${pr.weight} kg &times; ${pr.reps} <span class="muted small">(${esc(pr.date)})</span></span></div>`).join('')
      : '<div class="muted small mt-8">Log strength sets to track personal records.</div>';

    $('exercise-weekly-card').innerHTML = `
      <div class="card-header-row">
        <h2>Weekly Summary</h2>
        <span class="muted small">${esc(start)} to ${esc(end)}</span>
      </div>
      <div class="metric-grid" style="grid-template-columns:repeat(2,1fr);">
        <div class="metric-box"><div class="metric-val">${sessions}</div><div class="metric-lbl">Sessions This Week</div></div>
        <div class="metric-box"><div class="metric-val">${totalSets}</div><div class="metric-lbl">Total Sets</div></div>
        <div class="metric-box"><div class="metric-val">${Math.round(totalVolume).toLocaleString()} kg</div><div class="metric-lbl">Training Volume</div></div>
        <div class="metric-box"><div class="metric-val">${round1(cardioMinutes)} min</div><div class="metric-lbl">Cardio Minutes</div></div>
      </div>
      <div class="mt-12">
        <h3 class="section-sub">Personal Records (Best Weight)</h3>
        ${prHtml}
      </div>`;
  }

  function renderExercisePickerList() {
    const q = $('exercise-search-input').value.trim().toLowerCase();
    const list = BUILTIN_EXERCISES.filter((e) => !q || e.name.toLowerCase().includes(q));
    $('exercise-picker-list').innerHTML = list.map((e) => `
      <button type="button" class="picker-item" data-pick-exercise="${esc(e.name)}" data-pick-mode="${esc(e.mode)}" data-pick-unit="${esc(e.unit || 'reps')}">
        <strong>${esc(e.name)}</strong>
        <span class="pill pill-muted">${esc(e.mode)}</span>
      </button>
    `).join('') || '<div class="empty-state">No matches. Add it as a custom exercise below.</div>';
  }

  async function addExerciseToDay(name, mode, unit = 'reps') {
    const workout = getOrCreateWorkout(state.selectedDate);
    const defaultSet = mode === 'cardio'
      ? { minutes: 20, distance: '', steps: '', done: false }
      : { weight: '', reps: '', effort: '', done: false };
    workout.exercises.push({
      id: uid('ex'),
      name: name.trim(),
      mode,
      unit,
      note: '',
      finished: false,
      sets: [defaultSet]
    });
    await saveWorkout(workout);
    $('modal-exercise').classList.add('hidden');
    renderExerciseTab();
    showToast(`Added ${name}`);
  }

  // Rest Timer
  function updateTimerUI() {
    const sec = state.timer.remaining;
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    const display = $('timer-display');
    const status = $('timer-status');
    display.textContent = `${m}:${s}`;
    display.classList.toggle('finished', state.timer.finished);
    status.classList.toggle('done', state.timer.finished);

    if (state.timer.finished) {
      status.textContent = 'Rest Finished!';
    } else if (state.timer.running) {
      status.textContent = 'Running';
    } else if (sec > 0) {
      status.textContent = 'Paused';
    } else {
      status.textContent = 'Ready';
    }
    $('btn-timer-pause').textContent = state.timer.running ? 'Pause' : 'Resume';
  }

  function startRestTimer(seconds) {
    clearInterval(state.timer.intervalId);
    state.timer.remaining = seconds;
    state.timer.running = true;
    state.timer.finished = false;
    updateTimerUI();
    state.timer.intervalId = setInterval(() => {
      if (!state.timer.running) return;
      state.timer.remaining = Math.max(0, state.timer.remaining - 1);
      if (state.timer.remaining === 0) {
        clearInterval(state.timer.intervalId);
        state.timer.running = false;
        state.timer.finished = true;
        if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
        playTimerBeep();
        showToast('Rest timer finished!');
      }
      updateTimerUI();
    }, 1000);
  }

  function playTimerBeep() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = 880;
      gain.gain.value = 0.12;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
    } catch (_) { /* ignore */ }
  }

  function openTemplatesModal() {
    const el = $('templates-list');
    if (!state.workoutTemplates.length) {
      el.innerHTML = '<div class="empty-state">No saved templates yet. Log a workout and tap "Save Day".</div>';
    } else {
      el.innerHTML = state.workoutTemplates.map((t) => `
        <div class="card" style="padding:12px;">
          <div class="card-header-row">
            <div>
              <strong>${esc(t.name)}</strong>
              <div class="muted small">${esc(t.workoutType)} &bull; ${t.exercises.length} exercises</div>
            </div>
            <div class="inline-actions">
              <button type="button" class="btn btn-primary btn-sm" data-apply-template="${esc(t.id)}">Load</button>
              <button type="button" class="btn btn-outline btn-sm" data-del-template="${esc(t.id)}">&times;</button>
            </div>
          </div>
        </div>`).join('');
    }
    $('modal-templates').classList.remove('hidden');
  }

  // ==================== TAB 3: EXPENSES ====================
  function populateExpenseSelects() {
    const catOpts = EXPENSE_CATEGORIES.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join('');
    const payOpts = PAYMENT_METHODS.map((p) => `<option value="${esc(p)}">${esc(p)}</option>`).join('');
    $('exp-category').innerHTML = catOpts;
    $('edit-exp-category').innerHTML = catOpts;
    $('rec-category').innerHTML = catOpts;
    $('exp-cat-filter').innerHTML = `<option value="ALL">All Categories</option>${catOpts}`;
    $('exp-payment').innerHTML = payOpts;
    $('edit-exp-payment').innerHTML = payOpts;
  }

  function renderExpensesTab() {
    const ym = state.expenseFilter.month || state.selectedDate.slice(0, 7);
    $('exp-month-filter').value = ym;

    renderRecurringPromptBanner(ym);

    const todayTotal = state.expenses
      .filter((e) => e.date === state.selectedDate)
      .reduce((s, e) => s + (Number(e.amount) || 0), 0);

    const { start: wkStart, end: wkEnd } = getWeekRange(state.selectedDate);
    const weekTotal = state.expenses
      .filter((e) => e.date >= wkStart && e.date <= wkEnd)
      .reduce((s, e) => s + (Number(e.amount) || 0), 0);

    const monthExpenses = state.expenses.filter((e) => (e.date || '').startsWith(ym));
    const monthTotal = monthExpenses.reduce((s, e) => s + (Number(e.amount) || 0), 0);

    const currentYM = localDateStr().slice(0, 7);
    const elapsedDays = ym === currentYM ? new Date().getDate() : daysInMonth(ym);
    const dailyAvg = elapsedDays > 0 ? monthTotal / elapsedDays : 0;

    $('expense-summary-grid').innerHTML = `
      <div class="summary-tile">
        <div class="summary-tile-lbl">Selected Day</div>
        <div class="summary-tile-val">${formatRs(todayTotal)}</div>
        <div class="summary-tile-sub">${esc(state.selectedDate)}</div>
      </div>
      <div class="summary-tile">
        <div class="summary-tile-lbl">This Week (Mon-Sun)</div>
        <div class="summary-tile-val">${formatRs(weekTotal)}</div>
        <div class="summary-tile-sub">${esc(wkStart.slice(5))} to ${esc(wkEnd.slice(5))}</div>
      </div>
      <div class="summary-tile">
        <div class="summary-tile-lbl">Selected Month</div>
        <div class="summary-tile-val">${formatRs(monthTotal)}</div>
        <div class="summary-tile-sub">${esc(formatMonthLabel(ym))}</div>
      </div>
      <div class="summary-tile">
        <div class="summary-tile-lbl">Daily Average</div>
        <div class="summary-tile-val">${formatRs(dailyAvg)}</div>
        <div class="summary-tile-sub">Over ${elapsedDays} days</div>
      </div>`;

    const budget = state.settings.monthlyBudget;
    const budgetCard = $('expense-budget-card');
    if (budget) {
      const rem = budget - monthTotal;
      const pct = Math.min(100, Math.round((monthTotal / budget) * 100));
      budgetCard.classList.remove('hidden');
      budgetCard.innerHTML = `
        <div class="card-header-row">
          <h2>Monthly Budget</h2>
          <span class="pill">${pct}% used</span>
        </div>
        <div class="progress-block">
          <div class="progress-head">
            <span>Used: ${formatRs(monthTotal)} / ${formatRs(budget)}</span>
            <span>${rem >= 0 ? `${formatRs(rem)} left` : `${formatRs(Math.abs(rem))} over`}</span>
          </div>
          <div class="progress-track"><div class="progress-fill ${rem < 0 ? 'over' : ''}" style="width:${pct}%"></div></div>
        </div>`;
    } else {
      budgetCard.classList.add('hidden');
    }

    const biggest = monthExpenses.reduce((max, e) => (!max || Number(e.amount) > Number(max.amount) ? e : max), null);
    const essentialTotal = monthExpenses.filter((e) => e.essential !== false).reduce((s, e) => s + (Number(e.amount) || 0), 0);
    const optionalTotal = monthExpenses.filter((e) => e.essential === false).reduce((s, e) => s + (Number(e.amount) || 0), 0);
    const essPct = monthTotal > 0 ? Math.round((essentialTotal / monthTotal) * 100) : 0;
    const optPct = monthTotal > 0 ? 100 - essPct : 0;

    $('expense-insights-card').innerHTML = `
      <h2>Month Highlights (${esc(formatMonthLabel(ym))})</h2>
      <div class="stack-sm mt-8 small">
        <div><strong>Biggest Expense:</strong> ${biggest ? `${esc(biggest.title)} (${formatRs(biggest.amount)} on ${esc(biggest.date)})` : 'None yet'}</div>
        <div><strong>Essential vs Optional:</strong> Essential ${formatRs(essentialTotal)} (${essPct}%) &bull; Optional ${formatRs(optionalTotal)} (${optPct}%)</div>
      </div>`;

    const catTotals = {};
    monthExpenses.forEach((e) => {
      catTotals[e.category] = (catTotals[e.category] || 0) + (Number(e.amount) || 0);
    });
    const catRows = Object.entries(catTotals).sort((a, b) => b[1] - a[1]);
    $('expense-categories-card').innerHTML = `
      <h2>Category Breakdown</h2>
      ${catRows.length ? catRows.map(([cat, amt]) => {
        const pct = monthTotal > 0 ? Math.round((amt / monthTotal) * 100) : 0;
        return `
          <div class="progress-block">
            <div class="progress-head">
              <span>${esc(cat)}</span>
              <span>${formatRs(amt)} (${pct}%)</span>
            </div>
            <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
          </div>`;
      }).join('') : '<div class="empty-state">No expenses in this month yet.</div>'}`;

    const q = state.expenseFilter.search.trim().toLowerCase();
    const catFilter = state.expenseFilter.category;
    const filtered = monthExpenses
      .filter((e) => (catFilter === 'ALL' || e.category === catFilter))
      .filter((e) => !q || e.title.toLowerCase().includes(q) || (e.note || '').toLowerCase().includes(q) || (e.payment || '').toLowerCase().includes(q))
      .sort((a, b) => b.date.localeCompare(a.date) || (b.createdAt || 0) - (a.createdAt || 0));

    if (!filtered.length) {
      $('expense-list-container').innerHTML = '<div class="empty-state">No matching expenses found.</div>';
      return;
    }

    const groups = {};
    filtered.forEach((e) => {
      if (!groups[e.date]) groups[e.date] = [];
      groups[e.date].push(e);
    });

    $('expense-list-container').innerHTML = Object.keys(groups)
      .sort((a, b) => b.localeCompare(a))
      .map((dateKey) => {
        const items = groups[dateKey];
        const daySum = items.reduce((s, e) => s + (Number(e.amount) || 0), 0);
        return `
          <div class="date-group-header">
            <span>${esc(formatDateDisplay(dateKey))}</span>
            <span>${formatRs(daySum)}</span>
          </div>
          ${items.map((e) => `
            <div class="entry-row" data-edit-expense="${esc(e.id)}" role="button" tabindex="0">
              <div class="entry-main">
                <div class="entry-title">
                  <span>${esc(e.title)}</span>
                  <span class="pill pill-muted">${e.essential === false ? 'Optional' : 'Essential'}</span>
                  ${e.isSample ? '<span class="pill pill-sample">Sample</span>' : ''}
                </div>
                <div class="entry-meta">${esc(e.category)} &bull; ${esc(e.payment)}${e.note ? ` &bull; ${esc(e.note)}` : ''}</div>
              </div>
              <div class="entry-right">
                <div class="entry-kcal">${formatRs(e.amount)}</div>
              </div>
            </div>`).join('')}`;
      }).join('');
  }

  function renderRecurringPromptBanner(ym) {
    const banner = $('recurring-prompt-banner');
    const activeRec = state.recurringExpenses.filter((r) => r.active);
    const prompted = getRecurringPromptedMap();
    if (!activeRec.length || prompted[ym]) {
      banner.classList.add('hidden');
      return;
    }
    const alreadyAddedIds = new Set(
      state.expenses.filter((e) => e.date.startsWith(ym) && e.recurringId).map((e) => e.recurringId)
    );
    const pending = activeRec.filter((r) => !alreadyAddedIds.has(r.id));
    if (!pending.length) {
      banner.classList.add('hidden');
      return;
    }
    banner.classList.remove('hidden');
    banner.innerHTML = `
      <h2>Add Recurring Expenses for ${esc(formatMonthLabel(ym))}?</h2>
      <p class="muted small mt-8">These are not added automatically. Choose whether to add them now:</p>
      <div class="stack-sm mt-8 small">
        ${pending.map((r) => `
          <label style="display:flex;align-items:center;gap:8px;">
            <input type="checkbox" class="rec-prompt-cb" value="${esc(r.id)}" checked>
            <span><strong>${esc(r.title)}</strong> &mdash; ${formatRs(r.amount)} (${esc(r.category)}, Day ${r.dayOfMonth})</span>
          </label>`).join('')}
      </div>
      <div class="row-2 mt-12">
        <button type="button" class="btn btn-outline btn-sm" id="btn-skip-rec-month">Skip This Month</button>
        <button type="button" class="btn btn-primary btn-sm" id="btn-add-rec-month">Add Selected</button>
      </div>`;
  }

  function renderRecurringListModal() {
    const list = $('recurring-list');
    if (!state.recurringExpenses.length) {
      list.innerHTML = '<div class="empty-state">No recurring expenses saved yet.</div>';
      return;
    }
    list.innerHTML = state.recurringExpenses.map((r) => `
      <div class="card" style="padding:12px;">
        <div class="card-header-row">
          <div>
            <strong>${esc(r.title)}</strong>
            <div class="muted small">${formatRs(r.amount)} &bull; ${esc(r.category)} &bull; Day ${r.dayOfMonth}</div>
          </div>
          <div class="inline-actions">
            <button type="button" class="btn btn-soft btn-sm" data-toggle-rec="${esc(r.id)}">${r.active ? 'Active' : 'Paused'}</button>
            <button type="button" class="btn btn-outline btn-sm" data-del-rec="${esc(r.id)}">&times;</button>
          </div>
        </div>
      </div>`).join('');
  }

  function openEditExpenseModal(id) {
    const e = state.expenses.find((x) => x.id === id);
    if (!e) return;
    $('edit-exp-id').value = e.id;
    $('edit-exp-amount').value = e.amount;
    $('edit-exp-date').value = e.date;
    $('edit-exp-title').value = e.title;
    $('edit-exp-category').value = e.category;
    $('edit-exp-payment').value = e.payment;
    $('edit-exp-note').value = e.note || '';
    state.expenseEditEssential = e.essential !== false;
    document.querySelectorAll('#edit-exp-type-toggle .seg-btn').forEach((b) => {
      b.classList.toggle('active', String(state.expenseEditEssential) === b.dataset.essential);
    });
    $('modal-expense-edit').classList.remove('hidden');
  }

  // ==================== TAB 4: PROFILE & WEIGHT TRACKER ====================
  function getProfileInitials() {
    const name = (state.profile.name || '').trim();
    if (!name) return 'ME';
    const parts = name.split(/\s+/).filter(Boolean);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function updateHeaderAvatar() {
    const btn = $('btn-header-profile');
    if (btn) btn.textContent = getProfileInitials();
  }

  function cmToFeetInches(cm) {
    const n = Number(cm);
    if (!Number.isFinite(n) || n <= 0) return '';
    const totalIn = n / 2.54;
    let ft = Math.floor(totalIn / 12);
    let inch = Math.round(totalIn - ft * 12);
    if (inch === 12) { ft += 1; inch = 0; }
    return `${ft}'${inch}"`;
  }

  function getSortedWeightsAsc() {
    return [...state.weightEntries].sort((a, b) => {
      if (a.date !== b.date) return a.date.localeCompare(b.date);
      return (a.createdAt || 0) - (b.createdAt || 0);
    });
  }

  function getBmiInfo(weightKg, heightCm) {
    const w = Number(weightKg);
    const h = Number(heightCm);
    if (!Number.isFinite(w) || !Number.isFinite(h) || w <= 0 || h <= 0) return null;
    const hm = h / 100;
    const bmi = round1(w / (hm * hm));
    let label = 'Normal';
    if (bmi < 18.5) label = 'Underweight';
    else if (bmi >= 30) label = 'Obese';
    else if (bmi >= 25) label = 'Overweight';
    return { bmi, label };
  }

  function renderProfileTab() {
    const p = state.profile;
    const asc = getSortedWeightsAsc();
    const latest = asc.length ? asc[asc.length - 1] : null;
    const first = asc.length ? asc[0] : null;
    const prev = asc.length >= 2 ? asc[asc.length - 2] : null;
    const bmiInfo = latest && p.heightCm ? getBmiInfo(latest.weight, p.heightCm) : null;

    const metaBits = [];
    if (p.gender) metaBits.push(p.gender);
    if (p.activity) metaBits.push(p.activity);
    const metaLine = metaBits.length ? `<div class="muted small mt-8">${esc(metaBits.join(' • '))}</div>` : '';

    let goalBarHtml = '';
    if (p.goalWeight && latest) {
      const diff = round1(latest.weight - p.goalWeight);
      let pct = 100;
      if (first && first.weight !== p.goalWeight) {
        const totalDist = Math.abs(first.weight - p.goalWeight);
        const doneDist = Math.abs(first.weight - latest.weight);
        const movingRight = (first.weight > p.goalWeight && latest.weight <= first.weight) ||
          (first.weight < p.goalWeight && latest.weight >= first.weight);
        pct = movingRight ? Math.min(100, Math.max(0, Math.round((doneDist / totalDist) * 100))) : 0;
      } else if (diff !== 0) {
        pct = 0;
      }
      const statusText = diff === 0
        ? 'Goal reached'
        : `${Math.abs(diff)} kg ${diff > 0 ? 'above' : 'below'} goal`;
      goalBarHtml = `
        <div class="progress-block">
          <div class="progress-head">
            <span>Goal Weight: ${round1(p.goalWeight)} kg</span>
            <span>${esc(statusText)}</span>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
        </div>`;
    }

    $('profile-hero-card').innerHTML = `
      <div class="profile-hero-top">
        <div class="profile-identity">
          <div class="profile-avatar">${esc(getProfileInitials())}</div>
          <div>
            <div class="profile-name">${esc(p.name || 'Your Profile')}</div>
            <div class="profile-bio">${esc(p.bio || 'Add your bio, age, height, and goal weight.')}</div>
          </div>
        </div>
        <button id="btn-edit-profile" class="btn btn-outline btn-sm" type="button">Edit</button>
      </div>
      ${metaLine}
      <div class="bio-stats-grid">
        <div class="bio-stat-box">
          <div class="bio-stat-val">${p.age ? `${p.age}` : '—'}</div>
          <div class="metric-lbl">Age</div>
        </div>
        <div class="bio-stat-box">
          <div class="bio-stat-val">${p.heightCm ? `${round1(p.heightCm)} cm` : '—'}</div>
          <div class="metric-lbl">Height</div>
          ${p.heightCm ? `<div class="bio-stat-sub">${esc(cmToFeetInches(p.heightCm))}</div>` : ''}
        </div>
        <div class="bio-stat-box">
          <div class="bio-stat-val">${latest ? `${round1(latest.weight)} kg` : '—'}</div>
          <div class="metric-lbl">Weight</div>
          ${latest ? `<div class="bio-stat-sub">${esc(latest.date)}</div>` : ''}
        </div>
        <div class="bio-stat-box">
          <div class="bio-stat-val">${bmiInfo ? bmiInfo.bmi : '—'}</div>
          <div class="metric-lbl">BMI</div>
          ${bmiInfo ? `<div class="bio-stat-sub">${esc(bmiInfo.label)}</div>` : ''}
        </div>
      </div>
      ${goalBarHtml}`;

    renderWeightChart(asc, latest, prev, first);
    renderWeightHistory(asc);
  }

  function renderWeightChart(asc, latest, prev, first) {
    const lastDelta = latest && prev ? round1(latest.weight - prev.weight) : null;
    const totalDelta = latest && first && asc.length >= 2 ? round1(latest.weight - first.weight) : null;
    const fmtDelta = (d) => (d == null ? '—' : `${d > 0 ? '+' : ''}${d} kg`);

    let svgHtml = '<div class="empty-state">Log at least 2 weigh-ins to view your weight trend line.</div>';
    if (asc.length >= 2) {
      const pts = asc.slice(-20);
      const vals = pts.map((x) => Number(x.weight));
      const minV = Math.min(...vals);
      const maxV = Math.max(...vals);
      const pad = Math.max(0.5, (maxV - minV) * 0.2);
      const lo = minV - pad;
      const hi = maxV + pad;
      const W = 320;
      const H = 128;
      const left = 12;
      const right = 308;
      const top = 16;
      const bottom = 104;

      const coords = pts.map((pt, i) => {
        const x = pts.length === 1 ? (left + right) / 2 : left + (i / (pts.length - 1)) * (right - left);
        const y = bottom - ((Number(pt.weight) - lo) / (hi - lo)) * (bottom - top);
        return { x: round1(x), y: round1(y), pt };
      });

      const polyPoints = coords.map((c) => `${c.x},${c.y}`).join(' ');
      const circles = coords.map((c, idx) => `
        <circle cx="${c.x}" cy="${c.y}" r="${idx === coords.length - 1 ? 4 : 2.6}" fill="var(--graph-line)" />`).join('');

      svgHtml = `
        <div class="weight-chart-wrap">
          <svg class="weight-chart-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="Weight trend chart">
            <line x1="${left}" y1="${top}" x2="${right}" y2="${top}" stroke="var(--border)" stroke-dasharray="3 3" stroke-width="1" />
            <line x1="${left}" y1="${bottom}" x2="${right}" y2="${bottom}" stroke="var(--border)" stroke-dasharray="3 3" stroke-width="1" />
            <polyline fill="none" stroke="var(--graph-line)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" points="${polyPoints}" />
            ${circles}
            <text x="${left}" y="${H - 4}" fill="var(--muted)" font-size="10">${esc(pts[0].date)}</text>
            <text x="${right}" y="${H - 4}" fill="var(--muted)" font-size="10" text-anchor="end">${esc(pts[pts.length - 1].date)}</text>
            <text x="${left}" y="11" fill="var(--muted)" font-size="10">High ${round1(maxV)} kg · Low ${round1(minV)} kg</text>
          </svg>
        </div>`;
    }

    $('weight-chart-card').innerHTML = `
      <div class="card-header-row">
        <h2>Weight Trend</h2>
        <span class="pill">${asc.length} ${asc.length === 1 ? 'entry' : 'entries'}</span>
      </div>
      <div class="metric-grid">
        <div class="metric-box"><div class="metric-val">${latest ? `${round1(latest.weight)} kg` : '—'}</div><div class="metric-lbl">Latest</div></div>
        <div class="metric-box"><div class="metric-val">${esc(fmtDelta(lastDelta))}</div><div class="metric-lbl">Vs Last</div></div>
        <div class="metric-box"><div class="metric-val">${esc(fmtDelta(totalDelta))}</div><div class="metric-lbl">Total</div></div>
      </div>
      ${svgHtml}`;
  }

  function renderWeightHistory(asc) {
    if (!asc.length) {
      $('weight-history-card').innerHTML = `
        <div class="card-header-row"><h2>Weight History</h2></div>
        <div class="empty-state">No weight entries logged yet.</div>`;
      return;
    }
    const desc = [...asc].reverse();
    const rows = desc.map((item, idx) => {
      const older = desc[idx + 1];
      const delta = older ? round1(item.weight - older.weight) : null;
      const deltaBadge = delta == null
        ? ''
        : `<span class="pill pill-muted">${delta > 0 ? '+' : ''}${delta} kg</span>`;
      return `
        <div class="weight-row">
          <div>
            <div class="entry-title">
              <span class="weight-val-main">${round1(item.weight)} kg</span>
              ${deltaBadge}
              ${item.isSample ? '<span class="pill pill-sample">Sample</span>' : ''}
            </div>
            <div class="entry-meta">${esc(item.date)}${item.note ? ` &bull; ${esc(item.note)}` : ''}</div>
          </div>
          <button type="button" class="btn-del-mini" data-del-weight="${esc(item.id)}" aria-label="Delete weight entry">&times;</button>
        </div>`;
    }).join('');

    $('weight-history-card').innerHTML = `
      <div class="card-header-row">
        <h2>Weight History</h2>
      </div>
      <div class="mt-8">${rows}</div>`;
  }

  function openProfileModal() {
    const p = state.profile;
    $('prof-name').value = p.name || '';
    $('prof-bio').value = p.bio || '';
    $('prof-age').value = p.age || '';
    $('prof-height').value = p.heightCm || '';
    $('prof-goal-weight').value = p.goalWeight || '';
    $('prof-gender').value = p.gender || '';
    $('prof-activity').value = p.activity || '';
    $('prof-height-helper').textContent = p.heightCm ? `Equivalent: ${cmToFeetInches(p.heightCm)}` : '';
    $('modal-profile').classList.remove('hidden');
  }

  async function addWeightEntry() {
    const weight = Number($('weight-val-input').value);
    const date = $('weight-date-input').value || state.selectedDate;
    const note = $('weight-note-input').value.trim();
    if (!Number.isFinite(weight) || weight <= 0) {
      showToast('Enter a valid weight in kg.');
      return;
    }
    const entry = {
      id: uid('wt'),
      date,
      weight: round1(weight),
      note,
      createdAt: Date.now(),
      isSample: false
    };
    await idbPut('weightEntries', entry);
    state.weightEntries.push(entry);
    $('weight-val-input').value = '';
    $('weight-note-input').value = '';
    renderProfileTab();
    showToast(`Logged ${entry.weight} kg`);
  }

  async function deleteWeightEntry(id) {
    const target = state.weightEntries.find((w) => w.id === id);
    if (!target) return;
    await idbDelete('weightEntries', id);
    state.weightEntries = state.weightEntries.filter((w) => w.id !== id);
    renderProfileTab();
    showToast(`Removed ${target.weight} kg entry`, async () => {
      await idbPut('weightEntries', target);
      state.weightEntries.push(target);
      renderProfileTab();
    });
  }

  function exportWeightCSV() {
    const header = ['Date', 'Weight (kg)', 'Note', 'Sample'];
    const rows = getSortedWeightsAsc().map((w) => [w.date, w.weight, w.note || '', w.isSample ? 'Yes' : 'No']);
    const csv = [header, ...rows].map((r) => r.map(csvCell).join(',')).join('\n');
    downloadFile(`my-daily-tracker-weight-${localDateStr()}.csv`, csv, 'text/csv');
    showToast('Weight CSV exported');
  }

  // ==================== SETTINGS, BACKUP, CSV, SAMPLE DATA ====================
  function openSettingsModal() {
    $('set-cal').value = state.settings.calorieTarget || '';
    $('set-prot').value = state.settings.proteinTarget || '';
    $('set-budget').value = state.settings.monthlyBudget || '';
    $('set-water').value = state.settings.waterGoal || '';
    renderThemePickerCards();
    $('modal-settings').classList.remove('hidden');
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function exportJsonBackup() {
    const payload = {
      app: 'My Daily Tracker',
      version: 1,
      exportedAt: new Date().toISOString(),
      settings: state.settings,
      profile: state.profile,
      data: {
        dietEntries: state.dietEntries,
        waterEntries: state.waterEntries,
        customFoods: state.customFoods,
        workouts: state.workouts,
        workoutTemplates: state.workoutTemplates,
        expenses: state.expenses,
        recurringExpenses: state.recurringExpenses,
        weightEntries: state.weightEntries
      }
    };
    downloadFile(`my-daily-tracker-backup-${localDateStr()}.json`, JSON.stringify(payload, null, 2), 'application/json');
    showToast('JSON backup exported');
  }

  async function importJsonBackup(file) {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (!parsed || !parsed.data || typeof parsed.data !== 'object') {
        showToast('Invalid backup file format.');
        return;
      }
      const d = parsed.data;
      const countSummary = `${(d.dietEntries || []).length} diet, ${(d.workouts || []).length} workouts, ${(d.expenses || []).length} expenses`;
      const ok = await openConfirm({
        title: 'Restore Backup?',
        message: `This will replace all current data on this device with the backup (${countSummary}). Continue?`,
        okText: 'Replace & Restore'
      });
      if (!ok) return;

      for (const store of STORES) {
        await idbClear(store);
        const items = Array.isArray(d[store]) ? d[store] : [];
        for (const item of items) {
          await idbPut(store, item);
        }
      }
      if (parsed.settings) {
        state.settings = { ...state.settings, ...parsed.settings, setupDone: true };
        saveSettings();
      }
      if (parsed.profile) {
        state.profile = { ...state.profile, ...parsed.profile };
        saveProfile();
      }
      await loadAllData();
      $('modal-settings').classList.add('hidden');
      renderAll();
      showToast('Backup restored successfully');
    } catch (err) {
      showToast('Could not read backup file.');
    }
  }

  function csvCell(v) {
    const s = String(v == null ? '' : v);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  }

  function exportDietCSV() {
    const header = ['Date', 'Time', 'Meal', 'Food', 'Edible Grams', 'Calories', 'Protein (g)', 'Carbs (g)', 'Fat (g)', 'Fiber (g)', 'State', 'Note', 'Sample'];
    const rows = state.dietEntries.map((e) => [
      e.date, e.time, e.meal, e.foodName, e.grams, e.kcal, e.p, e.c, e.f, e.fib, e.state, e.note, e.isSample ? 'Yes' : 'No'
    ]);
    const csv = [header, ...rows].map((r) => r.map(csvCell).join(',')).join('\n');
    downloadFile(`my-daily-tracker-diet-${localDateStr()}.csv`, csv, 'text/csv');
    showToast('Diet CSV exported');
  }

  function exportExerciseCSV() {
    const header = ['Date', 'Workout Type', 'Exercise', 'Mode', 'Set #', 'Weight (kg)', 'Reps/Sec', 'Effort', 'Minutes', 'Distance (km)', 'Steps', 'Done', 'Note', 'Sample'];
    const rows = [];
    state.workouts.forEach((w) => {
      (w.exercises || []).forEach((ex) => {
        (ex.sets || []).forEach((s, idx) => {
          rows.push([
            w.date, w.workoutType === 'Custom' ? w.customType : w.workoutType,
            ex.name, ex.mode, idx + 1, s.weight ?? '', s.reps ?? '', s.effort ?? '',
            s.minutes ?? '', s.distance ?? '', s.steps ?? '', s.done ? 'Yes' : 'No',
            ex.note || w.note || '', w.isSample ? 'Yes' : 'No'
          ]);
        });
      });
    });
    const csv = [header, ...rows].map((r) => r.map(csvCell).join(',')).join('\n');
    downloadFile(`my-daily-tracker-exercise-${localDateStr()}.csv`, csv, 'text/csv');
    showToast('Exercise CSV exported');
  }

  function exportExpensesCSV() {
    const header = ['Date', 'Title', 'Amount (Rs)', 'Category', 'Payment Method', 'Essential/Optional', 'Note', 'Sample'];
    const rows = state.expenses.map((e) => [
      e.date, e.title, e.amount, e.category, e.payment, e.essential === false ? 'Optional' : 'Essential', e.note, e.isSample ? 'Yes' : 'No'
    ]);
    const csv = [header, ...rows].map((r) => r.map(csvCell).join(',')).join('\n');
    downloadFile(`my-daily-tracker-expenses-${localDateStr()}.csv`, csv, 'text/csv');
    showToast('Expenses CSV exported');
  }

  async function loadSampleData() {
    const today = state.selectedDate;
    const yesterday = addDays(today, -1);
    const threeDaysAgo = addDays(today, -3);

    const sampleDiet = [
      { id: 'sample_d1', date: today, time: '08:30', meal: 'Breakfast', foodId: 'f_boiled_egg', foodName: 'Boiled Egg', qtyMethod: 'pieces', grams: 100, piecesCount: 2, pieceG: 50, state: 'Cooked', note: '2 eggs', kcal: 155, p: 12.6, c: 1.1, f: 10.6, fib: 0, createdAt: Date.now() - 4000, isSample: true },
      { id: 'sample_d2', date: today, time: '08:35', meal: 'Breakfast', foodId: 'f_chai', foodName: 'Chai (Milk & Sugar)', qtyMethod: 'pieces', grams: 200, piecesCount: 1, pieceG: 200, state: 'As listed', note: '', kcal: 120, p: 3.6, c: 17.0, f: 4.0, fib: 0, createdAt: Date.now() - 3000, isSample: true },
      { id: 'sample_d3', date: today, time: '13:30', meal: 'Lunch', foodId: 'f_chicken_breast', foodName: 'Chicken Breast (Cooked)', qtyMethod: 'grams', grams: 150, state: 'Cooked', note: 'Grilled', kcal: 248, p: 46.5, c: 0, f: 5.4, fib: 0, createdAt: Date.now() - 2000, isSample: true },
      { id: 'sample_d4', date: today, time: '13:30', meal: 'Lunch', foodId: 'f_roti', foodName: 'Roti (Chapati)', qtyMethod: 'pieces', grams: 120, piecesCount: 2, pieceG: 60, state: 'As listed', note: '', kcal: 356, p: 10.8, c: 67.2, f: 4.4, fib: 7.2, createdAt: Date.now() - 1000, isSample: true },
      { id: 'sample_d5', date: yesterday, time: '08:15', meal: 'Breakfast', foodId: 'f_oats', foodName: 'Oats (Dry)', qtyMethod: 'grams', grams: 60, state: 'Cooked', note: '', kcal: 233, p: 10.1, c: 39.8, f: 4.1, fib: 6.4, createdAt: Date.now() - 5000, isSample: true }
    ];
    const sampleWater = [
      { id: 'sample_w1', date: today, ml: 500, createdAt: Date.now() - 2000, isSample: true },
      { id: 'sample_w2', date: today, ml: 250, createdAt: Date.now() - 1000, isSample: true }
    ];
    const sampleExpenses = [
      { id: 'sample_e1', date: today, title: 'Milk, eggs & fruit', amount: 1450, category: 'Groceries', payment: 'Cash', essential: true, note: 'Morning market', createdAt: Date.now() - 2000, isSample: true },
      { id: 'sample_e2', date: yesterday, title: 'Petrol refill', amount: 3000, category: 'Transport and Fuel', payment: 'Card', essential: true, note: '', createdAt: Date.now() - 3000, isSample: true },
      { id: 'sample_e3', date: threeDaysAgo, title: 'Coffee with friend', amount: 850, category: 'Food Outside', payment: 'Mobile Wallet', essential: false, note: '', createdAt: Date.now() - 4000, isSample: true }
    ];

    for (const d of sampleDiet) await idbPut('dietEntries', d);
    for (const w of sampleWater) await idbPut('waterEntries', w);
    for (const e of sampleExpenses) await idbPut('expenses', e);

    if (!state.workouts.find((w) => w.date === threeDaysAgo)) {
      await idbPut('workouts', {
        date: threeDaysAgo,
        workoutType: 'Push',
        customType: '',
        note: 'Sample Push session',
        isSample: true,
        exercises: [
          {
            id: 'sample_ex1',
            name: 'Bench Press',
            mode: 'strength',
            note: 'Good form',
            finished: true,
            sets: [
              { weight: 60, reps: 8, effort: 7, done: true },
              { weight: 60, reps: 8, effort: 8, done: true },
              { weight: 60, reps: 8, effort: 8, done: true }
            ]
          }
        ]
      });
    }

    await loadAllData();
    $('modal-settings').classList.add('hidden');
    renderAll();
    showToast('Sample data loaded');
  }

  async function deleteSampleData() {
    for (const e of state.dietEntries.filter((x) => x.isSample)) await idbDelete('dietEntries', e.id);
    for (const w of state.waterEntries.filter((x) => x.isSample)) await idbDelete('waterEntries', w.id);
    for (const ex of state.expenses.filter((x) => x.isSample)) await idbDelete('expenses', ex.id);
    for (const wk of state.workouts.filter((x) => x.isSample)) await idbDelete('workouts', wk.date);
    for (const wt of state.weightEntries.filter((x) => x.isSample)) await idbDelete('weightEntries', wt.id);
    await loadAllData();
    $('modal-settings').classList.add('hidden');
    renderAll();
    showToast('Sample data removed');
  }

  async function deleteAllUserData() {
    const step1 = await openConfirm({
      title: 'Delete All Data? (Step 1 of 2)',
      message: 'This will permanently erase all your Diet, Exercise, Expenses, Templates, and Settings on this device. Export a JSON backup first if you want to keep a copy.',
      okText: 'Continue'
    });
    if (!step1) return;

    const step2 = await openConfirm({
      title: 'Final Confirmation (Step 2 of 2)',
      message: 'This cannot be undone.',
      okText: 'Delete Everything',
      requireText: 'DELETE'
    });
    if (!step2) return;

    for (const store of STORES) await idbClear(store);
    localStorage.removeItem(LS_SETTINGS);
    localStorage.removeItem(LS_PROFILE);
    localStorage.removeItem(LS_REC_PROMPT);
    state.settings = { calorieTarget: null, proteinTarget: null, monthlyBudget: null, waterGoal: null, setupDone: true };
    state.profile = { name: '', bio: '', age: null, heightCm: null, goalWeight: null, gender: '', activity: '' };
    saveSettings();
    saveProfile();
    await loadAllData();
    $('modal-settings').classList.add('hidden');
    renderAll();
    showToast('All data deleted');
  }

  // ==================== EVENT BINDINGS ====================
  function bindEvents() {
    // Header profile button
    $('btn-header-profile').addEventListener('click', () => setActiveTab('profile'));

    // Theme picker modal triggers & theme card selection
    const openThemeModal = () => {
      renderThemePickerCards();
      $('modal-theme').classList.remove('hidden');
    };
    $('btn-theme-toggle').addEventListener('click', openThemeModal);
    $('btn-home-theme').addEventListener('click', openThemeModal);
    $('btn-home-settings').addEventListener('click', openSettingsModal);

    document.addEventListener('click', (e) => {
      const themeCard = e.target.closest('[data-set-theme]');
      if (themeCard) {
        applyTheme(themeCard.dataset.setTheme);
        showToast(`Theme: ${THEME_META[state.theme].label}`);
      }
    });

    // Home bento card navigation
    $('tab-home').addEventListener('click', (e) => {
      const go = e.target.closest('[data-home-go]');
      if (go) {
        setActiveTab(go.dataset.homeGo);
        return;
      }
      if (e.target.closest('#home-expense-strip')) {
        setActiveTab('expenses');
      }
    });

    // Bottom nav
    document.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.addEventListener('click', () => setActiveTab(btn.dataset.nav));
    });

    // Date bar
    $('btn-prev-day').addEventListener('click', () => setSelectedDate(addDays(state.selectedDate, -1)));
    $('btn-next-day').addEventListener('click', () => setSelectedDate(addDays(state.selectedDate, 1)));
    $('btn-today').addEventListener('click', () => setSelectedDate(localDateStr()));
    $('date-input').addEventListener('change', (e) => {
      if (e.target.value) setSelectedDate(e.target.value);
    });

    // Modal close buttons
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => $(btn.dataset.closeModal).classList.add('hidden'));
    });

    // Toast undo
    $('toast-undo').addEventListener('click', async () => {
      if (state.undoAction) {
        const fn = state.undoAction;
        state.undoAction = null;
        $('toast').classList.add('hidden');
        await fn();
        showToast('Undone');
      }
    });

    // First setup
    $('setup-form').addEventListener('submit', (e) => {
      e.preventDefault();
      state.settings.calorieTarget = numOrNull($('setup-cal').value);
      state.settings.proteinTarget = numOrNull($('setup-prot').value);
      state.settings.monthlyBudget = numOrNull($('setup-budget').value);
      state.settings.waterGoal = numOrNull($('setup-water').value);
      state.settings.setupDone = true;
      saveSettings();
      $('modal-setup').classList.add('hidden');
      renderAll();
    });
    $('btn-setup-skip').addEventListener('click', () => {
      state.settings.setupDone = true;
      saveSettings();
      $('modal-setup').classList.add('hidden');
      renderAll();
    });

    // Settings
    $('btn-settings').addEventListener('click', openSettingsModal);
    $('settings-targets-form').addEventListener('submit', (e) => {
      e.preventDefault();
      state.settings.calorieTarget = numOrNull($('set-cal').value);
      state.settings.proteinTarget = numOrNull($('set-prot').value);
      state.settings.monthlyBudget = numOrNull($('set-budget').value);
      state.settings.waterGoal = numOrNull($('set-water').value);
      saveSettings();
      $('modal-settings').classList.add('hidden');
      renderAll();
      showToast('Targets saved');
    });
    $('btn-export-json').addEventListener('click', exportJsonBackup);
    $('input-import-json').addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) {
        importJsonBackup(e.target.files[0]);
        e.target.value = '';
      }
    });
    $('btn-export-diet-csv').addEventListener('click', exportDietCSV);
    $('btn-export-exercise-csv').addEventListener('click', exportExerciseCSV);
    $('btn-export-expenses-csv').addEventListener('click', exportExpensesCSV);
    $('btn-export-weight-csv').addEventListener('click', exportWeightCSV);

    // ===== PROFILE & WEIGHT EVENTS =====
    $('tab-profile').addEventListener('click', (e) => {
      if (e.target.id === 'btn-edit-profile') {
        openProfileModal();
        return;
      }
      const delWt = e.target.closest('[data-del-weight]');
      if (delWt) deleteWeightEntry(delWt.dataset.delWeight);
    });
    $('weight-log-form').addEventListener('submit', (e) => {
      e.preventDefault();
      addWeightEntry();
    });
    $('prof-height').addEventListener('input', (e) => {
      const ft = cmToFeetInches(e.target.value);
      $('prof-height-helper').textContent = ft ? `Equivalent: ${ft}` : '';
    });
    $('profile-form').addEventListener('submit', (e) => {
      e.preventDefault();
      state.profile = {
        name: $('prof-name').value.trim(),
        bio: $('prof-bio').value.trim(),
        age: numOrNull($('prof-age').value),
        heightCm: numOrNull($('prof-height').value),
        goalWeight: numOrNull($('prof-goal-weight').value),
        gender: $('prof-gender').value,
        activity: $('prof-activity').value
      };
      saveProfile();
      $('modal-profile').classList.add('hidden');
      updateHeaderAvatar();
      renderProfileTab();
      showToast('Profile saved');
    });
    $('btn-load-sample').addEventListener('click', loadSampleData);
    $('btn-delete-sample').addEventListener('click', deleteSampleData);
    $('btn-delete-all').addEventListener('click', deleteAllUserData);

    // ===== DIET EVENTS =====
    $('smart-food-input').addEventListener('input', updateSmartFoodPreview);
    $('smart-food-form').addEventListener('submit', (e) => {
      e.preventDefault();
      submitSmartFood();
    });

    $('btn-open-add-food').addEventListener('click', () => openFoodModal($('smart-meal-select').value));
    $('btn-open-custom-food').addEventListener('click', () => $('modal-custom-food').classList.remove('hidden'));
    $('btn-food-new-custom').addEventListener('click', () => $('modal-custom-food').classList.remove('hidden'));
    $('btn-repeat-yesterday').addEventListener('click', openRepeatYesterdayModal);

    $('tab-diet').addEventListener('click', (e) => {
      const quick = e.target.closest('[data-quick-food]');
      if (quick) { quickAddSnack(quick.dataset.quickFood); return; }

      const repeatInline = e.target.closest('[data-repeat-inline]');
      if (repeatInline) { repeatYesterdayMeal(repeatInline.dataset.repeatInline); return; }

      const addMeal = e.target.closest('[data-add-meal]');
      if (addMeal) { openFoodModal(addMeal.dataset.addMeal); return; }

      const editDiet = e.target.closest('[data-edit-diet]');
      if (editDiet) {
        const entry = state.dietEntries.find((x) => x.id === editDiet.dataset.editDiet);
        if (entry) openFoodModal(entry.meal, entry);
        return;
      }

      const waterBtn = e.target.closest('[data-add-water]');
      if (waterBtn) { addWater(waterBtn.dataset.addWater); return; }

      if (e.target.id === 'btn-undo-water') { undoLastWater(); return; }
      if (e.target.id === 'btn-add-custom-water') {
        const val = $('water-custom-input').value;
        addWater(val);
        $('water-custom-input').value = '';
      }
    });

    $('food-search-input').addEventListener('input', renderFoodPickerList);
    $('food-list-tabs').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-food-tab]');
      if (!btn) return;
      state.foodModal.listTab = btn.dataset.foodTab;
      document.querySelectorAll('#food-list-tabs .subtab').forEach((b) => b.classList.toggle('active', b === btn));
      renderFoodPickerList();
    });
    $('food-search-results').addEventListener('click', (e) => {
      const item = e.target.closest('[data-pick-food]');
      if (!item) return;
      const food = getAllFoods().find((f) => f.id === item.dataset.pickFood);
      if (food) selectFoodForDetail(food);
    });
    $('btn-change-food').addEventListener('click', () => {
      $('food-detail-view').classList.add('hidden');
      $('food-picker-view').classList.remove('hidden');
      renderFoodPickerList();
    });
    $('qty-method-toggle').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-qty-method]');
      if (btn) setQtyMethod(btn.dataset.qtyMethod);
    });
    $('quick-grams-pills').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-set-grams]');
      if (btn) {
        $('qty-grams-input').value = btn.dataset.setGrams;
        updateFoodCalcPreview();
      }
    });
    $('quick-pieces-pills').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-set-pieces]');
      if (btn) {
        $('qty-pieces-count').value = btn.dataset.setPieces;
        updateFoodCalcPreview();
      }
    });
    $('btn-piece-minus').addEventListener('click', () => {
      const cur = Number($('qty-pieces-count').value) || 1;
      $('qty-pieces-count').value = Math.max(0.5, cur > 1 ? cur - 1 : cur - 0.5);
      updateFoodCalcPreview();
    });
    $('btn-piece-plus').addEventListener('click', () => {
      const cur = Number($('qty-pieces-count').value) || 0;
      $('qty-pieces-count').value = cur + 1;
      updateFoodCalcPreview();
    });

    ['qty-grams-input', 'qty-pieces-count', 'qty-pieces-grams', 'qty-whole-grams', 'qty-yield-pct', 'qty-edible-override'].forEach((id) => {
      $(id).addEventListener('input', updateFoodCalcPreview);
    });
    $('btn-save-food-entry').addEventListener('click', saveFoodEntry);
    $('btn-delete-food-entry').addEventListener('click', () => {
      if (state.foodModal.editingId) deleteDietEntry(state.foodModal.editingId);
    });
    $('btn-copy-food-today').addEventListener('click', () => {
      if (state.foodModal.editingId) copyDietEntryToToday(state.foodModal.editingId);
    });

    $('custom-food-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const food = {
        id: uid('cf'),
        name: $('cf-name').value.trim(),
        kcal: Number($('cf-kcal').value) || 0,
        p: Number($('cf-prot').value) || 0,
        c: Number($('cf-carbs').value) || 0,
        f: Number($('cf-fat').value) || 0,
        fib: Number($('cf-fiber').value) || 0,
        serving: Number($('cf-serving').value) || 100,
        pieceG: Number($('cf-serving').value) || 100,
        yieldPct: Math.min(100, Math.max(1, Number($('cf-yield').value) || 100)),
        hasState: true,
        custom: true
      };
      await idbPut('customFoods', food);
      state.customFoods.push(food);
      e.target.reset();
      $('cf-serving').value = 100;
      $('cf-yield').value = 100;
      $('modal-custom-food').classList.add('hidden');
      showToast(`Saved custom food: ${food.name}`);
      if (!$('modal-food').classList.contains('hidden')) {
        selectFoodForDetail(food);
      }
    });

    $('repeat-meal-body').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-repeat-meal]');
      if (btn) repeatYesterdayMeal(btn.dataset.repeatMeal);
    });

    // ===== EXERCISE EVENTS =====
    $('workout-type-select').addEventListener('change', async (e) => {
      const w = getOrCreateWorkout(state.selectedDate);
      w.workoutType = e.target.value;
      $('custom-workout-type-wrap').classList.toggle('hidden', w.workoutType !== 'Custom');
      await saveWorkout(w);
      renderExerciseWeeklySummary();
    });
    $('custom-workout-type-input').addEventListener('input', async (e) => {
      const w = getOrCreateWorkout(state.selectedDate);
      w.customType = e.target.value;
      await saveWorkout(w);
    });
    $('workout-day-note').addEventListener('input', async (e) => {
      const w = getOrCreateWorkout(state.selectedDate);
      w.note = e.target.value;
      await saveWorkout(w);
    });

    $('btn-open-add-exercise').addEventListener('click', () => {
      $('exercise-search-input').value = '';
      renderExercisePickerList();
      $('modal-exercise').classList.remove('hidden');
    });
    $('exercise-search-input').addEventListener('input', renderExercisePickerList);
    $('exercise-picker-list').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-pick-exercise]');
      if (btn) addExerciseToDay(btn.dataset.pickExercise, btn.dataset.pickMode, btn.dataset.pickUnit);
    });
    $('custom-exercise-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('custom-ex-name').value.trim();
      const mode = $('custom-ex-mode').value;
      if (!name) return;
      addExerciseToDay(name, mode);
      e.target.reset();
    });

    $('rest-timer-card').addEventListener('click', (e) => {
      const preset = e.target.closest('[data-timer-sec]');
      if (preset) { startRestTimer(Number(preset.dataset.timerSec)); return; }
      if (e.target.id === 'btn-timer-pause') {
        if (state.timer.remaining > 0) {
          state.timer.running = !state.timer.running;
          updateTimerUI();
        }
      }
      if (e.target.id === 'btn-timer-reset') {
        clearInterval(state.timer.intervalId);
        state.timer.remaining = 0;
        state.timer.running = false;
        state.timer.finished = false;
        updateTimerUI();
      }
    });

    $('exercise-list-container').addEventListener('click', async (e) => {
      const w = getOrCreateWorkout(state.selectedDate);

      const dismiss = e.target.closest('[data-dismiss-sug]');
      if (dismiss) {
        state.dismissedSuggestions[dismiss.dataset.dismissSug] = true;
        renderExerciseTab();
        return;
      }

      const addSet = e.target.closest('[data-add-set]');
      if (addSet) {
        const ex = w.exercises[Number(addSet.dataset.addSet)];
        if (ex) {
          ex.sets.push(ex.mode === 'cardio'
            ? { minutes: '', distance: '', steps: '', done: false }
            : { weight: '', reps: '', effort: '', done: false });
          await saveWorkout(w);
          renderExerciseTab();
        }
        return;
      }

      const copySet = e.target.closest('[data-copy-set]');
      if (copySet) {
        const ex = w.exercises[Number(copySet.dataset.copySet)];
        if (ex && ex.sets.length) {
          const prev = ex.sets[ex.sets.length - 1];
          ex.sets.push({ ...prev, done: false });
          await saveWorkout(w);
          renderExerciseTab();
        }
        return;
      }

      const finEx = e.target.closest('[data-finish-ex]');
      if (finEx) {
        const ex = w.exercises[Number(finEx.dataset.finishEx)];
        if (ex) {
          ex.finished = !ex.finished;
          await saveWorkout(w);
          renderExerciseTab();
        }
        return;
      }

      const delSet = e.target.closest('[data-del-set]');
      if (delSet) {
        const [exIdx, sIdx] = delSet.dataset.delSet.split(':').map(Number);
        if (w.exercises[exIdx]) {
          w.exercises[exIdx].sets.splice(sIdx, 1);
          await saveWorkout(w);
          renderExerciseTab();
        }
        return;
      }

      const delEx = e.target.closest('[data-del-exercise]');
      if (delEx) {
        const idx = Number(delEx.dataset.delExercise);
        const removed = w.exercises.splice(idx, 1)[0];
        await saveWorkout(w);
        renderExerciseTab();
        showToast(`Removed ${removed.name}`, async () => {
          w.exercises.splice(idx, 0, removed);
          await saveWorkout(w);
          renderExerciseTab();
        });
        return;
      }

      const bwUnit = e.target.closest('[data-bw-unit]');
      if (bwUnit) {
        const [exIdx, unit] = bwUnit.dataset.bwUnit.split(':');
        if (w.exercises[Number(exIdx)]) {
          w.exercises[Number(exIdx)].unit = unit;
          await saveWorkout(w);
          renderExerciseTab();
        }
      }
    });

    $('exercise-list-container').addEventListener('input', async (e) => {
      const w = getOrCreateWorkout(state.selectedDate);
      if (e.target.dataset.exNote !== undefined) {
        const ex = w.exercises[Number(e.target.dataset.exNote)];
        if (ex) {
          ex.note = e.target.value;
          await saveWorkout(w);
        }
        return;
      }
      if (e.target.dataset.ex !== undefined && e.target.dataset.field !== 'done') {
        const ex = w.exercises[Number(e.target.dataset.ex)];
        const s = ex && ex.sets[Number(e.target.dataset.set)];
        if (s) {
          s[e.target.dataset.field] = e.target.value === '' ? '' : Number(e.target.value);
          await saveWorkout(w);
          renderExerciseWeeklySummary();
        }
      }
    });

    $('exercise-list-container').addEventListener('change', async (e) => {
      if (e.target.dataset.field === 'done') {
        const w = getOrCreateWorkout(state.selectedDate);
        const ex = w.exercises[Number(e.target.dataset.ex)];
        const s = ex && ex.sets[Number(e.target.dataset.set)];
        if (s) {
          s.done = e.target.checked;
          await saveWorkout(w);
          renderExerciseWeeklySummary();
        }
      }
    });

    $('btn-load-template').addEventListener('click', openTemplatesModal);
    $('btn-save-template').addEventListener('click', async () => {
      const w = getOrCreateWorkout(state.selectedDate);
      if (!w.exercises.length) {
        showToast('Add at least one exercise before saving a template.');
        return;
      }
      const defaultName = w.workoutType === 'Custom' && w.customType ? w.customType : `${w.workoutType} Routine`;
      const name = prompt('Template name:', defaultName);
      if (!name || !name.trim()) return;
      const tpl = {
        id: uid('tpl'),
        name: name.trim(),
        workoutType: w.workoutType,
        customType: w.customType || '',
        exercises: w.exercises.map((ex) => ({
          name: ex.name,
          mode: ex.mode,
          unit: ex.unit || 'reps',
          setCount: Math.max(1, ex.sets.length)
        }))
      };
      await idbPut('workoutTemplates', tpl);
      state.workoutTemplates.push(tpl);
      showToast(`Saved template: ${tpl.name}`);
    });

    $('templates-list').addEventListener('click', async (e) => {
      const apply = e.target.closest('[data-apply-template]');
      if (apply) {
        const tpl = state.workoutTemplates.find((t) => t.id === apply.dataset.applyTemplate);
        if (!tpl) return;
        const w = getOrCreateWorkout(state.selectedDate);
        w.workoutType = tpl.workoutType;
        w.customType = tpl.customType || '';
        tpl.exercises.forEach((te) => {
          const sets = Array.from({ length: te.setCount || 3 }, () => (
            te.mode === 'cardio'
              ? { minutes: 20, distance: '', steps: '', done: false }
              : { weight: '', reps: '', effort: '', done: false }
          ));
          w.exercises.push({ id: uid('ex'), name: te.name, mode: te.mode, unit: te.unit || 'reps', note: '', finished: false, sets });
        });
        await saveWorkout(w);
        $('modal-templates').classList.add('hidden');
        renderExerciseTab();
        showToast(`Loaded ${tpl.name}`);
        return;
      }
      const del = e.target.closest('[data-del-template]');
      if (del) {
        const id = del.dataset.delTemplate;
        await idbDelete('workoutTemplates', id);
        state.workoutTemplates = state.workoutTemplates.filter((t) => t.id !== id);
        openTemplatesModal();
        showToast('Template deleted');
      }
    });

    // ===== EXPENSE EVENTS =====
    $('exp-type-toggle').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-essential]');
      if (!btn) return;
      state.expenseQuickEssential = btn.dataset.essential === 'true';
      document.querySelectorAll('#exp-type-toggle .seg-btn').forEach((b) => b.classList.toggle('active', b === btn));
    });
    $('edit-exp-type-toggle').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-essential]');
      if (!btn) return;
      state.expenseEditEssential = btn.dataset.essential === 'true';
      document.querySelectorAll('#edit-exp-type-toggle .seg-btn').forEach((b) => b.classList.toggle('active', b === btn));
    });

    $('expense-quick-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const amount = Number($('exp-amount').value);
      const title = $('exp-title').value.trim();
      const date = $('exp-date').value || state.selectedDate;
      if (!Number.isFinite(amount) || amount <= 0 || !title) {
        showToast('Enter a valid amount and title.');
        return;
      }
      const entry = {
        id: uid('exp'),
        date,
        title,
        amount,
        category: $('exp-category').value,
        payment: $('exp-payment').value,
        essential: state.expenseQuickEssential,
        note: $('exp-note').value.trim(),
        createdAt: Date.now(),
        isSample: false
      };
      await idbPut('expenses', entry);
      state.expenses.push(entry);
      $('exp-amount').value = '';
      $('exp-title').value = '';
      $('exp-note').value = '';
      renderExpensesTab();
      showToast(`Added ${formatRs(amount)} expense`);
    });

    $('exp-month-filter').addEventListener('change', (e) => {
      if (e.target.value) {
        state.expenseFilter.month = e.target.value;
        renderExpensesTab();
      }
    });
    $('exp-search-input').addEventListener('input', (e) => {
      state.expenseFilter.search = e.target.value;
      renderExpensesTab();
    });
    $('exp-cat-filter').addEventListener('change', (e) => {
      state.expenseFilter.category = e.target.value;
      renderExpensesTab();
    });

    $('expense-list-container').addEventListener('click', (e) => {
      const row = e.target.closest('[data-edit-expense]');
      if (row) openEditExpenseModal(row.dataset.editExpense);
    });

    $('expense-edit-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const id = $('edit-exp-id').value;
      const existing = state.expenses.find((x) => x.id === id);
      if (!existing) return;
      const updated = {
        ...existing,
        amount: Number($('edit-exp-amount').value) || 0,
        date: $('edit-exp-date').value,
        title: $('edit-exp-title').value.trim(),
        category: $('edit-exp-category').value,
        payment: $('edit-exp-payment').value,
        essential: state.expenseEditEssential,
        note: $('edit-exp-note').value.trim()
      };
      await idbPut('expenses', updated);
      state.expenses = state.expenses.map((x) => (x.id === id ? updated : x));
      $('modal-expense-edit').classList.add('hidden');
      renderExpensesTab();
      showToast('Expense updated');
    });

    $('btn-delete-expense').addEventListener('click', async () => {
      const id = $('edit-exp-id').value;
      const target = state.expenses.find((x) => x.id === id);
      if (!target) return;
      const ok = await openConfirm({
        title: 'Delete Expense?',
        message: `Delete "${target.title}" (${formatRs(target.amount)})?`,
        okText: 'Delete'
      });
      if (!ok) return;
      await idbDelete('expenses', id);
      state.expenses = state.expenses.filter((x) => x.id !== id);
      $('modal-expense-edit').classList.add('hidden');
      renderExpensesTab();
      showToast(`Deleted "${target.title}"`, async () => {
        await idbPut('expenses', target);
        state.expenses.push(target);
        renderExpensesTab();
      });
    });

    $('btn-open-recurring').addEventListener('click', () => {
      renderRecurringListModal();
      $('modal-recurring').classList.remove('hidden');
    });
    $('recurring-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const item = {
        id: uid('rec'),
        title: $('rec-title').value.trim(),
        amount: Number($('rec-amount').value) || 0,
        category: $('rec-category').value,
        dayOfMonth: Math.min(31, Math.max(1, Number($('rec-day').value) || 1)),
        active: $('rec-active').value === 'true'
      };
      if (!item.title || item.amount <= 0) return;
      await idbPut('recurringExpenses', item);
      state.recurringExpenses.push(item);
      e.target.reset();
      $('rec-day').value = 1;
      renderRecurringListModal();
      renderExpensesTab();
      showToast('Recurring item saved');
    });
    $('recurring-list').addEventListener('click', async (e) => {
      const toggle = e.target.closest('[data-toggle-rec]');
      if (toggle) {
        const item = state.recurringExpenses.find((r) => r.id === toggle.dataset.toggleRec);
        if (item) {
          item.active = !item.active;
          await idbPut('recurringExpenses', item);
          renderRecurringListModal();
          renderExpensesTab();
        }
        return;
      }
      const del = e.target.closest('[data-del-rec]');
      if (del) {
        const id = del.dataset.delRec;
        await idbDelete('recurringExpenses', id);
        state.recurringExpenses = state.recurringExpenses.filter((r) => r.id !== id);
        renderRecurringListModal();
        renderExpensesTab();
        showToast('Recurring item removed');
      }
    });

    $('recurring-prompt-banner').addEventListener('click', async (e) => {
      const ym = state.expenseFilter.month;
      if (e.target.id === 'btn-skip-rec-month') {
        markRecurringPrompted(ym);
        renderExpensesTab();
        showToast(`Skipped recurring items for ${formatMonthLabel(ym)}`);
      }
      if (e.target.id === 'btn-add-rec-month') {
        const checked = Array.from(document.querySelectorAll('.rec-prompt-cb:checked')).map((c) => c.value);
        const maxDay = daysInMonth(ym);
        let added = 0;
        for (const recId of checked) {
          const r = state.recurringExpenses.find((x) => x.id === recId);
          if (!r) continue;
          const dayStr = String(Math.min(maxDay, r.dayOfMonth)).padStart(2, '0');
          const exp = {
            id: uid('exp'),
            date: `${ym}-${dayStr}`,
            title: r.title,
            amount: r.amount,
            category: r.category,
            payment: 'Bank',
            essential: true,
            note: 'Recurring',
            recurringId: r.id,
            createdAt: Date.now(),
            isSample: false
          };
          await idbPut('expenses', exp);
          state.expenses.push(exp);
          added++;
        }
        markRecurringPrompted(ym);
        renderExpensesTab();
        showToast(`Added ${added} recurring expense${added === 1 ? '' : 's'}`);
      }
    });

    // Horizontal touch swipe between main screens
    let swipeStartX = 0;
    let swipeStartY = 0;
    let swipeActive = false;
    const mainEl = document.querySelector('.app-main');
    if (mainEl) {
      mainEl.addEventListener('touchstart', (e) => {
        if (e.touches.length !== 1) return;
        const anyModalOpen = !!document.querySelector('.modal-backdrop:not(.hidden)');
        if (anyModalOpen) return;
        const tag = (e.target.tagName || '').toLowerCase();
        if (['input', 'select', 'textarea'].includes(tag) || e.target.closest('.subtabs')) return;
        swipeStartX = e.touches[0].clientX;
        swipeStartY = e.touches[0].clientY;
        swipeActive = true;
      }, { passive: true });

      mainEl.addEventListener('touchend', (e) => {
        if (!swipeActive || !e.changedTouches.length) return;
        swipeActive = false;
        const dx = e.changedTouches[0].clientX - swipeStartX;
        const dy = e.changedTouches[0].clientY - swipeStartY;
        if (Math.abs(dx) < 58 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
        const curIdx = TAB_ORDER.indexOf(state.activeTab);
        if (curIdx === -1) return;
        if (dx < 0 && curIdx < TAB_ORDER.length - 1) {
          setActiveTab(TAB_ORDER[curIdx + 1], 1);
        } else if (dx > 0 && curIdx > 0) {
          setActiveTab(TAB_ORDER[curIdx - 1], -1);
        }
      }, { passive: true });
    }

    const syncOnlineStatus = () => {
      $('offline-badge').classList.toggle('hidden', navigator.onLine);
    };
    window.addEventListener('online', syncOnlineStatus);
    window.addEventListener('offline', syncOnlineStatus);
    syncOnlineStatus();
  }

  // ==================== SERVICE WORKER & INIT ====================
  function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./service-worker.js').catch(() => { /* ignore */ });
      });
    }
  }

  async function init() {
    loadSettings();
    applyTheme(state.theme);
    populateExpenseSelects();
    db = await openDB();
    await loadAllData();
    bindEvents();
    $('smart-meal-select').value = defaultMealByHour();
    $('exp-date').value = state.selectedDate;
    if ($('weight-date-input')) $('weight-date-input').value = state.selectedDate;
    $('exp-month-filter').value = state.expenseFilter.month;
    setActiveTab(state.activeTab);
    registerServiceWorker();

    if (!state.settings.setupDone) {
      $('modal-setup').classList.remove('hidden');
    }
  }

  init();
})();
