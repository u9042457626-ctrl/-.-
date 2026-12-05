import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import AppRasstavanie from './AppRasstavanie.tsx';
import { ThankYouPage } from './ThankYouPage.tsx';
import './index.css';

const path = window.location.pathname;
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {path === '/thanks' ? <ThankYouPage /> : <AppRasstavanie />}
  </StrictMode>
);
