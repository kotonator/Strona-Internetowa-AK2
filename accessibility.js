document.addEventListener('DOMContentLoaded', () => {
    const toggleBtn = document.getElementById('accessibility-toggle-btn');
    const menu = document.getElementById('accessibility-menu');
    const contrastBtn = document.getElementById('contrast-toggle');
    const fontDecreaseBtn = document.getElementById('font-decrease');
    const fontNormalBtn = document.getElementById('font-normal');
    const fontIncreaseBtn = document.getElementById('font-increase');

    let ariaLiveRegion = document.getElementById('aria-live-region');
    if (!ariaLiveRegion) {
        ariaLiveRegion = document.createElement('div');
        ariaLiveRegion.id = 'aria-live-region';
        ariaLiveRegion.className = 'sr-only';
        ariaLiveRegion.setAttribute('aria-live', 'polite');
        ariaLiveRegion.setAttribute('aria-atomic', 'true');
        document.body.appendChild(ariaLiveRegion);
    }
    
    function announce(message) {
        if (ariaLiveRegion) {
            ariaLiveRegion.textContent = ''; 
            setTimeout(() => {
                ariaLiveRegion.textContent = message;
            }, 100);
        }
    }

    function openMenu() {
        toggleBtn.setAttribute('aria-expanded', 'true');
        menu.classList.add('show');
        setTimeout(() => {
            const firstButton = menu.querySelector('button');
            if (firstButton) firstButton.focus();
        }, 100);
    }

    function closeMenu() {
        toggleBtn.setAttribute('aria-expanded', 'false');
        menu.classList.remove('show');
        toggleBtn.focus();
    }

    if (toggleBtn && menu) {
        menu.classList.remove('hidden');

        toggleBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
            if (isExpanded) {
                closeMenu();
            } else {
                openMenu();
            }
        });

        document.addEventListener('click', (e) => {
            if (!menu.contains(e.target) && !toggleBtn.contains(e.target) && menu.classList.contains('show')) {
                closeMenu();
            }
        });

        menu.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                closeMenu();
            }
        });
    }

    if (localStorage.getItem('highContrast') === 'true') {
        document.body.classList.add('high-contrast');
    }

    const savedFontSize = localStorage.getItem('fontSize');
    if (savedFontSize === 'large') {
        document.body.classList.add('large-font');
    } else if (savedFontSize === 'small') {
        document.body.classList.add('small-font');
    }

    if (contrastBtn) {
        contrastBtn.addEventListener('click', () => {
            document.body.classList.toggle('high-contrast');
            const isHighContrast = document.body.classList.contains('high-contrast');
            localStorage.setItem('highContrast', isHighContrast);
            announce(isHighContrast ? 'Włączono wysoki kontrast' : 'Wyłączono wysoki kontrast');
        });
    }

    function setFontSize(size) {
        document.body.classList.remove('small-font', 'large-font');
        if (size === 'small') {
            document.body.classList.add('small-font');
            localStorage.setItem('fontSize', 'small');
            announce('Zmniejszono rozmiar czcionki');
        } else if (size === 'large') {
            document.body.classList.add('large-font');
            localStorage.setItem('fontSize', 'large');
            announce('Powiększono rozmiar czcionki');
        } else {
            localStorage.setItem('fontSize', 'normal');
            announce('Przywrócono domyślny rozmiar czcionki');
        }
    }

    if (fontDecreaseBtn) {
        fontDecreaseBtn.addEventListener('click', () => setFontSize('small'));
    }

    if (fontNormalBtn) {
        fontNormalBtn.addEventListener('click', () => setFontSize('normal'));
    }

    if (fontIncreaseBtn) {
        fontIncreaseBtn.addEventListener('click', () => setFontSize('large'));
    }
});
