// Petite Vue App Configuration
const { createApp } = PetiteVue;

createApp({
    // Navigation state
    menuOpen: false,
    
    // Animated statistics
    gpa: 3.7,
    courses: 18,
    animatedGPA: 0,
    animatedCourses: 0,
    
    // Contact form
    form: {
        name: '',
        email: '',
        message: ''
    },
    isSubmitting: false,
    
    // Mathematical equations for display
    equations: [
        { id: 1, formula: '∮ f(z)dz = 2πi ∑ Res(f, aₖ)' },
        { id: 2, formula: '∇²u = ∂²u/∂x² + ∂²u/∂y² = 0' },
        { id: 3, formula: 'lim(n→∞) (1 + 1/n)ⁿ = e' }
    ],
    
    
    // Research timeline data
    researchItems: [
        {
            id: 1,
            date: 'Fall 2024',
            title: 'Mathematics Tutoring at Student Learning Center',
            description: 'Volunteer tutor helping fellow students with Calculus I and II problem-solving techniques and conceptual understanding.',
            tags: ['Tutoring', 'Calculus', 'Teaching']
        },
        {
            id: 2,
            date: 'Spring 2024',
            title: 'Statistics 134 Course Project',
            description: 'Completed comprehensive data analysis project examining student academic performance patterns using statistical methods.',
            tags: ['Statistics', 'Data Analysis', 'Coursework']
        },
        {
            id: 3,
            date: 'Fall 2023',
            title: 'Math Study Group Leader',
            description: 'Organized and led weekly study sessions for Linear Algebra students, creating practice problems and review materials.',
            tags: ['Leadership', 'Linear Algebra', 'Study Groups']
        }
    ],
    
    // Methods
    toggleMenu() {
        this.menuOpen = !this.menuOpen;
    },
    
    closeMenu() {
        this.menuOpen = false;
    },
    
    // Animate statistics on page load
    animateStats() {
        const duration = 2000; // 2 seconds
        const steps = 60;
        const interval = duration / steps;
        
        let currentStep = 0;
        
        const animate = () => {
            if (currentStep <= steps) {
                const progress = currentStep / steps;
                const easeOut = 1 - Math.pow(1 - progress, 3);
                
                this.animatedGPA = (this.gpa * easeOut).toFixed(1);
                this.animatedCourses = Math.floor(this.courses * easeOut);
                
                currentStep++;
                setTimeout(animate, interval);
            }
        };
        
        animate();
    },
    
    // Handle contact form submission
    async submitForm() {
        if (this.isSubmitting) return;
        
        this.isSubmitting = true;
        
        // Simulate form submission
        try {
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            // Show success message
            alert('Thank you for your message! I\'ll get back to you soon.');
            
            // Reset form
            this.form = {
                name: '',
                email: '',
                message: ''
            };
        } catch (error) {
            alert('Sorry, there was an error sending your message. Please try again.');
        } finally {
            this.isSubmitting = false;
        }
    },
    
    // Initialize app
    mounted() {
        // Start stats animation after a short delay
        setTimeout(() => {
            this.animateStats();
        }, 500);
        
        // Add scroll event listener for navbar
        this.initScrollEffects();
        
        // Initialize intersection observer for animations
        this.initScrollAnimations();
    },
    
    initScrollEffects() {
        let lastScrollY = window.scrollY;
        
        window.addEventListener('scroll', () => {
            const navbar = document.getElementById('navbar');
            const currentScrollY = window.scrollY;
            
            if (currentScrollY > 100) {
                navbar.style.background = 'rgba(10, 11, 15, 0.98)';
                navbar.style.backdropFilter = 'blur(20px)';
            } else {
                navbar.style.background = 'rgba(10, 11, 15, 0.95)';
            }
            
            // Hide/show navbar on scroll
            if (currentScrollY > lastScrollY && currentScrollY > 200) {
                navbar.style.transform = 'translateY(-100%)';
            } else {
                navbar.style.transform = 'translateY(0)';
            }
            
            lastScrollY = currentScrollY;
        });
    },
    
    initScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);
        
        // Observe elements for animation
        const animatedElements = document.querySelectorAll(
            '.project-card, .timeline-item, .skill-category, .contact-item, .resume-item, .skill-group'
        );
        
        animatedElements.forEach(el => {
            observer.observe(el);
        });
    }
}).mount();

// Additional vanilla JavaScript for enhanced functionality

// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    // Enhanced smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Add loading animations
    addLoadingAnimations();
    
    // Initialize particle background
    initParticleBackground();
    
    // Add typing animation for hero subtitle
    initTypingAnimation();
});

// Loading animations
function addLoadingAnimations() {
    const style = document.createElement('style');
    style.textContent = `
        .fade-in {
            opacity: 0;
            transform: translateY(30px);
            animation: fadeInUp 0.8s ease forwards;
        }
        
        .fade-in-delay-1 { animation-delay: 0.2s; }
        .fade-in-delay-2 { animation-delay: 0.4s; }
        .fade-in-delay-3 { animation-delay: 0.6s; }
        
        @keyframes fadeInUp {
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        .animate-in {
            opacity: 1;
            transform: translateY(0);
            transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .project-card,
        .timeline-item,
        .skill-category,
        .contact-item,
        .resume-item,
        .skill-group {
            opacity: 0;
            transform: translateY(30px);
        }
        
        .typing-animation {
            overflow: hidden;
            border-right: 3px solid #00d4ff;
            white-space: nowrap;
            animation: typing 3s steps(40, end), blink-caret 0.75s step-end infinite;
        }
        
        @keyframes typing {
            from { width: 0; }
            to { width: 100%; }
        }
        
        @keyframes blink-caret {
            from, to { border-color: transparent; }
            50% { border-color: #00d4ff; }
        }
    `;
    document.head.appendChild(style);
    
    // Add fade-in classes to elements
    document.querySelectorAll('.hero-title, .hero-description, .hero-actions')
        .forEach((el, index) => {
            el.classList.add('fade-in', `fade-in-delay-${index + 1}`);
        });
}

// Simple background effect (removed complex particle system)
function initParticleBackground() {
    // Keep minimal for performance
    return;
}

// Simple typing animation
function initTypingAnimation() {
    // Simplified - no complex typing animation
    return;
}

// Mathematical equation animations
function animateEquations() {
    const equations = document.querySelectorAll('.equation');
    equations.forEach((eq, index) => {
        setTimeout(() => {
            eq.style.opacity = '1';
            eq.style.transform = 'translateY(0)';
        }, index * 500);
    });
}

// Performance optimization
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Optimize scroll events
window.addEventListener('scroll', throttle(() => {
    // Update active navigation
    updateActiveNavigation();
}, 16));

function updateActiveNavigation() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
    
    let currentSection = '';
    
    sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 100 && rect.bottom >= 100) {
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

// Add active nav link styles
const navStyle = document.createElement('style');
navStyle.textContent = `
    .nav-menu a.active {
        color: var(--accent-blue);
    }
    
    .nav-menu a.active::after {
        width: 100%;
    }
`;
document.head.appendChild(navStyle);