/* ================================================
   ANAADI ANAAHATA - App JavaScript
   Navigation, Animations, and Interactions
   ================================================ */

document.addEventListener('DOMContentLoaded', function () {

    // -------------------- MENU TOGGLE --------------------
    const menuToggle = document.getElementById('menuToggle');
    const menuOverlay = document.getElementById('menuOverlay');
    const menuClose = document.getElementById('menuClose');
    const menuLinks = document.querySelectorAll('.menu-overlay-link');

    function openMenu() {
        menuOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
        menuOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (menuToggle) {
        menuToggle.addEventListener('click', openMenu);
    }

    if (menuClose) {
        menuClose.addEventListener('click', closeMenu);
    }

    menuLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // Close menu on escape key
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && menuOverlay.classList.contains('active')) {
            closeMenu();
        }
    });

    // -------------------- SCROLL REVEAL ANIMATIONS --------------------
    const revealElements = document.querySelectorAll('.reveal');

    function checkReveal() {
        const windowHeight = window.innerHeight;
        const revealPoint = 100;

        revealElements.forEach((element, index) => {
            const elementTop = element.getBoundingClientRect().top;

            if (elementTop < windowHeight - revealPoint) {
                // Add staggered delay based on siblings
                setTimeout(() => {
                    element.classList.add('active');
                }, index * 50);
            }
        });
    }

    // Initial check
    checkReveal();

    // Check on scroll with throttling
    let scrollTimeout;
    window.addEventListener('scroll', function () {
        if (!scrollTimeout) {
            scrollTimeout = setTimeout(function () {
                checkReveal();
                scrollTimeout = null;
            }, 50);
        }
    });

    // -------------------- NAVBAR BACKGROUND ON SCROLL --------------------
    const nav = document.querySelector('.nav');

    function updateNavBackground() {
        if (window.scrollY > 50) {
            nav.style.background = 'rgba(5, 5, 5, 0.9)';
        } else {
            nav.style.background = 'transparent';
        }
    }

    window.addEventListener('scroll', updateNavBackground);
    updateNavBackground();

    // -------------------- SMOOTH SCROLL FOR ANCHOR LINKS --------------------
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            e.preventDefault();
            const target = document.querySelector(targetId);

            if (target) {
                const navHeight = nav.offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });

                // Close menu if open
                closeMenu();
            }
        });
    });

    // -------------------- LYRICS SCROLL HIGHLIGHTING --------------------
    const lyricsLines = document.querySelectorAll('.lyrics-line');

    if (lyricsLines.length > 0) {
        function highlightLyrics() {
            const windowCenter = window.innerHeight / 2;

            lyricsLines.forEach(line => {
                const rect = line.getBoundingClientRect();
                const lineCenter = rect.top + rect.height / 2;
                const distance = Math.abs(windowCenter - lineCenter);

                if (distance < 100) {
                    line.classList.add('highlight');
                } else {
                    line.classList.remove('highlight');
                }
            });
        }

        window.addEventListener('scroll', highlightLyrics);
        highlightLyrics();
    }

    // -------------------- VERSE ACTIVE STATE --------------------
    const lyricsVerses = document.querySelectorAll('.lyrics-verse');

    if (lyricsVerses.length > 0) {
        function updateActiveVerse() {
            const windowCenter = window.innerHeight / 2;
            let closestVerse = null;
            let closestDistance = Infinity;

            lyricsVerses.forEach(verse => {
                const rect = verse.getBoundingClientRect();
                const verseCenter = rect.top + rect.height / 2;
                const distance = Math.abs(windowCenter - verseCenter);

                if (distance < closestDistance) {
                    closestDistance = distance;
                    closestVerse = verse;
                }
            });

            lyricsVerses.forEach(verse => verse.classList.remove('active'));
            if (closestVerse && closestDistance < 300) {
                closestVerse.classList.add('active');
            }
        }

        window.addEventListener('scroll', updateActiveVerse);
        updateActiveVerse();
    }

    // -------------------- MEDIA PLAYER (PLACEHOLDER) --------------------
    const playButtons = document.querySelectorAll('.play-button');
    const progressBars = document.querySelectorAll('.progress-bar');

    playButtons.forEach(button => {
        button.addEventListener('click', function () {
            const icon = this.querySelector('span') || this;
            if (icon.textContent === '▶') {
                icon.textContent = '⏸';
            } else {
                icon.textContent = '▶';
            }
        });
    });

    progressBars.forEach(bar => {
        bar.addEventListener('click', function (e) {
            const rect = this.getBoundingClientRect();
            const clickPosition = (e.clientX - rect.left) / rect.width;
            const fill = this.querySelector('.progress-bar-fill');
            if (fill) {
                fill.style.width = (clickPosition * 100) + '%';
            }
        });
    });

    // -------------------- SEARCH FUNCTIONALITY (PLACEHOLDER) --------------------
    const searchInput = document.getElementById('searchInput');
    const bhajanCards = document.querySelectorAll('.bhajan-card');

    if (searchInput && bhajanCards.length > 0) {
        searchInput.addEventListener('input', function () {
            const query = this.value.toLowerCase().trim();

            bhajanCards.forEach(card => {
                const title = card.querySelector('.bhajan-card-title')?.textContent.toLowerCase() || '';
                const raga = card.querySelector('.bhajan-card-raga')?.textContent.toLowerCase() || '';
                const deity = card.querySelector('.bhajan-card-deity')?.textContent.toLowerCase() || '';

                const matches = title.includes(query) || raga.includes(query) || deity.includes(query);

                card.style.display = matches ? '' : 'none';
            });
        });
    }

    // -------------------- RAGA FILTER (PLACEHOLDER) --------------------
    const ragaPills = document.querySelectorAll('.raga-pill[data-filter]');

    ragaPills.forEach(pill => {
        pill.addEventListener('click', function (e) {
            e.preventDefault();
            const raga = this.dataset.filter;

            // Toggle active state
            ragaPills.forEach(p => p.classList.remove('active'));
            this.classList.add('active');

            // Filter bhajans
            bhajanCards.forEach(card => {
                const cardRaga = card.querySelector('.bhajan-card-raga')?.textContent.toLowerCase();

                if (raga === 'all' || cardRaga?.includes(raga.toLowerCase())) {
                    card.style.display = '';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // -------------------- PAGE TRANSITION EFFECT --------------------
    const links = document.querySelectorAll('a[href$=".html"]');

    links.forEach(link => {
        link.addEventListener('click', function (e) {
            // Only for internal links
            if (this.hostname === window.location.hostname) {
                e.preventDefault();
                const href = this.getAttribute('href');

                document.body.style.opacity = '0';
                document.body.style.transition = 'opacity 0.3s ease';

                setTimeout(() => {
                    window.location.href = href;
                }, 300);
            }
        });
    });

    // Fade in on page load
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 50);

    // -------------------- COPY LYRICS FUNCTIONALITY --------------------
    const copyButton = document.getElementById('copyLyrics');
    const lyricsContent = document.querySelector('.lyrics-content');

    if (copyButton && lyricsContent) {
        copyButton.addEventListener('click', function () {
            const text = lyricsContent.innerText;
            navigator.clipboard.writeText(text).then(() => {
                const originalText = this.textContent;
                this.textContent = 'Copied!';
                setTimeout(() => {
                    this.textContent = originalText;
                }, 2000);
            });
        });
    }

    // -------------------- KEYBOARD NAVIGATION --------------------
    document.addEventListener('keydown', function (e) {
        // Press 'B' to go to bhajans
        if (e.key === 'b' && !e.ctrlKey && !e.metaKey && document.activeElement.tagName !== 'INPUT') {
            window.location.href = 'bhajans.html';
        }

        // Press 'R' to go to ragas
        if (e.key === 'r' && !e.ctrlKey && !e.metaKey && document.activeElement.tagName !== 'INPUT') {
            window.location.href = 'ragas.html';
        }

        // Press 'H' to go home
        if (e.key === 'h' && !e.ctrlKey && !e.metaKey && document.activeElement.tagName !== 'INPUT') {
            window.location.href = 'index.html';
        }
    });

    // -------------------- PARALLAX EFFECT --------------------
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        const heroTitle = heroSection.querySelector('.hero-title');
        const heroSubtitle = heroSection.querySelector('.hero-subtitle');
        const heroEyebrow = heroSection.querySelector('.hero-eyebrow');

        window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;
            if (scrollY > window.innerHeight) return; // Optimization

            if (heroTitle) heroTitle.style.transform = `translateY(${scrollY * 0.3}px)`;
            if (heroSubtitle) heroSubtitle.style.transform = `translateY(${scrollY * 0.2}px)`;
            if (heroEyebrow) heroEyebrow.style.transform = `translateY(${scrollY * 0.4}px)`;
        });
    }

    // -------------------- MAGNETIC BUTTONS --------------------
    const magneticElements = document.querySelectorAll('.btn, .btn-pill, .bhajan-card, .feature-card, .raga-pill, .nav-link, #menuToggle, .menu-close, .sidebar-card, .play-button, .tanpura-toggle-btn');

    magneticElements.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            // Strength of the pull
            const strength = 15;
            const xMove = (x / rect.width) * strength;
            const yMove = (y / rect.height) * strength;

            // Apply transform to the element itself
            el.style.transform = `translate(${xMove}px, ${yMove}px)`;

            // If it's a bhajan card, we want to keep the scale effect too, but it's hard to mix with JS transform.
            // So we might need to rely on CSS for scale and JS for translate. 
            // However, assigning style.transform overwrites CSS transform (like scale).
            // For buttons it's fine. For cards with hover scale, we need to preserve it.
            if (el.classList.contains('bhajan-card')) {
                el.style.transform = `translate(${xMove}px, ${yMove}px) scale(1.02)`;
            }
        });

        el.addEventListener('mouseleave', () => {
            // Reset transform
            el.style.transform = '';
        });
    });

    console.log('Anaadi Anaahata initialized');
    console.log('Keyboard shortcuts: H=Home, B=Bhajans, R=Ragas');
});
