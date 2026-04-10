/**
 * Evergreen Academy - Main JavaScript
 * Handles interactivity, animations, and form validation.
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Sticky Header & Color Change on Scroll
    const header = document.querySelector('.main-header');
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. Mobile Menu Toggle (Uiverse checkbox)
    const menuCheckbox = document.getElementById('menu-icon');
    const toggleMenuState = (open) => {
        if (open) {
            navLinks.classList.add('active');
            header.classList.add('scrolled');
            document.body.classList.add('menu-open');
        } else {
            navLinks.classList.remove('active');
            if (window.scrollY <= 50) header.classList.remove('scrolled');
            document.body.classList.remove('menu-open');
        }
    };
    if (menuCheckbox) {
        menuCheckbox.addEventListener('change', (e) => {
            toggleMenuState(e.target.checked);
        });
    } else {
        mobileMenu.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            navLinks.classList.toggle('active');
            if (mobileMenu.classList.contains('active')) {
                header.classList.add('scrolled');
                document.body.classList.add('menu-open');
            } else if (window.scrollY <= 50) {
                header.classList.remove('scrolled');
                document.body.classList.remove('menu-open');
            }
        });
    }

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            if (menuCheckbox) {
                menuCheckbox.checked = false;
                toggleMenuState(false);
            } else {
                mobileMenu.classList.remove('active');
                navLinks.classList.remove('active');
                document.body.classList.remove('menu-open');
            }
        });
    });

    const dropdown = document.querySelector('.has-dropdown');
    const dropdownToggle = dropdown ? dropdown.querySelector('a') : null;
    function setupDropdown() {
        if (!dropdown || !dropdownToggle) return;
        const isMobile = window.matchMedia('(max-width: 768px)').matches;
        dropdown.classList.remove('open');
        dropdownToggle.onclick = null;
        if (isMobile) {
            dropdownToggle.onclick = (e) => {
                e.preventDefault();
                dropdown.classList.toggle('open');
            };
            document.addEventListener('click', (e) => {
                if (!dropdown.contains(e.target) && dropdown.classList.contains('open')) {
                    dropdown.classList.remove('open');
                }
            });
        }
    }
    setupDropdown();
    window.addEventListener('resize', setupDropdown);

    // 3. Hero Slider Logic
    const slides = document.querySelectorAll('.slide');
    const dotsContainer = document.querySelector('.slider-dots');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    let currentSlide = 0;
    let slideInterval;

    // Create Dots
    slides.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll('.dot');

    function updateDots() {
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentSlide);
        });
    }

    function goToSlide(n) {
        slides[currentSlide].classList.remove('active');
        currentSlide = (n + slides.length) % slides.length;
        slides[currentSlide].classList.add('active');
        updateDots();
        resetTimer();
    }

    function nextSlide() {
        goToSlide(currentSlide + 1);
    }

    function prevSlide() {
        goToSlide(currentSlide - 1);
    }

    function startTimer() {
        slideInterval = setInterval(nextSlide, 5000); // 5 seconds
    }

    function resetTimer() {
        clearInterval(slideInterval);
        startTimer();
    }

    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);

    // Initial Start
    startTimer();

    // 4. Reveal Animations on Scroll (Intersection Observer)
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Once it's revealed, we don't need to observe it anymore
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1, // Reveal when 10% of element is visible
        rootMargin: '0px 0px -50px 0px' // Slightly offset the trigger point
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // 5. Contact Form Validation
    const contactForm = document.getElementById('contact-form');
    const formSuccess = document.getElementById('form-success');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            let isValid = true;
            const inputs = contactForm.querySelectorAll('input[required], textarea[required]');
            
            inputs.forEach(input => {
                const formGroup = input.parentElement;
                
                // Reset error
                formGroup.classList.remove('error');
                
                // Basic checks
                if (!input.value.trim()) {
                    formGroup.classList.add('error');
                    isValid = false;
                } else if (input.type === 'email') {
                    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailPattern.test(input.value)) {
                        formGroup.classList.add('error');
                        isValid = false;
                    }
                }
            });

            if (isValid) {
                // Mock form submission
                const submitBtn = document.getElementById('submit-btn');
                const originalText = submitBtn.textContent;
                
                submitBtn.disabled = true;
                submitBtn.textContent = 'Sending...';
                
                // Simulate network delay
                setTimeout(() => {
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                    formSuccess.style.display = 'block';
                    contactForm.reset();
                    
                    // Hide success message after 5 seconds
                    setTimeout(() => {
                        formSuccess.style.display = 'none';
                    }, 5000);
                }, 1500);
            }
        });
    }

    // 6. Smooth Scroll for Nav Links (Enhanced)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = header.offsetHeight || 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});
