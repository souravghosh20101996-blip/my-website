/**
 * NEXUS STUDIO - MAIN INTERACTIVE LOGIC ENGINE
 * Handcrafted with modular standard JavaScript (ES6+)
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- Initialize Core Features ---
    initThemeSystem();
    initNavbarSystem();
    initTypingAnimation();
    initPortfolioFilters();
    initPlaygroundTabs();
    initBudgetEstimator();
    initGlassmorphismGenerator();
    initContactForm();
    initScrollToTop();
});

/* ==========================================================================
   1. THEME SWITCHING SYSTEM (Dark / Light Theme Persistence)
   ========================================================================== */
function initThemeSystem() {
    const themeToggle = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    
    // Check for saved theme preferences, default to dark
    const savedTheme = localStorage.getItem('theme') || 'dark';
    htmlElement.setAttribute('data-theme', savedTheme);
    
    themeToggle.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });
}

/* ==========================================================================
   2. NAVBAR SYSTEM (Scrolled State, Mobile Toggle, Active Link Tracker)
   ========================================================================== */
function initNavbarSystem() {
    const navbar = document.getElementById('navbar');
    const hamburgerMenu = document.getElementById('hamburger-menu');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('header, section');

    // SCROLL STATE
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // ACTIVE LINK TRACKER BASED ON SCROLL POSITION
        let currentSection = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            if (window.scrollY >= sectionTop) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    });

    // MOBILE MENU TOGGLE
    hamburgerMenu.addEventListener('click', () => {
        hamburgerMenu.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // CLOSE MENU ON NAV LINK CLICK
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburgerMenu.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

/* ==========================================================================
   3. HERO SECTION TYPING ANIMATION EFFECT
   ========================================================================== */
function initTypingAnimation() {
    const element = document.getElementById('typing-text');
    if (!element) return;

    const phrases = [
        "Photoshop Masterworks",
        "Illustrator Vector Designs",
        "Canva Social Creatives",
        "Cinematic Video Edits"
    ];
    
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        const currentPhrase = phrases[phraseIndex];
        
        if (isDeleting) {
            element.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Faster deleting speed
        } else {
            element.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100; // Normal typing speed
        }

        if (!isDeleting && charIndex === currentPhrase.length) {
            // Full phrase is typed, wait before starting delete
            isDeleting = true;
            typingSpeed = 1800; // Pause at end of phrase
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            // Move to next phrase index
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typingSpeed = 400; // Pause before typing next phrase
        }

        setTimeout(type, typingSpeed);
    }

    // Start typing cycle
    setTimeout(type, 1000);
}

/* ==========================================================================
   4. PORTFOLIO GRID FILTER
   ========================================================================== */
function initPortfolioFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Toggle active state in buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            portfolioItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');
                
                if (filterValue === 'all' || itemCategory === filterValue) {
                    item.style.display = 'flex';
                    // Trigger reflow to restart CSS transitions
                    void item.offsetWidth;
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.9)';
                    // Use timeout to delay display: none until opacity fade finishes
                    setTimeout(() => {
                        if (item.style.opacity === '0') {
                            item.style.display = 'none';
                        }
                    }, 300);
                }
            });
        });
    });
}

/* ==========================================================================
   5. PLAYGROUND TAB SWAPPER
   ========================================================================== */
function initPlaygroundTabs() {
    const tabEstimator = document.getElementById('btn-tab-estimator');
    const tabGenerator = document.getElementById('btn-tab-generator');
    const panelEstimator = document.getElementById('panel-estimator');
    const panelGenerator = document.getElementById('panel-generator');

    tabEstimator.addEventListener('click', () => {
        tabEstimator.classList.add('active');
        tabGenerator.classList.remove('active');
        panelEstimator.classList.add('active');
        panelGenerator.classList.remove('active');
    });

    tabGenerator.addEventListener('click', () => {
        tabGenerator.classList.add('active');
        tabEstimator.classList.remove('active');
        panelGenerator.classList.add('active');
        panelEstimator.classList.remove('active');
    });
}

/* ==========================================================================
   6. PLAYGROUND WIDGET 1: PROJECT BUDGET & TIMELINE ESTIMATOR
   ========================================================================== */
