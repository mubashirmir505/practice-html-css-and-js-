document.addEventListener('DOMContentLoaded', () => {

    console.log("Script loaded successfully!");

    // 1. Mobile Menu Toggle
    const menuToggle = document.getElementById('menuToggle');
    const navLinksContainer = document.getElementById('navLinks');

    if (menuToggle && navLinksContainer) {
        menuToggle.addEventListener('click', () => {
            navLinksContainer.classList.toggle('active');
        });
    }

    // 2. Smooth Scroll & Page Section Navigation
    const navLinks = document.querySelectorAll('.nav-links a');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');

            // Agar external page nahi balki section link (#) hai
            if (targetId.startsWith('#')) {
                e.preventDefault();
                
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    // Mobile Menu Ko close karein click par
                    if (navLinksContainer) {
                        navLinksContainer.classList.remove('active');
                    }

                    // Smooth Scroll to Section
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // 3. Header Shadow on Scroll
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 4. Hero Email Form Handling
    const subscribeForm = document.getElementById('subscribeForm');
    const emailInput = document.getElementById('emailInput');

    if (subscribeForm) {
        subscribeForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = emailInput.value.trim();

            if (email !== "") {
                alert(`Success! We have received your email: ${email}`);
                emailInput.value = '';
            }
        });
    }

    // 5. Hero Section Animated Counter (0k -> 30k)
    const counterElement = document.getElementById('counter');
    if (counterElement) {
        let count = 0;
        const target = 30;
        const interval = setInterval(() => {
            count++;
            counterElement.innerText = count + 'k';
            if (count >= target) {
                clearInterval(interval);
            }
        }, 50);
    }

});