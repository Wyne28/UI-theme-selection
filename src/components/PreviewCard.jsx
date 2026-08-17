import { useSettings } from "../SettingsContext";

const translations = {
  en: {
    heading: "Preference preview",
    currentTheme: "Current Theme",
    currentLanguage: "Current Language",
    light: "Light",
    dark: "Dark",
    english: "English",
    thai: "Thai",
    message: "This is your preference preview.",
  },
  th: {
    heading: "ตัวอย่างการตั้งค่า",
    currentTheme: "ธีมปัจจุบัน",
    currentLanguage: "ภาษาปัจจุบัน",
    light: "สว่าง",
    dark: "มืด",
    english: "อังกฤษ",
    thai: "ไทย",
    message: "นี่คือหน้าตัวอย่างการตั้งค่า",
  },
};

export default function PreviewCard() {
  const { theme, language } = useSettings();
  const text = translations[language];

  return (
    <section className="preview-card">
      <h2>{text.heading}</h2>

      <p>
        <strong>{text.currentTheme}:</strong>{" "}
        {theme === "light" ? text.light : text.dark}
      </p>

      <p>
        <strong>{text.currentLanguage}:</strong>{" "}
        {language === "en" ? text.english : text.thai}
      </p>

      <p className="preview-message">{text.message}</p>
    </section>
  );
}