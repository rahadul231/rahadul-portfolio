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

        if (count) count.textContent = visible + ' certificate' + (visible === 1 ? '' : 's');
    }));
});
