import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  AlertCircle,
  Edit3,
  Loader2,
  Lock,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import {
  createProduct,
  deleteProduct,
  updateProduct,
} from '../store/slices/productsSlice';
import { closeDrawer, openDrawer, showToast } from '../store/slices/uiSlice';
import { formatCurrency } from '../data/initialProducts';

const EMPTY_FORM = {
  name: '',
  category: 'Rings',
  price: '',
  stock: 1,
  material: '',
  purity: '',
  imageUrl: '',
  description: '',
  featured: false,
};

const SellPieceModal = () => {
  const dispatch = useDispatch();
  const activeDrawer = useSelector((state) => state.ui.activeDrawer);
  const { isAuthenticated } = useSelector((state) => state.auth);
  const { items, mutationLoading, error } = useSelector(
    (state) => state.products
  );

  const [tab, setTab] = useState('create'); // 'create' | 'manage'
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [localError, setLocalError] = useState('');

  if (activeDrawer !== 'sell') return null;

  const resetForm = () => {
    setForm(EMPTY_FORM);
    setEditingId(null);
    setLocalError('');
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const startEdit = (product) => {
    setEditingId(product._id);
    setForm({
      name: product.name || '',
      category: product.category || 'Rings',
      price: String(product.price ?? ''),
      stock: product.stock ?? 0,
      material: product.material || '',
      purity: product.purity || '',
      imageUrl: product.imageUrl || '',
      description: product.description || '',
      featured: Boolean(product.featured),
    });
    setLocalError('');
    setTab('create');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError('');

    if (!form.name.trim() || !form.material.trim() || !form.purity.trim()) {
      setLocalError('Name, material, and purity are required.');
      return;
    }

    const numericPrice = Number(form.price);
    const numericStock = Number(form.stock);
    if (Number.isNaN(numericPrice) || numericPrice <= 0) {
      setLocalError('Please enter a valid positive price.');
      return;
    }
    if (Number.isNaN(numericStock) || numericStock < 0) {
      setLocalError('Stock cannot be negative.');
      return;
    }

    const payload = {
      name: form.name.trim(),
      category: form.category,
      price: numericPrice,
      stock: numericStock,
      material: form.material.trim(),
      purity: form.purity.trim(),
      imageUrl:
        form.imageUrl.trim() ||
        'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1200&q=85',
      description:
        form.description.trim() ||
        'Authenticated fine jewelry piece curated by ORÉA MAISON.',
      featured: Boolean(form.featured),
    };

    if (editingId) {
      const result = await dispatch(
        updateProduct({ id: editingId, updates: payload })
      );
      if (updateProduct.fulfilled.match(result)) {
        dispatch(showToast(`Updated ${payload.name}`));
        resetForm();
        setTab('manage');
      }
    } else {
      const result = await dispatch(createProduct(payload));
      if (createProduct.fulfilled.match(result)) {
        dispatch(showToast(`Listed ${payload.name} in the Vault`));
        resetForm();
        setTab('manage');
      }
    }
  };

  const handleDelete = async (product) => {
    const confirmed = window.confirm(
      `Remove "${product.name}" permanently from the Vault?`
    );
    if (!confirmed) return;

    const result = await dispatch(deleteProduct(product._id));
    if (deleteProduct.fulfilled.match(result)) {
      dispatch(showToast(`Removed ${product.name} from Vault`));
      if (editingId === product._id) resetForm();
    }
  };

  return (
    <div
      className="overlay-backdrop"
      onClick={() => dispatch(closeDrawer())}
      role="dialog"
      aria-modal="true"
      aria-label="Atelier Vault Studio"
    >
      <div
        className="drawer-panel studio-drawer"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="drawer-header">
          <div>
            <div className="mono-label accent-text" style={{ fontSize: '0.6rem' }}>
              CURATOR STUDIO
            </div>
            <h2 className="drawer-title">Atelier Vault</h2>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={() => dispatch(closeDrawer())}
            aria-label="Close Atelier Vault"
          >
            <X size={20} />
          </button>
        </div>

        <div className="drawer-body">
          {!isAuthenticated ? (
            <div style={{ textAlign: 'center', padding: '4rem 1.25rem' }}>
              <Lock size={34} className="accent-text" />
              <h3
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.9rem',
                  margin: '1rem 0 0.5rem',
                }}
              >
                Member Access Required
              </h3>
              <p
                style={{
                  fontSize: '0.88rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.6,
                  maxWidth: 340,
                  margin: '0 auto 1.75rem',
                }}
              >
                Sign in with your ORÉA Vault account to list new jewelry, edit
                prices or inventory, and manage live MongoDB catalog pieces.
              </p>
              <button
                type="button"
                className="btn-primary"
                onClick={() => dispatch(openDrawer('auth'))}
              >
                <span>Sign In to Continue</span>
              </button>
            </div>
          ) : (
            <>
              <div className="auth-tabs" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === 'create'}
                  className={`auth-tab ${tab === 'create' ? 'active' : ''}`}
                  onClick={() => setTab('create')}
                >
                  {editingId ? 'Edit Piece' : '+ List New Piece'}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === 'manage'}
                  className={`auth-tab ${tab === 'manage' ? 'active' : ''}`}
                  onClick={() => setTab('manage')}
                >
                  Manage Inventory ({items.length})
                </button>
              </div>

              {(localError || error) && (
                <div className="alert-banner is-error" role="alert">
                  <AlertCircle size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                  <div style={{ fontSize: '0.84rem' }}>
                    {localError || error}
                  </div>
                </div>
              )}

              {tab === 'create' ? (
                <form onSubmit={handleSubmit}>
                  <div className="form-field">
                    <label className="mono-label two-tone-muted" htmlFor="v-name">
                      Piece Name *
                    </label>
                    <input
                      id="v-name"
                      type="text"
                      className="form-input"
                      placeholder="Bague Solitaire Étoile"
                      value={form.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      required
                    />
                  </div>

                  <div className="studio-two-col">
                    <div className="form-field">
                      <label className="mono-label two-tone-muted" htmlFor="v-cat">
                        Category *
                      </label>
                      <select
                        id="v-cat"
                        className="form-input"
                        value={form.category}
                        onChange={(e) =>
                          handleChange('category', e.target.value)
                        }
                      >
                        <option value="Rings">Rings</option>
                        <option value="Necklaces">Necklaces</option>
                        <option value="Bracelets">Bracelets</option>
                        <option value="Earrings">Earrings</option>
                        <option value="Timepieces">Timepieces</option>
                      </select>
                    </div>

                    <div className="form-field">
                      <label className="mono-label two-tone-muted" htmlFor="v-price">
                        Price (EUR) *
                      </label>
                      <input
                        id="v-price"
                        type="number"
                        min="1"
                        className="form-input tabular"
                        placeholder="8500"
                        value={form.price}
                        onChange={(e) => handleChange('price', e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="studio-two-col">
                    <div className="form-field">
                      <label className="mono-label two-tone-muted" htmlFor="v-stock">
                        Stock *
                      </label>
                      <input
                        id="v-stock"
                        type="number"
                        min="0"
                        className="form-input tabular"
                        value={form.stock}
                        onChange={(e) => handleChange('stock', e.target.value)}
                        required
                      />
                    </div>

                    <div className="form-field">
                      <label className="mono-label two-tone-muted" htmlFor="v-mat">
                        Material *
                      </label>
                      <input
                        id="v-mat"
                        type="text"
                        className="form-input"
                        placeholder="18K Yellow Gold"
                        value={form.material}
                        onChange={(e) =>
                          handleChange('material', e.target.value)
                        }
                        required
                      />
                    </div>
                  </div>

                  <div className="form-field">
                    <label className="mono-label two-tone-muted" htmlFor="v-pur">
                      Purity / Grade *
                    </label>
                    <input
                      id="v-pur"
                      type="text"
                      className="form-input"
                      placeholder="18K Gold (750) · 1.2ct VVS1"
                      value={form.purity}
                      onChange={(e) => handleChange('purity', e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-field">
                    <label className="mono-label two-tone-muted" htmlFor="v-img">
                      High-Res Image URL
                    </label>
                    <input
                      id="v-img"
                      type="url"
                      className="form-input"
                      placeholder="https://images.unsplash.com/..."
                      value={form.imageUrl}
                      onChange={(e) => handleChange('imageUrl', e.target.value)}
                    />
                  </div>

                  <div className="form-field">
                    <label className="mono-label two-tone-muted" htmlFor="v-desc">
                      Description
                    </label>
                    <textarea
                      id="v-desc"
                      rows={3}
                      className="form-input"
                      style={{ resize: 'vertical' }}
                      placeholder="Provenance, craftsmanship, and setting details..."
                      value={form.description}
                      onChange={(e) =>
                        handleChange('description', e.target.value)
                      }
                    />
                  </div>

                  <label
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.6rem',
                      marginBottom: '1.35rem',
                      cursor: 'pointer',
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={form.featured}
                      onChange={(e) =>
                        handleChange('featured', e.target.checked)
                      }
                    />
                    <span className="mono-label">Mark as Featured Piece</span>
                  </label>

                  <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <button
                      type="submit"
                      className="btn-primary"
                      style={{ flex: 1 }}
                      disabled={mutationLoading}
                    >
                      {mutationLoading ? (
                        <Loader2 size={15} className="spin" />
                      ) : (
                        <Plus size={15} />
                      )}
                      <span>
                        {mutationLoading
                          ? 'Saving...'
                          : editingId
                          ? 'Save Changes'
                          : 'Publish to Vault'}
                      </span>
                    </button>
                    {editingId && (
                      <button
                        type="button"
                        className="btn-outline"
                        onClick={resetForm}
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </form>
              ) : (
                <div>
                  {items.map((product) => (
                    <div key={product._id} className="studio-item-row">
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="studio-thumb"
                      />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div
                          style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: '1.08rem',
                            fontWeight: 600,
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {product.name}
                        </div>
                        <div
                          className="mono-label two-tone-muted"
                          style={{ fontSize: '0.6rem' }}
                        >
                          {formatCurrency(product.price)} · STOCK {product.stock}
                        </div>
                      </div>
                      <button
                        type="button"
                        className="icon-btn"
                        onClick={() => startEdit(product)}
                        aria-label={`Edit ${product.name}`}
                        title="Edit piece"
                      >
                        <Edit3 size={15} />
                      </button>
                      <button
                        type="button"
                        className="icon-btn"
                        onClick={() => handleDelete(product)}
                        aria-label={`Delete ${product.name}`}
                        title="Delete piece"
                        style={{ color: 'var(--danger)' }}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default SellPieceModal;
