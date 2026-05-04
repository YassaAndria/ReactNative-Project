import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ThemeContext = createContext();

export const lightTheme = {
  bg: '#F8FAFC',
  card: '#FFFFFF',
  text: '#0F172A',
  subText: '#64748B',
  accent: '#06B6D4',
  accentSoft: '#CFFAFE',
  border: '#E2E8F0',
  inputBg: '#F1F5F9',
  tabBar: '#FFFFFF',
  statusBar: 'dark-content',
  shimmer: ['#E2E8F0', '#F1F5F9'],
};

export const darkTheme = {
  bg: '#0B0F19',
  card: '#151C2C',
  text: '#F8FAFC',
  subText: '#94A3B8',
  accent: '#00E5FF',
  accentSoft: '#00333D',
  border: '#1E293B',
  inputBg: '#151C2C',
  tabBar: '#0B0F19',
  statusBar: 'light-content',
  shimmer: ['#151C2C', '#1E293B'],
};

const ThemeContext2 = createContext();

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem('theme').then(val => {
      if (val !== null) setIsDark(val === 'dark');
    });
  }, []);

  const toggleTheme = async () => {
    const next = !isDark;
    setIsDark(next);
    await AsyncStorage.setItem('theme', next ? 'dark' : 'light');
  };

  const theme = isDark ? darkTheme : lightTheme;

  return (
    <ThemeContext2.Provider value={{ theme, isDark, toggleTheme }}>
      {children}
    </ThemeContext2.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext2);
