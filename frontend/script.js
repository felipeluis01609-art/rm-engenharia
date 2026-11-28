// 1. Menu Mobile
const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');

if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => navMenu.classList.toggle('active'));
    document.querySelectorAll('.nav a').forEach(link => {
        link.addEventListener('click', () => navMenu.classList.remove('active'));
    });
}

// 2. Formulário -> Backend (/api/contato) -> WhatsApp
const formContato = document.getElementById('form-contato');

if (formContato) {
    formContato.addEventListener('submit', async function(event) {
        event.preventDefault();

        const dados = {
            nome: document.getElementById('nome').value,
            telefone: document.getElementById('telefone').value,
            area: document.getElementById('area').value,
            mensagem: document.getElementById('mensagem').value
        };

        // Envia para o servidor Node.js (aparecerá no terminal do VS Code)
        try {
            await fetch('/api/contato', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(dados)
            });
        } catch (erro) {
            console.log('Backend não respondeu, seguindo para WhatsApp.');
        }

        const numeroWhatsApp = '5519999999999'; // Substitua pelo número real
        const texto = `Olá! Vim pelo site da *R&M Engenharia*.\n\n*Nome:* ${dados.nome}\n*Telefone:* ${dados.telefone}\n*Área:* ${dados.area}\n*Necessidade:* ${dados.mensagem}`;
        window.open(`https://wa.me{numeroWhatsApp}?text=${encodeURIComponent(texto)}`, '_blank');
    });
}

// 3. Carrossel (civil.html)
let slideAtual = 0;

function mudarSlide(direcao) {
    const slides = document.querySelectorAll('.carrossel-slide');
    if (slides.length === 0) return;

    slides[slideAtual].classList.remove('active');
    slideAtual = (slideAtual + direcao + slides.length) % slides.length;
    slides[slideAtual].classList.add('active');
}
