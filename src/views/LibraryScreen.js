import React, { useState } from 'react';
import {
  View, Text, FlatList, StyleSheet, StatusBar,
  TouchableOpacity, Image,
} from 'react-native';
import { useTheme } from '../store/ThemeContext';
import { useMovies } from '../store/MovieContext';
import MovieCard from '../ui/MovieCard';

export default function LibraryScreen({ navigation }) {
  const { theme } = useTheme();
  const { favorites, watched, removeWatched, toggleFavorite } = useMovies();
  const [tab, setTab] = useState('favorites');

  const goDetail = (movie) => navigation.navigate('MovieDetail', { movie });

  const data = tab === 'favorites' ? favorites : watched;
  const s = styles(theme);

  return (
    <View style={[s.container, { backgroundColor: theme.bg }]}>
      <StatusBar barStyle={theme.statusBar} backgroundColor={theme.bg} />

      <View style={s.header}>
        <Text style={[s.title, { color: theme.text }]}>My Library</Text>
        <View style={[s.tabs, { backgroundColor: theme.inputBg }]}>
          <TouchableOpacity
            style={[s.tab, tab === 'favorites' && [s.tabActive, { backgroundColor: theme.accent }]]}
            onPress={() => setTab('favorites')}
          >
            <Text style={[s.tabText, { color: tab === 'favorites' ? '#fff' : theme.subText }]}>
              Favorites ({favorites.length})
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[s.tab, tab === 'watched' && [s.tabActive, { backgroundColor: theme.accent }]]}
            onPress={() => setTab('watched')}
          >
            <Text style={[s.tabText, { color: tab === 'watched' ? '#fff' : theme.subText }]}>
              Watched ({watched.length})
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {data.length === 0 ? (
        <View style={s.empty}>
          <Text style={s.emptyEmoji}>{tab === 'favorites' ? '🎭' : '📽️'}</Text>
          <Text style={[s.emptyTitle, { color: theme.text }]}>
            {tab === 'favorites' ? 'No favorites yet' : 'Nothing watched yet'}
          </Text>
          <Text style={[s.emptySub, { color: theme.subText }]}>
            {tab === 'favorites'
              ? 'Tap ❤️ on any movie to save it here'
              : 'Mark movies as watched to track them'}
          </Text>
        </View>
      ) : (
        <FlatList
          data={data}
          keyExtractor={m => m.id.toString()}
          numColumns={2}
          columnWrapperStyle={s.row}
          contentContainerStyle={s.listContent}
          renderItem={({ item }) => (
            <MovieCard
              movie={item}
              onPress={goDetail}
              onRemove={tab === 'watched' ? removeWatched : null}
            />
          )}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = (theme) => StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 20, paddingTop: 56, paddingBottom: 16 },
  title: { fontSize: 28, fontWeight: '900', marginBottom: 16 },
  tabs: {
    flexDirection: 'row', borderRadius: 14, padding: 4,
  },
  tab: {
    flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 12,
  },
  tabActive: {},
  tabText: { fontSize: 13, fontWeight: '700' },
  listContent: { paddingHorizontal: 20, paddingBottom: 40 },
  row: { justifyContent: 'space-between' },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingBottom: 80 },
  emptyEmoji: { fontSize: 64, marginBottom: 16 },
  emptyTitle: { fontSize: 20, fontWeight: '800', marginBottom: 8 },
  emptySub: { fontSize: 14, textAlign: 'center', paddingHorizontal: 40 },
});
