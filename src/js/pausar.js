// Botão "Pausar animações": para tudo o que se move sozinho na página (carrosséis, palavra
// do h1, cores e enfeites) e guarda a escolha para as próximas visitas.
// Fonte: src/js/pausar.js, injetado inline pelo build (scripts/inline-css.mjs).
// O efeito fica em src/styles/input.css (html.animacoes-pausadas). Sem JS os botões não aparecem.
(function () {
    var CHAVE = 'animacoes_pausadas';
    var raiz = document.documentElement;
    var botoes = [].slice.call(document.querySelectorAll('[data-pausar-animacoes]'));
    if (!botoes.length) return;

    function aplicar(pausadas) {
        raiz.classList.toggle('animacoes-pausadas', pausadas);
        botoes.forEach(function (botao) {
            var texto = pausadas ? 'Retomar animações' : 'Pausar animações';
            var rotulo = botao.querySelector('[data-rotulo]');
            botao.toggleAttribute('data-pausado', pausadas);
            if (rotulo) rotulo.textContent = texto;
            else botao.setAttribute('aria-label', texto);
        });
    }

    var salvo = false;
    try { salvo = localStorage.getItem(CHAVE) === '1'; } catch (e) { }
    aplicar(salvo);

    botoes.forEach(function (botao) {
        botao.hidden = false;
        botao.addEventListener('click', function () {
            var pausadas = !raiz.classList.contains('animacoes-pausadas');
            aplicar(pausadas);
            try {
                if (pausadas) localStorage.setItem(CHAVE, '1');
                else localStorage.removeItem(CHAVE);
            } catch (e) { }
        });
    });
})();
