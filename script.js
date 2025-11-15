// ============================================
// DOM Elements
// ============================================
const themeToggle = document.getElementById('themeToggle');
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navLinks = document.querySelector('.nav-links');
const typingText = document.getElementById('typingText');
const contactForm = document.getElementById('contactForm');
const projectModal = document.getElementById('projectModal');
const modalBody = document.getElementById('modalBody');
const modalClose = document.querySelector('.modal-close');

// ============================================
// Theme Toggle (Dark Mode)
// ============================================
const savedTheme = localStorage.getItem('theme') || 'light';
document.body.classList.toggle('dark-mode', savedTheme === 'dark');
updateThemeIcon();

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    updateThemeIcon();
});

function updateThemeIcon() {
    const icon = themeToggle.querySelector('.theme-icon');
    icon.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
}

// ============================================
// Mobile Menu Toggle
// ============================================
mobileMenuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    mobileMenuToggle.classList.toggle('active');
    document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileMenuToggle.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// ============================================
// Typing Animation
// ============================================
const typingPhrases = [
    'Innovative Solutions',
    'Digital Excellence',
    'Creative Technology',
    'Business Growth'
];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeText() {
    const currentPhrase = typingPhrases[phraseIndex];
    
    if (isDeleting) {
        typingText.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingText.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
    }
    
    let typeSpeed = isDeleting ? 50 : 100;
    
    if (!isDeleting && charIndex === currentPhrase.length) {
        typeSpeed = 2000; // Pause at end
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % typingPhrases.length;
        typeSpeed = 500;
    }
    
    setTimeout(typeText, typeSpeed);
}

// Start typing animation
if (typingText) {
    typeText();
}

// ============================================
// Smooth Scrolling with Active Link Highlighting
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const navHeight = document.querySelector('.nav').offsetHeight;
            const targetPosition = target.offsetTop - navHeight;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Update active nav link on scroll
const sections = document.querySelectorAll('section[id]');
const navLinksAll = document.querySelectorAll('.nav-link');

function updateActiveNavLink() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinksAll.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', updateActiveNavLink);

// ============================================
// Navbar Background on Scroll
// ============================================
window.addEventListener('scroll', function() {
    const nav = document.querySelector('.nav');
    if (window.scrollY > 50) {
        nav.style.backgroundColor = document.body.classList.contains('dark-mode') 
            ? 'rgba(18, 18, 18, 0.98)' 
            : 'rgba(255, 255, 255, 0.98)';
        nav.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
    } else {
        nav.style.backgroundColor = document.body.classList.contains('dark-mode')
            ? 'rgba(18, 18, 18, 0.95)'
            : 'rgba(255, 255, 255, 0.95)';
        nav.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// ============================================
// Counter Animation
// ============================================
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;
    
    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    };
    
    updateCounter();
}

// Intersection Observer for counters
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            entry.target.classList.add('counted');
            animateCounter(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.counter, .stat-number').forEach(counter => {
    counterObserver.observe(counter);
});

// ============================================
// Service Tabs
// ============================================
const tabButtons = document.querySelectorAll('.tab-btn');
const serviceCards = document.querySelectorAll('.service-card');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        tabButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        const filter = button.getAttribute('data-tab');
        
        serviceCards.forEach(card => {
            if (filter === 'all' || card.getAttribute('data-category') === filter) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 10);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    });
});

// ============================================
// Service Card Expand/Collapse
// ============================================
document.querySelectorAll('.service-expand').forEach(button => {
    button.addEventListener('click', (e) => {
        e.stopPropagation();
        const card = button.closest('.service-card');
        const details = card.querySelector('.service-details');
        
        card.classList.toggle('expanded');
        button.querySelector('span').textContent = card.classList.contains('expanded') ? '←' : '→';
    });
});

// ============================================
// Project Filters
// ============================================
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        const filter = button.getAttribute('data-filter');
        
        projectCards.forEach((card, index) => {
            const category = card.getAttribute('data-category');
            
            if (filter === 'all' || category === filter) {
                setTimeout(() => {
                    card.style.display = 'block';
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                }, index * 50);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    });
});

// ============================================
// Project Modal
// ============================================
const projectData = {
    1: {
        title: 'E-Commerce Platform',
        description: 'A comprehensive e-commerce solution built with modern technologies. Features include real-time inventory management, secure payment processing, and advanced analytics dashboard.',
        tech: ['React', 'Node.js', 'MongoDB', 'Stripe API'],
        image: 'Project 1'
    },
    2: {
        title: 'Mobile Banking App',
        description: 'A secure mobile banking application with biometric authentication, real-time transaction processing, and intuitive user interface. Built with React Native for cross-platform compatibility.',
        tech: ['React Native', 'Firebase', 'Biometric Auth'],
        image: 'Project 2'
    },
    3: {
        title: 'Corporate Website',
        description: 'A modern, multilingual corporate website with CMS integration. Features include dynamic content management, SEO optimization, and responsive design across all devices.',
        tech: ['WordPress', 'PHP', 'MySQL', 'Custom CMS'],
        image: 'Project 3'
    },
    4: {
        title: 'Brand Identity',
        description: 'Complete brand identity redesign including logo creation, color palette development, typography selection, and comprehensive brand guidelines documentation.',
        tech: ['Adobe Creative Suite', 'Brand Strategy'],
        image: 'Project 4'
    },
    5: {
        title: 'Cloud Migration',
        description: 'Seamless migration of enterprise systems to AWS cloud infrastructure. Included data migration, security implementation, and performance optimization.',
        tech: ['AWS', 'Docker', 'Kubernetes', 'CI/CD'],
        image: 'Project 5'
    },
    6: {
        title: 'Fitness App',
        description: 'Comprehensive fitness tracking application with social features, workout plans, nutrition tracking, and progress analytics. Available on iOS and Android.',
        tech: ['Flutter', 'Firebase', 'Health APIs'],
        image: 'Project 6'
    }
};

