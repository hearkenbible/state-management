import type { PassageDef, VerseText } from "$lib/const";

const themes = ["light", "dark"] as const;
export type ThemeState = {
  mode: (typeof themes)[number];
};

export type ZoomState = {
  zoomLevel: number;
  buttons: {
    smaller: { enabled: boolean };
    larger: { enabled: boolean };
  };
};

export const translationKeys = ["ASV", "BSB", "CEB", "CSB", "ESV", "HCSB", "KJV", "LSB", "NASB", "NET", "NIV", "NKJV", "NLT", "NRSVCE", "NRSVUE", "RSV", "WEB"] as const;
export type TranslationKey = (typeof translationKeys)[number];
export type TranslationMeta = {
  p: number;
  s: boolean;
  enabled: boolean;
};
export type TranslationSet = Record<TranslationKey, TranslationMeta>;

export type TranslationState = {
  selectedTranslations: TranslationKey[];
  enabledTranslations: Partial<TranslationSet>;
  translations: TranslationSet;
  includeApocrypha: boolean;
};

export const optionKeys = ["crossReferences", "footnotes", "redLetter", "serifFont", "highlightPoetry"] as const;
export type OptionKey = (typeof optionKeys)[number];
export type OptionState = Record<OptionKey, boolean>;

export const switchKeys = ["profile", "sidebar", "asideTopics", "asideBooks", "asideBlog", "asideAdditionalResources", "asideSettings", "abbreviatedBooks", "bibleNavigation", "abbreviatedChapters", "bookNavigation", "tabsPane"] as const;
export type SwitchKey = (typeof switchKeys)[number];
export type SwitchState = Record<SwitchKey, boolean>;

export type Buttons = {
  smaller: { enabled: boolean };
  larger: { enabled: boolean };
  decrement?: { enabled: boolean };
  increment?: { enabled: boolean };
};

export interface MemorizationPlaybackOptions {
  leadingText: boolean;
  trailingText: boolean;
  rest: boolean;
  resetText: boolean;
  textToSpeech: boolean;
}

export type MemorizationVerseOptions = {
  at: number | null;
  plus: number | null;
  reps: number | null;
  adv: number | null;
};

export type MemorizationTextOptions = {
  verseByVerse: boolean;
  breakOnPunctuation: boolean;
  padVerses: boolean;
};

export type MemorizationGrammar = {
  noun: boolean;
  verb: boolean;
  pronoun: boolean;
  adverb: boolean;
  adjective: boolean;
  determiner: boolean;
  preposition: boolean;
  conjunction: boolean;
};

export type MemorizationSwitches = {
  info: boolean;
  sidebar: boolean;
  asideSettings: boolean;
  memoryBox: boolean;
  memorizationEnabled: boolean;
  memorizationMaximized: boolean;
};

export type MemorizationSettingsState = {
  zoomLevel: number;
  memoryBoxHeight: number;
  passagePlay: boolean;
  maxCharsPerLine: number;
  speed: number;
  speechRate: number;
  speechVoice: number;
  passageLoop: boolean;
  buttons: Buttons;
  playbackOptions: MemorizationPlaybackOptions;
  verseOptions: MemorizationVerseOptions;
  textOptions: MemorizationTextOptions;
  grammar: MemorizationGrammar;
  fillInTheBlank: MemorizationGrammar;
  switches: MemorizationSwitches;
};

export type ClientWidthSettingsState = {
  clientWidth: number;
  numCols: number;
};

export type TabPanelSettingsState = {
  selectedTab: string;
  tabPanelWidth: string;
  selectedBookIndex: number;
};

export type BibleChapterState = { book: string; chapter: number };

export type ReferenceChapterState = { title: string; translation: string };

export type PassageState = { id: number | null; title: string; translation: string };

export type PassageLSState = {
  id: number;
  title: string;
  translation: string;
  item: PassageDef;
  text: VerseText[];
};

export type AppStateSnapshot = {
  theme: ThemeState;
  zoom: ZoomState;
  translations: TranslationState;
  options: OptionState;
  switches: SwitchState;
  memorizationSettings: MemorizationSettingsState;
  clientWidthSettings: ClientWidthSettingsState;
  tabPanelSettings: TabPanelSettingsState;
  bibleChapter: BibleChapterState;
  referenceChapter: ReferenceChapterState;
  passage: PassageState;
  passageLS: PassageLSState;
};
