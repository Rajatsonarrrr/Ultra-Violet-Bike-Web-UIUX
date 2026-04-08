/**
 * Main application script - Premium / Cyberpunk style
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const menuBtn = document.getElementById('menu-btn');
    const menuIcon = document.getElementById('menu-icon');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (menuBtn && mobileMenu && menuIcon) {
        menuBtn.addEventListener('click', () => {
            // Toggle translate-x-full to show/hide the drawer
            mobileMenu.classList.toggle('translate-x-full');
            
            // Switch icon between 'menu' and 'close'
            if (mobileMenu.classList.contains('translate-x-full')) {
                menuIcon.textContent = 'menu';
                document.body.style.overflow = ''; // Restore scrolling
            } else {
                menuIcon.textContent = 'close';
                document.body.style.overflow = 'hidden'; // Prevent scrolling when menu is open
            }
        });

        // Close menu when clicking a link
        document.querySelectorAll('#mobile-menu a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('translate-x-full');
                menuIcon.textContent = 'menu';
                document.body.style.overflow = ''; // Restore scrolling
            });
        });
    }
});
