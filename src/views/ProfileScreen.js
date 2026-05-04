import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, StatusBar,
  TextInput, Image, Modal, ScrollView, Alert,
} from 'react-native';
import { useAuth } from '../store/AuthContext';
import { useTheme } from '../store/ThemeContext';
import { useMovies } from '../store/MovieContext';
import * as ImagePicker from 'expo-image-picker';

const AVATAR_OPTIONS = [
  'https://api.dicebear.com/7.x/adventurer/png?seed=Felix',
  'https://api.dicebear.com/7.x/adventurer/png?seed=Aneka',
  'https://api.dicebear.com/7.x/adventurer/png?seed=Mia',
  'https://api.dicebear.com/7.x/adventurer/png?seed=Leo',
  'https://api.dicebear.com/7.x/adventurer/png?seed=Nova',
  'https://api.dicebear.com/7.x/adventurer/png?seed=Ash',
  'https://api.dicebear.com/7.x/adventurer/png?seed=Rey',
  'https://api.dicebear.com/7.x/adventurer/png?seed=Kai',
  'https://api.dicebear.com/7.x/adventurer/png?seed=Zoe',
];

export default function ProfileScreen() {
  const { user, logout, updateUser } = useAuth();
  const { theme, isDark, toggleTheme } = useTheme();
  const { favorites, watched } = useMovies();

  const [editName, setEditName] = useState(false);
  const [firstName, setFirstName] = useState(user?.firstName || '');
  const [lastName, setLastName] = useState(user?.lastName || '');
  const [avatarModal, setAvatarModal] = useState(false);

  const currentAvatar = user?.customAvatar || user?.image;

  const saveUsername = () => {
    if (firstName.trim()) {
      updateUser({ firstName: firstName.trim(), lastName: lastName.trim() });
      setEditName(false);
    }
  };

  const selectAvatar = (url) => {
    updateUser({ customAvatar: url });
    setAvatarModal(false);
  };

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      updateUser({ customAvatar: result.assets[0].uri });
      setAvatarModal(false);
    }
  };

  const handleLogout = () => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign Out', style: 'destructive', onPress: logout },
    ]);
  };

  const s = styles(theme);

  return (
    <ScrollView style={[s.container, { backgroundColor: theme.bg }]} showsVerticalScrollIndicator={false}>
      <StatusBar barStyle={theme.statusBar} backgroundColor={theme.bg} />

      <View style={s.header}>
        <Text style={[s.pageTitle, { color: theme.text }]}>Profile</Text>
      </View>

      <View style={[s.profileCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <TouchableOpacity style={s.avatarWrap} onPress={() => setAvatarModal(true)}>
          <Image
            source={{ uri: currentAvatar || `https://api.dicebear.com/7.x/adventurer/png?seed=${user?.username}` }}
            style={s.avatar}
          />
          <View style={[s.editBadge, { backgroundColor: theme.accent }]}>
            <Text style={s.editBadgeText}>✏️</Text>
          </View>
        </TouchableOpacity>

        {editName ? (
          <View style={s.nameEdit}>
            <TextInput
              style={[s.nameInput, { backgroundColor: theme.inputBg, color: theme.text, borderColor: theme.border }]}
              value={firstName}
              onChangeText={setFirstName}
              placeholder="First name"
              placeholderTextColor={theme.subText}
            />
            <TextInput
              style={[s.nameInput, { backgroundColor: theme.inputBg, color: theme.text, borderColor: theme.border }]}
              value={lastName}
              onChangeText={setLastName}
              placeholder="Last name"
              placeholderTextColor={theme.subText}
            />
            <View style={s.nameEditBtns}>
              <TouchableOpacity style={[s.saveBtn, { backgroundColor: theme.accent }]} onPress={saveUsername}>
                <Text style={s.saveBtnText}>Save</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[s.cancelBtn, { borderColor: theme.border }]} onPress={() => setEditName(false)}>
                <Text style={[s.cancelBtnText, { color: theme.subText }]}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <View style={s.nameRow}>
            <Text style={[s.displayName, { color: theme.text }]}>
              {user?.firstName} {user?.lastName}
            </Text>
            <TouchableOpacity onPress={() => setEditName(true)} style={s.editNameBtn}>
              <Text style={[s.editNameText, { color: theme.accent }]}>Edit</Text>
            </TouchableOpacity>
          </View>
        )}

        <Text style={[s.username, { color: theme.subText }]}>@{user?.username}</Text>
        <Text style={[s.email, { color: theme.subText }]}>{user?.email}</Text>
      </View>

      <View style={s.statsRow}>
        <View style={[s.statCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Text style={[s.statNum, { color: theme.accent }]}>{favorites.length}</Text>
          <Text style={[s.statLabel, { color: theme.subText }]}>Favorites</Text>
        </View>
        <View style={[s.statCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Text style={[s.statNum, { color: theme.accent }]}>{watched.length}</Text>
          <Text style={[s.statLabel, { color: theme.subText }]}>Watched</Text>
        </View>
      </View>

      <View style={[s.settingsCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <Text style={[s.settingsTitle, { color: theme.text }]}>Settings</Text>

        <View style={[s.settingRow, { borderBottomColor: theme.border }]}>
          <View style={s.settingLeft}>
            <Text style={s.settingIcon}>{isDark ? '🌙' : '☀️'}</Text>
            <Text style={[s.settingLabel, { color: theme.text }]}>{isDark ? 'Dark Mode' : 'Light Mode'}</Text>
          </View>
          <TouchableOpacity
            style={[s.toggle, { backgroundColor: isDark ? theme.accent : theme.inputBg }]}
            onPress={toggleTheme}
          >
            <View style={[s.toggleKnob, isDark && s.toggleKnobActive]} />
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity style={[s.logoutBtn, { borderColor: '#00E5FF' }]} onPress={handleLogout}>
        <Text style={s.logoutText}>Sign Out</Text>
      </TouchableOpacity>

      <View style={{ height: 40 }} />

      <Modal visible={avatarModal} transparent animationType="slide">
        <View style={s.modalOverlay}>
          <View style={[s.modalContent, { backgroundColor: theme.card }]}>
            <Text style={[s.modalTitle, { color: theme.text }]}>Choose Avatar</Text>
            <View style={s.avatarGrid}>
              <TouchableOpacity onPress={pickImage} style={s.uploadBtn}>
                <View style={[s.uploadBox, { backgroundColor: theme.accentSoft, borderColor: theme.accent }]}>
                  <Text style={s.uploadIcon}>📸</Text>
                  <Text style={[s.uploadText, { color: theme.accent }]}>From Phone</Text>
                </View>
              </TouchableOpacity>
              {AVATAR_OPTIONS.map((url, i) => (
                <TouchableOpacity key={i} onPress={() => selectAvatar(url)} style={s.avatarOption}>
                  <Image source={{ uri: url }} style={[s.avatarThumb,
                  currentAvatar === url && { borderColor: theme.accent, borderWidth: 3 }
                  ]} />
                </TouchableOpacity>
              ))}
            </View>
            <TouchableOpacity
              style={[s.modalClose, { backgroundColor: theme.inputBg }]}
              onPress={() => setAvatarModal(false)}
            >
              <Text style={[s.modalCloseText, { color: theme.text }]}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = (theme) => StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 20, paddingTop: 56, paddingBottom: 8 },
  pageTitle: { fontSize: 28, fontWeight: '900' },
  profileCard: {
    margin: 20, borderRadius: 24, padding: 24,
    alignItems: 'center', borderWidth: 1,
  },
  avatarWrap: { position: 'relative', marginBottom: 16 },
  avatar: { width: 100, height: 100, borderRadius: 50 },
  editBadge: {
    position: 'absolute', bottom: 0, right: 0,
    width: 30, height: 30, borderRadius: 15,
    alignItems: 'center', justifyContent: 'center',
  },
  editBadgeText: { fontSize: 14 },
  nameRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  displayName: { fontSize: 22, fontWeight: '800', marginRight: 10 },
  editNameBtn: { paddingHorizontal: 12, paddingVertical: 4, borderRadius: 8 },
  editNameText: { fontSize: 14, fontWeight: '700' },
  username: { fontSize: 14, marginBottom: 4 },
  email: { fontSize: 13 },
  nameEdit: { width: '100%', marginBottom: 12 },
  nameInput: {
    borderRadius: 12, borderWidth: 1, height: 46,
    paddingHorizontal: 14, marginBottom: 10, fontSize: 15,
  },
  nameEditBtns: { flexDirection: 'row', gap: 10 },
  saveBtn: { flex: 1, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  saveBtnText: { color: '#fff', fontWeight: '800' },
  cancelBtn: { flex: 1, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', borderWidth: 1 },
  cancelBtnText: { fontWeight: '700' },
  statsRow: { flexDirection: 'row', paddingHorizontal: 20, gap: 12, marginBottom: 20 },
  statCard: {
    flex: 1, borderRadius: 16, padding: 20, alignItems: 'center',
    borderWidth: 1,
  },
  statNum: { fontSize: 32, fontWeight: '900' },
  statLabel: { fontSize: 13, marginTop: 4 },
  settingsCard: {
    marginHorizontal: 20, borderRadius: 20, borderWidth: 1,
    overflow: 'hidden', marginBottom: 20,
  },
  settingsTitle: { fontSize: 16, fontWeight: '800', padding: 20, paddingBottom: 8 },
  settingRow: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 20, paddingVertical: 16, borderBottomWidth: 1,
  },
  settingRowLast: { borderBottomWidth: 0 },
  settingLeft: { flexDirection: 'row', alignItems: 'center' },
  settingIcon: { fontSize: 20, marginRight: 14 },
  settingLabel: { fontSize: 15, fontWeight: '600' },
  settingArrow: { fontSize: 22 },
  toggle: {
    width: 52, height: 28, borderRadius: 14,
    padding: 2, justifyContent: 'center',
  },
  toggleKnob: {
    width: 24, height: 24, borderRadius: 12,
    backgroundColor: '#fff',
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.2,
  },
  toggleKnobActive: { alignSelf: 'flex-end' },
  logoutBtn: {
    marginHorizontal: 20, borderRadius: 16, borderWidth: 2,
    paddingVertical: 16, alignItems: 'center',
  },
  logoutText: { color: '#00E5FF', fontSize: 16, fontWeight: '800' },
  modalOverlay: {
    flex: 1, backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    borderTopLeftRadius: 28, borderTopRightRadius: 28,
    padding: 24,
  },
  modalTitle: { fontSize: 20, fontWeight: '800', marginBottom: 20, textAlign: 'center' },
  avatarGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 12, marginBottom: 20 },
  avatarOption: {},
  avatarThumb: { width: 72, height: 72, borderRadius: 36 },
  modalClose: {
    borderRadius: 14, paddingVertical: 14, alignItems: 'center',
  },
  modalCloseText: { fontSize: 16, fontWeight: '700' },
  uploadBtn: { width: '100%', marginBottom: 12 },
  uploadBox: {
    height: 80, borderRadius: 16, borderWidth: 1, borderStyle: 'dashed',
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 12,
  },
  uploadIcon: { fontSize: 24 },
  uploadText: { fontSize: 16, fontWeight: '700' },
});
