/* ==========================================================================
   ET PERFICIENT LTD - INTERACTIVE JAVASCRIPT (MULTI-PAGE & MOBILE READY)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ----------------------------------------------------------------------
    // 1. Theme Toggle (Dark / Light Mode across all pages)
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
    // 2. Mobile Navigation Drawer & Backdrop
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

    // ----------------------------------------------------------------------
    // 3. Active Nav Link Detection for Multi-page
    // ----------------------------------------------------------------------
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
    // 4. Scope of Services Filtering Tabs
    // ----------------------------------------------------------------------
    const tabBtns = document.querySelectorAll('.tab-btn');
    const serviceCards = document.querySelectorAll('.service-card');

    if (tabBtns.length > 0) {
        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                tabBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filter = btn.getAttribute('data-filter');

                serviceCards.forEach(card => {
                    if (filter === 'all' || card.getAttribute('data-category') === filter) {
                        card.style.display = 'flex';
                        card.style.animation = 'fadeIn 0.4s ease forwards';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }

    // ----------------------------------------------------------------------
    // 5. Outsourcing ROI Savings Calculator
    // ----------------------------------------------------------------------
    const staffCountInput = document.getElementById('staffCount');
    const staffValSpan = document.getElementById('staffVal');
    const avgSalaryInput = document.getElementById('avgSalary');

    const inHouseTotalEl = document.getElementById('inHouseTotal');
    const etPerficientTotalEl = document.getElementById('etPerficientTotal');
    const netSavingsEl = document.getElementById('netSavings');
    const savingsBarEl = document.getElementById('savingsBar');
    const savingsPctEl = document.getElementById('savingsPct');

    if (staffCountInput && avgSalaryInput) {
        function calculateROI() {
            const staffCount = parseInt(staffCountInput.value) || 1;
            const avgMonthlySalary = parseFloat(avgSalaryInput.value) || 450000;

            if (staffValSpan) staffValSpan.textContent = staffCount;

            const annualBaseSalary = staffCount * avgMonthlySalary * 12;
            const inHouseAnnualTotal = annualBaseSalary * 1.35; // 35% statutory & benefits overheads

            const baseRetainerMonthly = 350000;
            const etPerficientMonthly = baseRetainerMonthly + ((staffCount - 1) * 150000);
            const etPerficientAnnualTotal = etPerficientMonthly * 12;

            const netAnnualSavings = inHouseAnnualTotal - etPerficientAnnualTotal;
            const savingsPercentage = Math.round((netAnnualSavings / inHouseAnnualTotal) * 100);

            if (inHouseTotalEl) inHouseTotalEl.textContent = formatCurrency(inHouseAnnualTotal) + ' RWF';
            if (etPerficientTotalEl) etPerficientTotalEl.textContent = formatCurrency(etPerficientAnnualTotal) + ' RWF';
            if (netSavingsEl) netSavingsEl.textContent = formatCurrency(netAnnualSavings) + ' RWF';

            if (savingsBarEl) savingsBarEl.style.width = `${Math.min(savingsPercentage, 100)}%`;
            if (savingsPctEl) savingsPctEl.textContent = `Save up to ~${savingsPercentage}% annually with ET Perficient`;
        }

        function formatCurrency(amount) {
            return Math.round(amount).toLocaleString('en-US');
        }

        staffCountInput.addEventListener('input', calculateROI);
        avgSalaryInput.addEventListener('input', calculateROI);
        calculateROI();
    }

    // ----------------------------------------------------------------------
    // 6. Modal Dialog & Quote Handling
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
    // 7. Form Submission & Toast Notifications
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
