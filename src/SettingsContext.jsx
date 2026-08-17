import { createContext, useContext, useEffect, useState} from "react";

const SettingsContext = createContext(null);

const STORAGE_KEY = "app-settings";

const DEFAULT_SETTINGS = {
    theme: "light",
    language: "en"
};

function getInitialSettings() {
    try {
        const savedSettings = localStorage.getItem(STORAGE_KEY);

        if (!savedSettings) {
            return DEFAULT_SETTINGS;
        }

        const parsedSettings = JSON.parse(savedSettings);

        return {
            theme :
                parsedSettings.theme === "dark" ? "dark" : DEFAULT_SETTINGS.theme,
            language : 
                parsedSettings.language === "th" ? "th" : DEFAULT_SETTINGS.language
        };
    } catch {
        return DEFAULT_SETTINGS;
    }
}

export function SettingsProvider({ children }) {
    const [settings, setSettings] = useState(getInitialSettings);

    useEffect(() => {
        localStorage.setItem(
            STORAGE_KEY, JSON.stringify(settings)
        );

        document.documentElement.dataset.theme = settings.theme;
        document.documentElement.lang = settings.language;
    }, [settings]);

    function setTheme(theme) {
        if (theme !== "light" && theme !== "dark") return;

        setSettings((currentSettings) => ({
            ...currentSettings, theme,
        }));
    }

    function setLanguage(language) {
        if (language !== "en" && language !== "th") return;

        setSettings((currentSettings) => ({
            ...currentSettings, language
        }));
    }

    function resetSettings() {
        setSettings(DEFAULT_SETTINGS);
    }

    return (
        <SettingsContext.Provider
          value = {{
            theme: settings.theme, 
            language: settings.language,
            setTheme,
            setLanguage,
            resetSettings
          }}
        >
            {children}
        </SettingsContext.Provider>
    );
}

export function useSettings() {
    const context = useContext(SettingsContext);

    if (!context) {
        throw new Error(
            "userSettings must be used inside SettingsProvider",
        );
    }

    return context;
}