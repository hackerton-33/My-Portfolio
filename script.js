/* ============================================
   PREMIUM PORTFOLIO - ENHANCED INTERACTIVITY
   ============================================ */

// ============= HEADER SCROLL EFFECT =============
const header = document.querySelector('.header');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }

    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// ============= DARK/LIGHT MODE THEME TOGGLE =============
const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;
const themeIcon = document.querySelector('.theme-icon');

// Get saved theme from localStorage (default to light mode)
const savedTheme = localStorage.getItem('portfolio-theme') || 'light';

// Initialize theme on page load
function initializeTheme() {
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        if (themeIcon) themeIcon.textContent = '☀️';
    } else {
        document.body.classList.remove('dark-mode');
        if (themeIcon) themeIcon.textContent = '🌙';
    }
}

// Toggle theme on button click
if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const isDarkMode = document.body.classList.toggle('dark-mode');
        const newTheme = isDarkMode ? 'dark' : 'light';
        
        // Update icon
        if (themeIcon) {
            themeIcon.textContent = isDarkMode ? '☀️' : '🌙';
        }
        
        // Save preference to localStorage
        localStorage.setItem('portfolio-theme', newTheme);
    });
}

// Initialize theme when page loads
initializeTheme();

// ============= CURSOR-FOLLOWING GLOW EFFECT =============
let mouseTimeout;
const root = document.documentElement;

// Only enable on non-touch devices
const isPointerFine = window.matchMedia('(pointer: fine)').matches;

if (isPointerFine) {
    document.addEventListener('mousemove', (e) => {
        // Calculate cursor position as percentage
        const mouseX = (e.clientX / window.innerWidth) * 100;
        const mouseY = (e.clientY / window.innerHeight) * 100;
        
        // Update CSS variables
        root.style.setProperty('--mouse-x', `${mouseX}%`);
        root.style.setProperty('--mouse-y', `${mouseY}%`);
        root.style.setProperty('--cursor-glow-opacity', '1');
        
        // Clear existing timeout
        clearTimeout(mouseTimeout);
        
        // Fade out glow when mouse stops moving
        mouseTimeout = setTimeout(() => {
            root.style.setProperty('--cursor-glow-opacity', '0');
        }, 1800);
    });

    // Fade out when mouse leaves the window
    document.addEventListener('mouseleave', () => {
        root.style.setProperty('--cursor-glow-opacity', '0');
        clearTimeout(mouseTimeout);
    });

    // Resume glow when mouse re-enters
    document.addEventListener('mouseenter', () => {
        const currentOpacity = root.style.getPropertyValue('--cursor-glow-opacity');
        if (currentOpacity !== '1') {
            root.style.setProperty('--cursor-glow-opacity', '0');
        }
    });
}

// ============= MOBILE MENU TOGGLE =============
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navMenu = document.getElementById('navMenu');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenuBtn.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    const navLinks = navMenu.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// ============= INTERSECTION OBSERVER FOR ANIMATIONS =============
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// Observe all skill groups and project cards for staggered animations
document.querySelectorAll('.skill-group, .project-card').forEach(element => {
    observer.observe(element);
});

// ============= ACTIVE NAVIGATION INDICATOR =============
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        const header = document.querySelector('.header');
        const headerHeight = header ? header.offsetHeight : 0;

        if (scrollY >= sectionTop - headerHeight - 100) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ============= SMOOTH SCROLL =============
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');

        if (href !== '#') {
            e.preventDefault();

            const target = document.querySelector(href);
            if (target) {
                const header = document.querySelector('.header');
                const headerHeight = header ? header.offsetHeight : 0;
                const targetPosition = target.offsetTop - headerHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ============= CONTACT FORM =============
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = new FormData(contactForm);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            message: formData.get('message')
        };

        const btn = contactForm.querySelector('button[type="submit"]');
        const originalText = btn.textContent;
        
        btn.textContent = '✓ Message sent!';
        btn.disabled = true;

        console.log('Form submitted:', data);

        setTimeout(() => {
            contactForm.reset();
            btn.textContent = originalText;
            btn.disabled = false;
        }, 2500);
    });
}

// ============= KEYBOARD ACCESSIBILITY =============
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
});

// ============= PREMIUM STARTUP MESSAGE =============
console.log('%c🎨 Richmond Gallardo | Web Developer Portfolio', 'font-size: 16px; color: #2563eb; font-weight: bold;');
console.log('%cBuilding clean, functional, and user-focused web applications', 'font-size: 13px; color: #5a5a5a;');

