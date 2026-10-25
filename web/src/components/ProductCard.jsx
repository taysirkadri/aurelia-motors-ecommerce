import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Heart, ShoppingBag } from 'lucide-react';
import { addToCart } from '../store/slices/cartSlice';
import {
  toggleFavorite,
  selectFavoriteIds,
} from '../store/slices/favoritesSlice';
import { openProductDetail, showToast } from '../store/slices/uiSlice';
import { formatCurrency } from '../data/initialProducts';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const favoriteIds = useSelector(selectFavoriteIds);
  const isFavorite = favoriteIds.includes(product._id);

  const handleToggleFavorite = (e) => {
    e.stopPropagation();
    dispatch(toggleFavorite(product._id));
    dispatch(
      showToast(
        isFavorite
          ? `Removed ${product.name} from wishlist`
          : `Saved ${product.name} to wishlist`
      )
    );
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    dispatch(addToCart(product));
    dispatch(showToast(`Added ${product.name} to bag`));
  };

  return (
    <article
      className="product-card"
      onClick={() => dispatch(openProductDetail(product._id))}
      style={{ cursor: 'pointer' }}
    >
      <div className="product-media">
        <img src={product.imageUrl} alt={product.name} loading="lazy" />

        {product.featured && <span className="product-badge">Featured</span>}

        <button
          type="button"
          className={`product-wish-btn ${isFavorite ? 'active' : ''}`}
          onClick={handleToggleFavorite}
          aria-label={isFavorite ? 'Remove from wishlist' : 'Save to wishlist'}
        >
          <Heart
            size={16}
            strokeWidth={1.7}
            fill={isFavorite ? 'currentColor' : 'none'}
          />
        </button>

        <div className="product-quick-overlay">
          <button
            type="button"
            className="quick-view-btn"
            onClick={(e) => {
              e.stopPropagation();
              dispatch(openProductDetail(product._id));
            }}
          >
            Quick View
          </button>
        </div>
      </div>

      <div className="product-body">
        <div className="product-meta-row mono-label">
          <span>{product.category}</span>
          <span>{product.stock <= 4 ? `Only ${product.stock} left` : 'In Vault'}</span>
        </div>

        <h3 className="product-name">{product.name}</h3>
        <p className="product-purity">{product.purity}</p>

        <div className="product-footer-row">
          <span className="product-price tabular">
            {formatCurrency(product.price)}
          </span>
          <button
            type="button"
            className="add-bag-btn"
            onClick={handleAddToCart}
          >
            <ShoppingBag size={13} strokeWidth={1.7} />
            <span>Add to Bag</span>
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
