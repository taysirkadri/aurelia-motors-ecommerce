import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Heart, ShieldCheck, ShoppingBag, X } from 'lucide-react';
import { closeProductDetail, openDrawer, showToast } from '../store/slices/uiSlice';
import { addToCart } from '../store/slices/cartSlice';
import {
  toggleFavorite,
  selectFavoriteIds,
} from '../store/slices/favoritesSlice';
import { formatCurrency } from '../data/initialProducts';

const ProductDetailModal = () => {
  const dispatch = useDispatch();
  const selectedId = useSelector((state) => state.ui.selectedProductId);
  const products = useSelector((state) => state.products.items);
  const favoriteIds = useSelector(selectFavoriteIds);

  if (!selectedId) return null;

  const product = products.find((p) => p._id === selectedId);
  if (!product) return null;

  const isFavorite = favoriteIds.includes(product._id);

  const handleAdd = () => {
    dispatch(addToCart(product));
    dispatch(showToast(`Added ${product.name} to bag`));
    dispatch(closeProductDetail());
    dispatch(openDrawer('cart'));
  };

  return (
    <div
      className="overlay-backdrop centered"
      onClick={() => dispatch(closeProductDetail())}
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="detail-grid">
          <div style={{ position: 'relative', background: 'var(--bg-band)' }}>
            <img
              src={product.imageUrl}
              alt={product.name}
              className="detail-img"
            />
          </div>

          <div className="detail-content">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span className="mono-label accent-text">{product.category}</span>
              <button
                type="button"
                className="icon-btn"
                onClick={() => dispatch(closeProductDetail())}
                aria-label="Close quick view"
              >
                <X size={20} />
              </button>
            </div>

            <h2
              style={{
                margin: 0,
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(1.85rem, 3vw, 2.5rem)',
                fontWeight: 600,
                lineHeight: 1.08,
              }}
            >
              {product.name}
            </h2>

            <div
              className="tabular"
              style={{ fontSize: '1.4rem', fontWeight: 600 }}
            >
              {formatCurrency(product.price)}
            </div>

            <p
              style={{
                margin: 0,
                fontSize: '0.92rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.65,
              }}
            >
              {product.description}
            </p>

            <div>
              <div className="spec-row">
                <span className="mono-label two-tone-muted">Material</span>
                <span>{product.material}</span>
              </div>
              <div className="spec-row">
                <span className="mono-label two-tone-muted">Purity / Grade</span>
                <span>{product.purity}</span>
              </div>
              <div className="spec-row">
                <span className="mono-label two-tone-muted">Availability</span>
                <span className="tabular">{product.stock} in private vault</span>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: 'var(--text-secondary)',
                fontSize: '0.8rem',
              }}
            >
              <ShieldCheck size={16} className="accent-text" />
              <span>Includes certificate of authenticity &amp; insured courier</span>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
              <button
                type="button"
                className="btn-primary"
                style={{ flex: 1 }}
                onClick={handleAdd}
              >
                <ShoppingBag size={15} />
                <span>Add to Bag</span>
              </button>
              <button
                type="button"
                className="btn-outline"
                onClick={() => {
                  dispatch(toggleFavorite(product._id));
                  dispatch(
                    showToast(
                      isFavorite
                        ? 'Removed from wishlist'
                        : 'Saved to wishlist'
                    )
                  );
                }}
                aria-label="Toggle wishlist"
              >
                <Heart
                  size={16}
                  fill={isFavorite ? 'currentColor' : 'none'}
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailModal;
