import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store';
import AppRouter from './AppRouter';
import ThemeProvider from './ThemeProvider';
import '../shared/i18n/i18n';
import './styles.css';

const App: React.FC = () => (
  <Provider store={store}>
    <BrowserRouter>
      <ThemeProvider>
        <AppRouter />
      </ThemeProvider>
    </BrowserRouter>
  </Provider>
);

export default App;
