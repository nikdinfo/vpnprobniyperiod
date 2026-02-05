// Mobile Menu
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');
const menuLinks = document.querySelectorAll('.mobile-menu__link');

burger.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
    
    // Animate burger lines (simple rotation if needed, currently CSS handles display)
    if (mobileMenu.classList.contains('active')) {
        document.body.style.overflow = 'hidden'; // Prevent scrolling when menu is open
    } else {
        document.body.style.overflow = 'auto';
    }
});

// Close menu when link is clicked
menuLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
});

// FAQ Accordion
const accordions = document.querySelectorAll('.accordion__header');

accordions.forEach(acc => {
    acc.addEventListener('click', function() {
        this.classList.toggle('active');
        const panel = this.nextElementSibling;
        
        if (panel.style.maxHeight) {
            panel.style.maxHeight = null;
        } else {
            panel.style.maxHeight = panel.scrollHeight + "px";
        }
    });
});

// Dynamic Year
document.getElementById('year').textContent = new Date().getFullYear();

// Smooth Scroll with Header Offset (for older browsers mostly, CSS scroll-padding usually works)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            const headerOffset = 80;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        
            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
        }
    });
});
