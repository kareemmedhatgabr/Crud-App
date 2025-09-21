import React, { createContext, useState } from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";

export const ThemeContext = createContext();

export const ThemeContextProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

const theme = createTheme({
  palette: {
    mode: darkMode ? "dark" : "light",
    background: {
      default: darkMode ? "#121212" : "#ffffff",  // ✅ خلي الخلفية كلها تتغير
      paper: darkMode ? "#1e1e1e" : "#f5f5f5",
    },
    text: {
      primary: darkMode ? "#ffffff" : "#000000",
    },
  },
});


  return (
    <ThemeContext.Provider value={{ darkMode, toggleDarkMode }}>
      <ThemeProvider theme={theme}>{children}</ThemeProvider>
    </ThemeContext.Provider>
  );
};
