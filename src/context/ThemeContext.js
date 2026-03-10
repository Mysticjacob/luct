import React, { createContext, useContext, useState, useEffect } from 'react';
import { useColorScheme } from 'react-native';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const systemColorScheme = useColorScheme();
  const [isDarkMode, setIsDarkMode] = useState(systemColorScheme === 'dark');

  useEffect(() => {
    setIsDarkMode(systemColorScheme === 'dark');
  }, [systemColorScheme]);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const colors = {
    light: {
      primary: '#000000',      
      secondary: '#FFFFFF',     
      background: '#F5F5F5',
      surface: '#FFFFFF',
      text: '#000000',
      textSecondary: '#666666',
      border: '#E0E0E0',
      card: '#FFFFFF',
      shadow: 'rgba(0, 0, 0, 0.1)',
      accent: '#333333',
      success: '#4CAF50',
      warning: '#FF9800',
      iconBg: '#000000',       
      cardAccent: '#FF4757', 
    },
    dark: {
      primary: '#FFFFFF',       
      secondary: '#000000',    
      background: '#1A1A2E',
      surface: '#16213E',
      text: '#FFFFFF',
      textSecondary: '#B8B8B8',
      border: '#2D3748',
      card: '#16213E',
      shadow: 'rgba(0, 0, 0, 0.3)',
      accent: '#CCCCCC',
      success: '#4CAF50',
      warning: '#FF9800',
      iconBg: '#FFFFFF',
      cardAccent: '#FF6B6B',
    },
  };

  const theme = {
    colors: isDarkMode ? colors.dark : colors.light,
    isDarkMode,
    toggleTheme,
  };

  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};