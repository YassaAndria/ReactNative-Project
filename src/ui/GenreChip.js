import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useTheme } from '../store/ThemeContext';

export default function GenreChip({ genre, selected, onPress }) {
  const { theme } = useTheme();
  return (
    <TouchableOpacity
      style={[
        styles.chip,
        { backgroundColor: selected ? theme.accent : theme.card, borderColor: selected ? theme.accent : theme.border },
      ]}
      onPress={() => onPress(genre)}
      activeOpacity={0.8}
    >
      <Text style={styles.emoji}>{genre.emoji}</Text>
      <Text style={[styles.label, { color: selected ? '#fff' : theme.text }]}>{genre.name}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 14, paddingVertical: 8,
    borderRadius: 20, borderWidth: 1,
    marginRight: 10, marginBottom: 4,
  },
  emoji: { fontSize: 14, marginRight: 6 },
  label: { fontSize: 13, fontWeight: '700' },
});
