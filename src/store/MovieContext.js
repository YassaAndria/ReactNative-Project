import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const MovieContext = createContext();

export const MovieProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);
  const [watched, setWatched] = useState([]);

  useEffect(() => {
    AsyncStorage.getItem('favorites').then(d => d && setFavorites(JSON.parse(d)));
    AsyncStorage.getItem('watched').then(d => d && setWatched(JSON.parse(d)));
  }, []);

  const saveFavorites = async (list) => {
    setFavorites(list);
    await AsyncStorage.setItem('favorites', JSON.stringify(list));
  };

  const saveWatched = async (list) => {
    setWatched(list);
    await AsyncStorage.setItem('watched', JSON.stringify(list));
  };

  const toggleFavorite = (movie) => {
    const exists = favorites.find(m => m.id === movie.id);
    const updated = exists ? favorites.filter(m => m.id !== movie.id) : [...favorites, movie];
    saveFavorites(updated);
  };

  const markWatched = (movie) => {
    const exists = watched.find(m => m.id === movie.id);
    if (!exists) saveWatched([movie, ...watched]);
  };

  const removeWatched = (movieId) => {
    saveWatched(watched.filter(m => m.id !== movieId));
  };

  const isFavorite = (movieId) => !!favorites.find(m => m.id === movieId);
  const isWatched = (movieId) => !!watched.find(m => m.id === movieId);

  return (
    <MovieContext.Provider value={{
      favorites, watched,
      toggleFavorite, markWatched, removeWatched,
      isFavorite, isWatched,
    }}>
      {children}
    </MovieContext.Provider>
  );
};

export const useMovies = () => useContext(MovieContext);
