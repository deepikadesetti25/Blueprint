import React, { createContext, useContext, useState } from 'react';

const ThemeContext = createContext({
  theme: 'light',
  primaryColor: '#2563EB',
  setPrimaryColor: () => {},
});

export const ThemeProvider = ({ children }) => {
  const [theme] = useState('light'); // Strictly light mode as requested
  const [primaryColor, setPrimaryColor] = useState('#2563EB');

  return (
    <ThemeContext.Provider value={{ theme, primaryColor, setPrimaryColor }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
