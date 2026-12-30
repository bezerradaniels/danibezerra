import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './styles/globals.css';
import './styles/catalog.css';
import { CatalogPage } from './CatalogPage';
import { recordVisit } from './visita';

recordVisit();

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <CatalogPage />
  </StrictMode>
);

// O build entrega o HTML já renderizado (scripts/prerender.mjs); no dev o #root vem vazio.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
