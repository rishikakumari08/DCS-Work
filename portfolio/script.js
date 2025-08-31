
        // Theme Toggle Functionality
        const themeToggle = document.getElementById('themeToggle');
        const body = document.body;
        
        // Check for saved theme preference or default to dark mode
        const currentTheme = localStorage.getItem('theme') || 'dark';
        if (currentTheme === 'light') {
            body.setAttribute('data-theme', 'light');
            themeToggle.textContent = '☀️ Light';
        }

        themeToggle.addEventListener('click', () => {
            const currentTheme = body.getAttribute('data-theme');
            
            if (currentTheme === 'light') {
                body.removeAttribute('data-theme');
                themeToggle.textContent = '🌙 Dark';
                localStorage.setItem('theme', 'dark');
            } else {
                body.setAttribute('data-theme', 'light');
                themeToggle.textContent = '☀️ Light';
                localStorage.setItem('theme', 'light');
            }
        });

        // Mobile Menu Toggle
        const mobileMenu = document.getElementById('mobileMenu');
        const navLinks = document.getElementById('navLinks');

        mobileMenu.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        // Smooth Scrolling for Navigation Links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                    // Close mobile menu if open
                    navLinks.classList.remove('active');
                }
            });
        });

        // Form Validation
        const contactForm = document.getElementById('contactForm');
        const formFields = {
            name: document.getElementById('name'),
            email: document.getElementById('email'),
            subject: document.getElementById('subject'),
            message: document.getElementById('message')
        };

        function validateField(field, value) {
            const fieldName = field.name;
            const errorElement = document.getElementById(fieldName + 'Error');
            const formGroup = field.parentElement;

            // Clear previous errors
            formGroup.classList.remove('error');
            errorElement.textContent = '';

            switch (fieldName) {
                case 'name':
                    if (value.length < 2) {
                        showError(field, 'Name must be at least 2 characters long');
                        return false;
                    }
                    break;
                case 'email':
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(value)) {
                        showError(field, 'Please enter a valid email address');
                        return false;
                    }
                    break;
                case 'subject':
                    if (value.length < 5) {
                        showError(field, 'Subject must be at least 5 characters long');
                        return false;
                    }
                    break;
                case 'message':
                    if (value.length < 10) {
                        showError(field, 'Message must be at least 10 characters long');
                        return false;
                    }
                    break;
            }
            return true;
        }

        function showError(field, message) {
            const errorElement = document.getElementById(field.name + 'Error');
            const formGroup = field.parentElement;
            formGroup.classList.add('error');
            errorElement.textContent = message;
        }

        // Real-time validation
        Object.values(formFields).forEach(field => {
            field.addEventListener('blur', () => {
                validateField(field, field.value.trim());
            });

            field.addEventListener('input', () => {
                if (field.parentElement.classList.contains('error')) {
                    validateField(field, field.value.trim());
                }
            });
        });

        // Form submission
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            let isValid = true;
            Object.values(formFields).forEach(field => {
                if (!validateField(field, field.value.trim())) {
                    isValid = false;
                }
            });

            if (isValid) {
                // Simulate form submission
                const submitBtn = contactForm.querySelector('.submit-btn');
                const originalText = submitBtn.textContent;
                
                submitBtn.textContent = 'Sending...';
                submitBtn.disabled = true;
                
                setTimeout(() => {
                    alert('Thank you for your message! I\'ll get back to you soon.');
                    contactForm.reset();
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                }, 1500);
            }
        });

        // Add scroll animation for sections
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        // Observe all sections for animation
        document.querySelectorAll('section').forEach(section => {
            section.style.opacity = '0';
            section.style.transform = 'translateY(20px)';
            section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(section);
        });
    