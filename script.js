document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            const navLinks = document.querySelector('.nav-links');
            const hamburger = document.querySelector('.hamburger');
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                hamburger.classList.remove('active');
            }
        }
    });
});

const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
});

class BlobAnimation {
    constructor() {
        this.blobs = document.querySelectorAll('.blob');
        this.init();
    }

    init() {
        this.blobs.forEach((blob, index) => {
            this.animateBlob(blob, index);
        });
    }

    animateBlob(blob, index) {
        const duration = 20000 + (index * 2000);
        const startX = Math.random() * 100;
        const startY = Math.random() * 100;

        const moveX = (Math.random() - 0.5) * 200;
        const moveY = (Math.random() - 0.5) * 200;
        const scale = 0.8 + Math.random() * 0.4;

        blob.style.left = `${startX}%`;
        blob.style.top = `${startY}%`;

        this.animate(blob, {
            transform: `translate(${moveX}px, ${moveY}px) scale(${scale})`,
            duration: duration,
            easing: 'ease-in-out'
        });
    }

    animate(element, properties) {
        const duration = properties.duration || 20000;
        const easing = properties.easing || 'ease-in-out';

        element.style.transition = `all ${duration}ms ${easing}`;

        Object.keys(properties).forEach(key => {
            if (key !== 'duration' && key !== 'easing') {
                element.style[key] = properties[key];
            }
        });

        setTimeout(() => {
            this.reverseAnimation(element, properties);
        }, duration);
    }

    reverseAnimation(element, properties) {
        const duration = properties.duration || 20000;
        const easing = properties.easing || 'ease-in-out';

        element.style.transition = `all ${duration}ms ${easing}`;

        if (properties.transform) {
            const transform = properties.transform;
            const translateMatch = transform.match(/translate\(([^,]+),\s*([^)]+)\)/);
            const scaleMatch = transform.match(/scale\(([^)]+)\)/);

            if (translateMatch && scaleMatch) {
                const x = -parseFloat(translateMatch[1]);
                const y = -parseFloat(translateMatch[2]);
                const scale = 1 / parseFloat(scaleMatch[1]);

                element.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
            }
        }

        setTimeout(() => {
            this.animate(element, properties);
        }, duration);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new BlobAnimation();
});

const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(10, 15, 28, 0.9)';
        navbar.style.backdropFilter = 'blur(20px)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.05)';
        navbar.style.backdropFilter = 'blur(16px)';
    }
});

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});
