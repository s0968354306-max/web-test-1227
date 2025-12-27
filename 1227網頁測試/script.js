console.log('FamilyMart Renovation Project Loaded');

// Dropdown interaction for all nav items
const navItems = document.querySelectorAll('.has-dropdown');

navItems.forEach(item => {
    const link = item.querySelector('a');

    link.addEventListener('click', (e) => {
        e.preventDefault();

        // Close other open dropdowns
        navItems.forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove('active');
            }
        });

        // Toggle current dropdown
        item.classList.toggle('active');
    });
});

// Mobile Menu Toggle
const mobileToggle = document.querySelector('.mobile-menu-toggle');
const mainNavUl = document.querySelector('.main-nav ul');

if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
        mainNavUl.classList.toggle('active');
    });
}

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
    let isClickInside = false;
    navItems.forEach(item => {
        if (item.contains(e.target)) {
            isClickInside = true;
        }
    });

    if (!isClickInside) {
        navItems.forEach(item => {
            item.classList.remove('active');
        });
    }
});

// Basic interaction example
document.querySelector('.cta-button').addEventListener('click', () => {
    alert('感謝您的興趣！網頁建置中。');
});
