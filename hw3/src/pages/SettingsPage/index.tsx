import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSettings } from '../../shared/hooks';
import { Card } from '../../shared/ui';
import type { Theme, Language } from '../../shared/types';

const PAGE_SIZE_OPTIONS = [5, 10, 20, 50];

const SettingsPage: React.FC = () => {
  const { t } = useTranslation();
  const { settings, changeTheme, changeLanguage, changePageSize } = useSettings();
  const [saved, setSaved] = useState(false);

  const handleTheme = (e: React.ChangeEvent<HTMLSelectElement>) => {
    changeTheme(e.target.value as Theme);
    showSaved();
  };

  const handleLanguage = (e: React.ChangeEvent<HTMLSelectElement>) => {
    changeLanguage(e.target.value as Language);
    showSaved();
  };

  const handlePageSize = (e: React.ChangeEvent<HTMLSelectElement>) => {
    changePageSize(Number(e.target.value));
    showSaved();
  };

  const showSaved = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="page">
      <h1 className="page__title">{t('settings.title')}</h1>

      {saved && <div className="toast toast--success">{t('settings.saved')}</div>}

      <Card className="settings-card">
        <div className="settings-field">
          <label htmlFor="language" className="settings-field__label">
            {t('settings.language')}
          </label>
          <select
            id="language"
            className="select"
            value={settings.language}
            onChange={handleLanguage}
          >
            <option value="en">{t('settings.english')}</option>
            <option value="ru">{t('settings.russian')}</option>
          </select>
        </div>

        <div className="settings-field">
          <label htmlFor="theme" className="settings-field__label">
            {t('settings.theme')}
          </label>
          <select
            id="theme"
            className="select"
            value={settings.theme}
            onChange={handleTheme}
          >
            <option value="light">{t('settings.light')}</option>
            <option value="dark">{t('settings.dark')}</option>
          </select>
        </div>

        <div className="settings-field">
          <label htmlFor="pageSize" className="settings-field__label">
            {t('settings.pageSize')}
          </label>
          <select
            id="pageSize"
            className="select"
            value={settings.pageSize}
            onChange={handlePageSize}
          >
            {PAGE_SIZE_OPTIONS.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </div>
      </Card>
    </div>
  );
};

export default SettingsPage;
