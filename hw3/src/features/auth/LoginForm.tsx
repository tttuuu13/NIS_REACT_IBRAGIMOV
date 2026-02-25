import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAppDispatch } from '../../app/store/hooks';
import { setCredentials } from './authSlice';
import { useLoginMutation } from './authApi';

const LoginForm: React.FC = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [login, { isLoading }] = useLoginMutation();
  const [error, setError] = useState('');

  const usernameRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const username = usernameRef.current?.value?.trim() ?? '';
    const password = passwordRef.current?.value?.trim() ?? '';

    if (!username || !password) {
      setError('Please enter username and password');
      return;
    }

    setError('');

    try {
      const userData = await login({ username, password }).unwrap();
      dispatch(setCredentials(userData));
      navigate('/');
    } catch (err) {
      console.error('Login error:', err);
      setError('Invalid username or password. Try: emilys / emilyspass');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <h1 style={{ fontSize: 28, fontWeight: 700 }}>{t('auth.login')}</h1>

      <div style={{ background: '#f1f5f9', borderRadius: 8, padding: '8px 12px', fontSize: 13, color: '#64748b', fontStyle: 'italic' }}>
        Demo: username=<b>emilys</b>, password=<b>emilyspass</b>
      </div>

      {error && (
        <div style={{ background: '#fee2e2', color: '#dc2626', padding: '10px 14px', borderRadius: 8, fontSize: 14 }}>
          {error}
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <label htmlFor="username" style={{ fontSize: 13, fontWeight: 500 }}>Username</label>
        <input
          id="username"
          ref={usernameRef}
          type="text"
          defaultValue=""
          placeholder="Enter username"
          autoComplete="username"
          style={{ padding: '9px 12px', border: '1px solid #e2e8f0', borderRadius: 8, fontSize: 14, outline: 'none', background: 'var(--bg-card)', color: 'var(--text)' }}
        />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <label htmlFor="password" style={{ fontSize: 13, fontWeight: 500 }}>Password</label>
        <input
          id="password"
          ref={passwordRef}
          type="password"
          defaultValue=""
          placeholder="Enter password"
          autoComplete="current-password"
          style={{ padding: '9px 12px', border: '1px solid #e2e8f0', borderRadius: 8, fontSize: 14, outline: 'none', background: 'var(--bg-card)', color: 'var(--text)' }}
        />
      </div>

      <button
        type="submit"
        disabled={isLoading}
        style={{ padding: '10px 18px', background: '#6366f1', color: 'white', border: 'none', borderRadius: 8, fontSize: 14, fontWeight: 500, cursor: isLoading ? 'not-allowed' : 'pointer', opacity: isLoading ? 0.6 : 1 }}
      >
        {isLoading ? 'Signing in...' : 'Sign In'}
      </button>
    </form>
  );
};

export default LoginForm;
