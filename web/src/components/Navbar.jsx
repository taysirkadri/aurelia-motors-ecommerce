import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Search,
  Heart,
  ShoppingBag,
  Sun,
  Moon,
  Lock,
  Menu,
  X,
} from 'lucide-react';
import { selectCartCount } from '../store/slices/cartSlice';
import { selectFavoriteCount } from '../store/slices/favoritesSlice';
import {
  openDrawer,
  toggleTheme,
  toggleMobileMenu,
  closeMobileMenu,
} from '../store/slices/uiSlice';

const Navbar = () => {
  const dispatch = useDispatch();
  const cartCount = useSelector(selectCartCount);
  const favCount = useSelector(selectFavoriteCount);
  const theme = useSelector((state) => state.ui.theme);
  const mobileMenuOpen = useSelector((state) => state.ui.mobileMenuOpen);
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY >= 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSearchFocus = () => {
    dispatch(closeMobileMenu());
    const section = document.getElementById('collections');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
    setTimeout(() => {
      const input = document.getElementById('catalog-search-input');
      if (input) input.focus();
    }, 450);
  };

  return (
    <>
      <header className={`navbar ${isScrolled ? 'is-scrolled' : 'is-transparent'}`}>
        <div className="container navbar-inner">
          <a href="#top" className="brand-mark" aria-label="ORÉA MAISON Home">
            <span className="brand-word">ORÉA MAISON</span>
            <span className="brand-sub">PARIS · ALGIERS</span>
          </a>

          <nav className="nav-links" aria-label="Primary Navigation">
            <a href="#collections" className="nav-link">
              Collections
            </a>
            <a href="#manifesto" className="nav-link">
              The Manifesto
            </a>
            <button
              type="button"
              className="nav-link"
              onClick={() => dispatch(openDrawer('sell'))}
            >
              Sell a Piece
            </button>
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={handleSearchFocus}
              aria-label="Search collection"
              title="Search collection"
            >
              <Search size={17} strokeWidth={1.6} />
            </button>

            <button
              type="button"
              className="icon-btn"
              onClick={() => dispatch(openDrawer('wishlist'))}
              aria-label={`Wishlist (${favCount})`}
              title="Saved pieces"
            >
              <Heart size={17} strokeWidth={1.6} />
              {favCount > 0 && (
                <span className="badge-count tabular">{favCount}</span>
              )}
            </button>

            <button
              type="button"
              className="icon-btn"
              onClick={() => dispatch(openDrawer('cart'))}
              aria-label={`Shopping bag (${cartCount})`}
              title="Shopping bag"
            >
              <ShoppingBag size={17} strokeWidth={1.6} />
              {cartCount > 0 && (
                <span className="badge-count tabular">{cartCount}</span>
              )}
            </button>

            <button
              type="button"
              className="icon-btn"
              onClick={() => dispatch(toggleTheme())}
              aria-label="Toggle color mode"
              title={
                theme === 'light'
                  ? 'Switch to Dark Editorial'
                  : 'Switch to Light Editorial'
              }
            >
              {theme === 'light' ? (
                <Moon size={16} strokeWidth={1.6} />
              ) : (
                <Sun size={16} strokeWidth={1.6} />
              )}
            </button>

            <button
              type="button"
              className="nav-vault-btn"
              onClick={() => dispatch(openDrawer('auth'))}
            >
              <Lock size={13} strokeWidth={1.8} />
              <span>
                {isAuthenticated ? user?.name?.split(' ')[0] || 'Vault' : 'Sign In'}
              </span>
            </button>

            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              onClick={() => dispatch(toggleMobileMenu())}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {mobileMenuOpen && (
        <div className="mobile-nav-sheet">
          <a
            href="#collections"
            className="nav-link"
            onClick={() => dispatch(closeMobileMenu())}
          >
            Collections
          </a>
          <a
            href="#manifesto"
            className="nav-link"
            onClick={() => dispatch(closeMobileMenu())}
          >
            The Manifesto
          </a>
          <a
            href="#scoreboard"
            className="nav-link"
            onClick={() => dispatch(closeMobileMenu())}
          >
            Maison Scoreboard
          </a>
          <button
            type="button"
            className="nav-link"
            style={{ textAlign: 'left' }}
            onClick={() => dispatch(openDrawer('sell'))}
          >
            Sell a Piece
          </button>
          <button
            type="button"
            className="nav-link"
            style={{ textAlign: 'left' }}
            onClick={() => dispatch(openDrawer('auth'))}
          >
            {isAuthenticated ? 'My Vault Account' : 'Sign In / Vault'}
          </button>
        </div>
      )}
    </>
  );
};

export default Navbar;
