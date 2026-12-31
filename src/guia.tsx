import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './styles/globals.css';
import './styles/guia.css';
import { GuiaPage } from './GuiaPage';
import { recordVisit } from './visita';

recordVisit();

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <GuiaPage />
  </StrictMode>
);

if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
