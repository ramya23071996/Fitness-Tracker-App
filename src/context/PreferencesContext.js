import React, { createContext, useState } from 'react';

export const PreferencesContext = createContext();

export function PreferencesProvider({ children }) {
  const [preferences, setPreferences] = useState({
    theme: 'light',
    units: 'metric', // 'metric' = kg/km, 'imperial' = lb/miles
  });

  const toggleTheme = () => {
    setPreferences((prev) => ({
      ...prev,
      theme: prev.theme === 'light' ? 'dark' : 'light',
    }));
  };

  const toggleUnits = () => {
    setPreferences((prev) => ({
      ...prev,
      units: prev.units === 'metric' ? 'imperial' : 'metric',
    }));
  };

  return (
    <PreferencesContext.Provider
      value={{ preferences, toggleTheme, toggleUnits }}
    >
      {children}
    </PreferencesContext.Provider>
  );
}
