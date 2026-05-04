import React, { useEffect, useState } from 'react';
import {
  View, Text, ScrollView, Image, TouchableOpacity,
  StyleSheet, StatusBar, ActivityIndicator, Dimensions,
} from 'react-native';
import { useTheme } from '../store/ThemeContext';
import { useMovies } from '../store/MovieContext';
import { fetchMovieDetails, IMG_ORIGINAL, IMG_BASE } from '../services/api';

const { width } = Dimensions.get('window');

export default function MovieDetailScreen({ route, navigation }) {
  const { movie } = route.params;
  const { theme } = useTheme();
  const { toggleFavorite, isFavorite, markWatched, isWatched } = useMovies();
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  const fav = isFavorite(movie.id);
  const seen = isWatched(movie.id);

  useEffect(() => {
    fetchMovieDetails(movie.id)
      .then(d => setDetails(d))
      .catch(() => { })
      .finally(() => setLoading(false));
  }, [movie.id]);

  const s = styles(theme);

  return (
    <View style={[s.container, { backgroundColor: theme.bg }]}>
      <StatusBar barStyle="light-content" />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={s.heroWrap}>
          <Image
            source={{ uri: `${IMG_ORIGINAL}${movie.backdrop_path || movie.poster_path}` }}
            style={s.hero}
            resizeMode="cover"
          />
          <View style={s.heroOverlay} />
          <TouchableOpacity style={s.backBtn} onPress={() => navigation.goBack()}>
            <Text style={s.backText}>‹ Back</Text>
          </TouchableOpacity>
        </View>

        <View style={s.content}>
          <View style={s.posterRow}>
            <Image
              source={{ uri: `${IMG_BASE}${movie.poster_path}` }}
              style={s.poster}
              resizeMode="cover"
            />
            <View style={s.titleArea}>
              <Text style={[s.title, { color: theme.text }]}>{movie.title}</Text>
              <Text style={[s.year, { color: theme.subText }]}>{movie.release_date?.slice(0, 4)}</Text>
              <View style={s.ratingRow}>
                <Text style={s.ratingVal}>⭐ {movie.vote_average?.toFixed(1)}</Text>
                <Text style={[s.votes, { color: theme.subText }]}> ({movie.vote_count?.toLocaleString()} votes)</Text>
              </View>
              {details && (
                <Text style={[s.runtime, { color: theme.subText }]}>
                  {details.runtime} min
                </Text>
              )}
            </View>
          </View>

          <View style={s.actionRow}>
            <TouchableOpacity
              style={[s.actionBtn, fav && { backgroundColor: theme.accent }]}
              onPress={() => toggleFavorite(movie)}
            >
              <Text style={s.actionIcon}>{fav ? '❤️' : '🤍'}</Text>
              <Text style={[s.actionText, { color: fav ? '#fff' : theme.text }]}>
                {fav ? 'Saved' : 'Save'}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[s.actionBtn, seen && { backgroundColor: '#10B981' }]}
              onPress={() => markWatched(movie)}
            >
              <Text style={s.actionIcon}>{seen ? '✅' : ''}</Text>
              <Text style={[s.actionText, { color: seen ? '#fff' : theme.text }]}>
                {seen ? 'Watched' : 'Mark Seen'}
              </Text>
            </TouchableOpacity>
          </View>

          {details?.genres && (
            <View style={s.genres}>
              {details.genres.map(g => (
                <View key={g.id} style={[s.genreTag, { backgroundColor: theme.accentSoft, borderColor: theme.accent }]}>
                  <Text style={[s.genreTagText, { color: theme.accent }]}>{g.name}</Text>
                </View>
              ))}
            </View>
          )}

          <View style={s.section}>
            <Text style={[s.sectionTitle, { color: theme.text }]}>Overview</Text>
            <Text style={[s.overview, { color: theme.subText }]}>{movie.overview}</Text>
          </View>

          {loading && <ActivityIndicator color={theme.accent} style={{ marginTop: 20 }} />}

          {details?.credits?.cast && (
            <View style={s.section}>
              <Text style={[s.sectionTitle, { color: theme.text }]}>Cast</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {details.credits.cast.slice(0, 10).map(actor => (
                  <View key={actor.id} style={s.castItem}>
                    <Image
                      source={actor.profile_path
                        ? { uri: `${IMG_BASE}${actor.profile_path}` }
                        : require('../../assets/placeholder.png')
                      }
                      style={s.castPhoto}
                      resizeMode="cover"
                    />
                    <Text style={[s.castName, { color: theme.text }]} numberOfLines={2}>{actor.name}</Text>
                    <Text style={[s.castChar, { color: theme.subText }]} numberOfLines={1}>{actor.character}</Text>
                  </View>
                ))}
              </ScrollView>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = (theme) => StyleSheet.create({
  container: { flex: 1 },
  heroWrap: { position: 'relative' },
  hero: { width, height: 280 },
  heroOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.4)' },
  backBtn: {
    position: 'absolute', top: 52, left: 16,
    backgroundColor: 'rgba(0,0,0,0.6)', borderRadius: 20,
    paddingHorizontal: 16, paddingVertical: 8,
  },
  backText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  content: { padding: 20 },
  posterRow: { flexDirection: 'row', marginBottom: 20 },
  poster: { width: 110, height: 165, borderRadius: 14, marginRight: 16 },
  titleArea: { flex: 1, paddingTop: 8 },
  title: { fontSize: 20, fontWeight: '900', lineHeight: 26, marginBottom: 6 },
  year: { fontSize: 14, marginBottom: 6 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  ratingVal: { color: '#FFD700', fontWeight: '800', fontSize: 15 },
  votes: { fontSize: 12 },
  runtime: { fontSize: 13 },
  actionRow: { flexDirection: 'row', gap: 12, marginBottom: 20 },
  actionBtn: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    paddingVertical: 12, borderRadius: 14,
    borderWidth: 1, borderColor: theme.border,
    backgroundColor: theme.card,
  },
  actionIcon: { fontSize: 16, marginRight: 8 },
  actionText: { fontSize: 14, fontWeight: '700' },
  genres: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 20 },
  genreTag: {
    paddingHorizontal: 12, paddingVertical: 6,
    borderRadius: 20, borderWidth: 1,
  },
  genreTagText: { fontSize: 12, fontWeight: '700' },
  section: { marginBottom: 24 },
  sectionTitle: { fontSize: 18, fontWeight: '800', marginBottom: 10 },
  overview: { fontSize: 15, lineHeight: 24 },
  castItem: { width: 80, marginRight: 14, alignItems: 'center' },
  castPhoto: { width: 70, height: 70, borderRadius: 35, marginBottom: 6 },
  castName: { fontSize: 12, fontWeight: '700', textAlign: 'center' },
  castChar: { fontSize: 11, textAlign: 'center' },
});
