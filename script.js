/* ============================================
    SITE: CONSTRUINDO UMA VIDA JUNTOS
   João Victor & Pedro - Uma História de Amor
   ============================================
   Arquivo: script.js
   Versão: 1.0
   Última atualização: 2026
   ============================================ */

'use strict';

/* ============================================
   1. CONFIGURAÇÕES GLOBAIS
   ============================================ */

const CONFIG = {
    // 🎯 Thresholds para Intersection Observer
    observer: {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    },
    //  Scroll para esconder/mostrar navbar
    scroll: {
        hideNavbarAt: 100,
        showBackToTopAt: 300
    },
    // ⏱️ Tempos de animação (ms)
    animation: {
        heartInterval: 3000,
        heartDuration: 6000,
        typingSpeed: 80
    }
};

/* ============================================
   2. MÓDULO: ANIMAÇÃO DE SCROLL
   ============================================ */

const ScrollAnimator = {
    observer: null,

    init() {
        const elements = document.querySelectorAll('.animate-on-scroll');
        if (elements.length === 0) return;

        this.observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        // Opcional: parar de observar após animar
                        // this.observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: CONFIG.observer.threshold,
                rootMargin: CONFIG.observer.rootMargin
            }
        );

        elements.forEach((el) => this.observer.observe(el));
    },

    destroy() {
        if (this.observer) {
            this.observer.disconnect();
        }
    }
};

/* ============================================
   3. MÓDULO: NAVEGAÇÃO INTELIGENTE
   ============================================ */

const SmartNavbar = {
    navbar: null,
    lastScroll: 0,
    ticking: false,

    init() {
        this.navbar = document.getElementById('navbar');
        if (!this.navbar) return;

        window.addEventListener('scroll', () => {
            if (!this.ticking) {
                window.requestAnimationFrame(() => {
                    this.handleScroll();
                    this.ticking = false;
                });
                this.ticking = true;
            }
        });
    },

    handleScroll() {
        const currentScroll = window.pageYOffset;

        // Esconde a navbar ao rolar para baixo
        if (currentScroll > CONFIG.scroll.hideNavbarAt) {
            this.navbar.classList.add('hidden');
        } else {
            this.navbar.classList.remove('hidden');
        }

        this.lastScroll = currentScroll;
    }
};

/* ============================================
   4. MÓDULO: BOTÃO VOLTAR AO TOPO
   ============================================ */

const BackToTop = {
    button: null,
    ticking: false,

    init() {
        this.button = document.getElementById('backToTop');
        if (!this.button) return;

        // Clique suave para voltar ao topo
        this.button.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });

        // Atualiza visibilidade ao rolar
        window.addEventListener('scroll', () => {
            if (!this.ticking) {
                window.requestAnimationFrame(() => {
                    this.updateVisibility();
                    this.ticking = false;
                });
                this.ticking = true;
            }
        });
    },

    updateVisibility() {
        if (window.pageYOffset > CONFIG.scroll.showBackToTopAt) {
            this.button.classList.add('visible');
        } else {
            this.button.classList.remove('visible');
        }
    }
};

/* ============================================
   5. MÓDULO: SMOOTH SCROLL
   ============================================ */

const SmoothScroll = {
    init() {
        const anchors = document.querySelectorAll('a[href^="#"]');

        anchors.forEach((anchor) => {
            anchor.addEventListener('click', (e) => {
                const targetId = anchor.getAttribute('href');
                if (targetId === '#') return;

                const target = document.querySelector(targetId);
                if (!target) return;

                e.preventDefault();

                // Calcula offset considerando a navbar fixa
                const navbarHeight = document.getElementById('navbar')?.offsetHeight || 0;
                const targetPosition =
                    target.getBoundingClientRect().top +
                    window.pageYOffset -
                    navbarHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });

                // Atualiza URL sem pular
                history.pushState(null, null, targetId);
            });
        });
    }
};

/* ============================================
   6. MÓDULO: EFEITO HOVER NOS CARDS
   ============================================ */

const CardHoverEffect = {
    init() {
        const cards = document.querySelectorAll('.chapter, .timeline-content-cont');

        cards.forEach((card) => {
            card.addEventListener('mouseenter', function () {
                this.style.boxShadow = '0 15px 50px rgba(155, 89, 182, 0.3)';
            });

            card.addEventListener('mouseleave', function () {
                this.style.boxShadow = '0 10px 40px rgba(0, 0, 0, 0.1)';
            });

            // Efeito de clique (feedback tátil)
            card.addEventListener('mousedown', function () {
                this.style.transform = 'scale(0.98)';
            });

            card.addEventListener('mouseup', function () {
                this.style.transform = 'scale(1)';
            });

            card.addEventListener('mouseleave', function () {
                this.style.transform = 'scale(1)';
            });
        });
    }
};

