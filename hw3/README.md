# E-Commerce Admin Panel
Ибрагимов Тимур Марселевич БПИ239 @tttuuu13
---

## Запуск проекта

```bash
npm install
npm start
```

Приложение откроется на http://localhost:5173

**Тестовые данные для входа:**
- Username: `emilys`
- Password: `emilyspass`

---

## Архитектура

Проект использует **Feature Sliced Design (FSD)** — методологию для масштабируемых фронтенд-приложений.

```
src/
 ├── app/                    # Инициализация приложения
 │   ├── store/              # Redux store + hooks
 │   ├── App.tsx             # Корневой компонент
 │   ├── AppRouter.tsx       # Маршрутизация (lazy loading)
 │   ├── ProtectedRoute.tsx  # Защищённые маршруты
 │   ├── ThemeProvider.tsx   # Провайдер темы
 │   ├── ErrorBoundary.tsx   # Обработка ошибок React
 │   └── styles.css          # Глобальные стили
 │
 ├── pages/                  # Страницы приложения
 │   ├── LoginPage/
 │   ├── RegisterPage/       # UI-заглушка
 │   ├── DashboardPage/
 │   ├── ProductsPage/
 │   ├── ProductDetailPage/
 │   ├── ProfilePage/
 │   ├── SettingsPage/
 │   ├── LogoutPage/
 │   └── NotFoundPage/
 │
 ├── widgets/                # Составные UI-блоки
 │   ├── Header/
 │   ├── Sidebar/
 │   └── Layout/
 │
 ├── features/               # Бизнес-логика
 │   ├── auth/               # LoginForm, authApi, authSlice
 │   ├── products/           # ProductSearch, Pagination, useDebounce
 │   └── settings/           # settingsSlice
 │
 ├── entities/               # Бизнес-сущности
 │   ├── product/            # ProductCard, productApi
 │   └── user/               # UserAvatar
 │
 └── shared/                 # Переиспользуемые ресурсы
     ├── api/                # baseApi (RTK Query)
     ├── ui/                 # Button, Input, Card, Badge, Spinner
     ├── hooks/              # useAuth, useSettings
     ├── i18n/               # i18next + переводы (en/ru)
     └── types/              # TypeScript типы
```

---

## Стек технологий

| Технология | Применение |
|---|---|
| React 18 | UI-фреймворк |
| TypeScript | Строгая типизация |
| Redux Toolkit | Управление состоянием |
| RTK Query | Запросы к API + кэширование |
| React Router v6 | Маршрутизация + lazy loading |
| i18next + react-i18next | Интернационализация (en/ru) |
| DummyJSON API | Backend API |

---

## Функциональность

### Аутентификация
- Вход через `POST /auth/login`
- Токен хранится в `localStorage` и Redux `auth` slice
- Auto-init при перезагрузке страницы через `GET /auth/me`
- Protected Routes: неавторизованные → `/login`
- Logout очищает токен и состояние

### Продукты
- Список с пагинацией и поиском (debounce 400ms)
- Детальная страница продукта
- Запросы через RTK Query с кэшированием
- Loading / error / empty состояния

### Настройки (сохраняются в localStorage)
- Тема: светлая / тёмная (применяется через `data-theme` на `<html>`)
- Язык: English / Русский (переключение без перезагрузки)
- Размер страницы каталога: 5 / 10 / 20 / 50

### Архитектурные решения
- **FSD**: строгое разделение `app → pages → widgets → features → entities → shared`
- **RTK Query**: единый `baseApi` с `injectEndpoints`
- **Lazy loading**: все страницы через `React.lazy + Suspense`
- **Error Boundary**: перехват ошибок на уровне роутера
- **Мемоизация**: `memo` для компонентов, `useCallback` для функций
- **Кастомные хуки**: `useAuth`, `useSettings`, `useDebounce`

---

## Ключевые сценарии

### 1. Авторизация
![Login page](screenshots/login.png)

### 2. Дашборд
![Dashboard](screenshots/dashboard.png)

### 3. Список продуктов dark
![Products](screenshots/products.png)

### 4. Детальная страница продукта
![Product detail](screenshots/product-detail.png)

### 5. Настройки
![Settings](screenshots/settings.png)

### 5. Профиль
![Profile](screenshots/profile.png)

### 5. 404
![404](screenshots/404.png)
