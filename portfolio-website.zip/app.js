// Portfolio Website JavaScript

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initNavigation();
    initExperienceToggle();
    initContactForm();
    initScrollAnimations();
    initActiveNavLinks();
});

// Navigation functionality
function initNavigation() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle mobile menu
    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });

    // Close mobile menu when clicking on a nav link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        }
    });

    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Experience section toggle functionality
function initExperienceToggle() {
    // Add click handlers for experience cards
    window.toggleExperience = function(expId) {
        const details = document.getElementById(`${expId}-details`);
        const icon = document.getElementById(`${expId}-icon`);
        
        if (details.classList.contains('expanded')) {
            details.classList.remove('expanded');
            icon.classList.remove('expanded');
            icon.textContent = '+';
        } else {
            details.classList.add('expanded');
            icon.classList.add('expanded');
            icon.textContent = '×';
        }
    };
}

// Contact form functionality
function initContactForm() {
    const form = document.getElementById('contact-form');
    const nameField = document.getElementById('name');
    const emailField = document.getElementById('email');
    const subjectField = document.getElementById('subject');
    const messageField = document.getElementById('message');

    // Form validation rules
    const validationRules = {
        name: {
            required: true,
            minLength: 2,
            pattern: /^[a-zA-Z\s]+$/,
            errorMessages: {
                required: 'Name is required',
                minLength: 'Name must be at least 2 characters long',
                pattern: 'Name can only contain letters and spaces'
            }
        },
        email: {
            required: true,
            pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            errorMessages: {
                required: 'Email is required',
                pattern: 'Please enter a valid email address'
            }
        },
        subject: {
            required: true,
            minLength: 3,
            errorMessages: {
                required: 'Subject is required',
                minLength: 'Subject must be at least 3 characters long'
            }
        },
        message: {
            required: true,
            minLength: 10,
            errorMessages: {
                required: 'Message is required',
                minLength: 'Message must be at least 10 characters long'
            }
        }
    };

    // Validate single field
    function validateField(fieldName, value) {
        const rules = validationRules[fieldName];
        const errors = [];

        if (rules.required && !value.trim()) {
            errors.push(rules.errorMessages.required);
        } else {
            if (rules.minLength && value.trim().length < rules.minLength) {
                errors.push(rules.errorMessages.minLength);
            }
            if (rules.pattern && !rules.pattern.test(value.trim())) {
                errors.push(rules.errorMessages.pattern);
            }
        }

        return errors;
    }

    // Show field error
    function showFieldError(fieldName, errors) {
        const field = document.getElementById(fieldName);
        const errorElement = document.getElementById(`${fieldName}-error`);
        
        if (errors.length > 0) {
            field.classList.add('error');
            errorElement.textContent = errors[0];
            errorElement.classList.add('show');
        } else {
            field.classList.remove('error');
            errorElement.classList.remove('show');
            errorElement.textContent = '';
        }
    }

    // Real-time validation
    [nameField, emailField, subjectField, messageField].forEach(field => {
        field.addEventListener('blur', function() {
            const errors = validateField(this.name, this.value);
            showFieldError(this.name, errors);
        });

        field.addEventListener('input', function() {
            // Clear errors on input if field was previously invalid
            if (this.classList.contains('error')) {
                const errors = validateField(this.name, this.value);
                if (errors.length === 0) {
                    showFieldError(this.name, []);
                }
            }
        });
    });

    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // Validate all fields
        const formData = new FormData(form);
        let isValid = true;

        for (const [fieldName, value] of formData.entries()) {
            const errors = validateField(fieldName, value);
            showFieldError(fieldName, errors);
            if (errors.length > 0) {
                isValid = false;
            }
        }

        if (isValid) {
            // Show success message
            showFormSuccess();
        } else {
            // Focus on first error field
            const firstErrorField = form.querySelector('.error');
            if (firstErrorField) {
                firstErrorField.focus();
            }
        }
    });

    function showFormSuccess() {
        // Create success message
        const successMessage = document.createElement('div');
        successMessage.className = 'status status--success';
        successMessage.style.marginBottom = 'var(--space-16)';
        successMessage.innerHTML = 'Thank you! Your message has been sent successfully. I\'ll get back to you soon.';

        // Insert success message before form
        form.parentNode.insertBefore(successMessage, form);

        // Reset form
        form.reset();

        // Remove success message after 5 seconds
        setTimeout(() => {
            successMessage.remove();
        }, 5000);

        // Scroll to success message
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

// Scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Add fade-in class to elements and observe them
    const animateElements = document.querySelectorAll('.section-title, .about-content > *, .experience-card, .skill-category, .education-card, .contact-content > *');
    
    animateElements.forEach((el, index) => {
        el.classList.add('fade-in');
        el.style.transitionDelay = `${index * 0.1}s`;
        observer.observe(el);
    });
}

