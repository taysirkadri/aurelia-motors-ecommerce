import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  RefreshControl,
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
import { CATEGORIES, COLORS, FONTS, formatCurrency } from '../theme/theme';

const ProductsScreen = ({ navigation }) => {
  const { favorites, toggleFavorite, catalogVersion } = useStore();
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  const fetchProducts = useCallback(
    async ({ isRefresh = false } = {}) => {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setError('');

      try {
        const params = {};
        if (category !== 'All') params.category = category;
        if (search.trim()) params.search = search.trim();

        const response = await apiClient.get('/products', { params });
        setProducts(response.data?.data || []);
      } catch (err) {
        setError(err?.message || 'Unable to load the ORÉA catalog.');
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [category, search]
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchProducts();
    }, 180);
    return () => clearTimeout(timer);
  }, [fetchProducts, catalogVersion]);

  const renderCard = ({ item }) => {
    const isFav = favorites.includes(item._id);
    return (
      <TouchableOpacity
        activeOpacity={0.9}
        style={styles.card}
        onPress={() => navigation.navigate('ProductDetails', { product: item })}
      >
        <View style={styles.imageWrap}>
          <Image
            source={{ uri: item.imageUrl }}
            style={styles.image}
            resizeMode="cover"
          />
          {item.featured ? (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>FEATURED</Text>
            </View>
          ) : null}
          <TouchableOpacity
            style={[styles.heartBtn, isFav && styles.heartBtnActive]}
            onPress={() => toggleFavorite(item._id)}
          >
            <Ionicons
              name={isFav ? 'heart' : 'heart-outline'}
              size={16}
              color={isFav ? COLORS.gold : COLORS.obsidian}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.cardBody}>
          <View style={styles.metaRow}>
            <Text style={styles.categoryLabel}>
              {item.category?.toUpperCase()}
            </Text>
            <Text style={styles.stockLabel}>
              {item.stock <= 4 ? `ONLY ${item.stock}` : 'IN VAULT'}
            </Text>
          </View>
          <Text style={styles.productName} numberOfLines={1}>
            {item.name}
          </Text>
          <Text style={styles.purity} numberOfLines={1}>
            {item.purity}
          </Text>
          <View style={styles.priceRow}>
            <Text style={styles.price}>{formatCurrency(item.price)}</Text>
            <Ionicons name="arrow-forward" size={16} color={COLORS.gold} />
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <View>
          <Text style={styles.brand}>ORÉA MAISON</Text>
          <Text style={styles.subBrand}>PARIS · ALGIERS</Text>
        </View>
        <Text style={styles.countTag}>{products.length} PIECES</Text>
      </View>

      <View style={styles.searchWrap}>
        <Ionicons name="search-outline" size={16} color={COLORS.textMuted} />
        <TextInput
          style={styles.searchInput}
          placeholder="SEARCH DIAMONDS, GOLD, WATCHES..."
          placeholderTextColor={COLORS.textMuted}
          value={search}
          onChangeText={setSearch}
          returnKeyType="search"
        />
        {search ? (
          <TouchableOpacity onPress={() => setSearch('')}>
            <Ionicons name="close-circle" size={17} color={COLORS.textMuted} />
          </TouchableOpacity>
        ) : null}
      </View>

      <View style={styles.pillsOuter}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.pillsRow}
        >
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <TouchableOpacity
                key={cat}
                style={[styles.pill, active && styles.pillActive]}
                onPress={() => setCategory(cat)}
              >
                <Text style={[styles.pillText, active && styles.pillTextActive]}>
                  {cat.toUpperCase()}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {loading ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color={COLORS.gold} />
          <Text style={styles.loadingText}>OPENING PRIVATE VAULT...</Text>
        </View>
      ) : error ? (
        <View style={styles.centered}>
          <Ionicons
            name="cloud-offline-outline"
            size={38}
            color={COLORS.gold}
          />
          <Text style={styles.errorTitle}>Connection Interrupted</Text>
          <Text style={styles.errorMsg}>{error}</Text>
          <TouchableOpacity
            style={styles.retryBtn}
            onPress={() => fetchProducts()}
          >
            <Text style={styles.retryBtnText}>RETRY CONNECTION</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={products}
          keyExtractor={(item) => String(item._id)}
          renderItem={renderCard}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={() => fetchProducts({ isRefresh: true })}
              tintColor={COLORS.gold}
            />
          }
          ListEmptyComponent={
            <View style={styles.emptyWrap}>
              <Text style={styles.emptyText}>
                NO PIECES MATCHED YOUR FILTER.
              </Text>
            </View>
          }
        />
      )}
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
    paddingTop: 12,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  brand: {
    fontFamily: FONTS.sans,
    fontWeight: '800',
    fontSize: 16,
    letterSpacing: 3,
    color: COLORS.obsidian,
  },
  subBrand: {
    fontFamily: FONTS.mono,
    fontSize: 9,
    letterSpacing: 2,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  countTag: {
    fontFamily: FONTS.mono,
    fontSize: 10,
    letterSpacing: 1.5,
    color: COLORS.gold,
  },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginHorizontal: 20,
    marginTop: 14,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderStrong,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: COLORS.obsidian,
    paddingVertical: 0,
  },
  pillsOuter: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  pillsRow: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    gap: 8,
  },
  pill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
  },
  pillActive: {
    backgroundColor: COLORS.obsidian,
    borderColor: COLORS.obsidian,
  },
  pillText: {
    fontFamily: FONTS.mono,
    fontSize: 10,
    letterSpacing: 1.4,
    color: COLORS.textSecondary,
  },
  pillTextActive: { color: COLORS.ivory },
  listContent: { padding: 20, gap: 20, paddingBottom: 32 },
  card: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  imageWrap: {
    position: 'relative',
    width: '100%',
    height: 300,
    backgroundColor: COLORS.surface,
  },
  image: { width: '100%', height: '100%' },
  badge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: 'rgba(10,10,10,0.82)',
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  badgeText: {
    fontFamily: FONTS.mono,
    fontSize: 9,
    letterSpacing: 1.4,
    color: COLORS.ivory,
  },
  heartBtn: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 34,
    height: 34,
    backgroundColor: 'rgba(255,255,255,0.9)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  heartBtnActive: {
    backgroundColor: COLORS.obsidian,
    borderColor: COLORS.obsidian,
  },
  cardBody: { padding: 16 },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  categoryLabel: {
    fontFamily: FONTS.mono,
    fontSize: 9,
    letterSpacing: 1.6,
    color: COLORS.textMuted,
  },
  stockLabel: {
    fontFamily: FONTS.mono,
    fontSize: 9,
    letterSpacing: 1.4,
    color: COLORS.gold,
  },
  productName: {
    fontFamily: FONTS.serif,
    fontSize: 22,
    color: COLORS.obsidian,
    marginBottom: 4,
  },
  purity: {
    fontFamily: FONTS.mono,
    fontSize: 10,
    color: COLORS.textSecondary,
    marginBottom: 14,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  price: { fontSize: 16, fontWeight: '700', color: COLORS.obsidian },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  loadingText: {
    marginTop: 14,
    fontFamily: FONTS.mono,
    fontSize: 10,
    letterSpacing: 1.8,
    color: COLORS.textMuted,
  },
  errorTitle: {
    fontFamily: FONTS.serif,
    fontSize: 24,
    color: COLORS.obsidian,
    marginTop: 14,
    marginBottom: 6,
  },
  errorMsg: {
    textAlign: 'center',
    fontSize: 13,
    lineHeight: 20,
    color: COLORS.textSecondary,
    marginBottom: 22,
  },
  retryBtn: {
    backgroundColor: COLORS.obsidian,
    paddingHorizontal: 22,
    paddingVertical: 13,
  },
  retryBtnText: {
    fontFamily: FONTS.mono,
    fontSize: 11,
    letterSpacing: 1.8,
    color: COLORS.ivory,
  },
  emptyWrap: { paddingVertical: 60, alignItems: 'center' },
  emptyText: {
    fontFamily: FONTS.mono,
    fontSize: 11,
    letterSpacing: 1.4,
    color: COLORS.textMuted,
  },
});

export default ProductsScreen;
