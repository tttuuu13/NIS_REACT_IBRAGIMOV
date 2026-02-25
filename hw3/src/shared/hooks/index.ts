import { useCallback, useDebugValue } from 'react';
import { useAppDispatch, useAppSelector } from '../../app/store/hooks';
import { selectIsAuthenticated, selectCurrentUser, logout } from '../../features/auth/authSlice';
import { selectSettings, setTheme, setLanguage, setPageSize } from '../../features/settings/settingsSlice';
import type { Theme, Language } from '../types';
import i18n from '../i18n/i18n';

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const user = useAppSelector(selectCurrentUser);

  const handleLogout = useCallback(() => {
    dispatch(logout());
  }, [dispatch]);

  useDebugValue(isAuthenticated ? 'Authenticated' : 'Not authenticated');

  return { isAuthenticated, user, logout: handleLogout };
};

export const useSettings = () => {
  const dispatch = useAppDispatch();
  const settings = useAppSelector(selectSettings);

  const changeTheme = useCallback(
    (theme: Theme) => {
      dispatch(setTheme(theme));
    },
    [dispatch]
  );

  const changeLanguage = useCallback(
    (language: Language) => {
      dispatch(setLanguage(language));
      i18n.changeLanguage(language);
      localStorage.setItem('language', language);
    },
    [dispatch]
  );

  const changePageSize = useCallback(
    (pageSize: number) => {
      dispatch(setPageSize(pageSize));
    },
    [dispatch]
  );

  return { settings, changeTheme, changeLanguage, changePageSize };
};
