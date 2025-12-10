"use client";

import { useState } from "react";

export default function Theme() {
  const [theme, setTheme] = useState("Light");

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === "Light" ? "Dark" : "Light"));
  };

  const themeStyles = {
    backgroundColor: theme === "Light" ? "#ffffff" : "#333333",
    color: theme === "Light" ? "#000000" : "#ffffff",
    minHeight: "100vh",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "30px",
  };

  const btnStyles = {
    borderRadius: "20px",
    width: "200px",
    height: "50px",
    backgroundColor: "#737373cc",
    cursor: "pointer",
  };

  return (
    <div style={themeStyles}>
      <h1>Theme Switcher</h1>
      <p>This page allows you to switch between light and dark themes.</p>
      <button onClick={toggleTheme} style={btnStyles}>
        Toggle to {theme === "Light" ? "Dark" : "Light"} Mode
      </button>
    </div>
  );
}
