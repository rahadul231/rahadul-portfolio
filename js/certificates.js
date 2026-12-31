/**
 * Filter homepage certificate cards and update the visible count.
 * When adding a card in index.html, use a data-category value matching
 * a filter button's data-filter (Awards, Training, Participation, Volunteering).
 */
document.addEventListener('DOMContentLoaded', () => {
    const buttons = [...document.querySelectorAll('.certificate-filter')];
    const cards = [...document.querySelectorAll('.certificate-card')];
    const count = document.getElementById('certificate-count');

    buttons.forEach(button => button.addEventListener('click', () => {
        const filter = button.dataset.filter;

        // Set the current filter's visual and accessible pressed state.
        buttons.forEach(b => {
            const active = b === button;
            b.classList.toggle('active', active);
            b.setAttribute('aria-pressed', String(active));
        });

        // Hide cards outside the selected category; All restores every card.
        let visible = 0;
        cards.forEach(card => {
            card.hidden = filter !== 'All' && card.dataset.category !== filter;
            if (!card.hidden) visible++;
        });

        if (count) count.textContent = visible + ' record' + (visible === 1 ? '' : 's');
    }));
});

/**
 * Accessible, responsive viewer. Source files are opened directly, without
 * resampling, cropping, or image manipulation; hrefs provide a no-JS fallback.
 */
document.addEventListener('DOMContentLoaded', () => {
    const viewer = document.getElementById('certificate-dialog');
    if (!viewer || typeof viewer.showModal !== 'function') return;

    const title = document.getElementById('certificate-viewer-title');
    const image = document.getElementById('certificate-viewer-image');
    const close = document.getElementById('certificate-close');
    const status = document.getElementById('certificate-viewer-status');
    let opener = null;

    image.addEventListener('load', () => {
        if (!viewer.open) return;
        image.hidden = false;
        status.hidden = true;
    });
    image.addEventListener('error', () => {
        if (!viewer.open) return;
        image.hidden = true;
        status.textContent = 'The image could not be loaded. Close the viewer and try again.';
        status.hidden = false;
    });

    document.querySelectorAll('[data-certificate-view]').forEach(link => {
        link.addEventListener('click', event => {
            if (event.button !== 0 || event.metaKey || event.ctrlKey ||
                event.shiftKey || event.altKey || viewer.open) return;
            event.preventDefault();
            opener = link;
            const heading = link.closest('.certificate-card')?.querySelector('h3');
            title.textContent = heading?.textContent.trim() || 'Certificate';
            image.alt = 'Original image: ' + title.textContent;
            image.hidden = true;
            status.textContent = 'Loading original image…';
            status.hidden = false;
            viewer.showModal();
            document.documentElement.classList.add('certificate-dialog-open');
            image.src = link.href;
        });
    });

    close.addEventListener('click', () => viewer.close());
    viewer.addEventListener('click', event => {
        if (event.target === viewer) viewer.close();
    });
    viewer.addEventListener('close', () => {
        document.documentElement.classList.remove('certificate-dialog-open');
        image.hidden = true;
        image.removeAttribute('src');
        status.hidden = true;
        opener?.focus({preventScroll: true});
        opener = null;
    });
});
