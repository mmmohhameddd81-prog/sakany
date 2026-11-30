
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { LanguageProvider } from './contexts/LanguageContext';
import { AuthProvider } from './contexts/AuthContext';
import { FavoritesProvider } from './contexts/FavoritesContext';
import './styles/index.css';

const basename = import.meta.env.MODE === 'github' ? '/sakany' : '/';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <LanguageProvider>
      <AuthProvider>
        <FavoritesProvider>
          <BrowserRouter basename={basename}>
            <App />
          </BrowserRouter>
        </FavoritesProvider>
      </AuthProvider>
    </LanguageProvider>
  </React.StrictMode>,
);
