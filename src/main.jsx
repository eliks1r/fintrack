import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import AppProviders from './context/AppProviders.jsx';
import AppRoutes from './routes/AppRoutes.jsx';
import './index.css';
import './App.css';
import './labs.css';
import './labs10-11.css';
import './workspace.css';
import './styles/tokens.css';
import './styles/polish.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AppProviders><AppRoutes /></AppProviders>
    </BrowserRouter>
  </React.StrictMode>
);
