import { useSettings } from "../SettingsContext";

const translations = {
  en: {
    settings: "Settings",
    theme: "Theme",
    light: "Light",
    dark: "Dark",
    language: "Language",
    english: "English",
    thai: "Thai",
    reset: "Reset settings",
  },
  th: {
    settings: "การตั้งค่า",
    theme: "ธีม",
    light: "สว่าง",
    dark: "มืด",
    language: "ภาษา",
    english: "อังกฤษ",
    thai: "ไทย",
    reset: "คืนค่าเริ่มต้น",
  },
};

export default function SettingsPanel() {
  const {
    theme,
    language,
    setTheme,
    setLanguage,
    resetSettings,
  } = useSettings();

  const text = translations[language];

  return (
    <section className="settings-panel">
      <h2>{text.settings}</h2>

      <div className="setting-group">
        <h3>{text.theme}</h3>

        <button
          type="button"
          className={theme === "light" ? "selected" : ""}
          aria-pressed={theme === "light"}
          onClick={() => setTheme("light")}
        >
          {text.light}
        </button>

        <button
          type="button"
          className={theme === "dark" ? "selected" : ""}
          aria-pressed={theme === "dark"}
          onClick={() => setTheme("dark")}
        >
          {text.dark}
        </button>
      </div>

      <div className="setting-group">
        <h3>{text.language}</h3>

        <button
          type="button"
          className={language === "en" ? "selected" : ""}
          aria-pressed={language === "en"}
          onClick={() => setLanguage("en")}
        >
          {text.english}
        </button>

        <button
          type="button"
          className={language === "th" ? "selected" : ""}
          aria-pressed={language === "th"}
          onClick={() => setLanguage("th")}
        >
          {text.thai}
        </button>
      </div>

      <button
        type="button"
        className="reset-button"
        onClick={resetSettings}
      >
        {text.reset}
      </button>
    </section>
  );
}