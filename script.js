// --- Funcionalidade 1: Alternar Tema (Claro/Escuro) ---
const themeToggleBtn = document.getElementById('theme-toggle');
const bodyElement = document.body;

themeToggleBtn.addEventListener('click', () => {
    // Alterna a classe 'dark-mode' no corpo do site
    bodyElement.classList.toggle('dark-mode');
    
    // Comentário: Poderíamos salvar no localStorage aqui se quiséssemos persistir a escolha
});

// --- Funcionalidade 2: Validação e Simulação de Envio do Formulário ---
const formContato = document.getElementById('form-contato');

formContato.addEventListener('submit', function(event) {
    // Impede o envio real do formulário (que recarregaria a página)
    event.preventDefault();

    // Captura os valores dos campos
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();

    // Validação Simples: Verifica se campos estão vazios
    if (nome === '' || email === '' || mensagem === '') {
        alert("Por favor, preencha todos os campos.");
        return; // Para a execução aqui
    }

    // Validação de E-mail (Regex simples)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert("Por favor, insira um e-mail válido.");
        return;
    }

    // Simulação de sucesso
    alert(`Obrigado, ${nome}! Sua mensagem foi enviada com sucesso.`);
    
    // Limpa o formulário após o "envio"
    formContato.reset();
});