document.querySelectorAll('.project-view-btn').forEach(button => {
    button.addEventListener('click', (e) => {
        e.stopPropagation();
        const projectId = button.getAttribute('data-project');
        const project = projectData[projectId];
        
        if (project) {
            modalBody.innerHTML = `
                <div class="modal-image">${project.image}</div>
                <h2>${project.title}</h2>
                <p class="modal-description">${project.description}</p>
                <div class="modal-tech">
                    <h3>Technologies Used:</h3>
                    <div class="tech-tags">
                        ${project.tech.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                    </div>
                </div>
            `;
            projectModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    });
});

// Close modal
modalClose.addEventListener('click', () => {
    projectModal.classList.remove('active');
    document.body.style.overflow = '';
});

projectModal.addEventListener('click', (e) => {
    if (e.target === projectModal) {
        projectModal.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && projectModal.classList.contains('active')) {
        projectModal.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// ============================================
// Testimonials Slider
// ============================================
const testimonialCards = document.querySelectorAll('.testimonial-card');
const testimonialDots = document.querySelectorAll('.dot');
let currentTestimonial = 0;

function showTestimonial(index) {
    testimonialCards.forEach((card, i) => {
        card.classList.toggle('active', i === index);
    });
    
    testimonialDots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
}

testimonialDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        currentTestimonial = index;
        showTestimonial(currentTestimonial);
    });
});

// Auto-rotate testimonials
setInterval(() => {
    currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
    showTestimonial(currentTestimonial);
}, 5000);

// ============================================
// Form Validation and Submission
// ============================================
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showError(input, message) {
    const formGroup = input.closest('.form-group');
    const errorMessage = formGroup.querySelector('.error-message');
    errorMessage.textContent = message;
    input.style.borderColor = '#e74c3c';
    formGroup.classList.add('error');
}

function clearError(input) {
    const formGroup = input.closest('.form-group');
    const errorMessage = formGroup.querySelector('.error-message');
    errorMessage.textContent = '';
    input.style.borderColor = '';
    formGroup.classList.remove('error');
}

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const subject = document.getElementById('subject');
    const message = document.getElementById('message');
    
    let isValid = true;
    
    // Clear previous errors
    [name, email, subject, message].forEach(input => clearError(input));
    
    // Validate name
    if (name.value.trim().length < 2) {
        showError(name, 'Name must be at least 2 characters');
        isValid = false;
    }
    
    // Validate email
    if (!validateEmail(email.value)) {
        showError(email, 'Please enter a valid email address');
        isValid = false;
    }
    
    // Validate subject
    if (subject.value.trim().length < 3) {
        showError(subject, 'Subject must be at least 3 characters');
        isValid = false;
    }
    
    // Validate message
    if (message.value.trim().length < 10) {
        showError(message, 'Message must be at least 10 characters');
        isValid = false;
    }
    
    if (isValid) {
        // Show loading state
        const submitButton = contactForm.querySelector('.submit-button');
        const btnText = submitButton.querySelector('.btn-text');
        const btnLoader = submitButton.querySelector('.btn-loader');
        
        submitButton.disabled = true;
        btnText.textContent = 'Sending...';
        btnLoader.style.display = 'block';
        
        // Simulate form submission
        setTimeout(() => {
            submitButton.disabled = false;
            btnText.textContent = 'Send Message';
            btnLoader.style.display = 'none';
            
            // Show success message
            const formSuccess = document.getElementById('formSuccess');
            formSuccess.style.display = 'flex';
            contactForm.reset();
            
            // Hide success message after 5 seconds
            setTimeout(() => {
                formSuccess.style.display = 'none';
            }, 5000);
        }, 2000);
    }
});

// Real-time validation
contactForm.querySelectorAll('input, textarea').forEach(input => {
    input.addEventListener('blur', () => {
        if (input.value.trim() !== '') {
            clearError(input);
        }
    });
    
    input.addEventListener('input', () => {
        if (input.value.trim() !== '') {
            clearError(input);
        }
    });
});

// ============================================
// Scroll Animations
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for scroll animations
document.querySelectorAll('.service-card, .project-card, .stat-item, .feature-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    scrollObserver.observe(el);
});

// ============================================
// Floating Shapes Animation (Hero Section)
// ============================================
const shapes = document.querySelectorAll('.shape');
shapes.forEach((shape, index) => {
    const randomX = Math.random() * 100;
    const randomY = Math.random() * 100;
    const randomDuration = 15 + Math.random() * 10;
    const randomDelay = Math.random() * 5;
    
    shape.style.left = `${randomX}%`;
    shape.style.top = `${randomY}%`;
    shape.style.animationDuration = `${randomDuration}s`;
    shape.style.animationDelay = `${randomDelay}s`;
});

// ============================================
// Scroll Indicator
// ============================================
const scrollIndicator = document.querySelector('.scroll-indicator');
if (scrollIndicator) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            scrollIndicator.style.opacity = '0';
        } else {
            scrollIndicator.style.opacity = '1';
        }
    });
}

// ============================================
// Initialize on Load
// ============================================
window.addEventListener('load', () => {
    // Set initial active nav link
    updateActiveNavLink();
    
    // Animate hero stats on load
    document.querySelectorAll('.stat-number').forEach(stat => {
        animateCounter(stat);
    });
});
