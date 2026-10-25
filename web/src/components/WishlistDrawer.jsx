import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ShoppingBag, Trash2, X } from 'lucide-react';
import {
  selectFavoriteIds,
  toggleFavorite,
} from '../store/slices/favoritesSlice';
import { addToCart } from '../store/slices/cartSlice';
import { closeDrawer, openDrawer, showToast } from '../store/slices/uiSlice';
import { formatCurrency } from '../data/initialProducts';

const WishlistDrawer = () => {
  const dispatch = useDispatch();
  const activeDrawer = useSelector((state) => state.ui.activeDrawer);
  const favoriteIds = useSelector(selectFavoriteIds);
  const products = useSelector((state) => state.products.items);

  if (activeDrawer !== 'wishlist') return null;

  const savedProducts = products.filter((p) => favoriteIds.includes(p._id));

  return (
    <div
      className="overlay-backdrop"
      onClick={() => dispatch(closeDrawer())}
      role="dialog"
      aria-modal="true"
      aria-label="Saved Wishlist"
    >
      <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <h2 className="drawer-title">Wishlist ({savedProducts.length})</h2>
          <button
            type="button"
            className="icon-btn"
            onClick={() => dispatch(closeDrawer())}
            aria-label="Close wishlist"
          >
            <X size={20} />
          </button>
        </div>

        <div className="drawer-body">
          {savedProducts.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
              <p className="mono-label two-tone-muted">
                No pieces saved yet. Tap the heart icon on any piece to curate
                your private shortlist.
              </p>
            </div>
          ) : (
            savedProducts.map((product) => (
              <div key={product._id} className="cart-item">
                <img
                  src={product.imageUrl}
                  alt={product.name}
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
                      }}
                    >
                      {product.name}
                    </div>
                    <button
                      type="button"
                      onClick={() => dispatch(toggleFavorite(product._id))}
                      aria-label={`Remove ${product.name} from wishlist`}
                      style={{ color: 'var(--text-muted)' }}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                  <div
                    className="mono-label two-tone-muted"
                    style={{ fontSize: '0.62rem', marginTop: '0.2rem' }}
                  >
                    {product.purity}
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginTop: '0.65rem',
                    }}
                  >
                    <span className="tabular" style={{ fontWeight: 600 }}>
                      {formatCurrency(product.price)}
                    </span>
                    <button
                      type="button"
                      className="add-bag-btn"
                      onClick={() => {
                        dispatch(addToCart(product));
                        dispatch(showToast(`Added ${product.name} to bag`));
                        dispatch(openDrawer('cart'));
                      }}
                    >
                      <ShoppingBag size={12} />
                      <span>Move to Bag</span>
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default WishlistDrawer;
