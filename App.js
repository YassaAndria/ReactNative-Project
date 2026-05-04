import React from 'react';
import { AuthProvider } from './src/store/AuthContext';
import { ThemeProvider } from './src/store/ThemeContext';
import { MovieProvider } from './src/store/MovieContext';
import AppNavigator from './src/routes/AppNavigator';

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <MovieProvider>
          <AppNavigator />
        </MovieProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
