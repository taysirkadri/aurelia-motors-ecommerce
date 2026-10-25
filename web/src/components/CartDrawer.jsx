import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Minus, Plus, ShieldCheck, Trash2, X } from 'lucide-react';
import {
  clearCart,
  decrementQuantity,
  incrementQuantity,
  removeFromCart,
  selectCartItems,
  selectCartSubtotal,
} from '../store/slices/cartSlice';
import { closeDrawer, showToast } from '../store/slices/uiSlice';
import { formatCurrency } from '../data/initialProducts';

const INSURED_DELIVERY_THRESHOLD = 5000;

const CartDrawer = () => {
  const dispatch = useDispatch();
  const activeDrawer = useSelector((state) => state.ui.activeDrawer);
  const items = useSelector(selectCartItems);
  const subtotal = useSelector(selectCartSubtotal);
  const [checkedOut, setCheckedOut] = useState(false);

  if (activeDrawer !== 'cart') return null;

  const qualifiesFree = subtotal >= INSURED_DELIVERY_THRESHOLD;
  const remaining = Math.max(0, INSURED_DELIVERY_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / INSURED_DELIVERY_THRESHOLD) * 100);

  const handleCheckout = () => {
    setCheckedOut(true);
    dispatch(clearCart());
    dispatch(showToast('Order preview reserved — concierge notified'));
    setTimeout(() => {
      setCheckedOut(false);
      dispatch(closeDrawer());
    }, 1800);
  };

  return (
    <div
      className="overlay-backdrop"
      onClick={() => dispatch(closeDrawer())}
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <h2 className="drawer-title">Shopping Bag ({items.length})</h2>
          <button
            type="button"
            className="icon-btn"
            onClick={() => dispatch(closeDrawer())}
            aria-label="Close shopping bag"
          >
            <X size={20} />
          </button>
        </div>

        <div className="drawer-body">
          {checkedOut ? (
            <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
              <ShieldCheck size={42} className="accent-text" />
              <h3
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.8rem',
                  margin: '1rem 0 0.5rem',
                }}
              >
                Vault Reservation Confirmed
              </h3>
              <p className="mono-label two-tone-muted">
                This is a checkout preview. Our Paris &amp; Algiers concierge
                prepares armored insured courier dispatch.
              </p>
            </div>
          ) : items.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
              <p className="mono-label two-tone-muted">
                Your shopping bag is currently empty.
              </p>
              <button
                type="button"
                className="btn-outline"
                style={{ marginTop: '1.25rem' }}
                onClick={() => dispatch(closeDrawer())}
              >
                Continue Exploring
              </button>
            </div>
          ) : (
            <>
              <div className="delivery-bar">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    fontSize: '0.78rem',
                  }}
                >
                  <ShieldCheck size={15} className="accent-text" />
                  {qualifiesFree ? (
                    <span>
                      <strong>Complimentary insured delivery</strong> unlocked
                    </span>
                  ) : (
                    <span>
                      Add <strong>{formatCurrency(remaining)}</strong> for
                      complimentary insured delivery
                    </span>
                  )}
                </div>
                <div className="delivery-track">
                  <div
                    className="delivery-fill"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              {items.map((item) => (
                <div key={item._id} className="cart-item">
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="cart-item-img"
                  />
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: '0.5rem',
                      }}
                    >
                      <div
                        style={{
                          fontFamily: 'var(--font-serif)',
                          fontSize: '1.18rem',
                          fontWeight: 600,
                          lineHeight: 1.2,
                        }}
                      >
                        {item.name}
                      </div>
                      <button
                        type="button"
                        onClick={() => dispatch(removeFromCart(item._id))}
                        aria-label={`Remove ${item.name}`}
                        style={{ color: 'var(--text-muted)' }}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                    <div
                      className="mono-label two-tone-muted"
                      style={{ fontSize: '0.62rem', marginTop: '0.2rem' }}
                    >
                      {item.purity}
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <div className="qty-row">
                        <button
                          type="button"
                          className="qty-btn"
                          onClick={() => dispatch(decrementQuantity(item._id))}
                          aria-label="Decrease quantity"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="qty-val tabular">{item.quantity}</span>
                        <button
                          type="button"
                          className="qty-btn"
                          onClick={() => dispatch(incrementQuantity(item._id))}
                          aria-label="Increase quantity"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <span className="tabular" style={{ fontWeight: 600 }}>
                        {formatCurrency(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>

        {items.length > 0 && !checkedOut && (
          <div className="drawer-footer">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '0.5rem',
              }}
            >
              <span className="mono-label two-tone-muted">Subtotal</span>
              <span className="tabular" style={{ fontWeight: 700, fontSize: '1.1rem' }}>
                {formatCurrency(subtotal)}
              </span>
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '1.25rem',
                fontSize: '0.8rem',
                color: 'var(--text-secondary)',
              }}
            >
              <span>Armored Insured Courier</span>
              <span>{qualifiesFree ? 'Complimentary' : formatCurrency(120)}</span>
            </div>
            <button
              type="button"
              className="btn-primary"
              style={{ width: '100%' }}
              onClick={handleCheckout}
            >
              Proceed to Checkout Preview
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;
