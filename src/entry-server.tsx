import { renderToString } from 'react-dom/server';
import { App } from './App';
import { CatalogPage } from './CatalogPage';
import { DemoPage } from './DemoPage';

export { buildAgentData, buildMarkdown } from './agent';

export function render(): string {
  return renderToString(<App />);
}

export function renderCatalog(): string {
  return renderToString(<CatalogPage />);
}

export function renderDemo(): string {
  return renderToString(<DemoPage />);
}
