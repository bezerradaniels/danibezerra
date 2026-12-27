import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './styles/globals.css';
import './styles/lp.css';
import { LpPage } from './LpPage';

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <LpPage />
  </StrictMode>
);

if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
