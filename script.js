// ─────────────────────────────────────────────────────────
// Navigation Toggle for Mobile
// ─────────────────────────────────────────────────────────
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
}

// Close menu when a link is clicked
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// ─────────────────────────────────────────────────────────
// Smooth Scrolling
// ─────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', function() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
});

// ─────────────────────────────────────────────────────────
// Active Navigation Link
// ─────────────────────────────────────────────────────────
function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Call on page load
document.addEventListener('DOMContentLoaded', setActiveNavLink);

// ─────────────────────────────────────────────────────────
// Animations on Scroll
// ─────────────────────────────────────────────────────────
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe cards and sections
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.info-card, .gallery-item, .about-card');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
});

// ─────────────────────────────────────────────────────────
// Countdown Timer (for wedding day)
// ─────────────────────────────────────────────────────────
function startCountdown() {
    // Wedding date: May 14, 2026 at 12:35 PM
    const weddingDate = new Date('2026-05-14T12:35:00').getTime();

    const countdownInterval = setInterval(() => {
        const now = new Date().getTime();
        const distance = weddingDate - now;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        // Check if countdown elements exist
        const countdownElement = document.querySelector('[data-countdown]');
        if (countdownElement) {
            countdownElement.innerHTML = `
                ${days} दिवस ${hours} तास ${minutes} मिनिट ${seconds} सेकंद
            `;
        }

        if (distance < 0) {
            clearInterval(countdownInterval);
            if (countdownElement) {
                countdownElement.innerHTML = 'शुभविवाह समारंभ!';
            }
        }
    }, 1000);
}

document.addEventListener('DOMContentLoaded', startCountdown);

// ─────────────────────────────────────────────────────────
// Gallery Lightbox (optional enhancement)
// ─────────────────────────────────────────────────────────
function setupGallery() {
    const galleryItems = document.querySelectorAll('.gallery-item');

    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const emoji = this.textContent;
            console.log('Gallery item clicked:', emoji);
            // You can add modal functionality here
        });
    });
}

document.addEventListener('DOMContentLoaded', setupGallery);

// ─────────────────────────────────────────────────────────
// Form Validation Helper
// ─────────────────────────────────────────────────────────
function setupFormValidation() {
    const forms = document.querySelectorAll('form');

    forms.forEach(form => {
        const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');

        inputs.forEach(input => {
            input.addEventListener('invalid', (e) => {
                e.preventDefault();
                input.style.borderColor = '#EF4444';
            });

            input.addEventListener('input', () => {
                if (input.checkValidity()) {
                    input.style.borderColor = '';
                }
            });
        });
    });
}

document.addEventListener('DOMContentLoaded', setupFormValidation);

// ─────────────────────────────────────────────────────────
// Mobile Menu Styles
// ─────────────────────────────────────────────────────────
const style = document.createElement('style');
style.textContent = `
    @media (max-width: 768px) {
        .nav-menu {
            position: absolute;
            top: 80px;
            left: 0;
            width: 100%;
            background: linear-gradient(135deg, var(--deep) 0%, var(--crimson) 50%, var(--deep) 100%);
            flex-direction: column;
            gap: 0;
            max-height: 0;
            overflow: hidden;
            transition: max-height 0.3s ease;
        }
        
        .nav-menu.active {
            max-height: 500px;
        }
        
        .nav-menu li {
            padding: 15px 0;
            text-align: center;
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .hamburger.active span:nth-child(1) {
            transform: rotate(45deg) translate(8px, 8px);
        }
        
        .hamburger.active span:nth-child(2) {
            opacity: 0;
        }
        
        .hamburger.active span:nth-child(3) {
            transform: rotate(-45deg) translate(8px, -8px);
        }
    }
`;
document.head.appendChild(style);

// ─────────────────────────────────────────────────────────
// Lazy Load Images
// ─────────────────────────────────────────────────────────
function lazyLoadImages() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });

        const lazyImages = document.querySelectorAll('img[data-src]');
        lazyImages.forEach(img => imageObserver.observe(img));
    }
}

document.addEventListener('DOMContentLoaded', lazyLoadImages);

// ─────────────────────────────────────────────────────────
// Share Functionality
// ─────────────────────────────────────────────────────────
function shareWedding() {
    const shareText = 'बद्दल वर्षा & नरेंद्र यांच्या शुभविवाहाविषयी जाणून घ्या! शुभविवाह समारंभ - १४ मे २०२६';

    if (navigator.share) {
        navigator.share({
            title: 'वर्षा & नरेंद्र - शुभविवाह',
            text: shareText,
            url: window.location.href
        }).catch(err => console.log('Error sharing:', err));
    } else {
        // Fallback: Copy to clipboard
        navigator.clipboard.writeText(shareText + ' ' + window.location.href)
            .then(() => alert('लिंक कॉपी केला गेला!'))
            .catch(err => console.log('Error copying:', err));
    }
}

// ─────────────────────────────────────────────────────────
// Accessibility Enhancements
// ─────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', function() {
    // Add skip to main content link
    const skipLink = document.createElement('a');
    skipLink.href = '#main';
    skipLink.textContent = 'मुख्य सामग्रीकडे जा';
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 0;
        background: var(--gold);
        color: white;
        padding: 8px;
        z-index: 100;
    `;
    skipLink.addEventListener('focus', () => {
        skipLink.style.top = '0';
    });
    skipLink.addEventListener('blur', () => {
        skipLink.style.top = '-40px';
    });
    document.body.insertBefore(skipLink, document.body.firstChild);
});

// ─────────────────────────────────────────────────────────
// Print Friendly Styles
// ─────────────────────────────────────────────────────────
const printStyle = document.createElement('style');
printStyle.media = 'print';
printStyle.textContent = `
    body {
        background: white;
    }
    .navbar, .footer {
        display: none !important;
    }
    .container {
        max-width: 100%;
    }
`;
document.head.appendChild(printStyle);

// ─────────────────────────────────────────────────────────
// Console Message
// ─────────────────────────────────────────────────────────
console.log('%c🎉 वर्षा & नरेंद्र यांच्या शुभविवाहाचे स्वागत आहे! 🎉',
    'font-size: 16px; color: #F2C84B; font-weight: bold; text-shadow: 2px 2px 4px rgba(0,0,0,0.5);');
console.log('दिनांक: १४ मे २०२६ | स्थळ: दिघी कोळीवाडा, ता. श्रीवर्धन, जि. रायगड');