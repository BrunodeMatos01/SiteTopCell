document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Menu Mobile Toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            // Troca ícone se quiser
            const icon = mobileToggle.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // 2. Acordeão de Categorias (Expandir/Retrair)
    const categories = document.querySelectorAll('.category-header');

    categories.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            
            // Fecha outros abertos (opcional - estilo sanfona)
            // document.querySelectorAll('.category-item').forEach(c => {
            //     if (c !== item) c.classList.remove('active');
            // });

            item.classList.toggle('active');
        });
    });

    // 3. Scroll Suave para Links Internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            // Fecha menu mobile se estiver aberto
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                mobileToggle.querySelector('i').classList.add('fa-bars');
                mobileToggle.querySelector('i').classList.remove('fa-times');
            }

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // 4. Animação simples de Scroll (Fade In)
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Seleciona elementos para animar
    const animatedElements = document.querySelectorAll('.product-card, .feature-card, .about-text');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // 5. Simulação de "Adicionado ao carrinho" ou Contato
    const buyButtons = document.querySelectorAll('.btn-sm'); // Botões "Eu quero"
    
    buyButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const originalText = btn.innerText;
            btn.innerText = "Chamando...";
            btn.style.background = "#25D366"; // Cor WhatsApp
            
            setTimeout(() => {
                btn.innerText = originalText;
                btn.style.background = ""; // Volta ao original
                // Aqui seria o redirect real para API do WhatsApp
                alert("Simulação: Redirecionando para o WhatsApp com a mensagem do produto!");
            }, 1000);
        });
    });

});