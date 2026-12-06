import React, { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useStore } from '../context/StoreContext';
import { COLORS, FONTS } from '../theme/theme';

const RegisterScreen = ({ navigation }) => {
  const { register } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [errorStatus, setErrorStatus] = useState(null);

  const handleRegister = async () => {
    setError('');
    setErrorStatus(null);

    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.trim() || !/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }

    setLoading(true);
    try {
      await register(name.trim(), email.trim(), password);
      if (navigation.canGoBack()) {
        navigation.goBack();
      } else {
        navigation.navigate('MainTabs');
      }
    } catch (err) {
      setErrorStatus(err?.status || null);
      setError(err?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.topRow}>
            <Text style={styles.brand}>ORÉA MAISON</Text>
            <TouchableOpacity
              onPress={() =>
                navigation.canGoBack()
                  ? navigation.goBack()
                  : navigation.navigate('MainTabs')
              }
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Ionicons name="close" size={22} color={COLORS.obsidian} />
            </TouchableOpacity>
          </View>

          <Text style={styles.eyebrow}>MEMBERSHIP · PRIVATE ACCESS</Text>
          <Text style={styles.title}>Create Your Vault Account</Text>
          <Text style={styles.subtitle}>
            Join the Maison to curate private acquisitions and consign fine
            jewelry directly from your phone.
          </Text>

          {error ? (
            <View style={styles.errorBox}>
              <Ionicons name="alert-circle-outline" size={18} color={COLORS.danger} />
              <View style={{ flex: 1 }}>
                {errorStatus ? (
                  <Text style={styles.errorLabel}>
                    {errorStatus === 409
                      ? 'ACCOUNT EXISTS (409)'
                      : errorStatus === 400
                      ? 'VALIDATION ERROR (400)'
                      : `ERROR (${errorStatus})`}
                  </Text>
                ) : null}
                <Text style={styles.errorText}>{error}</Text>
              </View>
            </View>
          ) : null}

          <View style={styles.field}>
            <Text style={styles.label}>FULL NAME</Text>
            <TextInput
              style={styles.input}
              placeholder="Camille Laurent"
              placeholderTextColor={COLORS.textMuted}
              value={name}
              onChangeText={setName}
              editable={!loading}
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>EMAIL ADDRESS</Text>
            <TextInput
              style={styles.input}
              placeholder="client@orea-maison.com"
              placeholderTextColor={COLORS.textMuted}
              autoCapitalize="none"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
              editable={!loading}
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>PASSWORD (MIN. 8 CHARS)</Text>
            <TextInput
              style={styles.input}
              placeholder="••••••••"
              placeholderTextColor={COLORS.textMuted}
              secureTextEntry
              value={password}
              onChangeText={setPassword}
              editable={!loading}
            />
          </View>

          <TouchableOpacity
            style={[styles.primaryBtn, loading && { opacity: 0.7 }]}
            onPress={handleRegister}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color={COLORS.ivory} />
            ) : (
              <Text style={styles.primaryBtnText}>CREATE ACCOUNT</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.switchBtn}
            onPress={() => navigation.replace('Login')}
          >
            <Text style={styles.switchText}>
              Already a member? <Text style={styles.switchLink}>Sign In</Text>
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.ivory },
  container: { flexGrow: 1, padding: 24, justifyContent: 'center' },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 40,
  },
  brand: {
    fontFamily: FONTS.sans,
    fontWeight: '800',
    fontSize: 13,
    letterSpacing: 3,
    color: COLORS.obsidian,
  },
  eyebrow: {
    fontFamily: FONTS.mono,
    fontSize: 10,
    letterSpacing: 2,
    color: COLORS.gold,
    marginBottom: 10,
  },
  title: {
    fontFamily: FONTS.serif,
    fontSize: 34,
    lineHeight: 38,
    color: COLORS.obsidian,
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 21,
    color: COLORS.textSecondary,
    marginBottom: 28,
  },
  errorBox: {
    flexDirection: 'row',
    gap: 10,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.danger,
    backgroundColor: COLORS.dangerSoft,
    marginBottom: 22,
  },
  errorLabel: {
    fontFamily: FONTS.mono,
    fontSize: 10,
    letterSpacing: 1.4,
    color: COLORS.danger,
    marginBottom: 3,
  },
  errorText: { fontSize: 13, color: COLORS.obsidian, lineHeight: 18 },
  field: { marginBottom: 22 },
  label: {
    fontFamily: FONTS.mono,
    fontSize: 10,
    letterSpacing: 1.8,
    color: COLORS.textMuted,
    marginBottom: 8,
  },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderStrong,
    paddingVertical: 10,
    fontSize: 15,
    color: COLORS.obsidian,
  },
  primaryBtn: {
    backgroundColor: COLORS.obsidian,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  primaryBtnText: {
    fontFamily: FONTS.mono,
    fontSize: 12,
    letterSpacing: 2.2,
    color: COLORS.ivory,
  },
  switchBtn: { marginTop: 22, alignItems: 'center' },
  switchText: { fontSize: 13, color: COLORS.textSecondary },
  switchLink: {
    color: COLORS.obsidian,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
});

export default RegisterScreen;
