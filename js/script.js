// ====== Inicializar AOS (Animate On Scroll) ======
document.addEventListener('DOMContentLoaded', function() {
    AOS.init({
        duration: 1000,
        easing: 'ease-in-out',
        once: true,
        offset: 100
    });
});

// ====== Menu hambúrguer ======
function openNav() {
    const overlay = document.getElementById("myNav");
    if (overlay) {
        overlay.style.width = "100%";
        document.body.style.overflow = "hidden";
    }
}

function closeNav() {
    const overlay = document.getElementById("myNav");
    if (overlay) {
        overlay.style.width = "0%";
        document.body.style.overflow = "auto";
    }
}

// Fechar menu ao clicar em links
if (document.querySelector('.overlay-content')) {
    const overlayLinks = document.querySelectorAll('.overlay-content a');
    overlayLinks.forEach(link => {
        link.addEventListener('click', closeNav);
    });
}

// Fechar menu com ESC
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeNav();
    }
});

// ====== Botão WhatsApp ======
const btnBanner = document.getElementById('btn_banner');
if (btnBanner) {
    btnBanner.addEventListener('click', function(e) {
        e.preventDefault();
        const phone = '5511960649928';
        const text = 'Quero%20agendar%20uma%20*avaliação*.';
        window.open(`https://api.whatsapp.com/send?phone=${phone}&text=${text}`);
    });
}

// ====== Formulário de Contato ======
function enviarMensagem() {
    const nome = document.getElementById('input_nome').value.trim();
    const email = document.getElementById('input_email').value.trim();
    const telefone = document.getElementById('input_telefone').value.trim();
    const mensagem = document.getElementById('input_mensagem').value.trim();

    // Validações
    if (!nome) {
        mostrarAlerta('Por favor, preencha o nome');
        return;
    }
    if (!email) {
        mostrarAlerta('Por favor, preencha o e-mail');
        return;
    }
    if (!telefone) {
        mostrarAlerta('Por favor, preencha o telefone');
        return;
    }
    if (!mensagem) {
        mostrarAlerta('Por favor, preencha a mensagem');
        return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        mostrarAlerta('Por favor, insira um e-mail válido');
        return;
    }

    // Enviar WhatsApp
    const phone = '5511960649928';
    const whatsappMessage = `Nome: ${nome}\nE-mail: ${email}\nTelefone: ${telefone}\nMensagem: ${mensagem}`;
    const encodedMessage = encodeURIComponent(whatsappMessage);
    
    window.open(`https://api.whatsapp.com/send?phone=${phone}&text=${encodedMessage}`);

    // Limpar formulário
    document.getElementById('input_nome').value = '';
    document.getElementById('input_email').value = '';
    document.getElementById('input_telefone').value = '';
    document.getElementById('input_mensagem').value = '';
}

// Função auxiliar de alerta
function mostrarAlerta(mensagem) {
    // Usar Bootstrap alert ou alert nativo
    const alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-warning alert-dismissible fade show';
    alertDiv.setAttribute('role', 'alert');
    alertDiv.innerHTML = `
        ${mensagem}
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    `;
    
    const formulario = document.querySelector('.formulario_contato');
    if (formulario) {
        formulario.parentElement.insertBefore(alertDiv, formulario);
        setTimeout(() => alertDiv.remove(), 5000);
    } else {
        alert(mensagem);
    }
}

// ====== Scroll Suave ======
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ====== Efeitos ao passar mouse nos cards ======
document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.boxShadow = '0 15px 40px rgba(131, 46, 82, 0.3)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.boxShadow = '';
    });
});

// ====== Inicializar atributos Bootstrap ======
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar tooltips (se houver)
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
});
