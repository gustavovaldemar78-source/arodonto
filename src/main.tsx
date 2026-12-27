import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/tokens.css';
import './styles/global.css';
import './styles/sections.css';
import App from './App';
import NovaTeste from './NovaTeste';

const isNovaTeste = window.location.pathname.replace(/\/+$/, '') === '/nova-teste';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {isNovaTeste ? <NovaTeste /> : <App />}
  </StrictMode>
);
