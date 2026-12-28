/* Resume sidebar behavior adapted from Start Bootstrap Resume, MIT. */
document.addEventListener('DOMContentLoaded', () => {
    // ============================================================
    // 1. THEME — shared by portfolio, CV and booking pages
    // ============================================================
    const root = document.documentElement;

    /** Synchronize theme switch accessibility and mobile browser color. */
    const update = () => {
        const light = root.dataset.theme === 'light';
        document.querySelectorAll('.theme-toggle').forEach(b => {
            b.setAttribute('aria-checked', String(!light));
            b.title = light ? 'Switch to dark theme' : 'Switch to light theme';
        });
        document.querySelector('meta[name="theme-color"]')?.setAttribute('content', light ? '#F8FAFC' : '#0A192F');
    };

    update();
    document.querySelectorAll('.theme-toggle').forEach(b => b.addEventListener('click', () => {
        root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
        try {
            localStorage.setItem('rahadul-portfolio-theme', root.dataset.theme);
        } catch (e) {}
        update();
    }));

    // ============================================================
    // 2. NAVIGATION — homepage mobile menu and active section
    // ============================================================
    const toggle = document.querySelector('.navbar-toggler');
    const panel = document.getElementById('navbarResponsive');

    /** Close the mobile menu and update its accessibility state. */
    function close() {
        panel?.classList.remove('open');
        toggle?.setAttribute('aria-expanded', 'false');
    }

    toggle?.addEventListener('click', () => {
        const open = panel.classList.toggle('open');
        toggle.setAttribute('aria-expanded', String(open));
    });

    const links = [...document.querySelectorAll('#sideNav .nav-link')];
    const sections = links.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
    links.forEach(a => a.addEventListener('click', close));

    /** Highlight the section currently passing the viewport scroll threshold. */
    function active() {
        let current = sections[0];
        const offset = window.innerHeight * .34;
        for (const s of sections) {
            if (s.getBoundingClientRect().top <= offset) current = s;
        }
        if (!current) return;
        links.forEach(a => {
            const yes = a.hash === '#' + current.id;
            a.classList.toggle('active', yes);
            if (yes) a.setAttribute('aria-current', 'location');
            else a.removeAttribute('aria-current');
        });
    }

    // Throttle scroll updates to the browser's animation frame.
    let pending = false;
    window.addEventListener('scroll', () => {
        if (!pending) {
            pending = true;
            requestAnimationFrame(() => {
                active();
                pending = false;
            });
        }
    }, { passive: true });
    window.addEventListener('resize', active);
    active();

    // ============================================================
    // 3. OPTIONAL GOOGLE ANALYTICS — no network request before consent
    // Update the measurement ID here only if changing analytics properties.
    // Do not bypass the consent checks or attach analytics to booking form data.
    // ============================================================
    const id = 'G-PZPL67SBPR';
    const key = 'portfolio-analytics-consent';
    let loaded = false, choice = null;
    let tagState = 'idle';

    /** Read the visitor's saved consent, with an in-memory fallback. */
    function get() {
        try {
            return localStorage.getItem(key) || choice;
        } catch (e) {
            return choice;
        }
    }

    /** Store the visitor's explicit privacy choice. */
    function set(v) {
        choice = v;
        try {
            localStorage.setItem(key, v);
        } catch (e) {}
    }

    /** Load the analytics tag once, only from the affirmative consent path. */
    function start() {
        window['ga-disable-' + id] = false;
        if (loaded) return;
        loaded = true;
        tagState = 'loading';
        window.dataLayer = window.dataLayer || [];
        window.gtag = function () {
            window.dataLayer.push(arguments);
        };
        window.gtag('js', new Date());
        window.gtag('config', id, {
            allow_google_signals: false,
            allow_ad_personalization_signals: false,
            page_location: location.origin + location.pathname,
            page_referrer: document.referrer ? document.referrer.split(/[?#]/)[0] : ''
        });
        const s = document.createElement('script');
        s.async = true;
        s.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
        // Loading a script is not proof that Google receives visit data.
        s.addEventListener('load', () => {
            tagState = 'loaded';
            refresh();
        });
        s.addEventListener('error', () => {
            tagState = 'error';
            refresh();
        });
        document.head.appendChild(s);
    }

    const note = document.getElementById('analytics-note');
    const accept = document.getElementById('analytics-accept');
    const decline = document.getElementById('analytics-decline');

    /** Reflect the visitor's current analytics choice in the privacy notice. */
    function refresh() {
        if (!note) return;
        const v = get();
        if (v === 'yes') {
            if (tagState === 'error') {
                note.textContent = 'Analytics allowed, but the Google Analytics script could not load in this browser. You can withdraw consent.';
            } else if (tagState === 'loading') {
                note.textContent = 'Analytics allowed. Loading Google Analytics.';
            } else {
                note.textContent = 'Analytics allowed. You can withdraw consent below.';
            }
        } else if (v === 'no') {
            note.textContent = 'Analytics declined. You can change your choice at any time.';
        } else {
            note.textContent = 'Google Analytics is off unless you allow it. Google may use cookies and receive usage and device information. Meeting form data is not collected by this tag.';
        }

        // Make the saved choice clear; only the alternative action remains available.
        if (accept) {
            accept.disabled = v === 'yes';
            accept.setAttribute('aria-pressed', String(v === 'yes'));
            accept.textContent = v === 'yes' ? 'Analytics allowed' : 'Allow analytics';
        }
        if (decline) {
            decline.disabled = v === 'no';
            decline.setAttribute('aria-pressed', String(v === 'no'));
            decline.textContent = v === 'yes' ? 'Withdraw consent' : v === 'no' ? 'Analytics declined' : 'Decline analytics';
        }
    }

    accept?.addEventListener('click', () => {
        set('yes');
        start();
        refresh();
    });
    decline?.addEventListener('click', () => {
        set('no');
        window['ga-disable-' + id] = true;
        if (loaded) location.reload();
        else refresh();
    });
    if (note && get() === 'yes') start();
    refresh();
});
