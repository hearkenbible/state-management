import type { ThemeState, ZoomState, TranslationState, OptionState, SwitchState, MemorizationSettingsState, ClientWidthSettingsState, TabPanelSettingsState, BibleChapterState, ReferenceChapterState, PassageState, PassageStateLS } from "$lib/state/domain/types";

export const defaultTheme: ThemeState = { mode: "light" };

export const defaultZoom: ZoomState = {
  zoomLevel: 100,
  buttons: {
    smaller: { enabled: true },
    larger: { enabled: true },
  },
};

export const defaultTranslations: TranslationState = {
  selectedTranslations: ["BSB"],
  enabledTranslations: {
    ASV: { p: 1, s: false, enabled: true },
    BSB: { p: 2, s: true, enabled: true },
    KJV: { p: 7, s: false, enabled: true },
    WEB: { p: 15, s: false, enabled: true },
  },
  translations: {
    ASV: { p: 1, s: false, enabled: true },
    BSB: { p: 2, s: true, enabled: true },
    CEB: { p: 3, s: false, enabled: false },
    CSB: { p: 4, s: false, enabled: false },
    ESV: { p: 5, s: false, enabled: false },
    HCSB: { p: 6, s: false, enabled: false },
    KJV: { p: 7, s: false, enabled: true },
    LSB: { p: 8, s: false, enabled: false },
    NASB: { p: 9, s: false, enabled: false },
    NET: { p: 10, s: false, enabled: false },
    NIV: { p: 11, s: false, enabled: false },
    NLT: { p: 13, s: false, enabled: false },
    NKJV: { p: 14, s: false, enabled: false },
    NRSVCE: { p: 15, s: false, enabled: false },
    NRSVUE: { p: 16, s: false, enabled: false },
    RSV: { p: 17, s: false, enabled: false },
    WEB: { p: 18, s: false, enabled: true },
  },
  includeApocrypha: false,
};

export const defaultOptions: OptionState = {
  crossReferences: true,
  footnotes: true,
  redLetter: true,
  serifFont: false,
  highlightPoetry: true,
};

export const defaultSwitches: SwitchState = {
  profile: false,
  sidebar: false,
  asideTopics: false,
  asideBooks: false,
  asideBlog: false,
  asideAdditionalResources: false,
  asideSettings: false,
  abbreviatedBooks: false,
  bibleNavigation: true,
  abbreviatedChapters: false,
  bookNavigation: true,
  tabsPane: false,
};

export const defaultMemorizationSettings: MemorizationSettingsState = {
  zoomLevel: 100,
  memoryBoxHeight: 500,
  passagePlay: false,
  maxCharsPerLine: 24,
  speed: 1000,
  speechRate: 1.0,
  speechVoice: 0,
  passageLoop: false,
  buttons: {
    smaller: { enabled: true },
    larger: { enabled: true },
    decrement: { enabled: true },
    increment: { enabled: true },
  },
  playbackOptions: {
    leadingText: true,
    trailingText: true,
    rest: true,
    resetText: false,
    textToSpeech: true,
  },
  verseOptions: {
    at: 1,
    plus: 2,
    reps: 10,
    adv: null,
  },
  textOptions: {
    verseByVerse: false,
    breakOnPunctuation: false,
    padVerses: false,
  },
  grammar: {
    noun: true,
    verb: true,
    pronoun: true,
    adverb: true,
    adjective: true,
    determiner: true,
    preposition: true,
    conjunction: true,
  },
  fillInTheBlank: {
    noun: false,
    verb: false,
    pronoun: false,
    adverb: false,
    adjective: false,
    determiner: false,
    preposition: false,
    conjunction: false,
  },
  switches: {
    info: false,
    sidebar: true,
    asideSettings: true,
    memoryBox: false,
    memorizationEnabled: true,
    memorizationMaximized: false,
  },
};

export const defaultClientWidthSettings: ClientWidthSettingsState = {
  clientWidth: 600,
  numCols: 1,
};

export const defaultTabPanelSettings: TabPanelSettingsState = {
  selectedTab: "literaturePane",
  tabPanelWidth: "546px",
  selectedBookIndex: 1,
};

export const defaultBibleChapter: BibleChapterState = { book: "Genesis", chapter: 1 };

export const defaultReferenceChapter: ReferenceChapterState = { title: "", translation: "" };

export const defaultPassage: PassageState = { id: null, title: "", translation: "" };

export const defaultPassageLS: PassageStateLS = {
  id: 0,
  title: "",
  translation: "",
  item: {
    id: 0,
    pid: "",
    title: "",
    book: "",
    chapter: "",
    translations: {},
  },
  text: [{ vn: 0, text: [] }],
};
