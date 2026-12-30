import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './styles/globals.css';
import { App } from './App';
import { registerWebMcpTools } from './webmcp';
import { recordVisit } from './visita';

recordVisit();

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// O build entrega o HTML já renderizado (scripts/prerender.mjs); no dev o #root vem vazio.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);

registerWebMcpTools();
