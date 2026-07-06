document.addEventListener("DOMContentLoaded", () => {
    const overlay = document.getElementById("transition-overlay");
    
    // 1. FADE IN inicial
    if (overlay) {
        setTimeout(() => { overlay.classList.add("fade-in"); }, 50);
    }

    // 2. Transiciones de enlaces corregidas
    const navLinks = document.querySelectorAll(".nav-links a, .nav-logo, .back-studio, .sidebar-link");
    navLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            const targetUrl = link.getAttribute("href");
            if (targetUrl && !targetUrl.startsWith("#")) {
                e.preventDefault();
                overlay.classList.remove("fade-in");
                overlay.classList.add("fade-out");
                setTimeout(() => { window.location.href = targetUrl; }, 400);
            }
        });
    });

    // 3. Transición en tarjetas de proyectos
    const projectCards = document.querySelectorAll(".project-link");
    projectCards.forEach(card => {
        card.addEventListener("click", () => {
            const targetUrl = card.getAttribute("data-target");
            if (targetUrl && overlay) {
                overlay.classList.remove("fade-in");
                overlay.classList.add("fade-out");
                setTimeout(() => { window.location.href = targetUrl; }, 400);
            }
        });
    });

    /* ==========================================
       LÓGICA DEL PANEL LATERAL IZQUIERDO
       ========================================== */
    const sidebarToggle = document.getElementById("sidebarToggle");
    const sidebarMenu = document.getElementById("sidebarMenu");

    if (sidebarToggle && sidebarMenu) {
        sidebarToggle.addEventListener("click", (e) => {
            e.stopPropagation();
            sidebarMenu.classList.toggle("open");
            sidebarToggle.classList.toggle("active");
        });

        // Cerrar al hacer clic afuera
        document.addEventListener("click", (e) => {
            if (!sidebarMenu.contains(e.target) && e.target !== sidebarToggle) {
                sidebarMenu.classList.remove("open");
                sidebarToggle.classList.remove("active");
            }
        });
    }

    /* ==========================================
       SISTEMA DE INICIO DE SESIÓN PERSISTENTE
       ========================================== */
    const loginModal = document.getElementById("login-modal");
    const loginForm = document.getElementById("login-form");
    const sessionDisplay = document.getElementById("session-user-display");
    const logoutBtn = document.getElementById("logoutBtn");

    // Verificar si ya existe una sesión guardada en localStorage
    const savedUser = localStorage.getItem("caraota_session_user");

    if (savedUser) {
        // Sesión activa permanente
        if(sessionDisplay) sessionDisplay.textContent = `⚡ ${savedUser.toUpperCase()}`;
        if(logoutBtn) logoutBtn.style.display = "block";
    } else {
        // Si no hay sesión, forzar la apertura sutil del modal de login
        if (loginModal) {
            loginModal.style.display = "flex";
        }
    }

    // Al enviar el formulario de inicio de sesión
    if (loginForm) {
        loginForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const username = document.getElementById("login-user").value.trim();
            
            if (username) {
                // Guardamos en localStorage para persistencia ilimitada
                localStorage.setItem("caraota_session_user", username);
                
                if(sessionDisplay) sessionDisplay.textContent = `⚡ ${username.toUpperCase()}`;
                if(logoutBtn) logoutBtn.style.display = "block";
                if(loginModal) loginModal.style.opacity = "0";
                
                setTimeout(() => {
                    if(loginModal) loginModal.style.display = "none";
                }, 300);
            }
        });
    }

    // Cierre de sesión explícito
    if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
            localStorage.removeItem("caraota_session_user");
            window.location.reload(); // Recarga para limpiar estados y pedir credenciales de nuevo
        });
    }

    const fiumbaSlides = document.querySelectorAll('.fiumba-bg-slide');
    if (fiumbaSlides.length) {
        const updateFiumbaBackground = () => {
            const scrollTop = window.scrollY || window.pageYOffset || document.documentElement.scrollTop;
            const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
            const progress = Math.min(Math.max(scrollTop / maxScroll, 0), 1);

            fiumbaSlides.forEach((slide, index) => {
                const center = index * 0.34 + 0.17;
                const distance = Math.abs(progress - center);
                const band = 0.22;
                const opacity = Math.max(0, 1 - distance / band);
                const visibleOpacity = 0.2 + opacity * 0.8;
                slide.style.opacity = `${visibleOpacity}`;
            });
        };

        let ticking = false;
        const onScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    updateFiumbaBackground();
                    ticking = false;
                });
                ticking = true;
            }
        };

        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', updateFiumbaBackground);
        updateFiumbaBackground();
    }

    const downloadButton = document.querySelector('.download-button');
    const thanksMessage = document.getElementById('download-thanks');

    if (downloadButton && thanksMessage) {
        const messageText = 'Gracias por descargar el juego!';

        const renderThanksMessage = () => {
            thanksMessage.innerHTML = messageText.split('').map((char, index) => {
                const safeChar = char === ' ' ? '&nbsp;' : char;
                return `<span class="letter" style="--i:${index};">${safeChar}</span>`;
            }).join('');
        };

        renderThanksMessage();

        downloadButton.addEventListener('click', () => {
            renderThanksMessage();
            thanksMessage.classList.remove('is-visible');
            void thanksMessage.offsetWidth;
            thanksMessage.classList.add('is-visible');
        });
    }

    const teaserCards = document.querySelectorAll('.fiumba-teaser-card');
    const imageModal = document.getElementById('fiumba-image-modal');
    const modalImage = document.getElementById('fiumba-image-modal-img');

    if (teaserCards.length && imageModal && modalImage) {
        const openModal = (imageSrc, altText) => {
            modalImage.src = imageSrc;
            modalImage.alt = altText;
            imageModal.classList.add('is-open');
            imageModal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        };

        const closeModal = () => {
            imageModal.classList.remove('is-open');
            imageModal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
        };

        teaserCards.forEach(card => {
            card.addEventListener('click', () => {
                const imageSrc = card.getAttribute('data-image');
                const altText = card.getAttribute('data-alt');
                if (imageSrc) {
                    openModal(imageSrc, altText || 'Imagen de FIUMBA');
                }
            });
        });

        imageModal.addEventListener('click', (event) => {
            if (event.target.hasAttribute('data-close-modal')) {
                closeModal();
            }
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && imageModal.classList.contains('is-open')) {
                closeModal();
            }
        });
    }
});

// Scroll Reveal original
const revealSections = document.querySelectorAll('.text-block');
const revealOnScroll = () => {
    revealSections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const triggerPoint = window.innerHeight - 100;
        if (sectionTop < triggerPoint) {
            section.classList.add('visible');
        }
    });
};
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);