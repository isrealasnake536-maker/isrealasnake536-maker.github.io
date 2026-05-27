// Smooth scroll navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Course enrollment interaction
document.querySelectorAll('.course-card .btn-small').forEach(button => {
    button.addEventListener('click', function() {
        const courseTitle = this.closest('.course-card').querySelector('h3').textContent;
        alert(`Great! You're interested in: ${courseTitle}\n\nPlease fill out the contact form to complete your enrollment.`);
        document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
    });
});

// CTA button
document.querySelector('.cta-btn').addEventListener('click', function() {
    document.querySelector('#courses').scrollIntoView({ behavior: 'smooth' });
});

// Hero buttons
document.querySelector('.btn-primary').addEventListener('click', function() {
    document.querySelector('#courses').scrollIntoView({ behavior: 'smooth' });
});

document.querySelector('.hero .btn-secondary').addEventListener('click', function() {
    alert('Demo video coming soon! Subscribe to be notified.');
});

// Contact form
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const course = this.querySelector('select').value;
        
        // Here you would typically send this to a backend
        alert(`Thank you for your interest, ${name}!\n\nWe've received your message and will contact you at ${email} soon.\n\nCourse Interest: ${course}`);
        
        this.reset();
    });
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all animated elements
document.querySelectorAll('.course-card, .feature-card, .section-header').forEach(element => {
    observer.observe(element);
});

// Parallax effect for background
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('.cyber-grid');
    if (parallax) {
        parallax.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Navbar active link highlighting
window.addEventListener('scroll', function() {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 200) {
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

// Add active link styling
const style = document.createElement('style');
style.textContent = `
    .nav-link.active {
        color: var(--cyan-glow);
    }
    
    .nav-link.active::after {
        width: 100%;
    }
`;
document.head.appendChild(style);

// Mouse follow effect for hologram
const hologram = document.querySelector('.hologram-cube');
if (hologram) {
    document.addEventListener('mousemove', function(e) {
        const x = (e.clientX / window.innerWidth) * 10 - 5;
        const y = (e.clientY / window.innerHeight) * 10 - 5;
        hologram.style.transform = `rotateX(${360 + y}deg) rotateY(${360 + x}deg)`;
    });
}

// Button hover animations
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px)';
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

console.log('CyberVault Academy - Secure Your Digital Future');
