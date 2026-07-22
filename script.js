// Attendre que le DOM soit complètement chargé
document.addEventListener('DOMContentLoaded', () => {
    
    /* ==========================================
       1. Menu Mobile (Burger)
       ========================================== */
    const burger = document.querySelector('.burger');
    const navLinks = document.querySelector('.nav-links');
    const navLinksItems = document.querySelectorAll('.nav-links li a:not(.ctrl-btn)');

    burger.addEventListener('click', () => {
        navLinks.classList.toggle('nav-active');
        burger.classList.toggle('toggle');
        if(burger.classList.contains('toggle')) {
            burger.innerHTML = '<i class="fas fa-times"></i>';
        } else {
            burger.innerHTML = '<i class="fas fa-bars"></i>';
        }
    });

    navLinksItems.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('nav-active');
            burger.classList.remove('toggle');
            burger.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });

    /* ==========================================
       2. Sticky Navbar & Active Link Update
       ========================================== */
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section, header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navLinksItems.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    /* ==========================================
       3. Intersection Observer pour les Animations
       ========================================== */
    const animateElements = document.querySelectorAll('[data-animate]');
    const observerOptions = { root: null, rootMargin: '0px', threshold: 0.15 };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const delay = element.getAttribute('data-delay');
                if (delay) element.style.transitionDelay = delay;
                element.classList.add('animated');
                observer.unobserve(element);
            }
        });
    }, observerOptions);

    animateElements.forEach(el => observer.observe(el));

    /* ==========================================
       4. Formulaire de contact (Redirection WhatsApp)
       ========================================== */
    const whatsappForm = document.getElementById('whatsapp-form');
    if(whatsappForm) {
        whatsappForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('wa-name').value;
            const subject = document.getElementById('wa-subject').value;
            const message = document.getElementById('wa-message').value;
            
            // Formatage du message pour WhatsApp
            const waText = `Bonjour Dylan, je suis ${name}.%0A%0A*Sujet:* ${subject}%0A%0A*Message:*%0A${message}`;
            const waUrl = `https://wa.me/237653185680?text=${waText}`;
            
            // Ouvrir WhatsApp dans un nouvel onglet
            window.open(waUrl, '_blank');
            
            // Feedback visuel sur le bouton
            const btn = whatsappForm.querySelector('button[type="submit"]');
            const originalHTML = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-check"></i> Redirection WhatsApp...';
            
            setTimeout(() => {
                btn.innerHTML = originalHTML;
                whatsappForm.reset();
            }, 3000);
        });
    }

    /* ==========================================
       5. Traduction Français / Anglais
       ========================================== */
    const langBtn = document.getElementById('lang-btn');
    let currentLang = 'fr';

    const langTexts = document.querySelectorAll('.lang-text');
    const langPlaceholders = document.querySelectorAll('.lang-placeholder');

    langBtn.addEventListener('click', () => {
        if (currentLang === 'fr') {
            currentLang = 'en';
            langBtn.textContent = 'FR';
        } else {
            currentLang = 'fr';
            langBtn.textContent = 'EN';
        }

        langTexts.forEach(el => {
            if (currentLang === 'en' && el.getAttribute('data-en')) {
                el.innerHTML = el.getAttribute('data-en');
            } else if (currentLang === 'fr' && el.getAttribute('data-fr')) {
                el.innerHTML = el.getAttribute('data-fr');
            }
        });

        langPlaceholders.forEach(el => {
            if (currentLang === 'en' && el.getAttribute('data-en')) {
                el.placeholder = el.getAttribute('data-en');
            } else if (currentLang === 'fr' && el.getAttribute('data-fr')) {
                el.placeholder = el.getAttribute('data-fr');
            }
        });
    });

    /* ==========================================
       6. Thème Dark / Light Toggle
       ========================================== */
    const themeBtn = document.getElementById('theme-btn');
    const htmlElement = document.documentElement;

    themeBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        if (currentTheme === 'dark') {
            htmlElement.setAttribute('data-theme', 'light');
            themeBtn.innerHTML = '<i class="fas fa-moon"></i>';
        } else {
            htmlElement.setAttribute('data-theme', 'dark');
            themeBtn.innerHTML = '<i class="fas fa-sun"></i>';
        }
    });

    /* ==========================================
       7. Modale pour les images
       ========================================== */
    const modal = document.getElementById("image-modal");
    const modalImg = document.getElementById("modal-img");
    const closeModal = document.querySelector(".close-modal");
    const clickableImages = document.querySelectorAll(".clickable-image");

    const hideModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = "auto"; 
    };

    clickableImages.forEach(img => {
        img.parentElement.addEventListener('click', () => {
            modal.classList.add('active');
            modalImg.src = img.src;
            document.body.style.overflow = "hidden";
        });
    });

    if(closeModal) closeModal.addEventListener('click', hideModal);

    window.addEventListener('click', (e) => {
        if (e.target === modal) hideModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === "Escape" && modal.classList.contains('active')) hideModal();
    });

    /* ==========================================
       8. Initialisation de Vanilla-Tilt (Effets 3D)
       ========================================== */
    if (typeof VanillaTilt !== 'undefined') {
        VanillaTilt.init(document.querySelectorAll("[data-tilt]"), {
            max: 15,
            speed: 400,
            glare: true,
            "max-glare": 0.3,
        });
    }
});
