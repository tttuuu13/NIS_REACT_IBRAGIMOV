import React from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../shared/hooks';
import { UserAvatar } from '../../entities/user';
import { Card, Button } from '../../shared/ui';

const ProfilePage: React.FC = () => {
  const { t } = useTranslation();
  const { user, logout } = useAuth();

  if (!user) return null;

  return (
    <div className="page">
      <h1 className="page__title">{t('profile.title')}</h1>
      <Card className="profile-card">
        <div className="profile-card__avatar">
          <UserAvatar user={user} size="lg" />
        </div>
        <div className="profile-card__info">
          <div className="profile-field">
            <span className="profile-field__label">{t('profile.name')}</span>
            <span className="profile-field__value">
              {user.firstName} {user.lastName}
            </span>
          </div>
          <div className="profile-field">
            <span className="profile-field__label">{t('profile.email')}</span>
            <span className="profile-field__value">{user.email}</span>
          </div>
          <div className="profile-field">
            <span className="profile-field__label">{t('profile.username')}</span>
            <span className="profile-field__value">@{user.username}</span>
          </div>
        </div>
        <div className="profile-card__actions">
          <Button variant="danger" onClick={logout}>
            {t('common.logout')}
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default ProfilePage;
