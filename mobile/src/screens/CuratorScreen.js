import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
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
import apiClient from '../api/client';
import { useStore } from '../context/StoreContext';
import { COLORS, FONTS, formatCurrency } from '../theme/theme';

const PIECE_CATEGORIES = [
  'Rings',
  'Necklaces',
  'Bracelets',
  'Earrings',
  'Timepieces',
];

const CuratorScreen = ({ navigation }) => {
  const { user, isAuthenticated, logout, catalogVersion, notifyCatalogChanged } =
    useStore();

  const [name, setName] = useState('');
  const [category, setCategory] = useState('Rings');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('1');
  const [material, setMaterial] = useState('');
  const [purity, setPurity] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [listings, setListings] = useState([]);

  const loadListings = async () => {
    try {
      const res = await apiClient.get('/products');
      setListings(res.data?.data || []);
    } catch {
      // Ignore silently in secondary list
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadListings();
    }
  }, [isAuthenticated, catalogVersion]);

  const handlePublish = async () => {
    setFeedback('');
    if (!name.trim() || !price.trim() || !material.trim() || !purity.trim()) {
      setFeedback('Name, price, material, and purity are required.');
      return;
    }

    setSubmitting(true);
    try {
      await apiClient.post('/products', {
        name: name.trim(),
        category,
        price: Number(price),
        stock: Number(stock) || 1,
        material: material.trim(),
        purity: purity.trim(),
        imageUrl:
          imageUrl.trim() ||
          'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1200&q=85',
        description:
          description.trim() ||
          'Authenticated fine jewelry piece curated via ORÉA Mobile Atelier.',
      });

      setName('');
      setPrice('');
      setStock('1');
      setMaterial('');
      setPurity('');
      setImageUrl('');
      setDescription('');
      notifyCatalogChanged();
      Alert.alert('Published', 'Your piece is now live in the ORÉA Vault.');
    } catch (err) {
      setFeedback(err?.message || 'Could not publish piece.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = (item) => {
    Alert.alert(
      'Remove Piece',
      `Remove "${item.name}" from the live vault?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: async () => {
            try {
              await apiClient.delete(`/products/${item._id}`);
              notifyCatalogChanged();
            } catch (err) {
              Alert.alert('Error', err?.message || 'Failed to delete item.');
            }
          },
        },
      ]
    );
  };

  if (!isAuthenticated) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <View style={styles.guestWrap}>
          <Ionicons name="lock-closed-outline" size={40} color={COLORS.gold} />
          <Text style={styles.guestTitle}>Atelier Vault</Text>
          <Text style={styles.guestSub}>
            Sign in with your ORÉA account to list fine jewelry for sale and
            manage live MongoDB inventory directly from your phone.
          </Text>
          <TouchableOpacity
            style={styles.primaryBtn}
            onPress={() => navigation.navigate('Login')}
          >
            <Text style={styles.primaryBtnText}>SIGN IN</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.secondaryBtn}
            onPress={() => navigation.navigate('Register')}
          >
            <Text style={styles.secondaryBtnText}>CREATE ACCOUNT</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <View>
          <Text style={styles.eyebrow}>AUTHENTICATED CURATOR</Text>
          <Text style={styles.headerTitle}>{user?.name || 'Vault Member'}</Text>
        </View>
        <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
          <Ionicons name="log-out-outline" size={16} color={COLORS.obsidian} />
          <Text style={styles.logoutText}>LOG OUT</Text>
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.sectionTitle}>SELL / LIST A NEW PIECE</Text>

        {feedback ? (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>{feedback}</Text>
          </View>
        ) : null}

        <Text style={styles.label}>PIECE NAME *</Text>
        <TextInput
          style={styles.input}
          placeholder="Collier Lumière Or"
          placeholderTextColor={COLORS.textMuted}
          value={name}
          onChangeText={setName}
        />

        <Text style={styles.label}>CATEGORY</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 8, marginBottom: 18 }}
        >
          {PIECE_CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[styles.catChip, category === cat && styles.catChipActive]}
              onPress={() => setCategory(cat)}
            >
              <Text
                style={[
                  styles.catChipText,
                  category === cat && { color: COLORS.ivory },
                ]}
              >
                {cat.toUpperCase()}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.row}>
          <View style={{ flex: 1 }}>
            <Text style={styles.label}>PRICE (EUR) *</Text>
            <TextInput
              style={styles.input}
              placeholder="8500"
              placeholderTextColor={COLORS.textMuted}
              keyboardType="numeric"
              value={price}
              onChangeText={setPrice}
            />
          </View>
          <View style={{ width: 100 }}>
            <Text style={styles.label}>STOCK *</Text>
            <TextInput
              style={styles.input}
              placeholder="1"
              placeholderTextColor={COLORS.textMuted}
              keyboardType="numeric"
              value={stock}
              onChangeText={setStock}
            />
          </View>
        </View>

        <Text style={styles.label}>MATERIAL *</Text>
        <TextInput
          style={styles.input}
          placeholder="18K Yellow Gold"
          placeholderTextColor={COLORS.textMuted}
          value={material}
          onChangeText={setMaterial}
        />

        <Text style={styles.label}>PURITY / GRADE *</Text>
        <TextInput
          style={styles.input}
          placeholder="18K Solid Gold (750)"
          placeholderTextColor={COLORS.textMuted}
          value={purity}
          onChangeText={setPurity}
        />

        <Text style={styles.label}>IMAGE URL (OPTIONAL)</Text>
        <TextInput
          style={styles.input}
          placeholder="https://images.unsplash.com/..."
          placeholderTextColor={COLORS.textMuted}
          autoCapitalize="none"
          value={imageUrl}
          onChangeText={setImageUrl}
        />

        <Text style={styles.label}>DESCRIPTION</Text>
        <TextInput
          style={[styles.input, { minHeight: 60 }]}
          placeholder="Provenance, setting details..."
          placeholderTextColor={COLORS.textMuted}
          multiline
          value={description}
          onChangeText={setDescription}
        />

        <TouchableOpacity
          style={styles.primaryBtn}
          onPress={handlePublish}
          disabled={submitting}
        >
          {submitting ? (
            <ActivityIndicator color={COLORS.ivory} />
          ) : (
            <Text style={styles.primaryBtnText}>PUBLISH TO VAULT</Text>
          )}
        </TouchableOpacity>

        <Text style={[styles.sectionTitle, { marginTop: 34 }]}>
          LIVE LISTINGS ({listings.length})
        </Text>

        {listings.map((item) => (
          <View key={item._id} style={styles.listingRow}>
            <Image source={{ uri: item.imageUrl }} style={styles.listingImg} />
            <View style={{ flex: 1 }}>
              <Text style={styles.listingName} numberOfLines={1}>
                {item.name}
              </Text>
              <Text style={styles.listingMeta}>
                {formatCurrency(item.price)} · STOCK {item.stock}
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => handleDelete(item)}
              style={{ padding: 6 }}
            >
              <Ionicons name="trash-outline" size={18} color={COLORS.danger} />
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.ivory },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  eyebrow: {
    fontFamily: FONTS.mono,
    fontSize: 9,
    letterSpacing: 1.6,
    color: COLORS.gold,
  },
  headerTitle: {
    fontFamily: FONTS.serif,
    fontSize: 24,
    color: COLORS.obsidian,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: COLORS.borderStrong,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  logoutText: {
    fontFamily: FONTS.mono,
    fontSize: 9,
    letterSpacing: 1.4,
    color: COLORS.obsidian,
  },
  scroll: { padding: 20, paddingBottom: 40 },
  sectionTitle: {
    fontFamily: FONTS.mono,
    fontSize: 11,
    letterSpacing: 1.8,
    color: COLORS.obsidian,
    marginBottom: 16,
  },
  label: {
    fontFamily: FONTS.mono,
    fontSize: 9,
    letterSpacing: 1.5,
    color: COLORS.textMuted,
    marginBottom: 6,
  },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderStrong,
    paddingVertical: 8,
    fontSize: 14,
    color: COLORS.obsidian,
    marginBottom: 18,
  },
  row: { flexDirection: 'row', gap: 14 },
  catChip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
  },
  catChipActive: {
    backgroundColor: COLORS.obsidian,
    borderColor: COLORS.obsidian,
  },
  catChipText: {
    fontFamily: FONTS.mono,
    fontSize: 9,
    letterSpacing: 1.4,
    color: COLORS.textSecondary,
  },
  errorBox: {
    padding: 12,
    borderWidth: 1,
    borderColor: COLORS.danger,
    backgroundColor: COLORS.dangerSoft,
    marginBottom: 16,
  },
  errorText: { fontSize: 13, color: COLORS.danger },
  primaryBtn: {
    width: '100%',
    backgroundColor: COLORS.obsidian,
    paddingVertical: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6,
  },
  primaryBtnText: {
    fontFamily: FONTS.mono,
    fontSize: 11,
    letterSpacing: 2,
    color: COLORS.ivory,
  },
  secondaryBtn: {
    width: '100%',
    borderWidth: 1,
    borderColor: COLORS.obsidian,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 12,
  },
  secondaryBtnText: {
    fontFamily: FONTS.mono,
    fontSize: 11,
    letterSpacing: 2,
    color: COLORS.obsidian,
  },
  guestWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  guestTitle: {
    fontFamily: FONTS.serif,
    fontSize: 32,
    color: COLORS.obsidian,
    marginTop: 14,
    marginBottom: 10,
  },
  guestSub: {
    textAlign: 'center',
    fontSize: 14,
    lineHeight: 21,
    color: COLORS.textSecondary,
    marginBottom: 28,
  },
  listingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  listingImg: {
    width: 48,
    height: 60,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  listingName: {
    fontFamily: FONTS.serif,
    fontSize: 17,
    color: COLORS.obsidian,
  },
  listingMeta: {
    fontFamily: FONTS.mono,
    fontSize: 9,
    color: COLORS.textMuted,
    marginTop: 3,
  },
});

export default CuratorScreen;
