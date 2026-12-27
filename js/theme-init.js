/**
 * Restore the saved theme before the stylesheet paints the page.
 * Loaded in <head>; keep the storage key aligned with scripts.js.
 * The HTML default remains dark if storage is unavailable.
 */
(function () {
    try {
        var t = localStorage.getItem('rahadul-portfolio-theme');
        if (t === 'light' || t === 'dark') {
            document.documentElement.dataset.theme = t;
        }
    } catch (e) {}
})();
