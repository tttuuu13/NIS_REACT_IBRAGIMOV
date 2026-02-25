import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useAuth } from '../../shared/hooks';
import { useGetProductsQuery } from '../../entities/product';
import { Card } from '../../shared/ui';

const DashboardPage: React.FC = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { data } = useGetProductsQuery({ limit: 1 });

  return (
    <div className="page">
      <h1 className="page__title">{t('dashboard.title')}</h1>
      {user && (
        <p className="page__subtitle">
          {t('dashboard.welcome')}, {user.firstName} {user.lastName}!
        </p>
      )}

      <div className="dashboard__stats">
        <Card className="stat-card">
          <div className="stat-card__icon"></div>
          <div className="stat-card__info">
            <div className="stat-card__value">{data?.total ?? '...'}</div>
            <div className="stat-card__label">{t('dashboard.totalProducts')}</div>
          </div>
        </Card>
        <Card className="stat-card">
          <div className="stat-card__icon"></div>
          <div className="stat-card__info">
            <div className="stat-card__value">30+</div>
            <div className="stat-card__label">{t('dashboard.categories')}</div>
          </div>
        </Card>
      </div>

      <div className="dashboard__quick-links">
        <h2>{t('dashboard.overview')}</h2>
        <Link to="/products" className="btn btn-primary">
          {t('nav.products')} →
        </Link>
      </div>
    </div>
  );
};

export default DashboardPage;
