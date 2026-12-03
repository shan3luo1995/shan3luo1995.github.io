(() => {
    const menuButton = document.getElementById('mobileMenuButton');
    const mobileNav = document.getElementById('mobileNav');

    if (!menuButton || !mobileNav) return;

    const setMenuOpen = (open) => {
        mobileNav.classList.toggle('is-open', open);
        mobileNav.setAttribute('aria-hidden', String(!open));
        menuButton.setAttribute('aria-expanded', String(open));
        menuButton.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    };

    menuButton.addEventListener('click', () => {
        setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true');
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && mobileNav.classList.contains('is-open')) {
            setMenuOpen(false);
            menuButton.focus();
        }
    });

    document.addEventListener('click', (event) => {
        if (!mobileNav.classList.contains('is-open')) return;
        if (!mobileNav.contains(event.target) && !menuButton.contains(event.target)) {
            setMenuOpen(false);
        }
    });

    const desktopQuery = window.matchMedia('(min-width: 769px)');
    const resetForDesktop = (event) => {
        if (event.matches) setMenuOpen(false);
    };
    if (desktopQuery.addEventListener) {
        desktopQuery.addEventListener('change', resetForDesktop);
    } else {
        desktopQuery.addListener(resetForDesktop);
    }
})();