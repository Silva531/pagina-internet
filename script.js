document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll('.concept-card');

    cards.forEach(card => {
        card.addEventListener('click', () => {
            // Remove a classe active de outros cartões
            cards.forEach(c => c.classList.remove('active'));
            
            // Adiciona a classe active no cartão clicado
            card.classList.add('active');
            
            // Pega o título do conceito clicado
            const conceito = card.querySelector('h2').textContent;
            console.log(`Você revisou com sucesso: ${conceito}!`);
        });
    });
});