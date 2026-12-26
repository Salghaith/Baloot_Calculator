export const TEAM_NAMES = {
  team1: "لــــــــنا",
  team2: "لـهـــم",
};

export const COMMON_STRINGS = {
  back: "رجوع",
};

export const HOME_STRINGS = {
  startGame: "بداية صكة",
  draw: "دق الولد",
  history: "السجل",
  settings: "الإعدادات",
};

export const CALCULATOR_STRINGS = {
  undo: "تراجع",
  newGame: "صكة جديدة",
  submit: "قيد",
  takePhoto: "صور مع اكه",
  removePhoto: "حذف الصورة",
};

export const HISTORY_STRINGS = {
  title: "السجل",
  empty: "ما فيه صكات منتهية للحين",
  emptyHint: "أي صكة تخلص بتلقاها هنا",
  winner: (winnerName) => `الفوز ${winnerName}`,
};

export const DRAW_STRINGS = {
  title: "دق الولد",
  playerCount: "عدد اللاعبين",
  addPlayer: "زيادة لاعب",
  removePlayer: "إنقاص لاعب",
  start: "ابدأ الدق",
  drawing: "جاري الدق...",
  restart: "دق مرة ثانية",
  hint: "اللي يطلع له ولد يلعب، والباقي الله يعينهم",
  player: (number) => `لاعب ${number}`,
  redTeam: "الأحمر",
  blackTeam: "الأسود",
  and: " و ",
};

/** What the players left out of the game have to do. */
export const DRAW_PENALTIES = [
  { icon: "coffee", text: "عليك القهوة والشاي" },
  { icon: "pizza", text: "اطلب العشا وأنت ساكت" },
  { icon: "popcorn", text: "متفرج وبدون تعليق" },
  { icon: "cup-water", text: "مسؤول الثلج والبيبسي" },
  { icon: "moped", text: "مشوار البقالة عليك" },
  { icon: "broom", text: "نظف المكان بعدنا" },
  { icon: "sleep", text: "خذ لك غفوة ونصحيك بعدين" },
  { icon: "microphone-variant", text: "أنت معلق الصكة" },
];

export const SETTINGS_STRINGS = {
  title: "الإعدادات",
  theme: "ألوان اللعبة",
  themes: { classic: "كلاسيكي", night: "ليلي", desert: "صحراوي" },
  numerals: "الأرقام",
  numeralOptions: { english: "123", arabic: "١٢٣" },
  textSize: "حجم الخط",
  textSizeDescription: "يكبر الخط في كل شاشات التطبيق",
  textSizeOptions: { normal: "عادي", large: "كبير", extraLarge: "كبير جدا" },
  savePhotos: "حفظ الصور في الألبوم",
  savePhotosDescription: "كل صورة تلتقطها في الصكة تنحفظ في ألبوم جوالك",
};

export const DIALOG_STRINGS = {
  cancel: "إلغاء",
  confirm: "تأكيد",
  yes: "نعم",
  no: "لا",
  newGameTitle: "صكة جديدة؟",
  undoTitle: "تراجع؟",
  winTitle: (winnerName) => ` الف مبروك الفوز ${winnerName}`,
  winMessage: "هل تريد بدأ صكة جديدة؟",
  openSettings: "فتح الإعدادات",
  cameraDeniedTitle: "الكاميرا غير مسموحة",
  cameraDeniedMessage: "اسمح للتطبيق باستخدام الكاميرا من إعدادات الجوال",
  cameraErrorTitle: "تعذر فتح الكاميرا",
  cameraErrorMessage: "الكاميرا غير متاحة على هذا الجهاز",
  savePhotoErrorTitle: "ما انحفظت الصورة في الألبوم",
  savePhotoErrorMessage:
    "تأكد من السماح للتطبيق بإضافة الصور من إعدادات الجوال",
};
