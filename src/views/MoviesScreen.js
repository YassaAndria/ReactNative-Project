import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  View, Text, TextInput, FlatList, StyleSheet,
  TouchableOpacity, ActivityIndicator, StatusBar,
} from 'react-native';
import { useTheme } from '../store/ThemeContext';
import MovieCard from '../ui/MovieCard';
import { fetchPopular, searchMovies } from '../services/api';

export default function MoviesScreen({ navigation }) {
  const { theme } = useTheme();
  const [movies, setMovies] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);
  const [page, setPage] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);
  const searchTimer = useRef(null);

  useEffect(() => {
    loadPopular(1);
  }, []);

  const loadPopular = async (p) => {
    try {
      if (p === 1) setLoading(true);
      else setLoadingMore(true);
      const data = await fetchPopular(p);
      const results = data.results || [];
      setMovies(prev => p === 1 ? results : [...prev, ...results]);
      setPage(p);
    } catch (e) {
      console.log('Movies load error', e);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  const handleSearch = useCallback((text) => {
    setQuery(text);
    if (searchTimer.current) clearTimeout(searchTimer.current);
    if (!text.trim()) {
      setSearchResults([]);
      setSearching(false);
      return;
    }
    setSearching(true);
    searchTimer.current = setTimeout(async () => {
      try {
        const data = await searchMovies(text.trim());
        setSearchResults(data.results || []);
      } catch (e) {
        console.log('Search error', e);
      } finally {
        setSearching(false);
      }
    }, 300);
  }, []);

  const clearSearch = () => {
    setQuery('');
    setSearchResults([]);
    setSearching(false);
  };

  const displayData = query.trim() ? searchResults : movies;
  const goDetail = (movie) => navigation.navigate('MovieDetail', { movie });

  const s = styles(theme);

  return (
    <View style={[s.container, { backgroundColor: theme.bg }]}>
      <StatusBar barStyle={theme.statusBar} backgroundColor={theme.bg} />

      <View style={s.header}>
        <Text style={[s.headerTitle, { color: theme.text }]}>Movies</Text>
        <View style={[s.searchRow, { backgroundColor: theme.inputBg, borderColor: theme.border }]}>
          <View style={s.searchIconWrap}>
            <Text style={s.searchIconEmoji}></Text>
          </View>
          <TextInput
            style={[s.searchInput, { color: theme.text }]}
            placeholder="Search movies..."
            placeholderTextColor={theme.subText}
            value={query}
            onChangeText={handleSearch}
            returnKeyType="search"
            autoCorrect={false}
          />
          {searching && <ActivityIndicator size="small" color={theme.accent} style={{ marginRight: 12 }} />}
          {query.length > 0 && !searching && (
            <TouchableOpacity onPress={clearSearch} style={s.clearBtn}>
              <Text style={[s.clearText, { color: theme.subText }]}>✕</Text>
            </TouchableOpacity>
          )}
        </View>
        {query.trim() && (
          <Text style={[s.resultCount, { color: theme.subText }]}>
            {searchResults.length} results for "{query}"
          </Text>
        )}
      </View>

      {loading ? (
        <View style={s.loadingWrap}>
          <ActivityIndicator size="large" color={theme.accent} />
        </View>
      ) : (
        <FlatList
          data={displayData}
          keyExtractor={m => m.id.toString()}
          numColumns={2}
          columnWrapperStyle={s.columnWrapper}
          contentContainerStyle={s.listContent}
          renderItem={({ item }) => <MovieCard movie={item} onPress={goDetail} />}
          showsVerticalScrollIndicator={false}
          onEndReached={() => {
            if (!query.trim() && !loadingMore) loadPopular(page + 1);
          }}
          onEndReachedThreshold={0.4}
          ListFooterComponent={loadingMore ? <ActivityIndicator color={theme.accent} style={{ marginVertical: 20 }} /> : null}
          ListEmptyComponent={
            <View style={s.empty}>
              <Text style={s.emptyEmoji}>🔭</Text>
              <Text style={[s.emptyText, { color: theme.subText }]}>No movies found</Text>
            </View>
          }
        />
      )}
    </View>
  );
}

const styles = (theme) => StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 20, paddingTop: 56, paddingBottom: 16 },
  headerTitle: { fontSize: 28, fontWeight: '900', marginBottom: 16, letterSpacing: -0.5 },
  searchRow: {
    flexDirection: 'row', alignItems: 'center',
    borderRadius: 16, borderWidth: 1,
    height: 52, overflow: 'hidden',
  },
  searchIconWrap: {
    width: 50, height: '100%', alignItems: 'center', justifyContent: 'center',
    borderRightWidth: 1, borderRightColor: theme.border,
  },
  searchIconEmoji: { fontSize: 18 },
  searchInput: { flex: 1, height: '100%', paddingHorizontal: 14, fontSize: 15 },
  clearBtn: { paddingHorizontal: 14, paddingVertical: 8 },
  clearText: { fontSize: 16, fontWeight: '700' },
  resultCount: { fontSize: 13, marginTop: 10 },
  listContent: { paddingHorizontal: 20, paddingBottom: 40 },
  columnWrapper: { justifyContent: 'space-between' },
  loadingWrap: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  empty: { alignItems: 'center', marginTop: 80 },
  emptyEmoji: { fontSize: 52, marginBottom: 12 },
  emptyText: { fontSize: 16 },
});
