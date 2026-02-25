import React, { memo } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../shared/hooks';
import { UserAvatar } from '../../entities/user';

const Header: React.FC = () => {
  const { t } = useTranslation();
  const { user, logout } = useAuth();

  return (
    <header className="header">
      <div className="header__brand">
        <span className="header__title">E-Commerce Admin</span>
      </div>
      <div className="header__actions">
        {user && (
          <>
            <Link to="/profile" className="header__user">
              <UserAvatar user={user} size="sm" />
              <span className="header__username">
                {user.firstName} {user.lastName}
              </span>
            </Link>
            <button className="btn btn-ghost header__logout" onClick={logout}>
              {t('common.logout')}
            </button>
          </>
        )}
      </div>
    </header>
  );
};

export default memo(Header);
