import React, { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, RefreshCw, Search, WifiOff, X } from 'lucide-react';
import { CATEGORIES } from '../data/initialProducts';
import {
  fetchProducts,
  selectFilteredProducts,
  setCategory,
  setSearchQuery,
  setSortBy,
  resetFilters,
} from '../store/slices/productsSlice';
import ProductCard from './ProductCard';

gsap.registerPlugin(ScrollTrigger);

const SkeletonGrid = () => (
  <div className="product-grid" aria-busy="true" aria-label="Loading vault">
    {Array.from({ length: 6 }).map((_, idx) => (
      <div key={idx} className="product-card skeleton-card">
        <div className="skeleton-media shimmer" />
        <div className="product-body">
          <div className="skeleton-line short shimmer" />
          <div className="skeleton-line title shimmer" />
          <div className="skeleton-line med shimmer" />
          <div className="skeleton-line foot shimmer" />
        </div>
      </div>
    ))}
  </div>
);

const CollectionShowcase = () => {
  const dispatch = useDispatch();
  const gridRef = useRef(null);
  const products = useSelector(selectFilteredProducts);
  const {
    selectedCategory,
    searchQuery,
    sortBy,
    loading,
    error,
    isOffline,
    hasLoadedFromApi,
  } = useSelector((state) => state.products);

  // Staggered clip-path curtain reveal when cards enter viewport or filter changes
  useEffect(() => {
    if (loading || !gridRef.current) return undefined;
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.product-card',
        {
          opacity: 0,
          y: 26,
          clipPath: 'inset(6% 0% 0% 0%)',
        },
        {
          opacity: 1,
          y: 0,
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.75,
          ease: 'power3.out',
          stagger: { amount: 0.35, from: 'start' },
          clearProps: 'clipPath,transform,opacity',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 86%',
            once: true,
          },
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, [loading, selectedCategory, sortBy, products.length]);

  const handleRetry = () => {
    dispatch(fetchProducts());
  };

  return (
    <section id="collections" className="collection-section">
      <div className="container">
        <div className="section-header-row">
          <div>
            <div
              className="mono-label accent-emerald"
              style={{ marginBottom: '0.6rem' }}
            >
              CHAPTER 03 — {hasLoadedFromApi ? 'LIVE MONGODB VAULT' : 'CURATED ARCHIVE'} ·{' '}
              {products.length} PIECES
            </div>
            <h2 className="section-heading">
              <span className="two-tone-muted">THE</span> COLLECTION
            </h2>
          </div>
          <ArrowDownRight className="section-arrow" size={42} strokeWidth={1.3} />
        </div>

        {(isOffline || error) && !loading && (
          <div className="retry-banner" role="alert">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <WifiOff size={18} className="accent-text" />
              <div>
                <div className="mono-label" style={{ fontSize: '0.64rem' }}>
                  {isOffline
                    ? 'Backend Offline — Showing Curated Archive'
                    : 'Unable to Sync Live Vault'}
                </div>
                <div
                  style={{
                    fontSize: '0.84rem',
                    color: 'var(--text-secondary)',
                    marginTop: '0.15rem',
                  }}
                >
                  {error}
                </div>
              </div>
            </div>
            <button type="button" className="btn-outline" onClick={handleRetry}>
              <RefreshCw size={13} />
              <span>Retry Sync</span>
            </button>
          </div>
        )}

        <div className="catalog-toolbar">
          <div className="category-tabs" role="tablist" aria-label="Categories">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                className={`cat-tab ${
                  selectedCategory === category ? 'active' : ''
                }`}
                onClick={() => dispatch(setCategory(category))}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="catalog-controls">
            <div className="search-box">
              <Search size={15} strokeWidth={1.6} />
              <input
                id="catalog-search-input"
                type="text"
                placeholder="Search vault..."
                value={searchQuery}
                onChange={(e) => dispatch(setSearchQuery(e.target.value))}
                aria-label="Search jewelry collection"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => dispatch(setSearchQuery(''))}
                  aria-label="Clear search"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            <select
              className="sort-select"
              value={sortBy}
              onChange={(e) => dispatch(setSortBy(e.target.value))}
              aria-label="Sort products"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="name_asc">Name: A to Z</option>
            </select>
          </div>
        </div>

        {loading ? (
          <SkeletonGrid />
        ) : products.length === 0 ? (
          <div className="empty-catalog">
            <p className="mono-label two-tone-muted" style={{ marginBottom: '1rem' }}>
              No pieces matched your current selection.
            </p>
            <button
              type="button"
              className="btn-outline"
              onClick={() => dispatch(resetFilters())}
            >
              Reset Vault Filters
            </button>
          </div>
        ) : (
          <div ref={gridRef} className="product-grid">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default CollectionShowcase;
