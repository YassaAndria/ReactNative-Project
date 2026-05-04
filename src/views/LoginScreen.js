import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  KeyboardAvoidingView, Platform, ActivityIndicator,
  StatusBar, Dimensions, Image,
} from 'react-native';
import { useAuth } from '../store/AuthContext';
import { useTheme } from '../store/ThemeContext';

const { width, height } = Dimensions.get('window');

export default function LoginScreen() {
  const { login } = useAuth();
  const { theme } = useTheme();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPass, setShowPass] = useState(false);

  const handleLogin = async () => {
    if (!username.trim() || !password.trim()) {
      setError('Please enter username and password');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await login(username.trim(), password.trim());
    } catch (e) {
      setError('Invalid username or password');
    } finally {
      setLoading(false);
    }
  };

  const s = styles(theme);

  return (
    <KeyboardAvoidingView
      style={s.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <StatusBar barStyle={theme.statusBar} backgroundColor={theme.bg} />

      <View style={s.bgOverlay}>
        <View style={s.glowTop} />
        <View style={s.glowBottom} />
      </View>

      <View style={s.content}>
        <View style={s.logoArea}>
          <View style={s.logoIcon}>
            <Text style={s.logoEmoji}>🍿</Text>
          </View>
          <Text style={s.appName}>VOX CINEMA</Text>
          <Text style={s.tagline}>Your cinematic universe</Text>
        </View>

        <View style={s.form}>
          <Text style={s.formTitle}>Welcome</Text>
          <Text style={s.formSub}>Log in to browse movies</Text>

          {error ? <View style={s.errorBox}><Text style={s.errorText}>{error}</Text></View> : null}

          <View style={s.inputGroup}>
            <View style={s.inputWrapper}>
              <Text style={s.inputIcon}>@</Text>
              <TextInput
                style={s.input}
                placeholder="Username"
                placeholderTextColor={theme.subText}
                value={username}
                onChangeText={setUsername}
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>
          </View>

          <View style={s.inputGroup}>
            <View style={s.inputWrapper}>
              <Text style={s.inputIcon}>*</Text>
              <TextInput
                style={s.input}
                placeholder="Password"
                placeholderTextColor={theme.subText}
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPass}
              />
              <TouchableOpacity onPress={() => setShowPass(!showPass)} style={s.eyeBtn}>
                <Text style={s.inputIcon}>{showPass ? 'O' : '-'}</Text>
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity style={s.loginBtn} onPress={handleLogin} disabled={loading} activeOpacity={0.85}>
            {loading
              ? <ActivityIndicator color={theme.bg} />
              : <Text style={s.loginBtnText}>Enter the Stream</Text>
            }
          </TouchableOpacity>

          <View style={s.hint}>
            <Text style={s.hintText}>Demo: </Text>
            <Text style={s.hintCode}>emilys / emilyspass</Text>
          </View>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = (theme) => StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.bg },
  bgOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: theme.bg,
    overflow: 'hidden',
  },
  glowTop: {
    position: 'absolute', top: -100, left: -50,
    width: 300, height: 300, borderRadius: 150,
    backgroundColor: theme.accent, opacity: 0.15,
    transform: [{ scale: 1.5 }],
  },
  glowBottom: {
    position: 'absolute', bottom: -150, right: -100,
    width: 400, height: 400, borderRadius: 200,
    backgroundColor: '#7C3AED', opacity: 0.15,
    transform: [{ scale: 1.2 }],
  },
  content: { flex: 1, justifyContent: 'center', paddingHorizontal: 32 },
  logoArea: { alignItems: 'center', marginBottom: 50 },
  logoIcon: {
    width: 80, height: 80, borderRadius: 40,
    backgroundColor: theme.accentSoft, alignItems: 'center',
    justifyContent: 'center', marginBottom: 16,
    borderWidth: 1, borderColor: theme.accent,
    shadowColor: theme.accent, shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.4, shadowRadius: 20, elevation: 15,
  },
  logoEmoji: { fontSize: 36 },
  appName: {
    fontSize: 26, fontWeight: '300', color: theme.text,
    letterSpacing: 10,
  },
  tagline: { fontSize: 12, color: theme.subText, marginTop: 8, letterSpacing: 3, textTransform: 'uppercase' },
  form: {
    backgroundColor: theme.card, borderRadius: 30, padding: 30,
    borderWidth: 1, borderColor: theme.border,
    shadowColor: '#000', shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3, shadowRadius: 30, elevation: 20,
  },
  formTitle: { fontSize: 28, fontWeight: '200', color: theme.text, marginBottom: 8, letterSpacing: 1 },
  formSub: { fontSize: 14, color: theme.subText, marginBottom: 30, fontWeight: '300' },
  errorBox: {
    backgroundColor: 'rgba(255, 50, 50, 0.1)', borderRadius: 12, padding: 14,
    borderWidth: 1, borderColor: 'rgba(255, 50, 50, 0.3)', marginBottom: 20,
  },
  errorText: { color: '#FF4C4C', fontSize: 13, textAlign: 'center' },
  inputGroup: { marginBottom: 20 },
  inputWrapper: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: theme.inputBg, borderRadius: 16, borderWidth: 1,
    borderColor: theme.border, paddingHorizontal: 16, height: 56,
  },
  inputIcon: { fontSize: 18, marginRight: 12, color: theme.subText, fontWeight: '300' },
  input: { flex: 1, color: theme.text, fontSize: 16, fontWeight: '400' },
  eyeBtn: { padding: 4 },
  loginBtn: {
    backgroundColor: theme.accent, borderRadius: 16, height: 56,
    alignItems: 'center', justifyContent: 'center', marginTop: 12,
    shadowColor: theme.accent, shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.5, shadowRadius: 15, elevation: 10,
  },
  loginBtnText: { color: theme.bg, fontSize: 16, fontWeight: '700', letterSpacing: 1.5, textTransform: 'uppercase' },
  hint: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 24 },
  hintText: { color: theme.subText, fontSize: 12 },
  hintCode: { color: theme.accent, fontSize: 12, fontWeight: '600' },
});