function initBudgetEstimator() {
    const projectTypeSelect = document.getElementById('project-type');
    const complexitySlider = document.getElementById('project-complexity');
    const complexityBadge = document.getElementById('complexity-badge');
    const checkboxes = document.querySelectorAll('.feature-checkbox');
    
    // Receipt Output Elements
    const basePriceEl = document.getElementById('receipt-base-price');
    const multPriceEl = document.getElementById('receipt-mult-val');
    const addonsPriceEl = document.getElementById('receipt-addons-price');
    const totalPriceEl = document.getElementById('receipt-total-price');
    const daysEl = document.getElementById('receipt-days');
    
    const quoteCta = document.getElementById('quote-cta');
    const contactInterestSelect = document.getElementById('contact-interest');

    function calculateEstimate() {
        const selectedOption = projectTypeSelect.options[projectTypeSelect.selectedIndex];
        const baseCost = parseInt(selectedOption.getAttribute('data-base'));
        const baseDays = parseInt(selectedOption.getAttribute('data-days'));
        
        // Multiplier from complexity slider
        const complexityVal = parseInt(complexitySlider.value);
        let multiplier = 1.0;
        let complexityName = "Standard (1.0x)";
        
        if (complexityVal === 2) {
            multiplier = 1.3;
            complexityName = "Highly Rich (1.3x)";
        } else if (complexityVal === 3) {
            multiplier = 1.8;
            complexityName = "Cinematic/Elite (1.8x)";
        }
        
        complexityBadge.textContent = complexityName;
        
        // Calculate Addons
        let addonCostTotal = 0;
        let addonDaysTotal = 0;
        
        checkboxes.forEach(checkbox => {
            if (checkbox.checked) {
                addonCostTotal += parseInt(checkbox.getAttribute('data-cost'));
                addonDaysTotal += parseInt(checkbox.getAttribute('data-days'));
            }
        });
        
        // Final math
        const developmentTotal = baseCost * multiplier;
        const finalPrice = developmentTotal + addonCostTotal;
        const finalDays = baseDays + addonDaysTotal;
        
        // Update Receipt Card DOM
        basePriceEl.textContent = `$${baseCost.toLocaleString()}`;
        multPriceEl.textContent = `${multiplier}x`;
        addonsPriceEl.textContent = `$${addonCostTotal.toLocaleString()}`;
        totalPriceEl.textContent = `$${finalPrice.toLocaleString()}`;
        daysEl.textContent = `~${finalDays} working days`;
    }

    // Attach Action Events
    projectTypeSelect.addEventListener('change', calculateEstimate);
    complexitySlider.addEventListener('input', calculateEstimate);
    checkboxes.forEach(chk => chk.addEventListener('change', calculateEstimate));

    // Connect Quote to Contact Form Category
    quoteCta.addEventListener('click', (e) => {
        const typeMapping = {
            'brand': 'brand',
            'uiux': 'uiux',
            'poster': 'poster',
            'video': 'video'
        };
        const selectedValue = projectTypeSelect.value;
        if (typeMapping[selectedValue]) {
            contactInterestSelect.value = typeMapping[selectedValue];
        }
    });

    // Run first baseline estimate calculation
    calculateEstimate();
}

/* ==========================================================================
   7. PLAYGROUND WIDGET 2: GLASSMORPHISM CSS BUILDER
   ========================================================================== */
