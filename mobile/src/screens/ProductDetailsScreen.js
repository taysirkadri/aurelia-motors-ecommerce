import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useStore } from '../context/StoreContext';
import { COLORS, FONTS, formatCurrency } from '../theme/theme';

const ProductDetailsScreen = ({ route, navigation }) => {
  const { product } = route.params;
  const { addToCart, favorites, toggleFavorite } = useStore();
  const [added, setAdded] = useState(false);

  const isFav = favorites.includes(product._id);

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.mediaWrap}>
          <Image
            source={{ uri: product.imageUrl }}
            style={styles.heroImg}
            resizeMode="cover"
          />
          <TouchableOpacity
            style={[styles.floatingBtn, { left: 16 }]}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={20} color={COLORS.obsidian} />
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.floatingBtn,
              { right: 16 },
              isFav && { backgroundColor: COLORS.obsidian },
            ]}
            onPress={() => toggleFavorite(product._id)}
          >
            <Ionicons
              name={isFav ? 'heart' : 'heart-outline'}
              size={20}
              color={isFav ? COLORS.gold : COLORS.obsidian}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.body}>
          <View style={styles.topMeta}>
            <Text style={styles.category}>{product.category?.toUpperCase()}</Text>
            <View style={styles.stockBadge}>
              <Text style={styles.stockText}>
                {product.stock > 0 ? `${product.stock} IN VAULT` : 'WAITLIST'}
              </Text>
            </View>
          </View>

          <Text style={styles.title}>{product.name}</Text>
          <Text style={styles.price}>{formatCurrency(product.price)}</Text>

          <View style={styles.divider} />

          <Text style={styles.sectionLabel}>THE STORY</Text>
          <Text style={styles.description}>{product.description}</Text>

          <View style={styles.specs}>
            <View style={styles.specRow}>
              <Text style={styles.specKey}>MATERIAL</Text>
              <Text style={styles.specVal}>{product.material}</Text>
            </View>
            <View style={styles.specRow}>
              <Text style={styles.specKey}>PURITY / GRADE</Text>
              <Text style={styles.specVal}>{product.purity}</Text>
            </View>
          </View>

          <View style={styles.guarantee}>
            <Ionicons
              name="shield-checkmark-outline"
              size={18}
              color={COLORS.gold}
            />
            <Text style={styles.guaranteeText}>
              Certificate of authenticity & complimentary insured courier
              delivery included.
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.ctaBtn, added && { backgroundColor: COLORS.gold }]}
          onPress={handleAdd}
        >
          <Ionicons
            name={added ? 'checkmark' : 'bag-outline'}
            size={18}
            color={added ? COLORS.obsidian : COLORS.ivory}
          />
          <Text
            style={[styles.ctaText, added && { color: COLORS.obsidian }]}
          >
            {added ? 'ADDED TO BAG' : `ADD TO BAG · ${formatCurrency(product.price)}`}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.ivory },
  mediaWrap: { position: 'relative', width: '100%', height: 420, backgroundColor: COLORS.surface },
  heroImg: { width: '100%', height: '100%' },
  floatingBtn: {
    position: 'absolute',
    top: 16,
    width: 40,
    height: 40,
    backgroundColor: 'rgba(255,255,255,0.92)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  body: { padding: 22 },
  topMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  category: {
    fontFamily: FONTS.mono,
    fontSize: 10,
    letterSpacing: 2,
    color: COLORS.gold,
  },
  stockBadge: {
    borderWidth: 1,
    borderColor: COLORS.borderStrong,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  stockText: {
    fontFamily: FONTS.mono,
    fontSize: 9,
    letterSpacing: 1.4,
    color: COLORS.obsidian,
  },
  title: {
    fontFamily: FONTS.serif,
    fontSize: 32,
    lineHeight: 36,
    color: COLORS.obsidian,
    marginBottom: 8,
  },
  price: { fontSize: 22, fontWeight: '700', color: COLORS.obsidian },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 20,
  },
  sectionLabel: {
    fontFamily: FONTS.mono,
    fontSize: 10,
    letterSpacing: 1.8,
    color: COLORS.textMuted,
    marginBottom: 8,
  },
  description: {
    fontSize: 15,
    lineHeight: 24,
    color: COLORS.textSecondary,
    marginBottom: 22,
  },
  specs: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    marginBottom: 20,
  },
  specRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    gap: 12,
  },
  specKey: {
    fontFamily: FONTS.mono,
    fontSize: 10,
    letterSpacing: 1.4,
    color: COLORS.textMuted,
  },
  specVal: { fontSize: 13, color: COLORS.obsidian, flexShrink: 1, textAlign: 'right' },
  guarantee: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: COLORS.goldSoft,
    borderWidth: 1,
    borderColor: COLORS.gold,
    padding: 14,
  },
  guaranteeText: { flex: 1, fontSize: 12, lineHeight: 18, color: COLORS.obsidian },
  footer: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    backgroundColor: COLORS.white,
  },
  ctaBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: COLORS.obsidian,
    paddingVertical: 16,
  },
  ctaText: {
    fontFamily: FONTS.mono,
    fontSize: 12,
    letterSpacing: 1.8,
    color: COLORS.ivory,
  },
});

export default ProductDetailsScreen;
