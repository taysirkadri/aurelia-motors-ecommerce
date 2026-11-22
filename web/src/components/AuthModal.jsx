import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AlertCircle, Loader2, LogOut, Sparkles, X } from 'lucide-react';
import {
  clearAuthError,
  loginUser,
  logout,
  registerUser,
} from '../store/slices/authSlice';
import { closeDrawer, openDrawer, showToast } from '../store/slices/uiSlice';

const AuthModal = () => {
  const dispatch = useDispatch();
  const activeDrawer = useSelector((state) => state.ui.activeDrawer);
  const { isAuthenticated, user, loading, error, errorStatus } = useSelector(
    (state) => state.auth
  );

  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [localError, setLocalError] = useState('');

  if (activeDrawer !== 'auth') return null;

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setLocalError('');
    dispatch(clearAuthError());
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError('');
    dispatch(clearAuthError());

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^\S+@\S+\.\S+$/.test(trimmedEmail)) {
      setLocalError('Please enter a valid email address.');
      return;
    }

    if (password.length < 8) {
      setLocalError('Password must be at least 8 characters long.');
      return;
    }

    if (mode === 'register' && name.trim().length < 2) {
      setLocalError('Please enter your full name.');
      return;
    }

    const action =
      mode === 'login'
        ? loginUser({ email: trimmedEmail, password })
        : registerUser({ name: name.trim(), email: trimmedEmail, password });

    const result = await dispatch(action);

    if (
      loginUser.fulfilled.match(result) ||
      registerUser.fulfilled.match(result)
    ) {
      dispatch(
        showToast(
          mode === 'register'
            ? 'Welcome to the ORÉA Vault'
            : 'Signed in to your Vault'
        )
      );
      setPassword('');
      dispatch(closeDrawer());
    }
  };

  const displayError = localError || error;

  const getFriendlyErrorTitle = () => {
    if (errorStatus === 429) return 'Security Pause (429)';
    if (errorStatus === 409) return 'Account Exists (409)';
    if (errorStatus === 401) return 'Access Denied (401)';
    return 'Validation Notice';
  };

  return (
    <div
      className="overlay-backdrop centered"
      onClick={() => dispatch(closeDrawer())}
      role="dialog"
      aria-modal="true"
      aria-label="Vault Account"
    >
      <div className="modal-panel narrow" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <h2 className="drawer-title">
            {isAuthenticated ? 'Private Vault' : 'ORÉA Vault Access'}
          </h2>
          <button
            type="button"
            className="icon-btn"
            onClick={() => dispatch(closeDrawer())}
            aria-label="Close vault modal"
          >
            <X size={20} />
          </button>
        </div>

        <div style={{ padding: '1.75rem' }}>
          {isAuthenticated ? (
            <div>
              <p className="mono-label accent-text" style={{ marginTop: 0 }}>
                AUTHENTICATED MEMBER
              </p>
              <h3
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.9rem',
                  margin: '0.25rem 0',
                }}
              >
                {user?.name}
              </h3>
              <p className="mono-label two-tone-muted">{user?.email}</p>

              <button
                type="button"
                className="btn-primary"
                style={{ width: '100%', marginTop: '1.5rem' }}
                onClick={() => dispatch(openDrawer('sell'))}
              >
                <Sparkles size={14} />
                <span>Open Atelier Vault Studio</span>
              </button>

              <button
                type="button"
                className="btn-outline"
                style={{ width: '100%', marginTop: '0.75rem' }}
                onClick={() => {
                  dispatch(logout());
                  dispatch(showToast('Signed out of Vault'));
                  dispatch(closeDrawer());
                }}
              >
                <LogOut size={14} />
                <span>Sign Out</span>
              </button>
            </div>
          ) : (
            <>
              <div className="auth-tabs" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'login'}
                  className={`auth-tab ${mode === 'login' ? 'active' : ''}`}
                  onClick={() => switchMode('login')}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'register'}
                  className={`auth-tab ${mode === 'register' ? 'active' : ''}`}
                  onClick={() => switchMode('register')}
                >
                  Register
                </button>
              </div>

              {displayError && (
                <div className="alert-banner is-error" role="alert">
                  <AlertCircle size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <div className="mono-label" style={{ fontSize: '0.62rem' }}>
                      {getFriendlyErrorTitle()}
                    </div>
                    <div style={{ fontSize: '0.84rem', marginTop: '0.2rem' }}>
                      {displayError}
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate>
                {mode === 'register' && (
                  <div className="form-field">
                    <label
                      className="mono-label two-tone-muted"
                      htmlFor="auth-name"
                    >
                      Full Name
                    </label>
                    <input
                      id="auth-name"
                      type="text"
                      className="form-input"
                      placeholder="Camille Laurent"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      disabled={loading}
                      required
                    />
                  </div>
                )}

                <div className="form-field">
                  <label
                    className="mono-label two-tone-muted"
                    htmlFor="auth-email"
                  >
                    Email Address
                  </label>
                  <input
                    id="auth-email"
                    type="email"
                    className="form-input"
                    placeholder="client@orea-maison.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={loading}
                    required
                  />
                </div>

                <div className="form-field">
                  <label
                    className="mono-label two-tone-muted"
                    htmlFor="auth-pass"
                  >
                    Password (min. 8 characters)
                  </label>
                  <input
                    id="auth-pass"
                    type="password"
                    className="form-input"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={loading}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn-primary"
                  style={{ width: '100%', marginTop: '0.75rem' }}
                  disabled={loading}
                >
                  {loading && <Loader2 size={15} className="spin" />}
                  <span>
                    {loading
                      ? 'Authenticating...'
                      : mode === 'login'
                      ? 'Enter Vault'
                      : 'Create Account'}
                  </span>
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
