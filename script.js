/* ============================================
   NovaMind AI — Landing Page Scripts
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    // Mobile navigation toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');

    mobileToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        mobileToggle.classList.toggle('active');
    });

    // Close mobile nav when a link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            mobileToggle.classList.remove('active');
        });
    });

    // Waitlist form handling
    const form = document.getElementById('waitlist-form');
    const successMessage = document.getElementById('success-message');
    const counterEl = document.getElementById('waitlist-counter');

    // Load waitlist from localStorage
    let waitlist = JSON.parse(localStorage.getItem('novamind_waitlist') || '[]');
    let baseCount = 847;
    updateCounter();

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const companySize = document.getElementById('company-size').value;

        if (!name || !email) return;

        // Check for duplicate email
        if (waitlist.some(entry => entry.email === email)) {
            showSuccess();
            return;
        }

        // Show loading state
        const btnText = form.querySelector('.btn-text');
        const btnLoading = form.querySelector('.btn-loading');
        const submitBtn = form.querySelector('button[type="submit"]');
        btnText.hidden = true;
        btnLoading.hidden = false;
        submitBtn.disabled = true;

        // Simulate a brief network delay for UX
        setTimeout(() => {
            // Save to localStorage
            const entry = {
                name,
                email,
                companySize: companySize || 'Not specified',
                timestamp: new Date().toISOString()
            };

            waitlist.push(entry);
            localStorage.setItem('novamind_waitlist', JSON.stringify(waitlist));

            updateCounter();
            showSuccess();

            // Reset loading state
            btnText.hidden = false;
            btnLoading.hidden = true;
            submitBtn.disabled = false;
        }, 1200);
    });

    function showSuccess() {
        form.hidden = true;
        successMessage.hidden = false;
    }

    function updateCounter() {
        counterEl.textContent = (baseCount + waitlist.length).toLocaleString();
    }

    // Scroll-based animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.feature-card, .step, .pricing-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(el);
    });

    // Add the animate-in class styles
    const style = document.createElement('style');
    style.textContent = '.animate-in { opacity: 1 !important; transform: translateY(0) !important; }';
    document.head.appendChild(style);

    // Stagger animation for grid items
    document.querySelectorAll('.features-grid, .pricing-grid, .steps').forEach(grid => {
        const gridObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const children = entry.target.children;
                    Array.from(children).forEach((child, i) => {
                        setTimeout(() => {
                            child.classList.add('animate-in');
                        }, i * 100);
                    });
                    gridObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        gridObserver.observe(grid);
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
});
