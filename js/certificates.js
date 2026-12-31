/**
 * Filter homepage certificate cards and update the visible count.
 * When adding a card in index.html, use a data-category value matching
 * a filter button's data-filter (Awards, Training, Participation, Volunteering).
 */
document.addEventListener('DOMContentLoaded', () => {
    const buttons = [...document.querySelectorAll('.certificate-filter')];
    const cards = [...document.querySelectorAll('.certificate-card')];
    const count = document.getElementById('certificate-count');

    function applyFilter(filter) {

        // Set the current filter's visual and accessible pressed state.
        buttons.forEach(b => {
            const active = b.dataset.filter === filter;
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
    }

    buttons.forEach(button => button.addEventListener('click', () => applyFilter(button.dataset.filter)));

    // Reveal the right card even when a different category was selected.
    function revealTarget(hash, scroll = false) {
        const target = document.getElementById(hash.slice(1));
        if (!target?.classList.contains('certificate-card')) return;
        if (target.hidden) {
            applyFilter('All');
            if (scroll) target.scrollIntoView({block: 'start'});
        }
    }
    document.querySelectorAll('a[href^="#cert-"]').forEach(link => {
        link.addEventListener('click', () => revealTarget(link.hash));
    });
    window.addEventListener('hashchange', () => revealTarget(location.hash, true));
    revealTarget(location.hash, true);
});

/**
 * Accessible, responsive viewer. Original images are displayed unchanged; PDF documents use full-page previews
 * and a link to the original PDF. Hrefs provide a no-JS fallback.
 */
document.addEventListener('DOMContentLoaded', () => {
    const viewer = document.getElementById('certificate-dialog');
    if (!viewer || typeof viewer.showModal !== 'function') return;

    const title = document.getElementById('certificate-viewer-title');
    const image = document.getElementById('certificate-viewer-image');
    const close = document.getElementById('certificate-close');
    const status = document.getElementById('certificate-viewer-status');
    const originalFooter = document.getElementById('certificate-original-footer');
    const originalPdf = document.getElementById('certificate-original-pdf');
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
            const preview = link.dataset.certificatePreview;
            const isPdf = Boolean(preview);
            originalFooter.hidden = !isPdf;
            viewer.classList.toggle('has-pdf', isPdf);
            if (isPdf) originalPdf.href = link.href;
            image.alt = (isPdf ? 'Full-page PDF preview: ' : 'Original image: ') + title.textContent;
            image.hidden = true;
            status.textContent = isPdf ? 'Loading certificate preview…' : 'Loading original image…';
            status.hidden = false;
            viewer.showModal();
            document.documentElement.classList.add('certificate-dialog-open');
            image.src = preview ? new URL(preview, document.baseURI).href : link.href;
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
        originalFooter.hidden = true;
        originalPdf.removeAttribute('href');
        viewer.classList.remove('has-pdf');
        status.hidden = true;
        opener?.focus({preventScroll: true});
        opener = null;
    });
});