// Active navigation links based on scroll position
function initActiveNavLinks() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    function updateActiveNavLink() {
        let currentSection = '';
        const scrollPos = window.scrollY + 100; // Offset for fixed navbar

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    }

    // Throttle scroll event for performance
    let ticking = false;
    
    function throttledUpdateNavLinks() {
        if (!ticking) {
            requestAnimationFrame(() => {
                updateActiveNavLink();
                ticking = false;
            });
            ticking = true;
        }
    }

    window.addEventListener('scroll', throttledUpdateNavLinks);
    
    // Initial call
    updateActiveNavLink();
}

// Smooth scroll to top functionality (if needed)
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
    // Escape key closes mobile menu
    if (e.key === 'Escape') {
        const navMenu = document.getElementById('nav-menu');
        const navToggle = document.getElementById('nav-toggle');
        
        if (navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        }
    }
});

// Download resume functionality (placeholder)
document.addEventListener('DOMContentLoaded', function() {
    const downloadButton = document.querySelector('a[href="#"]:first-of-type');
    if (downloadButton && downloadButton.textContent.trim() === 'Download Resume') {
        downloadButton.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Create a temporary message
            const message = document.createElement('div');
            message.className = 'status status--info';
            message.style.position = 'fixed';
            message.style.top = '100px';
            message.style.left = '50%';
            message.style.transform = 'translateX(-50%)';
            message.style.zIndex = '9999';
            message.innerHTML = 'Resume download would be available here. Please contact me directly for my resume.';
            
            document.body.appendChild(message);
            
            setTimeout(() => {
                message.remove();
            }, 3000);
        });
    }
});

// Performance optimization: Preload images
function preloadImages() {
    const images = [
        'https://user-gen-media-assets.s3.amazonaws.com/gpt4o_images/ad4d4afc-e7f3-4053-90ea-5ef53a4402f9.png',
        'https://user-gen-media-assets.s3.amazonaws.com/gpt4o_images/1fcbe4c2-0811-474e-9954-994256198e0c.png',
        'https://user-gen-media-assets.s3.amazonaws.com/gpt4o_images/066c65e2-6404-46c8-bce3-234c220ce6b2.png'
    ];

    images.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

// Initialize image preloading
document.addEventListener('DOMContentLoaded', preloadImages);

// Add loading state for better UX
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});

// Social media link functionality (placeholder)
document.addEventListener('DOMContentLoaded', function() {
    const socialLinks = document.querySelectorAll('.social-links .btn');
    
    socialLinks.forEach(link => {
        if (link.textContent.trim() === 'LinkedIn' || link.textContent.trim() === 'GitHub') {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                const platform = this.textContent.trim();
                const message = document.createElement('div');
                message.className = 'status status--info';
                message.style.position = 'fixed';
                message.style.top = '100px';
                message.style.left = '50%';
                message.style.transform = 'translateX(-50%)';
                message.style.zIndex = '9999';
                message.innerHTML = `${platform} profile link would be available here. Please contact me directly for my ${platform} profile.`;
                
                document.body.appendChild(message);
                
                setTimeout(() => {
                    message.remove();
                }, 3000);
            });
        }
    });
});