import React, { useEffect, useState, useCallback } from 'react';
import {
  View, Text, ScrollView, FlatList, TouchableOpacity,
  StyleSheet, StatusBar, ActivityIndicator, Dimensions, Image, RefreshControl,
} from 'react-native';
import { useAuth } from '../store/AuthContext';
import { useTheme } from '../store/ThemeContext';
import { useMovies } from '../store/MovieContext';
import MovieCard from '../ui/MovieCard';
import GenreChip from '../ui/GenreChip';
import { fetchTrending, fetchPopular, fetchByGenre, IMG_BASE, IMG_ORIGINAL, GENRES } from '../services/api';

const { width } = Dimensions.get('window');
const BANNER_H = 260;

export default function HomeScreen({ navigation }) {
  const { user } = useAuth();
  const { theme, isDark } = useTheme();
  const { watched } = useMovies();

  const [trending, setTrending] = useState([]);
  const [popular, setPopular] = useState([]);
  const [genreMovies, setGenreMovies] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState(GENRES[0]);
  const [bannerIndex, setBannerIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = useCallback(async () => {
    try {
      const [t, p, g] = await Promise.all([
        fetchTrending(),
        fetchPopular(),
        fetchByGenre(selectedGenre.id),
      ]);
      setTrending(t.results?.slice(0, 8) || []);
      setPopular(p.results?.slice(0, 10) || []);
      setGenreMovies(g.results?.slice(0, 10) || []);
    } catch (e) {
      console.log('Home load error', e);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [selectedGenre.id]);

  useEffect(() => { loadData(); }, [loadData]);

  useEffect(() => {
    if (trending.length === 0) return;
    const interval = setInterval(() => {
      setBannerIndex(i => (i + 1) % Math.min(trending.length, 5));
    }, 4000);
    return () => clearInterval(interval);
  }, [trending]);

  const onSelectGenre = async (genre) => {
    setSelectedGenre(genre);
    try {
      const g = await fetchByGenre(genre.id);
      setGenreMovies(g.results?.slice(0, 10) || []);
    } catch (e) { }
  };

  const onRefresh = () => { setRefreshing(true); loadData(); };

  const goDetail = (movie) => navigation.navigate('MovieDetail', { movie });

  const s = styles(theme);

  if (loading) {
    return (
      <View style={[s.loadingContainer, { backgroundColor: theme.bg }]}>
        <ActivityIndicator size="large" color={theme.accent} />
      </View>
    );
  }

  const bannerMovie = trending[bannerIndex];

  return (
    <ScrollView
      style={[s.container, { backgroundColor: theme.bg }]}
      showsVerticalScrollIndicator={false}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={theme.accent} />}
    >
      <StatusBar barStyle={theme.statusBar} backgroundColor={theme.bg} />

      {bannerMovie && (
        <TouchableOpacity style={s.banner} onPress={() => goDetail(bannerMovie)} activeOpacity={0.95}>
          <Image
            source={{ uri: `${IMG_ORIGINAL}${bannerMovie.backdrop_path}` }}
            style={s.bannerImage}
            resizeMode="cover"
          />
          <View style={s.bannerGradient} />
          <View style={s.bannerContent}>
            <View style={s.trendingBadge}><Text style={s.trendingText}>TRENDING</Text></View>
            <Text style={s.bannerTitle}>{bannerMovie.title}</Text>
            <Text style={s.bannerMeta}>⭐ {bannerMovie.vote_average?.toFixed(1)}  •  {bannerMovie.release_date?.slice(0, 4)}</Text>
          </View>
          <View style={s.bannerDots}>
            {trending.slice(0, 5).map((_, i) => (
              <View key={i} style={[s.dot, i === bannerIndex && s.dotActive]} />
            ))}
          </View>
        </TouchableOpacity>
      )}

      <View style={s.greeting}>
        <Text style={[s.greetingText, { color: theme.text }]}>
          Hey, <Text style={{ color: theme.accent }}>{user?.firstName || user?.username} </Text>
        </Text>
        <Text style={[s.greetingSub, { color: theme.subText }]}>What are you watching tonight?</Text>
      </View>

      <View style={s.section}>
        <Text style={[s.sectionTitle, { color: theme.text }]}>Browse by Category</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.genreScroll}>
          {GENRES.map(g => (
            <GenreChip
              key={g.id}
              genre={g}
              selected={g.id === selectedGenre.id}
              onPress={onSelectGenre}
            />
          ))}
        </ScrollView>
      </View>

      <View style={s.section}>
        <View style={s.sectionHeader}>
          <Text style={[s.sectionTitle, { color: theme.text }]}>{selectedGenre.emoji} {selectedGenre.name}</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Movies')}>
            <Text style={[s.seeAll, { color: theme.accent }]}>See all</Text>
          </TouchableOpacity>
        </View>
        <FlatList
          data={genreMovies}
          keyExtractor={m => m.id.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <View style={{ marginRight: 12 }}>
              <MovieCard movie={item} onPress={goDetail} size="small" />
            </View>
          )}
          contentContainerStyle={{ paddingRight: 20 }}
        />
      </View>

      {watched.length > 0 && (
        <View style={s.section}>
          <View style={s.sectionHeader}>
            <Text style={[s.sectionTitle, { color: theme.text }]}> Recently Seen</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Library')}>
              <Text style={[s.seeAll, { color: theme.accent }]}>See all</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={watched.slice(0, 10)}
            keyExtractor={m => m.id.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            renderItem={({ item }) => (
              <View style={{ marginRight: 12 }}>
                <MovieCard movie={item} onPress={goDetail} size="small" />
              </View>
            )}
            contentContainerStyle={{ paddingRight: 20 }}
          />
        </View>
      )}

      <View style={[s.section, { marginBottom: 40 }]}>
        <View style={s.sectionHeader}>
          <Text style={[s.sectionTitle, { color: theme.text }]}> Popular Now</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Movies')}>
            <Text style={[s.seeAll, { color: theme.accent }]}>See all</Text>
          </TouchableOpacity>
        </View>
        <View style={s.grid}>
          {popular.slice(0, 6).map(movie => (
            <MovieCard key={movie.id} movie={movie} onPress={goDetail} />
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = (theme) => StyleSheet.create({
  container: { flex: 1 },
  loadingContainer: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  banner: { width, height: BANNER_H, position: 'relative' },
  bannerImage: { width: '100%', height: '100%' },
  bannerGradient: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.55)',
  },
  bannerContent: {
    position: 'absolute', bottom: 40, left: 20, right: 20,
  },
  trendingBadge: {
    backgroundColor: '#00E5FF', borderRadius: 6,
    paddingHorizontal: 10, paddingVertical: 4,
    alignSelf: 'flex-start', marginBottom: 8,
  },
  trendingText: { color: '#fff', fontSize: 11, fontWeight: '900', letterSpacing: 1 },
  bannerTitle: { color: '#fff', fontSize: 26, fontWeight: '900', marginBottom: 6, lineHeight: 32 },
  bannerMeta: { color: 'rgba(255,255,255,0.8)', fontSize: 14 },
  bannerDots: {
    position: 'absolute', bottom: 16, left: 0, right: 0,
    flexDirection: 'row', justifyContent: 'center',
  },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.4)', marginHorizontal: 3 },
  dotActive: { backgroundColor: '#00E5FF', width: 18 },
  greeting: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 8 },
  greetingText: { fontSize: 22, fontWeight: '800' },
  greetingSub: { fontSize: 14, marginTop: 4 },
  section: { paddingHorizontal: 20, marginTop: 24 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  sectionTitle: { fontSize: 18, fontWeight: '800' },
  seeAll: { fontSize: 14, fontWeight: '700' },
  genreScroll: { marginTop: 12, marginBottom: 4 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
});
