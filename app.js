/* ==========================================================================
   ET PERFICIENT LTD - ADVANCED INTERACTIVE UI JAVASCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ----------------------------------------------------------------------
    // Classic two-tier site header
    // ----------------------------------------------------------------------
    const navbarEl = document.getElementById('navbar');
    if (navbarEl && !document.querySelector('.utility-bar')) {
        const utilityBar = document.createElement('div');
        utilityBar.className = 'utility-bar';
        utilityBar.innerHTML = `
            <div class="container utility-bar-inner">
                <p><i class="fa-solid fa-location-dot"></i> Kigali, Rwanda</p>
                <div>
                    <a href="mailto:etperfecto2020@gmail.com"><i class="fa-solid fa-envelope"></i> etperfecto2020@gmail.com</a>
                    <a href="tel:+250781932284"><i class="fa-solid fa-phone"></i> +250 781 932 284</a>
                    <span>Mon–Fri · 8:00–17:30</span>
                </div>
            </div>`;
        navbarEl.before(utilityBar);
    }

    // ----------------------------------------------------------------------
    // 1. Scroll Progress Bar Top Indicator
    // ----------------------------------------------------------------------
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress-bar';
    progressBar.id = 'scrollProgress';
    document.body.prepend(progressBar);

    window.addEventListener('scroll', () => {
        const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
        progressBar.style.width = scrolled + '%';
    }, { passive: true });

    // ----------------------------------------------------------------------
    // 2. Selective depth, light tracking, and layered hero movement
    // ----------------------------------------------------------------------
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const precisePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    if (!reducedMotion && precisePointer) {
        const tiltTargets = document.querySelectorAll(
            '.home-service-card, .page-services .service-card, .page-systems .system-card, ' +
            '.page-about .mission-card, .leadership-card, .engagement-card'
        );

        tiltTargets.forEach(card => {
            card.classList.add('fx-tilt');

            card.addEventListener('pointermove', event => {
                const rect = card.getBoundingClientRect();
                const x = (event.clientX - rect.left) / rect.width;
                const y = (event.clientY - rect.top) / rect.height;
                const rotateY = (x - 0.5) * 7;
                const rotateX = (0.5 - y) * 7;

                card.style.setProperty('--fx-rx', `${rotateX.toFixed(2)}deg`);
                card.style.setProperty('--fx-ry', `${rotateY.toFixed(2)}deg`);
                card.style.setProperty('--fx-x', `${(x * 100).toFixed(1)}%`);
                card.style.setProperty('--fx-y', `${(y * 100).toFixed(1)}%`);
            });

            card.addEventListener('pointerleave', () => {
                card.style.setProperty('--fx-rx', '0deg');
                card.style.setProperty('--fx-ry', '0deg');
                card.style.setProperty('--fx-x', '50%');
                card.style.setProperty('--fx-y', '50%');
            });
        });

        document.querySelectorAll('.btn, .service-more-btn').forEach(control => {
            control.classList.add('fx-control');
            control.addEventListener('pointermove', event => {
                const rect = control.getBoundingClientRect();
                const x = event.clientX - rect.left - rect.width / 2;
                const y = event.clientY - rect.top - rect.height / 2;
                control.style.setProperty('--fx-btn-x', `${(x * 0.09).toFixed(2)}px`);
                control.style.setProperty('--fx-btn-y', `${(y * 0.12).toFixed(2)}px`);
            });
            control.addEventListener('pointerleave', () => {
                control.style.setProperty('--fx-btn-x', '0px');
                control.style.setProperty('--fx-btn-y', '0px');
            });
        });

        const heroMedia = document.querySelector('.hero-media');
        if (heroMedia) {
            heroMedia.classList.add('fx-hero-depth');
            heroMedia.addEventListener('pointermove', event => {
                const rect = heroMedia.getBoundingClientRect();
                const x = (event.clientX - rect.left) / rect.width - 0.5;
                const y = (event.clientY - rect.top) / rect.height - 0.5;
                heroMedia.style.setProperty('--hero-x', `${(x * 12).toFixed(2)}px`);
                heroMedia.style.setProperty('--hero-y', `${(y * 10).toFixed(2)}px`);
                heroMedia.style.setProperty('--hero-rx', `${(-y * 3).toFixed(2)}deg`);
                heroMedia.style.setProperty('--hero-ry', `${(x * 4).toFixed(2)}deg`);
            });
            heroMedia.addEventListener('pointerleave', () => {
                ['--hero-x', '--hero-y'].forEach(prop => heroMedia.style.setProperty(prop, '0px'));
                ['--hero-rx', '--hero-ry'].forEach(prop => heroMedia.style.setProperty(prop, '0deg'));
            });
        }
    }

    const pageBanner = document.querySelector('.page-header-banner');
    const parallaxBand = document.querySelector('.parallax-band');
    if (!reducedMotion && (pageBanner || parallaxBand)) {
        let scrollTicking = false;
        const updateScrollDepth = () => {
            const scrollY = window.scrollY;
            if (pageBanner) pageBanner.style.setProperty('--banner-shift', `${Math.min(scrollY * 0.12, 70)}px`);
            if (parallaxBand) {
                const rect = parallaxBand.getBoundingClientRect();
                const offset = Math.max(-80, Math.min(80, rect.top * -0.07));
                parallaxBand.style.setProperty('--parallax-shift', `${offset}px`);
            }
            scrollTicking = false;
        };
        window.addEventListener('scroll', () => {
            if (!scrollTicking) {
                requestAnimationFrame(updateScrollDepth);
                scrollTicking = true;
            }
        }, { passive: true });
        updateScrollDepth();
    }

    // ----------------------------------------------------------------------
    // 3. Theme Toggle (Dark / Light Mode)
    // ----------------------------------------------------------------------
    const themeToggleBtn = document.getElementById('themeToggle');
    const htmlEl = document.documentElement;

    const savedTheme = localStorage.getItem('et_theme') || 'light';
    htmlEl.setAttribute('data-theme', savedTheme);
    if (themeToggleBtn) updateThemeIcon(savedTheme);

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = htmlEl.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            htmlEl.setAttribute('data-theme', newTheme);
            localStorage.setItem('et_theme', newTheme);
            updateThemeIcon(newTheme);
        });
    }

    function updateThemeIcon(theme) {
        const icon = themeToggleBtn.querySelector('i');
        if (!icon) return;
        if (theme === 'dark') {
            icon.className = 'fa-solid fa-sun';
            themeToggleBtn.title = 'Switch to Light Mode';
            themeToggleBtn.setAttribute('aria-label', 'Switch to light mode');
        } else {
            icon.className = 'fa-solid fa-moon';
            themeToggleBtn.title = 'Switch to Dark Mode';
            themeToggleBtn.setAttribute('aria-label', 'Switch to dark mode');
        }
    }

    // ----------------------------------------------------------------------
    // 4. Mobile Navigation Drawer & Backdrop
    // ----------------------------------------------------------------------
    const mobileToggleBtn = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    const navBackdrop = document.getElementById('navBackdrop');

    function toggleMobileMenu() {
        if (!navMenu) return;
        const isActive = navMenu.classList.toggle('active');
        document.body.classList.toggle('menu-open', isActive);
        if (navBackdrop) navBackdrop.classList.toggle('active', isActive);
        if (mobileToggleBtn) mobileToggleBtn.setAttribute('aria-expanded', String(isActive));
        
        if (mobileToggleBtn) {
            const icon = mobileToggleBtn.querySelector('i');
            if (icon) icon.className = isActive ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
        }
    }

    function closeMobileMenu() {
        if (!navMenu) return;
        navMenu.classList.remove('active');
        document.body.classList.remove('menu-open');
        if (navBackdrop) navBackdrop.classList.remove('active');
        if (mobileToggleBtn) mobileToggleBtn.setAttribute('aria-expanded', 'false');
        if (mobileToggleBtn) {
            const icon = mobileToggleBtn.querySelector('i');
            if (icon) icon.className = 'fa-solid fa-bars';
        }
    }

    if (mobileToggleBtn) mobileToggleBtn.addEventListener('click', toggleMobileMenu);
    if (mobileToggleBtn) {
        mobileToggleBtn.setAttribute('aria-controls', 'navMenu');
        mobileToggleBtn.setAttribute('aria-expanded', 'false');
    }
    if (navBackdrop) navBackdrop.addEventListener('click', closeMobileMenu);

    // Active nav link highlight for multi-page
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-menu .nav-link').forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref === currentPath || (currentPath === '' && linkHref === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // ----------------------------------------------------------------------
    // 5. Live Search & Category Filtering for Services
    // ----------------------------------------------------------------------
    const serviceSearchInput = document.getElementById('serviceSearchInput');
    const tabBtns = document.querySelectorAll('.tab-btn');
    const serviceCards = document.querySelectorAll('.service-card');

    let activeFilter = 'all';

    function filterServices() {
        const searchQuery = serviceSearchInput ? serviceSearchInput.value.toLowerCase().trim() : '';

        serviceCards.forEach(card => {
            const category = card.getAttribute('data-category');
            const cardText = card.textContent.toLowerCase();

            const matchesCategory = (activeFilter === 'all' || category === activeFilter);
            const matchesSearch = (searchQuery === '' || cardText.includes(searchQuery));

            if (matchesCategory && matchesSearch) {
                card.style.display = 'flex';
                card.style.animation = 'fadeIn 0.4s ease forwards';
            } else {
                card.style.display = 'none';
            }
        });

        const visibleCount = Array.from(serviceCards).filter(card => card.style.display !== 'none').length;
        let emptyState = document.getElementById('serviceEmptyState');
        if (!emptyState && serviceCards.length) {
            emptyState = document.createElement('p');
            emptyState.id = 'serviceEmptyState';
            emptyState.className = 'service-empty-state';
            emptyState.textContent = 'No services match your search. Try a broader term or select All Services.';
            serviceCards[0].parentElement.appendChild(emptyState);
        }
        if (emptyState) emptyState.hidden = visibleCount > 0;
    }

    if (tabBtns.length > 0) {
        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                tabBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                activeFilter = btn.getAttribute('data-filter');
                filterServices();
            });
        });
    }

    if (serviceSearchInput) {
        serviceSearchInput.addEventListener('input', filterServices);
    }

    // ----------------------------------------------------------------------
    // 6. Expandable Homepage Service Cards
    // ----------------------------------------------------------------------
    document.querySelectorAll('[data-service-toggle]').forEach(button => {
        button.addEventListener('click', () => {
            const detailId = button.getAttribute('aria-controls');
            const details = detailId ? document.getElementById(detailId) : null;
            if (!details) return;

            const isExpanded = button.getAttribute('aria-expanded') === 'true';
            button.setAttribute('aria-expanded', String(!isExpanded));
            details.hidden = isExpanded;
            button.innerHTML = isExpanded
                ? 'View details <i class="fa-solid fa-plus"></i>'
                : 'Show less <i class="fa-solid fa-minus"></i>';
        });
    });

    // ----------------------------------------------------------------------
    // 7. Outsourcing ROI Calculator with RWF / USD Currency Switcher
    // ----------------------------------------------------------------------
    const staffCountInput = document.getElementById('staffCount');
    const staffValSpan = document.getElementById('staffVal');
    const avgSalaryInput = document.getElementById('avgSalary');

    const inHouseTotalEl = document.getElementById('inHouseTotal');
    const etPerficientTotalEl = document.getElementById('etPerficientTotal');
    const netSavingsEl = document.getElementById('netSavings');
    const savingsBarEl = document.getElementById('savingsBar');
    const savingsPctEl = document.getElementById('savingsPct');

    const currRwfBtn = document.getElementById('currRWF');
    const currUsdBtn = document.getElementById('currUSD');

    let currentCurrency = 'RWF';
    const RWF_TO_USD = 1350; // Exchange rate conversion factor

    if (staffCountInput && avgSalaryInput) {
        function calculateROI() {
            const staffCount = Math.max(1, parseInt(staffCountInput.value) || 1);
            const avgMonthlySalary = Math.max(0, parseFloat(avgSalaryInput.value) || 0);

            if (staffValSpan) staffValSpan.textContent = staffCount;

            const annualBaseSalary = staffCount * avgMonthlySalary * 12;
            const inHouseAnnualTotal = annualBaseSalary * 1.35; // 35% statutory overheads

            const baseRetainerMonthly = 350000;
            const etPerficientMonthly = baseRetainerMonthly + ((staffCount - 1) * 150000);
            const etPerficientAnnualTotal = etPerficientMonthly * 12;

            const netAnnualSavings = inHouseAnnualTotal - etPerficientAnnualTotal;
            const savingsPercentage = Math.round((netAnnualSavings / inHouseAnnualTotal) * 100);

            if (currentCurrency === 'USD') {
                if (inHouseTotalEl) inHouseTotalEl.textContent = '$' + formatNumber(inHouseAnnualTotal / RWF_TO_USD) + ' USD';
                if (etPerficientTotalEl) etPerficientTotalEl.textContent = '$' + formatNumber(etPerficientAnnualTotal / RWF_TO_USD) + ' USD';
                if (netSavingsEl) netSavingsEl.textContent = '$' + formatNumber(netAnnualSavings / RWF_TO_USD) + ' USD';
            } else {
                if (inHouseTotalEl) inHouseTotalEl.textContent = formatNumber(inHouseAnnualTotal) + ' RWF';
                if (etPerficientTotalEl) etPerficientTotalEl.textContent = formatNumber(etPerficientAnnualTotal) + ' RWF';
                if (netSavingsEl) netSavingsEl.textContent = formatNumber(netAnnualSavings) + ' RWF';
            }

            if (savingsBarEl) savingsBarEl.style.width = `${Math.max(0, Math.min(savingsPercentage, 100))}%`;
            if (savingsPctEl) savingsPctEl.textContent = `Estimated cost difference: ~${savingsPercentage}%`;
        }

        function formatNumber(amount) {
            return Math.round(amount).toLocaleString('en-US');
        }

        if (currRwfBtn && currUsdBtn) {
            currRwfBtn.addEventListener('click', () => {
                currRwfBtn.classList.add('active');
                currUsdBtn.classList.remove('active');
                currentCurrency = 'RWF';
                calculateROI();
            });

            currUsdBtn.addEventListener('click', () => {
                currUsdBtn.classList.add('active');
                currRwfBtn.classList.remove('active');
                currentCurrency = 'USD';
                calculateROI();
            });
        }

        staffCountInput.addEventListener('input', calculateROI);
        avgSalaryInput.addEventListener('input', calculateROI);
        calculateROI();
    }

    // ----------------------------------------------------------------------
    // 7. Floating WhatsApp Chat Widget
    // ----------------------------------------------------------------------
    const waBtn = document.createElement('a');
    waBtn.className = 'whatsapp-float-btn';
    waBtn.href = 'https://wa.me/250781932284?text=Hello%20ET%20Perficient%20Ltd,%20I%20would%20like%20to%20inquire%20about%20your%20services.';
    waBtn.target = '_blank';
    waBtn.title = 'Chat with ET Perficient on WhatsApp';
    waBtn.innerHTML = '<i class="fa-brands fa-whatsapp"></i>';
    document.body.appendChild(waBtn);

    // ----------------------------------------------------------------------
    // 8. Modal Dialog & Quote Handling
    // ----------------------------------------------------------------------
    const quoteModal = document.getElementById('quoteModal');
    const openQuoteModalBtn = document.getElementById('openQuoteModalBtn');
    const mobileQuoteBtn = document.getElementById('mobileQuoteBtn');
    const heroQuoteBtn = document.getElementById('heroQuoteBtn');
    const proofQuoteBtn = document.getElementById('proofQuoteBtn');
    const calcQuoteBtn = document.getElementById('calcQuoteBtn');
    const closeModalBtn = document.getElementById('closeModalBtn');

    let lastFocusedElement = null;

    function openModal() {
        if (!quoteModal) return;
        lastFocusedElement = document.activeElement;
        quoteModal.classList.add('active');
        quoteModal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('modal-open');
        const firstField = quoteModal.querySelector('input, textarea, button');
        if (firstField) firstField.focus();
    }

    function closeModal() {
        if (!quoteModal) return;
        quoteModal.classList.remove('active');
        quoteModal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('modal-open');
        if (lastFocusedElement) lastFocusedElement.focus();
    }

    if (openQuoteModalBtn) openQuoteModalBtn.addEventListener('click', openModal);
    if (mobileQuoteBtn) mobileQuoteBtn.addEventListener('click', openModal);
    if (heroQuoteBtn) heroQuoteBtn.addEventListener('click', openModal);
    if (proofQuoteBtn) proofQuoteBtn.addEventListener('click', openModal);
    if (calcQuoteBtn) calcQuoteBtn.addEventListener('click', openModal);
    if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
    if (closeModalBtn) closeModalBtn.setAttribute('aria-label', 'Close consultation dialog');

    if (quoteModal) {
        quoteModal.addEventListener('click', (e) => {
            if (e.target === quoteModal) closeModal();
        });
        quoteModal.setAttribute('role', 'dialog');
        quoteModal.setAttribute('aria-modal', 'true');
        quoteModal.setAttribute('aria-hidden', 'true');
    }

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            if (quoteModal && quoteModal.classList.contains('active')) closeModal();
            closeMobileMenu();
        }
        if (event.key === 'Tab' && quoteModal && quoteModal.classList.contains('active')) {
            const focusable = Array.from(quoteModal.querySelectorAll('button, input, textarea, select, a[href]'))
                .filter(element => !element.disabled && element.offsetParent !== null);
            if (!focusable.length) return;
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        }
    });

    // ----------------------------------------------------------------------
    // 9. Toast Notifications & Form Handler
    // ----------------------------------------------------------------------
    const toast = document.getElementById('toastNotification');
    const toastMsg = document.getElementById('toastMessage');

    function showToast(message) {
        if (!toast || !toastMsg) return;
        toastMsg.textContent = message;
        toast.classList.add('active');
        setTimeout(() => {
            toast.classList.remove('active');
        }, 5000);
    }

    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const nameEl = document.getElementById('formName');
            const name = nameEl ? nameEl.value : 'Customer';
            showToast(`Thank you, ${name}! Your consultation request has been received. Our team will contact you shortly.`);
            contactForm.reset();
        });
    }

    const modalForm = document.getElementById('modalForm');
    if (modalForm) {
        modalForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const nameEl = document.getElementById('modalName');
            const name = nameEl ? nameEl.value : 'Customer';
            closeModal();
            showToast(`Thank you, ${name}! Your inquiry has been submitted to ET Perficient Ltd.`);
            modalForm.reset();
        });
    }

    // ----------------------------------------------------------------------
    // 10. Scroll Reveal Animations (IntersectionObserver)
    // ----------------------------------------------------------------------
    const revealEls = document.querySelectorAll(
        '.glass-card, .home-service-card, .process-grid article, .stat-card, ' +
        '.delivery-models article, .system-card, .section-header, .parallax-content'
    );

    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

        revealEls.forEach((el, i) => {
            el.classList.add('reveal-on-scroll');
            el.style.transitionDelay = `${(i % 4) * 60}ms`;
            revealObserver.observe(el);
        });
    } else {
        revealEls.forEach(el => el.classList.add('revealed'));
    }

    // ----------------------------------------------------------------------
    // 11. Real-Time Form Field Validation
    // ----------------------------------------------------------------------
    function initFormValidation(formEl) {
        if (!formEl) return;
        const fields = formEl.querySelectorAll('[required]');
        
        fields.forEach(field => {
            field.addEventListener('blur', () => validateField(field));
            field.addEventListener('input', () => {
                if (field.classList.contains('invalid')) validateField(field);
            });
        });
    }

    function validateField(field) {
        const isValid = field.checkValidity();
        field.classList.toggle('valid', isValid);
        field.classList.toggle('invalid', !isValid);
        
        let msg = field.parentElement.querySelector('.field-msg');
        if (!msg) {
            msg = document.createElement('span');
            msg.className = 'field-msg';
            field.parentElement.appendChild(msg);
        }
        msg.textContent = isValid ? '' : (field.validationMessage || 'This field is required');
    }

    document.querySelectorAll('form').forEach(initFormValidation);

    // ----------------------------------------------------------------------
    // 12. Animated Stat Number Counters
    // ----------------------------------------------------------------------
    function animateCounters() {
        const statNumbers = document.querySelectorAll('.stat-number');
        if (!('IntersectionObserver' in window)) return;
        
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const el = entry.target;
                const text = el.textContent.trim();
                const num = parseFloat(text.replace(/[^0-9.]/g, ''));
                const suffix = text.replace(/[0-9.]/g, '');
                
                if (isNaN(num)) return;
                counterObserver.unobserve(el);
                
                let start = 0;
                const duration = 1200;
                const step = timestamp => {
                    if (!start) start = timestamp;
                    const progress = Math.min((timestamp - start) / duration, 1);
                    const eased = 1 - Math.pow(1 - progress, 3);
                    el.textContent = (Math.round(eased * num * 10) / 10) + suffix;
                    if (progress < 1) requestAnimationFrame(step);
                };
                requestAnimationFrame(step);
            });
        }, { threshold: 0.5 });
        
        statNumbers.forEach(el => counterObserver.observe(el));
    }

    animateCounters();

});

