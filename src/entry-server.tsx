import { renderToString } from 'react-dom/server';
import { App } from './App';
import { CatalogPage } from './CatalogPage';
import { DemoPage } from './DemoPage';
import { GuiaPage } from './GuiaPage';
import { LpPage } from './LpPage';
import { WhiteLabelPage } from './WhiteLabelPage';

export { buildBlogFiles, renderBlog } from './BlogPages';
export { buildServiceFiles, renderService } from './ServicePages';
export { buildAgentData, buildMarkdown, staticParts } from './agent';
export { DADOS, LLMS } from './data/dados';

export function render(): string {
  return renderToString(<App />);
}

export function renderCatalog(): string {
  return renderToString(<CatalogPage />);
}

export function renderDemo(): string {
  return renderToString(<DemoPage />);
}

export function renderLp(): string {
  return renderToString(<LpPage />);
}

export function renderGuia(): string {
  return renderToString(<GuiaPage />);
}

export function renderWhiteLabel(): string {
  return renderToString(<WhiteLabelPage />);
}
