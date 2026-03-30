document.addEventListener('DOMContentLoaded', () => {
    
    // ====== Navbar Scroll Effect ====== //
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // ====== Mobile Menu Toggle ====== //
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = mobileMenu.querySelectorAll('a');

    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            mobileMenu.classList.toggle('open');
            // Prevent body scroll when menu is open
            document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : 'auto';
        });

        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                mobileMenu.classList.remove('open');
                document.body.style.overflow = 'auto';
            });
        });
    }

    // ====== Scroll Reveal Animations (Intersection Observer) ====== //
    const revealElements = document.querySelectorAll('.fade-in-section');
    
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => revealObserver.observe(el));


    // ====== Animated Counters ====== //
    const counters = document.querySelectorAll('.counter');
    const speed = 100;

    const animateCounters = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const updateCount = () => {
                    const target = +counter.getAttribute('data-target');
                    const count = +counter.innerText;
                    const inc = target / speed;

                    if (count < target) {
                        counter.innerText = Math.ceil(count + inc);
                        setTimeout(updateCount, 30);
                    } else {
                        counter.innerText = target;
                    }
                };
                updateCount();
                observer.unobserve(counter); // Run once
            }
        });
    };

    const counterObserver = new IntersectionObserver(animateCounters, {
        threshold: 0.5
    });

    counters.forEach(counter => counterObserver.observe(counter));


    // ====== Service Card dynamic Hover Glow Effect ====== //
    // Requires desktop mouse interaction
    const serviceCards = document.querySelectorAll('.service-card');

    if (window.innerWidth > 768) {
        serviceCards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                const glow = card.querySelector('.card-glow');
                if (glow) {
                    glow.style.left = `${x}px`;
                    glow.style.top = `${y}px`;
                }
            });
        });
        
        // Horizontal Scroll Translation for Works section (Desktop only)
        const worksContainer = document.querySelector('.works-scroll-container');
        if (worksContainer) {
            worksContainer.addEventListener('wheel', (e) => {
                // If scroll is dominant horizontally, let it be. But if vertical, translate to horizontal.
                // Prevent default vertical scroll while hovering over this area to scroll horizontally.
                if (e.deltaY !== 0) {
                    // Only translate vertical scrolling to horizontal if there's room to scroll
                    const maxScrollLeft = worksContainer.scrollWidth - worksContainer.clientWidth;
                    if ((worksContainer.scrollLeft < maxScrollLeft && e.deltaY > 0) || 
                        (worksContainer.scrollLeft > 0 && e.deltaY < 0)) {
                        e.preventDefault();
                        worksContainer.scrollLeft += e.deltaY;
                    }
                }
            });
        }
    }

    // ====== Simple Parallax Effect ====== //
    const parallaxElements = document.querySelectorAll('.parallax');
    
    if (window.innerWidth > 768) {
        window.addEventListener('scroll', () => {
            const yOffset = window.pageYOffset;
            parallaxElements.forEach(el => {
                const speed = el.getAttribute('data-speed') || 0.5;
                el.style.transform = `translateY(${yOffset * speed}px)`;
            });
        });
    }

    // ====== Lightweight Particle Global Background Effect ====== //
    const createParticles = () => {
        // Disable on mobile for performance
        if (window.innerWidth < 1024) return;
        
        const container = document.getElementById('particles-container');
        if (!container) return;
        
        const particleCount = 25; // Keep it lightweight

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            
            const size = Math.random() * 3 + 1;
            const xPos = Math.random() * 100;
            const delay = Math.random() * 15;
            const duration = Math.random() * 15 + 15;
            
            particle.style.cssText = `
                position: fixed;
                bottom: -5vh;
                left: ${xPos}vw;
                width: ${size}px;
                height: ${size}px;
                background-color: var(--color-gold);
                border-radius: 50%;
                box-shadow: 0 0 ${size * 3}px var(--color-gold);
                opacity: ${Math.random() * 0.4 + 0.1};
                pointer-events: none;
                z-index: 1;
                animation: floatParticle ${duration}s linear ${delay}s infinite;
            `;
            
            container.appendChild(particle);
        }

        const style = document.createElement('style');
        style.innerHTML = `
            @keyframes floatParticle {
                0% { transform: translateY(0) translateX(0); opacity: 0; }
                10% { opacity: 0.6; }
                90% { opacity: 0.6; }
                100% { transform: translateY(-110vh) translateX(${Math.random() * 150 - 75}px); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    };

    // Run particles after load
    window.addEventListener('load', createParticles);
});
