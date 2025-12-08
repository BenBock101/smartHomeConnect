// Wait for the entire page's HTML to load before running scripts
document.addEventListener('DOMContentLoaded', () => {

    // --- NEW PRELOADER LOGIC ---
    // This now runs as soon as the HTML is ready, without waiting for images.
    const preloader = document.getElementById('preloader');
    if (preloader) {
        preloader.classList.add('loaded');
    }
    
    // --- FEATURE 1: Sticky Header Shadow ---
    const header = document.getElementById('main-header');
    
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    // --- FEATURE 2: FAKE CHECKOUT FORM ---
    const checkoutForm = document.getElementById('checkout-form');

    if (checkoutForm) {
        checkoutForm.addEventListener('submit', (event) => {
            event.preventDefault(); // Stop the form from submitting
            
            // Check if the form is *actually* valid using HTML5 check
            if (checkoutForm.checkValidity()) {
                alert('Processing your "payment"... This is just a demo!');
                window.location.href = 'thanks.html';
            } else {
                // This will trigger our CSS :invalid styles on any empty fields
                checkoutForm.reportValidity();
                alert('Please fill out all required fields correctly.');
            }
        });
    }

    // --- FEATURE 3: FAKE SURVEY FORM ---
    const surveyForm = document.getElementById('survey-form');

    if (surveyForm) {
        surveyForm.addEventListener('submit', (event) => {
            event.preventDefault();
            alert('Thank you for your feedback!');
            window.location.href = 'index.html';
        });
    }

    // --- FEATURE 4: FAKE CONTACT FORM on Support Page ---
    const contactForm = document.querySelector('form:not(#checkout-form):not(#survey-form)');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault();
            alert('This is just a demo! Your message was not "sent".');
        });
    }

    // --- FEATURE 5: "Back to Top" Button ---
    const backToTopButton = document.getElementById('back-to-top');

    if (backToTopButton) {
        // Show/hide button on scroll
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) { // Show after 300px
                backToTopButton.classList.add('show');
            } else {
                backToTopButton.classList.remove('show');
            }
        });

        // Scroll to top on click
        backToTopButton.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth' // This matches the CSS smooth scroll
            });
        });
    }
    
    // --- FEATURE 6: Dynamic Footer Year ---
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // --- FEATURE 7: Fake Compatibility Checker ---
    const checkerButton = document.getElementById('checker-button');
    const checkerInput = document.getElementById('checker-input');
    const checkerResult = document.getElementById('checker-result');

    if (checkerButton) {
        checkerButton.addEventListener('click', () => {
            const deviceName = checkerInput.value;
            if (deviceName.trim() === "") {
                checkerResult.textContent = "Please enter a device name.";
                checkerResult.style.color = "var(--danger-color)";
                return;
            }

            // Start "loading" simulation
            checkerResult.textContent = "Checking...";
            checkerResult.style.color = "#fff";

            // Fake 1.5 second delay
            setTimeout(() => {
                checkerResult.textContent = `✅ Yes! "${deviceName}" is compatible!`;
                checkerResult.style.color = "var(--success-color)";
            }, 1500);
        });
    }

    // --- FEATURE 8: COOKIE BANNER ---
    const cookieBanner = document.getElementById('cookie-banner');
    const cookieAccept = document.getElementById('cookie-accept');

    if (cookieBanner && cookieAccept) {
        // Check if user has "consented" before
        // We use localStorage, a simple browser storage
        if (!localStorage.getItem('cookieConsent')) {
            // If no record, show the banner
            cookieBanner.classList.add('show');
        }

        // When user clicks "Accept"
        cookieAccept.addEventListener('click', () => {
            cookieBanner.classList.remove('show');
            // Store their "consent" so it doesn't show again
            localStorage.setItem('cookieConsent', 'true');
        });
    }

});

// --- The 'load' event listener is now GONE ---
// (We moved the preloader logic up into DOMContentLoaded)

// --- FEATURE 9: SCROLL-REVEAL ANIMATIONS ---

// 1. Create the "watcher"
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        // If the element is on screen
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Optional: Stop watching it after it's visible
            // observer.unobserve(entry.target);
        } else {
            // Optional: Uncomment this to make it re-animate every time
            // entry.target.classList.remove('visible');
        }
    });
}, {
    threshold: 0.1 // Trigger when 10% of the element is visible
});

// 2. Tell the "watcher" which elements to watch
// Find all elements on the page with the class ".reveal"
const elementsToReveal = document.querySelectorAll('.reveal');

// 3. Start watching them
elementsToReveal.forEach((el) => {
    observer.observe(el);
});