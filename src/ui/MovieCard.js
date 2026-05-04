import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { useTheme } from '../store/ThemeContext';
import { useMovies } from '../store/MovieContext';
import { IMG_BASE } from '../services/api';

const { width } = Dimensions.get('window');
const CARD_W = (width - 48) / 2;

export default function MovieCard({ movie, onPress, onRemove, size = 'medium' }) {
  const { theme } = useTheme();
  const { toggleFavorite, isFavorite } = useMovies();
  const fav = isFavorite(movie.id);
  const poster = movie.poster_path ? { uri: `${IMG_BASE}${movie.poster_path}` } : null;

  const cardWidth = size === 'small' ? 130 : size === 'large' ? CARD_W : CARD_W;
  const cardHeight = cardWidth * 1.5;

  return (
    <TouchableOpacity
      style={[styles.card, { width: cardWidth, backgroundColor: theme.card, borderColor: theme.border }]}
      onPress={() => onPress && onPress(movie)}
      activeOpacity={0.88}
    >
      <View style={[styles.posterWrap, { height: cardHeight }]}>
        {poster
          ? <Image source={poster} style={styles.poster} resizeMode="cover" />
          : <View style={[styles.posterFallback, { backgroundColor: theme.inputBg }]}>
            <Text style={{ fontSize: 32 }}>🎬</Text>
          </View>
        }
        <View style={styles.overlay} />
        <View style={styles.ratingBadge}>
          <Text style={styles.ratingText}>⭐ {movie.vote_average?.toFixed(1)}</Text>
        </View>
        {onRemove ? (
          <TouchableOpacity
            style={styles.removeBtn}
            onPress={() => onRemove(movie.id)}
          >
            <Text style={styles.removeIcon}>✕</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={[styles.favBtn, fav && styles.favBtnActive]}
            onPress={() => toggleFavorite(movie)}
          >
            <Text style={styles.favIcon}>{fav ? '❤️' : '🤍'}</Text>
          </TouchableOpacity>
        )}
      </View>
      <View style={styles.info}>
        <Text style={[styles.title, { color: theme.text }]} numberOfLines={2}>{movie.title}</Text>
        <Text style={[styles.year, { color: theme.subText }]}>
          {movie.release_date?.slice(0, 4) || '—'}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16, overflow: 'hidden', marginBottom: 16,
    borderWidth: 1,
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15, shadowRadius: 8, elevation: 4,
  },
  posterWrap: { position: 'relative' },
  poster: { width: '100%', height: '100%' },
  posterFallback: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    background: 'transparent',
  },
  ratingBadge: {
    position: 'absolute', top: 8, left: 8,
    backgroundColor: 'rgba(0,0,0,0.7)', borderRadius: 8,
    paddingHorizontal: 7, paddingVertical: 3,
  },
  ratingText: { color: '#FFD700', fontSize: 11, fontWeight: '700' },
  favBtn: {
    position: 'absolute', top: 6, right: 6,
    width: 32, height: 32, borderRadius: 16,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center', justifyContent: 'center',
  },
  favBtnActive: { backgroundColor: 'rgba(230,57,70,0.3)' },
  favIcon: { fontSize: 15 },
  removeBtn: {
    position: 'absolute', top: 6, right: 6,
    width: 32, height: 32, borderRadius: 16,
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems: 'center', justifyContent: 'center',
  },
  removeIcon: { color: '#fff', fontSize: 16, fontWeight: '900' },
  info: { padding: 10 },
  title: { fontSize: 13, fontWeight: '700', marginBottom: 3, lineHeight: 18 },
  year: { fontSize: 12 },
});
