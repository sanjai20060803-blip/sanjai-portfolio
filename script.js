document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================
       1. THEME MANAGEMENT (LIGHT/DARK)
       ========================================== */
    const themeToggle = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    // Retrieve theme preference from localStorage or check system settings
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');

    // Establish initial theme state
    if (savedTheme) {
        htmlElement.setAttribute('data-theme', savedTheme);
    } else {
        const themeToSet = prefersDark.matches ? 'dark' : 'light';
        htmlElement.setAttribute('data-theme', themeToSet);
    }

    // Toggle theme action
    themeToggle.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });

    // Sync theme with system changes if no preference is stored
    prefersDark.addEventListener('change', (e) => {
        if (!localStorage.getItem('theme')) {
            const nextTheme = e.matches ? 'dark' : 'light';
            htmlElement.setAttribute('data-theme', nextTheme);
        }
    });

    /* ==========================================
       2. COPY EMAIL TO CLIPBOARD
       ========================================== */
    const copyEmailBtn = document.getElementById('copy-email-btn');
    const copyTooltip = document.getElementById('copy-tooltip');
    const emailAddress = 'sanjai20060803@gmail.com';

    copyEmailBtn.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(emailAddress);
            
            // Set Success UI Feedback
            copyTooltip.textContent = 'Copied!';
            copyEmailBtn.classList.add('copied');
            
            // Revert feedback back after 2.5 seconds
            setTimeout(() => {
                copyTooltip.textContent = 'Copy email';
                copyEmailBtn.classList.remove('copied');
            }, 2500);
        } catch (err) {
            console.error('Failed to copy email text: ', err);
            copyTooltip.textContent = 'Failed to copy';
            setTimeout(() => {
                copyTooltip.textContent = 'Copy email';
            }, 2500);
        }
    });

    /* ==========================================
       3. INTERACTIVE HEADER ON SCROLL
       ========================================== */
    const header = document.querySelector('.main-header');
    const scrollProgress = document.getElementById('scroll-progress');

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        
        // Header background transition on scroll
        if (scrollY > 20) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Scroll Progress Bar update
        if (totalHeight > 0) {
            const progress = (scrollY / totalHeight) * 100;
            scrollProgress.style.width = `${progress}%`;
        } else {
            scrollProgress.style.width = '0%';
        }
    });

    /* ==========================================
       4. SCROLL REVEAL (INTERSECTION OBSERVER)
       ========================================== */
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Unobserve since we only want to fade in once on scroll down
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    /* ==========================================
       5. ACTIVE NAV LINK HIGHLIGHTING
       ========================================== */
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.desktop-nav .nav-link');

    const navObserverOptions = {
        threshold: 0.25,
        rootMargin: '-20% 0px -50% 0px'
    };

    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                
                navLinks.forEach(link => {
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
        });
    }, navObserverOptions);

    sections.forEach(section => {
        navObserver.observe(section);
    });

    /* ==========================================
       6. INTERACTIVE CURSOR GLOW OVERLAY
       ========================================== */
    const cursorGlow = document.getElementById('cursor-glow');

    // Only enable glow if the device is a mouse-pointing device (not touch)
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    
    if (!isTouchDevice && cursorGlow) {
        document.addEventListener('mousemove', (e) => {
            cursorGlow.style.opacity = '1';
            // Use requestAnimationFrame for smooth hardware-accelerated movement
            window.requestAnimationFrame(() => {
                cursorGlow.style.left = `${e.clientX}px`;
                cursorGlow.style.top = `${e.clientY}px`;
            });
        });

        document.addEventListener('mouseleave', () => {
            cursorGlow.style.opacity = '0';
        });
    }

    /* ==========================================
       7. CERTIFICATE EXPANSION TOGGLE
       ========================================== */
    const certToggleBtns = document.querySelectorAll('.cert-toggle-btn');
    
    certToggleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const container = btn.closest('.timeline-content').querySelector('.cert-expand-container');
            
            if (container) {
                const isShowing = container.classList.contains('show');
                
                if (isShowing) {
                    container.classList.remove('show');
                    btn.classList.remove('active');
                } else {
                    container.classList.add('show');
                    btn.classList.add('active');
                }
            }
        });
    });
});
