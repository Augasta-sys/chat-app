import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const ThemeContext = createContext(null);

const getInitialTheme = () => {
  const savedTheme =
    localStorage.getItem("chat-app-theme");

  if (
    savedTheme === "light" ||
    savedTheme === "dark" ||
    savedTheme === "system"
  ) {
    return savedTheme;
  }

  return "light";
};

export function ThemeProvider({ children }) {
  const [theme, setTheme] =
    useState(getInitialTheme);

  useEffect(() => {
    const root = document.documentElement;

    const updateDocumentTheme = () => {
      let dark = false;

      if (theme === "dark") {
        dark = true;
      }

      if (theme === "system") {
        dark = window.matchMedia(
          "(prefers-color-scheme: dark)"
        ).matches;
      }

      root.classList.toggle("dark", dark);

      root.style.colorScheme = dark
        ? "dark"
        : "light";
    };

    updateDocumentTheme();

    localStorage.setItem(
      "chat-app-theme",
      theme
    );

    if (theme !== "system") {
      return;
    }

    const mediaQuery =
      window.matchMedia(
        "(prefers-color-scheme: dark)"
      );

    const handleSystemThemeChange = () => {
      updateDocumentTheme();
    };

    mediaQuery.addEventListener(
      "change",
      handleSystemThemeChange
    );

    return () => {
      mediaQuery.removeEventListener(
        "change",
        handleSystemThemeChange
      );
    };
  }, [theme]);

  const toggleTheme = () => {
    setTheme((currentTheme) => {
      if (currentTheme === "dark") {
        return "light";
      }

      return "dark";
    });
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(
    ThemeContext
  );

  if (!context) {
    throw new Error(
      "useTheme must be used inside ThemeProvider"
    );
  }

  return context;
}