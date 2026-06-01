export type Lang = "en" | "vi";

export const t: Record<Lang, {
  brand: string;
  inspire: string;
  placeholder: string;
  saved: string;
  words: (n: number) => string;
  readTime: (m: number) => string;
  toggleTheme: string;
  toggleLang: string;
}> = {
  en: {
    brand: "Viator",
    inspire: "Inspire Me",
    placeholder: "Begin writing…",
    saved: "✓ Saved",
    words: (n) => `${n.toLocaleString()} ${n === 1 ? "word" : "words"}`,
    readTime: (m) => `${m} min read`,
    toggleTheme: "Toggle theme",
    toggleLang: "VI",
  },
  vi: {
    brand: "Viator",
    inspire: "Truyền Cảm Hứng",
    placeholder: "Bắt đầu viết…",
    saved: "✓ Đã lưu",
    words: (n) => `${n.toLocaleString()} từ`,
    readTime: (m) => `${m} phút đọc`,
    toggleTheme: "Đổi giao diện",
    toggleLang: "EN",
  },
};
