// --- Wait for the entire page to load before running scripts ---
document.addEventListener('DOMContentLoaded', function() {

    // --- Page Navigation Logic ---
    const pages = document.querySelectorAll('.page');
    const navLinks = document.querySelectorAll('.nav-link');

    // Make the showPage function available globally
    window.showPage = function(pageId) {
        // Hide all pages
        pages.forEach(page => {
            page.classList.add('hidden');
        });

        // Show the selected page
        const activePage = document.getElementById(pageId);
        if (activePage) {
            activePage.classList.remove('hidden');
        }
        
        // Update active state in desktop navigation
        navLinks.forEach(link => {
            link.classList.remove('active');
        });
        const activeLink = document.getElementById(`nav-${pageId}`);
        if(activeLink) {
            activeLink.classList.add('active');
        }

        // Close mobile menu after navigation
        const mobileMenu = document.getElementById('mobile-menu');
        mobileMenu.classList.add('hidden');

        // Scroll to the top of the page for a smooth transition
        window.scrollTo(0, 0);
    }

    // --- Mobile Menu Toggle ---
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuButton) {
        mobileMenuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // --- Reservation Form Logic ---
    const reservationForm = document.getElementById('reservation-form');
    const formMessage = document.getElementById('form-message');

    if (reservationForm) {
        reservationForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Prevent the form from actually submitting to a server

            const nameInput = document.getElementById('name');
            const dateInput = document.getElementById('date');
            const timeInput = document.getElementById('time');

            // Basic validation to ensure required fields are filled
            if (nameInput.value && dateInput.value && timeInput.value) {
                formMessage.innerHTML = `<p style="color: green; font-weight: 600;">Thank you, ${nameInput.value}! Your reservation for ${dateInput.value} at ${timeInput.value} has been received. We will contact you shortly to confirm.</p>`;
                reservationForm.reset(); // Clear the form fields
            } else {
                formMessage.innerHTML = `<p style="color: red; font-weight: 600;">Please fill out all required fields.</p>`;
            }
        });
    }
    
    // --- Set minimum date for reservation to today ---
    const dateInput = document.getElementById('date');
    if(dateInput) {
        // Create a new Date object for today
        const today = new Date();
        // Format it to YYYY-MM-DD for the input's 'min' attribute
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, '0'); // Months are 0-11
        const dd = String(today.getDate()).padStart(2, '0');
        const todayString = `${yyyy}-${mm}-${dd}`;
        
        dateInput.setAttribute('min', todayString);
    }

});
