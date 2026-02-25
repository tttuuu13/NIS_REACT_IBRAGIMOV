import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { LoginForm } from '../../features/auth';
import { useAuth } from '../../shared/hooks';

const LoginPage: React.FC = () => {
  const { t } = useTranslation();
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <LoginForm />
        <p className="auth-card__footer">
          {t('auth.noAccount')}{' '}
          <Link to="/register" className="link">
            {t('auth.register')}
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
