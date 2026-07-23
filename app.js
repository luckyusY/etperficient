/* ==========================================================================
   ET PERFICIENT LTD - ADVANCED INTERACTIVE UI JAVASCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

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
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + '%';
    });

    // ----------------------------------------------------------------------
    // 2. Radial Gloss Light Effect on Cards
    // ----------------------------------------------------------------------
    const glassCards = document.querySelectorAll('.glass-card');
    glassCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    // ----------------------------------------------------------------------
    // 3. Theme Toggle (Dark / Light Mode)
    // ----------------------------------------------------------------------
    const themeToggleBtn = document.getElementById('themeToggle');
    const htmlEl = document.documentElement;

    const savedTheme = localStorage.getItem('et_theme') || 'dark';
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
        } else {
            icon.className = 'fa-solid fa-moon';
            themeToggleBtn.title = 'Switch to Dark Mode';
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
        if (navBackdrop) navBackdrop.style.display = isActive ? 'block' : 'none';
        
        if (mobileToggleBtn) {
            const icon = mobileToggleBtn.querySelector('i');
            if (icon) icon.className = isActive ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
        }
    }

    function closeMobileMenu() {
        if (!navMenu) return;
        navMenu.classList.remove('active');
        if (navBackdrop) navBackdrop.style.display = 'none';
        if (mobileToggleBtn) {
            const icon = mobileToggleBtn.querySelector('i');
            if (icon) icon.className = 'fa-solid fa-bars';
        }
    }

    if (mobileToggleBtn) mobileToggleBtn.addEventListener('click', toggleMobileMenu);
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
    // 6. Outsourcing ROI Calculator with RWF / USD Currency Switcher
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
            const staffCount = parseInt(staffCountInput.value) || 1;
            const avgMonthlySalary = parseFloat(avgSalaryInput.value) || 450000;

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

            if (savingsBarEl) savingsBarEl.style.width = `${Math.min(savingsPercentage, 100)}%`;
            if (savingsPctEl) savingsPctEl.textContent = `Save up to ~${savingsPercentage}% annually with ET Perficient`;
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
    waBtn.title = 'Chat with ICPAR Accountants on WhatsApp';
    waBtn.innerHTML = '<i class="fa-brands fa-whatsapp"></i>';
    document.body.appendChild(waBtn);

    // ----------------------------------------------------------------------
    // 8. Modal Dialog & Quote Handling
    // ----------------------------------------------------------------------
    const quoteModal = document.getElementById('quoteModal');
    const openQuoteModalBtn = document.getElementById('openQuoteModalBtn');
    const mobileQuoteBtn = document.getElementById('mobileQuoteBtn');
    const heroQuoteBtn = document.getElementById('heroQuoteBtn');
    const calcQuoteBtn = document.getElementById('calcQuoteBtn');
    const closeModalBtn = document.getElementById('closeModalBtn');

    function openModal() {
        if (quoteModal) quoteModal.classList.add('active');
    }

    function closeModal() {
        if (quoteModal) quoteModal.classList.remove('active');
    }

    if (openQuoteModalBtn) openQuoteModalBtn.addEventListener('click', openModal);
    if (mobileQuoteBtn) mobileQuoteBtn.addEventListener('click', openModal);
    if (heroQuoteBtn) heroQuoteBtn.addEventListener('click', openModal);
    if (calcQuoteBtn) calcQuoteBtn.addEventListener('click', openModal);
    if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);

    if (quoteModal) {
        quoteModal.addEventListener('click', (e) => {
            if (e.target === quoteModal) closeModal();
        });
    }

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

});
