document.addEventListener('DOMContentLoaded', () => {

    // 1. Menu Mobile (Hambúrguer)
    const menuToggle = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        // Efeito visual nas barrinhas do menu
        menuToggle.classList.toggle('toggle-active');
    });

    // Fechar o menu ao clicar em qualquer link (Mobile)
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });


    // 2. Sistema de Abas Interativas (Seção Tecnologia)
    const tabs = document.querySelectorAll('.tab-btn');
    const contents = document.querySelectorAll('.tab-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active de todos os botões e conteúdos
            tabs.forEach(t => t.classList.remove('active'));
            contents.forEach(c => c.classList.remove('active'));

            // Adiciona active no botão clicado
            tab.classList.add('active');
            
            // Ativa o conteúdo correspondente baseado no atributo data-tab
            const targetContent = document.getElementById(tab.dataset.tab);
            targetContent.classList.add('active');
        });
    });


    // 3. Validação e Envio do Formulário de Contato
    const form = document.getElementById('contact-form');
    const feedback = document.getElementById('form-feedback');

    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Impede o recarregamento da página

        // Captura os valores digitados
        const nome = document.getElementById('Isabella de Menech Mendes').value.trim();
        const email = document.getElementById('Isabella.menech.mendes@escola.pr.gov.br').value.trim();
        const mensagem = document.getElementById('Agro para, Mundo para').value.trim();

        if (nome && email && mensagem) {
            // Simulação de envio bem-sucedido
            feedback.textContent = `Obrigado, ${nome}! Sua mensagem sobre sustentabilidade foi enviada com sucesso.`;
            feedback.className = "success"; 
            
            // Limpa o formulário
            form.reset();
            
            // Remove a mensagem após 5 segundos
            setTimeout(() => {
                feedback.className = "hidden";
            }, 5000);
        }
    });
});