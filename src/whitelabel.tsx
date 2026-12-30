import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './styles/globals.css';
import './styles/lp.css';
import './styles/whitelabel.css';
import { WhiteLabelPage } from './WhiteLabelPage';
import { recordVisit } from './visita';

recordVisit();

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <WhiteLabelPage />
  </StrictMode>
);

if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
