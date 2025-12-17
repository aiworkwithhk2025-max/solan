// Mobile Menu Toggle
const mobileToggle = document.querySelector('.mobile-toggle');
const navLinks = document.querySelector('.nav-links');
const navbar = document.querySelector('.navbar');

mobileToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const icon = mobileToggle.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
    } else {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
    }
});

// Close menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileToggle.querySelector('i').classList.remove('fa-xmark');
        mobileToggle.querySelector('i').classList.add('fa-bars');
    });
});

// Scroll Effect for Navbar
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth Scroll for Anchor Links (though CSS scroll-behavior usually handles it)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Booking Form Handler
const bookingForm = document.getElementById('bookingForm');
if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        // Simulate booking confirmation
        const btn = bookingForm.querySelector('button[type="submit"]');
        const originalText = btn.innerText;

        btn.innerText = 'Booking Confirmed!';
        btn.style.backgroundColor = '#28a745';
        btn.style.color = 'white';
        btn.disabled = true;

        setTimeout(() => {
            alert('Thank you! Your appointment request has been sent. We will contact you shortly to confirm.');
            bookingForm.reset();
            btn.innerText = originalText;
            btn.style.backgroundColor = ''; // Reset to CSS
            btn.style.color = '';
            btn.disabled = false;
        }, 1000);
    });
}

// Intersection Observer for Scroll Animations
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target); // Only animate once
        }
    });
}, observerOptions);

// Select elements to animate
const sections = document.querySelectorAll('section');
sections.forEach(sec => {
    // We can animate the whole section or children. Let's animate children for better effect.
    const children = sec.querySelectorAll('.section-title, .section-desc, .glass, .grid > div, .about-img, .about-content');
    children.forEach((child, index) => {
        child.style.opacity = '0';
        child.style.transform = 'translateY(30px)';
        child.style.transition = `all 0.8s ease-out ${index * 0.1}s`; // Stagger effect
        observer.observe(child);
    });
});
