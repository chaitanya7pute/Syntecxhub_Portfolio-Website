document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-item');

    // 1. Mobile Navigation Drawer Toggle Logic
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevents instant closing triggers
            menuToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
            
            // Modern UI Trick: Toggle mobile navigation block visibility smoothly
            if (navLinks.classList.contains('active')) {
                navLinks.style.display = 'flex';
            } else if (window.innerWidth <= 900) {
                // Let CSS transitions take over or handle display rules cleanly
            }
        });
    }

    // 2. Close mobile menu automatically on selection
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            if (menuToggle && navLinks) {
                menuToggle.classList.remove('active');
                navLinks.classList.remove('active');
                if (window.innerWidth <= 900) {
                    navLinks.style.display = 'none';
                }
            }
        });
    });

    // Close mobile menu if clicking anywhere else outside on the main canvas canvas
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 900 && navLinks && navLinks.classList.contains('active')) {
            if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
                menuToggle.classList.remove('active');
                navLinks.classList.remove('active');
                navLinks.style.display = 'none';
            }
        }
    });

    // Handle screen resizing resets safety check
    window.addEventListener('resize', () => {
        if (window.innerWidth > 900 && navLinks) {
            navLinks.style.display = 'flex';
            navLinks.classList.remove('active');
            if (menuToggle) menuToggle.classList.remove('active');
        } else if (window.innerWidth <= 900 && navLinks && !navLinks.classList.contains('active')) {
            navLinks.style.display = 'none';
        }
    });

    // 3. Optimized On-Scroll Dynamic Navigation Highlighting (Scroll-Spy Engine)
    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        
        // Offset padding window altered slightly to account for dense long archive scroll tracks
        const scrollPosition = window.scrollY + 160; 

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        // Fail-safe handle to lock highlight onto contact section if user hits the bottom limit
        if ((window.innerHeight + window.scrollY) >= document.documentElement.scrollHeight - 20) {
            currentSectionId = 'contact';
        }

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${currentSectionId}`) {
                item.classList.add('active');
            }
        });
    });
});