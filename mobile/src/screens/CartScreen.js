import React, { useState } from 'react';
import {
  FlatList,
  Image,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useStore } from '../context/StoreContext';
import { COLORS, FONTS, formatCurrency } from '../theme/theme';

const CartScreen = ({ navigation }) => {
  const { cart, cartTotal, updateCartQty, removeFromCart, clearCart } = useStore();
  const [confirmVisible, setConfirmVisible] = useState(false);

  const handleConfirmOrder = () => {
    setConfirmVisible(true);
  };

  const finishOrder = () => {
    clearCart();
    setConfirmVisible(false);
    navigation.navigate('Collection');
  };

  const renderItem = ({ item }) => (
    <View style={styles.itemRow}>
      <Image source={{ uri: item.imageUrl }} style={styles.thumb} />
      <View style={styles.itemInfo}>
        <View style={styles.itemHeader}>
          <Text style={styles.itemName} numberOfLines={1}>
            {item.name}
          </Text>
          <TouchableOpacity onPress={() => removeFromCart(item._id)}>
            <Ionicons name="trash-outline" size={17} color={COLORS.textMuted} />
          </TouchableOpacity>
        </View>
        <Text style={styles.itemPurity}>{item.purity}</Text>
        <View style={styles.itemFooter}>
          <View style={styles.qtyBox}>
            <TouchableOpacity
              style={styles.qtyBtn}
              onPress={() => updateCartQty(item._id, -1)}
            >
              <Ionicons name="remove" size={14} color={COLORS.obsidian} />
            </TouchableOpacity>
            <Text style={styles.qtyText}>{item.quantity}</Text>
            <TouchableOpacity
              style={styles.qtyBtn}
              onPress={() => updateCartQty(item._id, 1)}
            >
              <Ionicons name="add" size={14} color={COLORS.obsidian} />
            </TouchableOpacity>
          </View>
          <Text style={styles.itemPrice}>
            {formatCurrency(item.price * item.quantity)}
          </Text>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>SHOPPING BAG</Text>
        <Text style={styles.count}>{cart.length} ITEMS</Text>
      </View>

      {cart.length === 0 ? (
        <View style={styles.empty}>
          <Ionicons name="bag-outline" size={44} color={COLORS.gold} />
          <Text style={styles.emptyTitle}>Your Bag Is Empty</Text>
          <Text style={styles.emptySub}>
            Explore our Paris & Algiers vault to select your next heirloom.
          </Text>
          <TouchableOpacity
            style={styles.outlineBtn}
            onPress={() => navigation.navigate('Collection')}
          >
            <Text style={styles.outlineBtnText}>EXPLORE COLLECTION</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <FlatList
            data={cart}
            keyExtractor={(item) => String(item._id)}
            renderItem={renderItem}
            contentContainerStyle={{ padding: 20 }}
          />
          <View style={styles.summary}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>INSURED DELIVERY</Text>
              <Text style={styles.goldText}>COMPLIMENTARY</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.totalLabel}>TOTAL</Text>
              <Text style={styles.totalVal}>{formatCurrency(cartTotal)}</Text>
            </View>
            <TouchableOpacity
              style={styles.checkoutBtn}
              onPress={handleConfirmOrder}
            >
              <Text style={styles.checkoutText}>CONFIRM RESERVATION</Text>
            </TouchableOpacity>
          </View>
        </>
      )}

      <Modal visible={confirmVisible} transparent animationType="fade">
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Ionicons
              name="shield-checkmark-outline"
              size={42}
              color={COLORS.gold}
            />
            <Text style={styles.modalTitle}>Reservation Confirmed</Text>
            <Text style={styles.modalBody}>
              Thank you for choosing ORÉA MAISON. Our concierge will coordinate
              insured armored delivery for your order of{' '}
              {formatCurrency(cartTotal)}.
            </Text>
            <TouchableOpacity style={styles.modalBtn} onPress={finishOrder}>
              <Text style={styles.modalBtnText}>RETURN TO VAULT</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  title: {
    fontFamily: FONTS.sans,
    fontWeight: '800',
    fontSize: 14,
    letterSpacing: 2.5,
    color: COLORS.obsidian,
  },
  count: {
    fontFamily: FONTS.mono,
    fontSize: 10,
    letterSpacing: 1.5,
    color: COLORS.gold,
  },
  itemRow: {
    flexDirection: 'row',
    gap: 14,
    paddingBottom: 18,
    marginBottom: 18,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  thumb: {
    width: 82,
    height: 102,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  itemInfo: { flex: 1, justifyContent: 'space-between' },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  itemName: {
    flex: 1,
    fontFamily: FONTS.serif,
    fontSize: 19,
    color: COLORS.obsidian,
  },
  itemPurity: {
    fontFamily: FONTS.mono,
    fontSize: 10,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  itemFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  qtyBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.borderStrong,
  },
  qtyBtn: { width: 30, height: 30, alignItems: 'center', justifyContent: 'center' },
  qtyText: {
    minWidth: 28,
    textAlign: 'center',
    fontFamily: FONTS.mono,
    fontSize: 12,
    color: COLORS.obsidian,
  },
  itemPrice: { fontSize: 15, fontWeight: '700', color: COLORS.obsidian },
  summary: {
    padding: 20,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderStrong,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  summaryLabel: {
    fontFamily: FONTS.mono,
    fontSize: 10,
    letterSpacing: 1.5,
    color: COLORS.textMuted,
  },
  goldText: {
    fontFamily: FONTS.mono,
    fontSize: 10,
    letterSpacing: 1.4,
    color: COLORS.gold,
  },
  totalLabel: {
    fontFamily: FONTS.mono,
    fontSize: 12,
    letterSpacing: 1.8,
    color: COLORS.obsidian,
    fontWeight: '700',
  },
  totalVal: { fontSize: 20, fontWeight: '800', color: COLORS.obsidian },
  checkoutBtn: {
    backgroundColor: COLORS.obsidian,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  checkoutText: {
    fontFamily: FONTS.mono,
    fontSize: 12,
    letterSpacing: 2,
    color: COLORS.ivory,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 36,
  },
  emptyTitle: {
    fontFamily: FONTS.serif,
    fontSize: 26,
    color: COLORS.obsidian,
    marginTop: 14,
    marginBottom: 8,
  },
  emptySub: {
    textAlign: 'center',
    fontSize: 13,
    lineHeight: 20,
    color: COLORS.textSecondary,
    marginBottom: 24,
  },
  outlineBtn: {
    borderWidth: 1,
    borderColor: COLORS.obsidian,
    paddingHorizontal: 22,
    paddingVertical: 13,
  },
  outlineBtnText: {
    fontFamily: FONTS.mono,
    fontSize: 11,
    letterSpacing: 1.8,
    color: COLORS.obsidian,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(10,10,10,0.65)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  modalCard: {
    width: '100%',
    backgroundColor: COLORS.ivory,
    borderWidth: 1,
    borderColor: COLORS.gold,
    padding: 28,
    alignItems: 'center',
  },
  modalTitle: {
    fontFamily: FONTS.serif,
    fontSize: 28,
    color: COLORS.obsidian,
    marginTop: 14,
    marginBottom: 10,
  },
  modalBody: {
    textAlign: 'center',
    fontSize: 14,
    lineHeight: 21,
    color: COLORS.textSecondary,
    marginBottom: 24,
  },
  modalBtn: {
    width: '100%',
    backgroundColor: COLORS.obsidian,
    paddingVertical: 14,
    alignItems: 'center',
  },
  modalBtnText: {
    fontFamily: FONTS.mono,
    fontSize: 11,
    letterSpacing: 2,
    color: COLORS.ivory,
  },
});

export default CartScreen;
