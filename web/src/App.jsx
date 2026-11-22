import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowUpRight } from 'lucide-react';
import AtelierGrain from './components/AtelierGrain';
import MotionProvider from './components/MotionProvider';
import Navbar from './components/Navbar';
import HeroManifesto from './components/HeroManifesto';
import ManifestoChapter from './components/ManifestoChapter';
import ScoreboardBand from './components/ScoreboardBand';
import CollectionShowcase from './components/CollectionShowcase';
import ProductDetailModal from './components/ProductDetailModal';
import CartDrawer from './components/CartDrawer';
import WishlistDrawer from './components/WishlistDrawer';
import SellPieceModal from './components/SellPieceModal';
import AuthModal from './components/AuthModal';
import Footer from './components/Footer';
import Toast from './components/Toast';
import { openDrawer } from './store/slices/uiSlice';
import { fetchProducts } from './store/slices/productsSlice';
import { verifySession } from './store/slices/authSlice';

const App = () => {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.ui.theme);
  const token = useSelector((state) => state.auth.token);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  useEffect(() => {
    if (token) {
      dispatch(verifySession());
    }
  }, [dispatch, token]);

  return (
    <MotionProvider>
      <div className="page-shell">
        <AtelierGrain />
        <Navbar />

        <main>
          <HeroManifesto />
          <ManifestoChapter />
          <ScoreboardBand />
          <CollectionShowcase />

          {/* Editorial Buy & Consign Strip */}
          <section className="atelier-band">
            <div className="container atelier-split">
              <h2 className="atelier-quote">
                Own a piece of provenance? We acquire signed fine jewelry and
                investment timepieces with <em>immediate liquidity</em>.
              </h2>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1.25rem',
                  alignItems: 'flex-start',
                }}
              >
                <p
                  className="mono-label two-tone-muted"
                  style={{ margin: 0, lineHeight: 1.85 }}
                >
                  PRIVATE VALUATIONS BY APPOINTMENT AT 18 RUE DE LA PAIX (PARIS)
                  OR 07 CHEMIN DES CRÊTES (HYDRA, ALGIERS).
                </p>
                <button
                  type="button"
                  className="btn-primary magnetic-btn"
                  onClick={() => dispatch(openDrawer('sell'))}
                >
                  <span>Submit for Valuation</span>
                  <ArrowUpRight size={15} />
                </button>
              </div>
            </div>
          </section>
        </main>

        <Footer />

        {/* Overlays & Drawers */}
        <ProductDetailModal />
        <CartDrawer />
        <WishlistDrawer />
        <SellPieceModal />
        <AuthModal />
        <Toast />
      </div>
    </MotionProvider>
  );
};

export default App;
