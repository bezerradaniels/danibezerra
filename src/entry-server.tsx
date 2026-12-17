import { renderToString } from 'react-dom/server';
import { App } from './App';

export { buildAgentData, buildMarkdown } from './agent';

export function render(): string {
  return renderToString(<App />);
}
