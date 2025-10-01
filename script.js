document.addEventListener('DOMContentLoaded', function() {
    const btnAcessibilidade = document.getElementById('btnAcessibilidade');
    const body = document.body;

    btnAcessibilidade.addEventListener('click', function() {
        // Alterna a classe 'acessibilidade-ativa' no corpo da página
        body.classList.toggle('acessibilidade-ativa');

        // Altera o texto do botão para refletir o estado atual
        if (body.classList.contains('acessibilidade-ativa')) {
            btnAcessibilidade.textContent = 'Desativar Acessibilidade';
        } else {
            btnAcessibilidade.textContent = 'Ativar Acessibilidade';
        }
    });
});