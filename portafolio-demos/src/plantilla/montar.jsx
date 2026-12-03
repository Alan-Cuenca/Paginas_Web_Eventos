import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

export function montar(pagina) {
  createRoot(document.getElementById('root')).render(<StrictMode>{pagina}</StrictMode>);
}
