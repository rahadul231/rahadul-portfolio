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
        const legacy = hash === '#cert-flyrank-ml' || hash === '#cert-flyrank-ai';
        const target = document.getElementById(legacy ? 'cert-flyrank' : hash.slice(1));
        if (!target?.classList.contains('certificate-card')) return;
        const wasHidden = target.hidden;
        if (wasHidden) applyFilter('All');
        if (scroll && legacy) history.replaceState(history.state, '', '#cert-flyrank');
        if (scroll && (wasHidden || legacy)) target.scrollIntoView({block: 'start'});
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
    const choices = document.getElementById('certificate-viewer-choices');
    const chooseAgain = document.getElementById('certificate-choose-again');
    const originalFooter = document.getElementById('certificate-original-footer');
    const originalPdf = document.getElementById('certificate-original-pdf');
    let opener = null;

    function ordinaryClick(event) {
        return event.button === 0 && !event.metaKey && !event.ctrlKey &&
            !event.shiftKey && !event.altKey;
    }

    function clearPreview() {
        image.hidden = true;
        image.removeAttribute('src');
        status.hidden = true;
        originalFooter.hidden = true;
        originalPdf.removeAttribute('href');
        chooseAgain.hidden = true;
        viewer.classList.remove('has-pdf');
    }

    function showChoices() {
        clearPreview();
        title.textContent = 'FlyRank — Choose a certificate';
        viewer.classList.add('is-chooser');
        choices.hidden = false;
        choices.querySelector('[data-certificate-choice]')?.focus({preventScroll: true});
    }

    function showCertificate(link, grouped = false) {
        clearPreview();
        choices.hidden = true;
        viewer.classList.remove('is-chooser');
        const heading = link.closest('.certificate-card')?.querySelector('h3');
        title.textContent = link.dataset.certificateTitle || heading?.textContent.trim() || 'Certificate';
        const preview = link.dataset.certificatePreview;
        const isPdf = Boolean(preview);
        originalFooter.hidden = !isPdf;
        chooseAgain.hidden = !grouped;
        viewer.classList.toggle('has-pdf', isPdf);
        if (isPdf) originalPdf.href = link.href;
        image.alt = (isPdf ? 'Full-page PDF preview: ' : 'Original image: ') + title.textContent;
        status.textContent = isPdf ? 'Loading certificate preview…' : 'Loading original image…';
        status.hidden = false;
        image.src = preview ? new URL(preview, document.baseURI).href : link.href;
        close.focus({preventScroll: true});
    }

    function openViewer(link) {
        opener = link;
        viewer.showModal();
        document.documentElement.classList.add('certificate-dialog-open');
    }

    image.addEventListener('load', () => {
        if (!viewer.open || !choices.hidden || !image.getAttribute('src')) return;
        image.hidden = false;
        status.hidden = true;
    });
    image.addEventListener('error', () => {
        if (!viewer.open || !choices.hidden || !image.getAttribute('src')) return;
        image.hidden = true;
        status.textContent = 'The image could not be loaded. Close the viewer and try again.';
        status.hidden = false;
    });

    document.querySelectorAll('[data-certificate-view]').forEach(link => {
        link.addEventListener('click', event => {
            if (!ordinaryClick(event) || viewer.open) return;
            event.preventDefault();
            openViewer(link);
            showCertificate(link);
        });
    });

    document.querySelectorAll('[data-certificate-group]').forEach(link => {
        link.addEventListener('click', event => {
            if (!ordinaryClick(event) || viewer.open) return;
            event.preventDefault();
            openViewer(link);
            showChoices();
        });
    });

    choices.querySelectorAll('[data-certificate-choice]').forEach(link => {
        link.addEventListener('click', event => {
            if (!ordinaryClick(event) || !viewer.open) return;
            event.preventDefault();
            showCertificate(link, true);
        });
    });

    chooseAgain.addEventListener('click', showChoices);
    close.addEventListener('click', () => viewer.close());
    viewer.addEventListener('click', event => {
        if (event.target === viewer) viewer.close();
    });
    viewer.addEventListener('close', () => {
        document.documentElement.classList.remove('certificate-dialog-open');
        clearPreview();
        choices.hidden = true;
        viewer.classList.remove('is-chooser');
        opener?.focus({preventScroll: true});
        opener = null;
    });
});
