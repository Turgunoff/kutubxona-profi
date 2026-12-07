export type ReadingMode = "light" | "sepia" | "dark";
export type ReaderFont = "serif" | "sans";

export interface ReaderSettings {
  fontSize: number;
  /** "auto" — foydalanuvchi tanlamaguncha sayt mavzusiga (yorug'/tungi) ergashadi. */
  mode: ReadingMode | "auto";
  font: ReaderFont;
}

export const FONT_MIN = 14;
export const FONT_MAX = 30;
export const FONT_STEP = 2;

/** Modul darajasidagi barqaror qiymat (usePersistentState talabi). */
export const DEFAULT_SETTINGS: ReaderSettings = { fontSize: 18, mode: "auto", font: "serif" };

export const MODE_LABELS: Record<ReadingMode, string> = {
  light: "Oq",
  sepia: "Sepia",
  dark: "Tungi",
};

interface ModeTheme {
  root: string;
  bar: string;
  border: string;
  muted: string;
  hover: string;
  accentBg: string;
  accentText: string;
  progressTrack: string;
  panel: string;
  codeBg: string;
  swatch: string;
  selection: string;
}

export const MODE_THEMES: Record<ReadingMode, ModeTheme> = {
  light: {
    root: "bg-white text-[#1d2130]",
    bar: "bg-white/95",
    border: "border-black/[0.08]",
    muted: "text-[#6a7087]",
    hover: "hover:bg-black/[0.05]",
    accentBg: "bg-brand-700 text-white",
    accentText: "text-brand-700",
    progressTrack: "bg-black/[0.07]",
    panel: "bg-white",
    codeBg: "bg-[#f3f4f8]",
    swatch: "bg-white border-black/15",
    selection: "selection:bg-brand-100",
  },
  sepia: {
    root: "bg-[#f5edda] text-[#47372a]",
    bar: "bg-[#efe5cc]/95",
    border: "border-[#dccdab]",
    muted: "text-[#8a7354]",
    hover: "hover:bg-[#e6d9b9]",
    accentBg: "bg-[#8b6a3a] text-[#fff8ea]",
    accentText: "text-[#8b6a3a]",
    progressTrack: "bg-[#e2d4b3]",
    panel: "bg-[#f8f1e1]",
    codeBg: "bg-[#ece1c6]",
    swatch: "bg-[#f5edda] border-[#cdb98d]",
    selection: "selection:bg-[#e6cf9d]",
  },
  dark: {
    root: "bg-[#101217] text-[#d5d8e0]",
    bar: "bg-[#15181f]/95",
    border: "border-white/[0.08]",
    muted: "text-[#8890a3]",
    hover: "hover:bg-white/[0.07]",
    accentBg: "bg-brand-500 text-white",
    accentText: "text-brand-300",
    progressTrack: "bg-white/[0.08]",
    panel: "bg-[#181b23]",
    codeBg: "bg-white/[0.05]",
    swatch: "bg-[#101217] border-white/25",
    selection: "selection:bg-brand-800",
  },
};
