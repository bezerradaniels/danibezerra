import { useEffect, useState } from 'react';

// Marca com data-offscreen o que tem animação contínua e saiu da tela; o CSS pausa o resto.
// Devolve se a faixa de clientes está visível, para o carrossel parar junto.
export function useOffscreenPause(): boolean {
  const [clientsVisible, setClientsVisible] = useState(true);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target.classList.contains('clients-band')) {
            setClientsVisible(entry.isIntersecting);
          } else {
            entry.target.toggleAttribute('data-offscreen', !entry.isIntersecting);
          }
        }
      },
      { rootMargin: '100px 0px' },
    );
    document
      .querySelectorAll('.hero, .service-stage, .clients-band')
      .forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return clientsVisible;
}
