import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../shared/hooks';

const RegisterPage: React.FC = () => {
  const { t } = useTranslation();
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1 className="auth-card__title">{t('auth.register')}</h1>
        <div className="auth-card__note">
          <p>{t('auth.registerNote')}</p>
          <p className="auth-card__hint">{t('auth.demoHint')}</p>
        </div>
        <p className="auth-card__footer">
          {t('auth.hasAccount')}{' '}
          <Link to="/login" className="link">
            {t('auth.login')}
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
