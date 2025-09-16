document.addEventListener('DOMContentLoaded', function() {
    // Variables globales
    const burgerMenu = document.querySelector('.burger-menu');
    const navMenu = document.querySelector('.nav-menu');
    const header = document.querySelector('header');
    
    // =====================================
    // MENU BURGER AVEC ANIMATIONS FLUIDES
    // =====================================
    if (burgerMenu && navMenu) {
        burgerMenu.addEventListener('click', function() {
            navMenu.classList.toggle('open');
            burgerMenu.classList.toggle('active');
            
            // Empêcher le scroll quand le menu est ouvert (mobile)
            if (navMenu.classList.contains('open')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });

        // Fermer le menu en cliquant sur un lien
        const navLinks = document.querySelectorAll('.nav-menu a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                burgerMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });

        // Fermer le menu en cliquant en dehors
        document.addEventListener('click', function(e) {
            if (!navMenu.contains(e.target) && !burgerMenu.contains(e.target)) {
                navMenu.classList.remove('open');
                burgerMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    // =====================================
    // EFFET DE SCROLL SUR LE HEADER
    // =====================================
    let lastScrollTop = 0;
    let scrollTimeout;

    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Ajouter classe scrolled après 50px de scroll
        if (scrollTop > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Cacher/montrer le header selon la direction du scroll (optionnel)
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
            if (scrollTop > lastScrollTop && scrollTop > 200) {
                // Scroll vers le bas - cacher le header
                header.style.transform = 'translateY(-100%)';
            } else {
                // Scroll vers le haut - montrer le header
                header.style.transform = 'translateY(0)';
            }
            lastScrollTop = scrollTop;
        }, 10);
    });

    // =====================================
    // ANIMATIONS AU SCROLL (INTERSECTION OBSERVER)
    // =====================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Animation spéciale pour les éléments avec des délais
                const children = entry.target.querySelectorAll('p, h1, h2, h3, img, .read-more');
                children.forEach((child, index) => {
                    setTimeout(() => {
                        child.style.opacity = '1';
                        child.style.transform = 'translateY(0)';
                    }, index * 100);
                });
            }
        });
    }, observerOptions);

    // Observer tous les éléments avec la classe scroll-animation
    document.querySelectorAll('.scroll-animation, .article-detail, .article, .project, .project-detail').forEach(el => {
        observer.observe(el);
    });

    // =====================================
    // MENU ACTIF SELON LA PAGE COURANTE
    // =====================================
    function setActiveMenuItem() {
        const navLinks = document.querySelectorAll('.nav-menu a');
        const currentURL = window.location.pathname.split('/').pop() || 'index.html';
        
        navLinks.forEach(link => {
            const linkHref = link.getAttribute('href');
            const parentLi = link.parentElement;
            
            // Retirer la classe active de tous les éléments
            parentLi.classList.remove('menu-active');
            
            // Ajouter la classe active à l'élément correspondant
            if (linkHref === currentURL) {
                parentLi.classList.add('menu-active');
            }
        });
    }
    setActiveMenuItem();

    // =====================================
    // CREATION DE PARTICULES FLOTTANTES
    // =====================================
    function createParticles() {
        const particlesContainer = document.querySelector('.floating-particles');
        if (!particlesContainer) {
            // Créer le conteneur s'il n'existe pas
            const particlesDiv = document.createElement('div');
            particlesDiv.className = 'floating-particles';
            particlesDiv.id = 'particles';
            document.body.appendChild(particlesDiv);
        }

        const container = document.getElementById('particles') || particlesContainer;
        const particleCount = window.innerWidth < 768 ? 8 : 15; // Moins de particules sur mobile

        // Vider le conteneur avant de créer de nouvelles particules
        container.innerHTML = '';

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 15 + 's';
            particle.style.animationDuration = (15 + Math.random() * 10) + 's';
            container.appendChild(particle);
        }
    }

    // Créer les particules au chargement
    createParticles();

    // Recréer les particules lors du redimensionnement
    window.addEventListener('resize', function() {
        clearTimeout(this.resizeTimeout);
        this.resizeTimeout = setTimeout(createParticles, 250);
    });

    // =====================================
    // EFFET PARALLAX LEGER SUR LES IMAGES
    // =====================================
    function initParallax() {
        const parallaxElements = document.querySelectorAll('.article-detail img, .project-detail img');
        
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            
            parallaxElements.forEach(element => {
                const rect = element.getBoundingClientRect();
                const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
                
                if (isVisible) {
                    const speed = 0.1;
                    const yPos = -(scrolled * speed);
                    element.style.transform = `translateY(${yPos}px)`;
                }
            });
        });
    }

    // Initialiser le parallax si des éléments sont présents
    if (document.querySelectorAll('.article-detail img, .project-detail img').length > 0) {
        initParallax();
    }

    // =====================================
    // ANIMATION DE TYPING POUR LES TITRES H1
    // =====================================
    function typeWriter(element, text, speed = 80) {
        let i = 0;
        element.innerHTML = '';
        element.style.borderRight = '2px solid var(--primary-color)';
        
        function type() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, speed);
            } else {
                // Supprimer le curseur après l'animation
                setTimeout(() => {
                    element.style.borderRight = 'none';
                }, 1000);
            }
        }
        
        setTimeout(type, 500);
    }

    // Appliquer l'effet de typing au titre principal si présent
    const heroTitle = document.querySelector('.hero-section h1');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        typeWriter(heroTitle, originalText, 80);
    }

    // =====================================
    // SMOOTH SCROLL POUR LES LIENS D'ANCRE
    // =====================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerHeight = header.offsetHeight;
                const targetPosition = target.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // =====================================
    // EFFET HOVER 3D SUR LES CARTES
    // =====================================
    function init3DHover() {
        const cards = document.querySelectorAll('.article-detail, .article, .project, .project-detail');
        
        cards.forEach(card => {
            card.addEventListener('mousemove', function(e) {
                if (window.innerWidth > 768) { // Seulement sur desktop
                    const rect = card.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    
                    const centerX = rect.width / 2;
                    const centerY = rect.height / 2;
                    
                    const rotateX = (y - centerY) / 20;
                    const rotateY = (centerX - x) / 20;
                    
                    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
                }
            });
            
            card.addEventListener('mouseleave', function() {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
            });
        });
    }
    
    // Initialiser l'effet 3D
    init3DHover();

    // =====================================
    // EFFET DE LOADING AU CHANGEMENT DE PAGE
    // =====================================
    function initPageTransition() {
        const links = document.querySelectorAll('a[href]:not([href^="#"]):not([href^="mailto:"]):not([href^="tel:"]):not([target="_blank"])');
        
        links.forEach(link => {
            link.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                
                // Vérifier si c'est un lien vers une autre page du site
                if (href && !href.startsWith('http') && !href.startsWith('mailto:') && !href.startsWith('tel:')) {
                    e.preventDefault();
                    
                    // Animation de sortie
                    document.body.style.opacity = '0';
                    document.body.style.transform = 'translateY(-20px)';
                    
                    // Rediriger après l'animation
                    setTimeout(() => {
                        window.location.href = href;
                    }, 300);
                }
            });
        });
    }
    
    initPageTransition();

    // =====================================
    // ANIMATIONS POUR LES ICONES DE CONTACT
    // =====================================
    function initContactAnimations() {
        const footerIcons = document.querySelectorAll('.footer-icon');
        const contactIcons = document.querySelectorAll('.contact-info a');
        
        [...footerIcons, ...contactIcons].forEach(icon => {
            icon.addEventListener('mouseenter', function() {
                // Animation de pulse
                this.style.animation = 'none';
                this.offsetHeight; // Trigger reflow
                this.style.animation = 'pulse 0.6s ease-in-out';
            });
            
            icon.addEventListener('mouseleave', function() {
                this.style.animation = '';
            });
        });
    }
    
    initContactAnimations();

    // =====================================
    // GESTION DU CLAVIER (ACCESSIBILITE)
    // =====================================
    function initKeyboardNavigation() {
        // Escape pour fermer le menu mobile
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && navMenu && navMenu.classList.contains('open')) {
                navMenu.classList.remove('open');
                burgerMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
        
        // Navigation au clavier dans le menu
        const menuItems = document.querySelectorAll('.nav-menu a');
        menuItems.forEach((item, index) => {
            item.addEventListener('keydown', function(e) {
                if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
                    e.preventDefault();
                    const nextIndex = (index + 1) % menuItems.length;
                    menuItems[nextIndex].focus();
                } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
                    e.preventDefault();
                    const prevIndex = index === 0 ? menuItems.length - 1 : index - 1;
                    menuItems[prevIndex].focus();
                }
            });
        });
    }
    
    initKeyboardNavigation();

    // =====================================
    // LAZY LOADING POUR LES IMAGES
    // =====================================
    function initLazyLoading() {
        const images = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
    
    initLazyLoading();

    // =====================================
    // ANIMATIONS COUNTER POUR LES CHIFFRES
    // =====================================
    function initCounterAnimations() {
        const counters = document.querySelectorAll('.counter');
        
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const target = parseInt(counter.dataset.count);
                    const duration = 2000; // 2 secondes
                    const increment = target / (duration / 16); // 60 FPS
                    let current = 0;
                    
                    const updateCounter = () => {
                        current += increment;
                        if (current < target) {
                            counter.textContent = Math.floor(current);
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.textContent = target;
                        }
                    };
                    
                    updateCounter();
                    counterObserver.unobserve(counter);
                }
            });
        });
        
        counters.forEach(counter => counterObserver.observe(counter));
    }
    
    initCounterAnimations();

    // =====================================
    // GESTION DES FORMULAIRES (SI PRESENTS)
    // =====================================
    function initForms() {
        const forms = document.querySelectorAll('form');
        
        forms.forEach(form => {
            const inputs = form.querySelectorAll('input, textarea');
            
            inputs.forEach(input => {
                // Animation des labels flottants
                input.addEventListener('focus', function() {
                    this.parentElement.classList.add('focused');
                });
                
                input.addEventListener('blur', function() {
                    if (!this.value) {
                        this.parentElement.classList.remove('focused');
                    }
                });
                
                // Vérifier si l'input a déjà une valeur au chargement
                if (input.value) {
                    input.parentElement.classList.add('focused');
                }
            });
            
            // Animation de soumission
            form.addEventListener('submit', function(e) {
                const submitBtn = this.querySelector('button[type="submit"], input[type="submit"]');
                if (submitBtn) {
                    submitBtn.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        submitBtn.style.transform = 'scale(1)';
                    }, 150);
                }
            });
        });
    }
    
    initForms();

    // =====================================
    // DETECTER LA PREFERENCE DE MOUVEMENT
    // =====================================
    function respectMotionPreferences() {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        
        if (prefersReducedMotion.matches) {
            // Désactiver les animations pour les utilisateurs qui préfèrent moins de mouvement
            document.documentElement.style.setProperty('--transition', 'none');
            
            // Supprimer les particules
            const particles = document.querySelector('.floating-particles');
            if (particles) particles.remove();
            
            // Désactiver les animations CSS
            const style = document.createElement('style');
            style.textContent = `
                *, *::before, *::after {
                    animation-duration: 0.01ms !important;
                    animation-iteration-count: 1 !important;
                    transition-duration: 0.01ms !important;
                }
            `;
            document.head.appendChild(style);
        }
    }
    
    respectMotionPreferences();

    // =====================================
    // PERFORMANCE: DEBOUNCE SCROLL EVENTS
    // =====================================
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // =====================================
    // AJOUT D'ANIMATIONS CSS DYNAMIQUES
    // =====================================
    function addDynamicStyles() {
        const style = document.createElement('style');
        style.textContent = `
            @keyframes pulse {
                0% { transform: scale(1); }
                50% { transform: scale(1.1); }
                100% { transform: scale(1); }
            }
            
            @keyframes shake {
                0%, 100% { transform: translateX(0); }
                25% { transform: translateX(-5px); }
                75% { transform: translateX(5px); }
            }
            
            @keyframes glow {
                0% { box-shadow: 0 0 5px var(--accent-color); }
                50% { box-shadow: 0 0 20px var(--accent-color); }
                100% { box-shadow: 0 0 5px var(--accent-color); }
            }
            
            .loaded {
                opacity: 1 !important;
                filter: blur(0) !important;
            }
            
            img[data-src] {
                opacity: 0;
                filter: blur(5px);
                transition: opacity 0.3s, filter 0.3s;
            }
            
            .form-group {
                position: relative;
                margin: 20px 0;
            }
            
            .form-group.focused label {
                transform: translateY(-20px) scale(0.8);
                color: var(--accent-color);
            }
            
            .error-shake {
                animation: shake 0.5s ease-in-out;
            }
        `;
        document.head.appendChild(style);
    }
    
    addDynamicStyles();

    // =====================================
    // GESTION DE LA VISIBILITE DE LA PAGE
    // =====================================
    document.addEventListener('visibilitychange', function() {
        if (document.hidden) {
            // La page est cachée, on peut arrêter les animations coûteuses
            document.body.classList.add('page-hidden');
        } else {
            // La page est visible, on peut reprendre les animations
            document.body.classList.remove('page-hidden');
        }
    });

    // =====================================
    // INITIALISATION FINALE
    // =====================================
    console.log('🎨 Portfolio animations initialized successfully!');
    
    // Marquer le site comme entièrement chargé
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
        
        // Déclencher un événement personnalisé
        const loadedEvent = new CustomEvent('siteLoaded', {
            detail: { timestamp: Date.now() }
        });
        document.dispatchEvent(loadedEvent);
    });
});