/* ============================================
   7. MÓDULO: CORAÇÕES FLUTUANTES
   ============================================ */

const FloatingHearts = {
    container: null,
    interval: null,
    hearts: ['💜', '💙', '💚', '💛', '🧡', '❤️', '🏳️‍🌈', '✨', '', '🌈'],

    init() {
        this.container = document.querySelector('.floating-hearts');
        if (!this.container) return;

        this.interval = setInterval(() => {
            this.createHeart();
        }, CONFIG.animation.heartInterval);
    },

    createHeart() {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent =
            this.hearts[Math.floor(Math.random() * this.hearts.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.top = Math.random() * 100 + '%';
        heart.style.animationDuration =
            Math.random() * 3 + 3 + 's';
        heart.style.opacity = Math.random() * 0.5 + 0.3;
        heart.style.fontSize = Math.random() * 1.5 + 1 + 'rem';

        this.container.appendChild(heart);

        setTimeout(() => {
            if (heart.parentNode) {
                heart.parentNode.removeChild(heart);
            }
        }, CONFIG.animation.heartDuration);
    },

    destroy() {
        if (this.interval) {
            clearInterval(this.interval);
        }
    }
};

/* ============================================
   8. MÓDULO: BARRA DE PROGRESSO DE LEITURA
   ============================================ */

const ReadingProgress = {
    progressBar: null,

    init() {
        // Cria a barra de progresso dinamicamente
        this.progressBar = document.createElement('div');
        this.progressBar.id = 'reading-progress';
        this.progressBar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 0%;
            height: 4px;
            background: linear-gradient(90deg, 
                #FF6B6B, #FFA500, #FFD93D, 
                #6BCB77, #4D96FF, #9B59B6);
            z-index: 1001;
            transition: width 0.1s ease;
            box-shadow: 0 2px 10px rgba(155, 89, 182, 0.5);
        `;
        document.body.appendChild(this.progressBar);

        window.addEventListener('scroll', () => {
            window.requestAnimationFrame(() => {
                this.update();
            });
        });
    },

    update() {
        const scrollTop = window.pageYOffset;
        const docHeight =
            document.documentElement.scrollHeight -
            document.documentElement.clientHeight;
        const progress = (scrollTop / docHeight) * 100;

        this.progressBar.style.width = progress + '%';
    }
};

/* ============================================
   9. MÓDULO: ANIMAÇÃO DE DIGITAÇÃO (TYPING)
   ============================================ */

const TypingEffect = {
    elements: [],

    init() {
        const typingElements = document.querySelectorAll('[data-typing]');
        typingElements.forEach((el) => {
            const text = el.textContent;
            el.textContent = '';
            el.style.visibility = 'visible';
            this.typeText(el, text);
        });
    },

    typeText(element, text, index = 0) {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            setTimeout(() => {
                this.typeText(element, text, index + 1);
            }, CONFIG.animation.typingSpeed);
        }
    }
};

/* ============================================
   10. MÓDULO: LAZY LOADING DE IMAGENS
   ============================================ */

const LazyLoader = {
    observer: null,

    init() {
        const images = document.querySelectorAll('img[data-src]');
        if (images.length === 0) return;

        this.observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.classList.add('loaded');
                        this.observer.unobserve(img);
                    }
                });
            },
            {
                rootMargin: '200px 0px'
            }
        );

        images.forEach((img) => this.observer.observe(img));
    }
};

/* ============================================
   11. MÓDULO: TEMA CLARO/ESCURO
   ============================================ */

const ThemeToggle = {
    button: null,
    currentTheme: 'light',

    init() {
        // Verifica preferência salva
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme) {
            this.currentTheme = savedTheme;
            document.body.classList.add(`theme-${savedTheme}`);
        }

        // Cria o botão de toggle
        this.button = document.createElement('button');
        this.button.className = 'theme-toggle';
        this.button.setAttribute('aria-label', 'Alternar tema');
        this.button.innerHTML = this.currentTheme === 'light' ? '🌙' : '☀️';
        this.button.style.cssText = `
            position: fixed;
            bottom: 2rem;
            left: 2rem;
            width: 50px;
            height: 50px;
            background: linear-gradient(135deg, #667eea, #764ba2);
            color: white;
            border: none;
            border-radius: 50%;
            cursor: pointer;
            font-size: 1.5rem;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
            z-index: 999;
            transition: all 0.3s ease;
        `;

        this.button.addEventListener('click', () => this.toggle());
        this.button.addEventListener('mouseenter', () => {
            this.button.style.transform = 'translateY(-5px)';
        });
        this.button.addEventListener('mouseleave', () => {
            this.button.style.transform = 'translateY(0)';
        });

        document.body.appendChild(this.button);
    },

    toggle() {
        this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        document.body.classList.remove('theme-light', 'theme-dark');
        document.body.classList.add(`theme-${this.currentTheme}`);
        localStorage.setItem('theme', this.currentTheme);
        this.button.innerHTML = this.currentTheme === 'light' ? '🌙' : '☀️';
    }
};

/* ============================================
   12. MÓDULO: EFEITO PARALLAX SUAVE
   ============================================ */

const ParallaxEffect = {
    init() {
        const parallaxElements = document.querySelectorAll('.rainbow-arc');

        window.addEventListener('scroll', () => {
            window.requestAnimationFrame(() => {
                const scrolled = window.pageYOffset;
                parallaxElements.forEach((el) => {
                    const speed = 0.3;
                    el.style.transform = `translateY(${scrolled * speed}px)`;
                });
            });
        });
    }
};

/* ============================================
   13. MÓDULO: CONTADOR ANIMADO
   ============================================ */

const AnimatedCounter = {
    observer: null,

    init() {
        const counters = document.querySelectorAll('[data-counter]');
        if (counters.length === 0) return;

        this.observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        this.animateCounter(entry.target);
                        this.observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.5 }
        );

        counters.forEach((counter) => this.observer.observe(counter));
    },

    animateCounter(element) {
        const target = parseInt(element.dataset.counter);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current);
            }
        }, 16);
    }
};

/* ============================================
   14. MÓDULO: TECLADO & ACESSIBILIDADE
   ============================================ */

const KeyboardNavigation = {
    init() {
        // ESC para fechar modais (se houver)
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                document.activeElement.blur();
            }
        });

        // Suporte a "Skip to content"
        const skipLink = document.createElement('a');
        skipLink.href = '#main-content';
        skipLink.textContent = 'Pular para o conteúdo';
        skipLink.className = 'skip-link';
        skipLink.style.cssText = `
            position: absolute;
            top: -100px;
            left: 0;
            background: #9B59B6;
            color: white;
            padding: 1rem;
            z-index: 10000;
            transition: top 0.3s;
        `;
        skipLink.addEventListener('focus', () => {
            skipLink.style.top = '0';
        });
        skipLink.addEventListener('blur', () => {
            skipLink.style.top = '-100px';
        });
        document.body.appendChild(skipLink);
    }
};

/* ============================================
   15. MÓDULO: EASTER EGG (BÔNUS)
   ============================================ */

const EasterEgg = {
    konamiCode: [
        'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
        'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
        'KeyB', 'KeyA'
    ],
    currentSequence: [],

    init() {
        document.addEventListener('keydown', (e) => {
            this.currentSequence.push(e.code);
            if (this.currentSequence.length > this.konamiCode.length) {
                this.currentSequence.shift();
            }

            if (
                this.currentSequence.length === this.konamiCode.length &&
                this.currentSequence.every(
                    (code, index) => code === this.konamiCode[index]
                )
            ) {
                this.triggerRainbowExplosion();
                this.currentSequence = [];
            }
        });
    },

    triggerRainbowExplosion() {
        const colors = ['#FF6B6B', '#FFA500', '#FFD93D', '#6BCB77', '#4D96FF', '#9B59B6'];
        for (let i = 0; i < 50; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                particle.textContent = '🏳️‍🌈';
                particle.style.cssText = `
                    position: fixed;
                    left: ${Math.random() * 100}vw;
                    top: -50px;
                    font-size: ${Math.random() * 2 + 1}rem;
                    pointer-events: none;
                    z-index: 99999;
                    animation: fall ${Math.random() * 3 + 2}s linear forwards;
                `;
                document.body.appendChild(particle);
                setTimeout(() => particle.remove(), 5000);
            }, i * 50);
        }

        // Adiciona a animação de queda
        if (!document.getElementById('easter-egg-style')) {
            const style = document.createElement('style');
            style.id = 'easter-egg-style';
            style.textContent = `
                @keyframes fall {
                    to {
                        transform: translateY(110vh) rotate(720deg);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }

        console.log('%c🏳️‍🌈 Orgulho ativado! Amor é amor! 💜', 
            'background: linear-gradient(90deg, #FF6B6B, #FFA500, #FFD93D, #6BCB77, #4D96FF, #9B59B6); color: white; padding: 1rem; font-size: 1.2rem; border-radius: 10px;');
    }
};

/* ============================================
   16. MÓDULO: TEMA ESCURO (ESTILOS DINÂMICOS)
   ============================================ */

const DarkModeStyles = {
    init() {
        const style = document.createElement('style');
        style.textContent = `
            body.theme-dark {
                background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
                color: #e0e0e0;
            }
            body.theme-dark .chapter,
            body.theme-dark .timeline-content-cont {
                background: #2d2d44;
                color: #e0e0e0;
            }
            body.theme-dark .chapter p,
            body.theme-dark .timeline-content-cont p {
                color: #b0b0c0;
            }
            body.theme-dark nav {
                background: rgba(45, 45, 68, 0.95);
            }
            body.theme-dark nav a {
                color: #e0e0e0;
            }
            body.theme-dark .highlight-box {
                background: rgba(155, 89, 182, 0.2);
                color: #e0e0e0;
            }
            body.theme-dark .dialogue-box {
                background: linear-gradient(135deg, #2d2d44 0%, #1a1a2e 100%);
            }
            body.theme-dark footer {
                background: #0f0f1e;
            }
        `;
        document.head.appendChild(style);
    }
};

/* ============================================
   17. INICIALIZAÇÃO PRINCIPAL
   ============================================ */

const App = {
    modules: [],

    init() {
        console.log(
            '%c💜 Site "Construindo uma Vida Juntos" carregado com sucesso!',
            'background: #9B59B6; color: white; padding: 0.5rem 1rem; border-radius: 5px; font-weight: bold;'
        );

        // Registra todos os módulos
        this.modules = [
            { name: 'ScrollAnimator', module: ScrollAnimator },
            { name: 'SmartNavbar', module: SmartNavbar },
            { name: 'BackToTop', module: BackToTop },
            { name: 'SmoothScroll', module: SmoothScroll },
            { name: 'CardHoverEffect', module: CardHoverEffect },
            { name: 'FloatingHearts', module: FloatingHearts },
            { name: 'ReadingProgress', module: ReadingProgress },
            { name: 'TypingEffect', module: TypingEffect },
            { name: 'LazyLoader', module: LazyLoader },
            { name: 'ThemeToggle', module: ThemeToggle },
            { name: 'ParallaxEffect', module: ParallaxEffect },
            { name: 'AnimatedCounter', module: AnimatedCounter },
            { name: 'KeyboardNavigation', module: KeyboardNavigation },
            { name: 'EasterEgg', module: EasterEgg },
            { name: 'DarkModeStyles', module: DarkModeStyles }
        ];

        // Inicializa cada módulo com tratamento de erros
        this.modules.forEach(({ name, module }) => {
            try {
                if (typeof module.init === 'function') {
                    module.init();
                    console.log(`✅ ${name} inicializado`);
                }
            } catch (error) {
                console.error(`❌ Erro ao inicializar ${name}:`, error);
            }
        });

        // Evento de limpeza ao sair da página
        window.addEventListener('beforeunload', () => {
            this.cleanup();
        });
    },

    cleanup() {
        // Limpa intervalos e observers
        FloatingHearts.destroy();
        ScrollAnimator.destroy();
    }
};

/* ============================================
   18. INICIA O APP QUANDO O DOM ESTIVER PRONTO
   ============================================ */

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => App.init());
} else {
    App.init();
}

/* ============================================
   19. EXPORTA MÓDULOS (PARA TESTES/DEBUG)
   ============================================ */

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        App,
        ScrollAnimator,
        SmartNavbar,
        BackToTop,
        SmoothScroll,
        CardHoverEffect,
        FloatingHearts,
        ReadingProgress,
        TypingEffect,
        LazyLoader,
        ThemeToggle,
        ParallaxEffect,
        AnimatedCounter,
        KeyboardNavigation,
        EasterEgg
    };
}