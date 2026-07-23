/* ==========================================================================
   ET PERFICIENT LTD - INTERACTIVE JAVASCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ----------------------------------------------------------------------
    // 1. Theme Toggle (Dark / Light Mode)
    // ----------------------------------------------------------------------
    const themeToggleBtn = document.getElementById('themeToggle');
    const htmlEl = document.documentElement;

    // Load saved theme or default to dark
    const savedTheme = localStorage.getItem('et_theme') || 'dark';
    htmlEl.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlEl.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlEl.setAttribute('data-theme', newTheme);
        localStorage.setItem('et_theme', newTheme);
        updateThemeIcon(newTheme);
    });

    function updateThemeIcon(theme) {
        const icon = themeToggleBtn.querySelector('i');
        if (theme === 'dark') {
            icon.className = 'fa-solid fa-sun';
            themeToggleBtn.title = 'Switch to Light Mode';
        } else {
            icon.className = 'fa-solid fa-moon';
            themeToggleBtn.title = 'Switch to Dark Mode';
        }
    }

    // ----------------------------------------------------------------------
    // 2. Mobile Navigation Toggle
    // ----------------------------------------------------------------------
    const mobileToggleBtn = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');

    mobileToggleBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = mobileToggleBtn.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.className = 'fa-solid fa-xmark';
        } else {
            icon.className = 'fa-solid fa-bars';
        }
    });

    // Close menu when clicking nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            mobileToggleBtn.querySelector('i').className = 'fa-solid fa-bars';
        });
    });

    // Active nav link highlight on scroll
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset;
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 120;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-menu a[href*="${sectionId}"]`);

            if (navLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLink.classList.add('active');
                } else {
                    navLink.classList.remove('active');
                }
            }
        });

        // Navbar shadow on scroll
        const navbar = document.getElementById('navbar');
        if (scrollY > 50) {
            navbar.style.boxShadow = '0 10px 30px rgba(0,0,0,0.3)';
        } else {
            navbar.style.boxShadow = 'none';
        }
    });

    // ----------------------------------------------------------------------
    // 3. Scope of Services Filtering Tabs
    // ----------------------------------------------------------------------
    const tabBtns = document.querySelectorAll('.tab-btn');
    const serviceCards = document.querySelectorAll('.service-card');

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

    // ----------------------------------------------------------------------
    // 4. Outsourcing ROI Savings Calculator
    // ----------------------------------------------------------------------
    const staffCountInput = document.getElementById('staffCount');
    const staffValSpan = document.getElementById('staffVal');
    const avgSalaryInput = document.getElementById('avgSalary');

    const inHouseTotalEl = document.getElementById('inHouseTotal');
    const etPerficientTotalEl = document.getElementById('etPerficientTotal');
    const netSavingsEl = document.getElementById('netSavings');
    const savingsBarEl = document.getElementById('savingsBar');
    const savingsPctEl = document.getElementById('savingsPct');

    function calculateROI() {
        const staffCount = parseInt(staffCountInput.value) || 1;
        const avgMonthlySalary = parseFloat(avgSalaryInput.value) || 450000;

        staffValSpan.textContent = staffCount;

        // In-House Cost Calculation:
        // Annual Gross Salary = staffCount * avgMonthlySalary * 12
        // Statutory & Fringe Benefits Overhead (PAYE tax, RSSB, health, leave, recruitment) ≈ 35% extra
        const annualBaseSalary = staffCount * avgMonthlySalary * 12;
        const inHouseAnnualTotal = annualBaseSalary * 1.35;

        // ET Perficient Retainer Fee Model (approx ~40% to 50% of total in-house costs)
        // Base retainer + tier based on staff count
        const baseRetainerMonthly = 350000;
        const etPerficientMonthly = baseRetainerMonthly + ((staffCount - 1) * 150000);
        const etPerficientAnnualTotal = etPerficientMonthly * 12;

        const netAnnualSavings = inHouseAnnualTotal - etPerficientAnnualTotal;
        const savingsPercentage = Math.round((netAnnualSavings / inHouseAnnualTotal) * 100);

        // Format RWF currency
        inHouseTotalEl.textContent = formatCurrency(inHouseAnnualTotal) + ' RWF';
        etPerficientTotalEl.textContent = formatCurrency(etPerficientAnnualTotal) + ' RWF';
        netSavingsEl.textContent = formatCurrency(netAnnualSavings) + ' RWF';

        savingsBarEl.style.width = `${Math.min(savingsPercentage, 100)}%`;
        savingsPctEl.textContent = `Save up to ~${savingsPercentage}% annually with ET Perficient`;
    }

    function formatCurrency(amount) {
        return Math.round(amount).toLocaleString('en-US');
    }

    staffCountInput.addEventListener('input', calculateROI);
    avgSalaryInput.addEventListener('input', calculateROI);

    // Initial calculation run
    calculateROI();

    // ----------------------------------------------------------------------
    // 5. Modal Dialog & Quote Handling
    // ----------------------------------------------------------------------
    const quoteModal = document.getElementById('quoteModal');
    const openQuoteModalBtn = document.getElementById('openQuoteModalBtn');
    const heroQuoteBtn = document.getElementById('heroQuoteBtn');
    const calcQuoteBtn = document.getElementById('calcQuoteBtn');
    const closeModalBtn = document.getElementById('closeModalBtn');

    function openModal() {
        quoteModal.classList.add('active');
    }

    function closeModal() {
        quoteModal.classList.remove('active');
    }

    if (openQuoteModalBtn) openQuoteModalBtn.addEventListener('click', openModal);
    if (heroQuoteBtn) heroQuoteBtn.addEventListener('click', openModal);
    if (calcQuoteBtn) calcQuoteBtn.addEventListener('click', openModal);
    if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);

    quoteModal.addEventListener('click', (e) => {
        if (e.target === quoteModal) closeModal();
    });

    // ----------------------------------------------------------------------
    // 6. Form Submission & Toast Notifications
    // ----------------------------------------------------------------------
    const toast = document.getElementById('toastNotification');
    const toastMsg = document.getElementById('toastMessage');

    function showToast(message) {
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
            const name = document.getElementById('formName').value;
            showToast(`Thank you, ${name}! Your consultation request has been received. Our team will contact you shortly.`);
            contactForm.reset();
        });
    }

    const modalForm = document.getElementById('modalForm');
    if (modalForm) {
        modalForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('modalName').value;
            closeModal();
            showToast(`Thank you, ${name}! Your inquiry has been submitted to ET Perficient Ltd.`);
            modalForm.reset();
        });
    }

});

// Keyframe Animation for Tabs
const style = document.createElement('style');
style.innerHTML = `
@keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
}
`;
document.head.appendChild(style);