function initGlassmorphismGenerator() {
    const opacitySlider = document.getElementById('glass-opacity');
    const blurSlider = document.getElementById('glass-blur');
    const borderSlider = document.getElementById('glass-border');
    const radiusSlider = document.getElementById('glass-radius');
    const shadowSlider = document.getElementById('glass-shadow');

    // Val labels
    const valOpacity = document.getElementById('val-opacity');
    const valBlur = document.getElementById('val-blur');
    const valBorder = document.getElementById('val-border');
    const valRadius = document.getElementById('val-radius');
    const valShadow = document.getElementById('val-shadow');

    // Target elements
    const previewCard = document.getElementById('preview-card');
    const codeBlock = document.getElementById('code-block');
    const copyButton = document.getElementById('btn-copy-css');

    function updateGlassmorphicStyles() {
        const opacity = parseFloat(opacitySlider.value).toFixed(2);
        const blur = parseInt(blurSlider.value);
        const border = parseFloat(borderSlider.value).toFixed(2);
        const radius = parseInt(radiusSlider.value);
        const shadow = parseFloat(shadowSlider.value).toFixed(2);

        // Update Labels
        valOpacity.textContent = opacity;
        valBlur.textContent = `${blur}px`;
        valBorder.textContent = border;
        valRadius.textContent = `${radius}px`;
        valShadow.textContent = shadow;

        // Apply visual properties to preview element
        previewCard.style.background = `rgba(255, 255, 255, ${opacity})`;
        previewCard.style.backdropFilter = `blur(${blur}px)`;
        previewCard.style.webkitBackdropFilter = `blur(${blur}px)`;
        previewCard.style.border = `1px solid rgba(255, 255, 255, ${border})`;
        previewCard.style.borderRadius = `${radius}px`;
        previewCard.style.boxShadow = `0 8px 32px 0 rgba(0, 0, 0, ${shadow})`;

        // Build Code String
        const cssCode = `background: rgba(255, 255, 255, ${opacity});
backdrop-filter: blur(${blur}px);
-webkit-backdrop-filter: blur(${blur}px);
border: 1px solid rgba(255, 255, 255, ${border});
border-radius: ${radius}px;
box-shadow: 0 8px 32px 0 rgba(0, 0, 0, ${shadow});`;

        codeBlock.textContent = cssCode;
    }

    // Attach Action Events
    opacitySlider.addEventListener('input', updateGlassmorphicStyles);
    blurSlider.addEventListener('input', updateGlassmorphicStyles);
    borderSlider.addEventListener('input', updateGlassmorphicStyles);
    radiusSlider.addEventListener('input', updateGlassmorphicStyles);
    shadowSlider.addEventListener('input', updateGlassmorphicStyles);

    // Clipboard Copy Action
    copyButton.addEventListener('click', () => {
        const textToCopy = codeBlock.textContent;
        navigator.clipboard.writeText(textToCopy).then(() => {
            // Temporary visual feedback
            const originalHTML = copyButton.innerHTML;
            copyButton.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg> Copied!`;
            copyButton.style.borderColor = '#22c55e';
            copyButton.style.color = '#22c55e';
            
            setTimeout(() => {
                copyButton.innerHTML = originalHTML;
                copyButton.style.borderColor = '';
                copyButton.style.color = '';
            }, 2000);
        }).catch(err => {
            console.error('Copy to clipboard failed: ', err);
        });
    });

    // Run first initialization
    updateGlassmorphicStyles();
}

/* ==========================================================================
   8. DYNAMIC CONTACT FORM (Validations & Simulated Transmission Trigger)
   ========================================================================== */
function initContactForm() {
    const form = document.getElementById('contact-form');
    const successOverlay = document.getElementById('form-success');
    const successCloseBtn = document.getElementById('btn-success-close');
    const teaserBookBtn = document.getElementById('btn-teaser-book');

    const fields = [
        { id: 'contact-name', errorId: 'name-error', check: val => val.trim().length > 0 },
        { id: 'contact-email', errorId: 'email-error', check: val => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val) },
        { id: 'contact-message', errorId: 'message-error', check: val => val.trim().length > 4 }
    ];

    // Real-Time Input Typings Feedback (Clear Error as they type)
    fields.forEach(field => {
        const inputEl = document.getElementById(field.id);
        if (!inputEl) return;
        
        inputEl.addEventListener('input', () => {
            const parent = inputEl.parentElement;
            if (field.check(inputEl.value)) {
                parent.classList.remove('error');
            }
        });
    });

    // Submission Event validation
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let isFormValid = true;

        fields.forEach(field => {
            const inputEl = document.getElementById(field.id);
            const parent = inputEl.parentElement;
            const isValid = field.check(inputEl.value);

            if (!isValid) {
                parent.classList.add('error');
                isFormValid = false;
            } else {
                parent.classList.remove('error');
            }
        });

        if (isFormValid) {
            // Show custom dynamic success screen overlay
            successOverlay.classList.add('active');
            form.reset();
        }
    });

    // Close Success overlay
    successCloseBtn.addEventListener('click', () => {
        successOverlay.classList.remove('active');
    });

    // Direct Booking action simulator
    teaserBookBtn.addEventListener('click', () => {
        alert("Redirecting to Nexus booking schedule interface... [Simulated Link]");
    });
}

/* ==========================================================================
   9. SCROLL TO TOP UTILITY
   ========================================================================== */
function initScrollToTop() {
    const backToTopBtn = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('active');
        } else {
            backToTopBtn.classList.remove('active');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}
