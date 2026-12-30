import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './styles/globals.css';
import './styles/demo.css';
import { DemoPage } from './DemoPage';
import { recordVisit } from './visita';

recordVisit();

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <DemoPage />
  </StrictMode>
);

if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
