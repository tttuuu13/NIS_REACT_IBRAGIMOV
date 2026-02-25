import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const NotFoundPage: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="not-found">
      <div className="not-found__content">
        <h1 className="not-found__code">404</h1>
        <h2 className="not-found__title">{t('errors.notFound')}</h2>
        <p className="not-found__message">{t('errors.notFoundMessage')}</p>
        <Link to="/" className="btn btn-primary">
          {t('errors.goHome')}
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;
