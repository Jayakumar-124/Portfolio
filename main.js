/**
 * Jayakumar Portfolio - Logic
 * Tech Stack: AOS, GSAP, Typed.js, Vanilla-Tilt
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize AOS (Animate on Scroll)
    AOS.init({
        duration: 1000,
        once: true,
        mirror: false
    });

    // 2. Typed.js for Hero Section
    const typed = new Typed('.typing-text', {
        strings: ['Front-End Web Developer', 'Python Developer', 'React.js Developer', 'Next.js Developer'],
        typeSpeed: 70,
        backSpeed: 40,
        loop: true
    });

    // 3. GSAP Hero Animation
    const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

    tl.from('.hero-content h1', { y: 50, opacity: 0, duration: 1 })
        .from('.hero-content p', { y: 30, opacity: 0, duration: 0.8 }, '-=0.5')
        .from('.hero-btns', { y: 30, opacity: 0, duration: 0.6 }, '-=0.4')
        .from('.hero-image', {
            x: 50,
            opacity: 0,
            scale: 0.9,
            duration: 1.2,
            clearProps: "all"
        }, '-=1');

    // 4. Sticky Navbar Logic
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '0.5rem 0';
            navbar.classList.add('shadow-lg');
        } else {
            navbar.style.padding = '1rem 0';
            navbar.classList.remove('shadow-lg');
        }

        // Show/Hide Scroll to top button
        const scrollBtn = document.getElementById('scroll-to-top');
        if (window.scrollY > 500) {
            scrollBtn.classList.add('show');
        } else {
            scrollBtn.classList.remove('show');
        }
    });

    // 5. Scroll to top click event
    document.getElementById('scroll-to-top').addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // 6. Contact Form Real Implementation
    const contactForm = document.getElementById('contact-form');
    const submitBtn = document.getElementById('submit-btn');
    const btnText = document.getElementById('btn-text');
    const btnSpinner = document.getElementById('btn-spinner');

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            // Field validation
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();

            if (!name || !email || !subject || !message) {
                showToast('Please fill out all fields.');
                return;
            }

            // Start loading state
            submitBtn.classList.add('btn-sending');
            btnText.textContent = 'Sending...';
            btnSpinner.classList.remove('d-none');
            submitBtn.disabled = true;

            try {
                // Real working logic using FormSubmit AJAX API
                const response = await fetch('https://formsubmit.co/ajax/jayakumarkathiraven@gmail.com', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify({
                        Name: name,
                        Email: email,
                        Subject: subject,
                        Message: message,
                        "_subject": "New Portfolio Message: " + subject
                    })
                });

                const result = await response.json();

                if (response.ok) {
                    // Success State
                    btnText.textContent = 'Message Sent ✓';
                    submitBtn.classList.remove('btn-sending');
                    submitBtn.classList.add('btn-success-anim');
                    btnSpinner.classList.add('d-none');

                    showToast('Message sent successfully!');
                    contactForm.reset();

                    // Reset button after 3 seconds
                    setTimeout(() => {
                        submitBtn.classList.remove('btn-success-anim');
                        btnText.textContent = 'Send Message';
                        submitBtn.disabled = false;
                    }, 3000);
                } else {
                    throw new Error('Server responded with error');
                }
            } catch (error) {
                console.error('Submission error:', error);
                showToast('Failed to send message. Please try again.');

                // Reset button
                submitBtn.classList.remove('btn-sending');
                btnText.textContent = 'Send Message';
                btnSpinner.classList.add('d-none');
                submitBtn.disabled = false;
            }
        });
    }

    // 7. Initialize Vanilla Tilt for Glassmorphism Cards (excluding no-tilt)
    VanillaTilt.init(document.querySelectorAll(".glass-card:not(.no-tilt)"), {
        max: 10,
        speed: 400,
        glare: true,
        "max-glare": 0.2,
    });

    // 8. Reusable Toast Notification System
    function showToast(message) {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = 'custom-toast';
        toast.textContent = message;

        container.appendChild(toast);

        // Force reflow for animation
        setTimeout(() => toast.classList.add('show'), 100);

        // Remove after 3 seconds
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 400); // Wait for fade-out transition
        }, 3000);
    }

    // 9. Footer Icon Click Handlers
    const emailFooter = document.getElementById('email-footer');
    const phoneFooter = document.getElementById('phone-footer');

    if (emailFooter) {
        emailFooter.addEventListener('click', (e) => {
            e.preventDefault();
            const email = 'jayakumarkathiraven@gmail.com';
            navigator.clipboard.writeText(email).then(() => {
                showToast('Email ID copied to clipboard');
            }).catch(err => {
                console.error('Failed to copy email: ', err);
            });
        });
    }

    if (phoneFooter) {
        phoneFooter.addEventListener('click', (e) => {
            e.preventDefault();
            const phone = '+91 904305253';
            navigator.clipboard.writeText(phone).then(() => {
                showToast('Phone number copied to clipboard');
            }).catch(err => {
                console.error('Failed to copy phone: ', err);
            });
        });
    }
});
