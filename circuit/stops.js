/* Wada Ring, what each stop opens. Phase 4.
   Every block of copy here is verbatim from the pages it came from
   (about.html, betta.html, memora.html, dreama.html, writing.html,
   projects.html) and uses the same
   classes, so styles.css renders it as it does there. Cases come from
   cases.js, the engine projects.html runs on, laid out as a grid. */
export function createStops(L, dom) {
    'use strict';
    let engine = null;
    /* round 6: a live piece mounts inside a panel and is loaded only when
       its stop opens. Round 7: the lab (circuit/lab.js), the drawn timeline
       of building Betta, moved from the Betta stop to its own stop,
       Journey (05 since round 8), and plays on the map as well; the skydiving tile left the
       Projects grid, because the jump now happens on the map, from the
       helicopter. A mount returns a controller with destroy(); a failed
       import leaves the panel as it was, so nothing here can take a stop
       down with it. */
    const V = '17.0';
    const live = [];   // mounted controllers, torn down on clear()
    const REEL = 'https://www.instagram.com/reel/Ddv8Qr_gruP/';
    function mountLive(path, fn) {
        return import('./' + path + '?v=' + V).then(fn).catch(err => { if (window.console) console.warn('live piece skipped', path, err); });
    }

    /* the same three groups as about.html */
    const SKILLS = [
        ['Hardware', ['Embedded firmware (C++)', 'Arduino', 'ESP32', 'Particle Photon 2', 'XIAO nRF52840', 'IMUs (BNO085, LSM6DSV16X)', 'Haptics', 'Circuit design', 'Soldering', 'KiCad', 'Fusion 360', '3D printing', 'IoT']],
        ['Programming and tools', ['Python', 'C++', 'C#', 'SQL', 'R', 'NumPy', 'VectorBT', 'MATLAB', 'React', 'Three.js', 'TypeScript', 'Tableau', 'Excel', 'Claude Code']],
        ['Finance and strategy', ['Financial modeling (LBO, DCF, M&A)', 'Valuation', 'Quantitative analysis', 'Risk management', 'A/B testing', 'Tokenomics research', 'Data analysis']]
    ];
    const LINKEDIN = 'https://www.linkedin.com/in/abbawada1/';
    const RESUME = 'mailto:abba.wada10@gmail.com?subject=Resume%20request';
    const out = (href, label, cls) => '<a href="' + href + '" target="_blank" rel="noopener noreferrer" class="' + (cls || 'ring-pill') + '">' + label + '</a>';
    const MAIL = 'mailto:abba.wada10@gmail.com';
    /* round 8: the About stop opens the tour: one field's route, from the
       names in layout.js */
    const routes = () => '<div class="ring-routes" role="group" aria-label="Choose what the tour shows">' +
        Object.keys(L.ROUTE_NAMES).map(k => '<button type="button" class="ring-pill" data-route="' + k + '">' + L.ROUTE_NAMES[k] + '</button>').join('') + '</div>';
    /* a product's stop: its picture as one big link to its own page, the
       line, how it is designed to work, today's status, and the ways in */
    const product = o =>
        line(o.line) +
        '<a class="ring-hero' + (o.tall ? ' is-tall' : '') + '" href="' + o.page + '" aria-label="The ' + o.name + ' page">' +
            '<img src="' + o.img + '" alt="' + o.alt + '" width="' + o.w + '" height="' + o.h + '" decoding="async">' +
            '<span class="ring-hero-go">The ' + o.name + ' page <span aria-hidden="true">&rarr;</span></span>' +
        '</a>' +
        '<p class="ring-cap">' + o.cap + '</p>' +
        '<h3 class="ring-h">' + o.headline + '</h3>' +
        '<p class="ring-sub">' + o.sub + '</p>' +
        '<p class="ring-label">How ' + o.name + ' is designed to work</p>' +
        '<ol class="ring-steps">' + o.steps.map(t => '<li>' + t + '</li>').join('') + '</ol>' +
        '<p class="ring-status">' + o.did + '</p>' +
        '<p class="ring-status">' + o.status + '</p>' +
        '<p class="ring-lab-links">' + o.links + '</p>';

    const grid = ids => '<div class="ring-grid" data-cases="' + ids.join(',') + '" aria-label="Project cases"></div>';
    const line = text => '<p class="ring-panel-line">' + text + '</p>';

    const T = {
        about: () =>
            '<h3 class="ring-h">I studied economics at USC, and I build wearable hardware.</h3>' +
            '<p class="ring-sub">BA Economics, minor in Mathematical Finance, May 2026. Now building Betta (a basketball shooting sleeve), Memora (an ear-worn camera), and Dreama (a screen that clips to a book).</p>' +
            '<p class="ring-label">Follow along: what do you want to see?</p>' +
            routes() +
            '<p class="ring-lab-links ring-contact-links"><a href="' + MAIL + '" class="ring-pill ring-pill-ink">Email me</a>' + out(LINKEDIN, 'LinkedIn') +
                '<a href="' + RESUME + '" class="ring-pill">Ask for my resume</a></p>' +
            '<section class="about-body">' +
                '<p class="about-description">I\'m currently reading <em>East of Eden</em> by John Steinbeck.</p>' +
                '<p class="about-description">I love running, bike rides, filmmaking, and watching Arsenal or Formula One.</p>' +
            '</section>' +
            '<figure class="ring-portrait"><img src="images/page_halftone.png" alt="" width="2956" height="3768" loading="lazy" decoding="async"></figure>' +
            '<section class="about-section skills">' +
                '<h2 class="about-h">Technical Skills</h2>' +
                SKILLS.map(([group, list]) => '<h3 class="skills-group">' + group + '</h3><div class="skills-grid">' + list.map(s => '<span>' + s + '</span>').join('') + '</div>').join('') +
            '</section>',

        /* round 7: the stop is the way to the Betta site, the sleeve from its hero as one big link */
        betta: () =>
            line('a personalized haptic shooting sleeve') +
            '<a class="ring-hero" href="https://trainbetta.tech" target="_blank" rel="noopener noreferrer" aria-label="trainbetta.tech, the Betta site, opens in a new tab">' +
                '<picture><source type="image/webp" srcset="images/betta_sleeve_hero-800.webp 800w, images/betta_sleeve_hero-1600.webp 1600w" sizes="(max-width: 760px) 92vw, 520px">' +
                '<img src="images/betta_sleeve_hero-1600.jpg" srcset="images/betta_sleeve_hero-800.jpg 800w, images/betta_sleeve_hero-1600.jpg 1600w" sizes="(max-width: 760px) 92vw, 520px" alt="A player lining up a shot in the black Betta sleeve" width="1600" height="900" decoding="async"></picture>' +
                '<span class="ring-hero-go">trainbetta.tech <span aria-hidden="true">&#8599;</span></span>' +
            '</a>' +
            '<h3 class="ring-h">Make your best form a habit.</h3>' +
            '<p class="ring-sub">Two sensors read every shot, one on the back of the hand and one on the forearm. The sleeve buzzes when your form is right.</p>' +
            '<p class="ring-status">I soldered the boards and wrote the C++ firmware with Claude Code. The first prototype ran on a court on Oct 8, 2026; a second board passed every sensor and motor test on Nov 2, 2026.</p>' +
            '<p class="ring-status">Top 4 of 221 at USC\'s 2026 New Venture Seed Competition, with a $10,000 award.</p>' +
            '<p class="ring-lab-links"><a href="betta.html" class="ring-pill ring-pill-ink">The Betta page</a><button type="button" class="ring-pill" data-go="journey">The journey</button></p>',

        memora: () => product({
            name: 'Memora', page: 'memora.html', line: 'an ear-worn camera for athletes, in design',
            img: 'images/memora_worn.jpg', w: 1000, h: 941, tall: true,
            alt: 'An athlete wearing Memora, a thin dark arm behind the ear with a small camera at the temple',
            cap: 'Concept image.',
            headline: 'Remembers every shot. Records none.',
            sub: 'Talk to your AI from behind your ear. Memora sees every shot you make and miss, and keeps no pictures.',
            steps: ['Ask out loud between sets, and hear the answer.', 'Makes and misses log themselves, with no camera on the hoop.', 'Each frame is read on the device, then erased.'],
            did: 'With Claude Code, I routed its first board in KiCad (six layers, zero design-rule errors) and drew its shell for 3D printing.',
            status: 'Designed, not built yet. Next: test whether a camera at the temple can call free-throw makes and misses 95% of the time, before any boards are ordered.',
            links: '<a href="memora.html" class="ring-pill ring-pill-ink">The Memora page</a><button type="button" class="ring-pill" data-go="betta">Betta feels the shot</button>'
        }),

        dreama: () => product({
            name: 'Dreama', page: 'dreama.html', line: 'a screen that clips to your book, in design',
            img: 'images/dreama_finishes.jpg', w: 1400, h: 782,
            alt: 'Three Dreamas on steel clips above three open novels, in gold, rose gold, and silver',
            cap: 'Concept design.',
            headline: 'You turn the pages. Dreama paints the places.',
            sub: 'A thin screen that clips to your book and paints each scene as you read.',
            steps: ['Clip Dreama to your book\'s back cover.', 'Read. Dreama\'s camera follows your page.', 'The story reaches a new place. Dreama paints it.'],
            did: 'With Claude Code, I laid out its first ESP32-P4 board in KiCad (four layers, zero design-rule errors) and drew a first build to 3D print.',
            status: 'Tested in simulation: Dreama found the open page 16 times out of 16. The first Dreama is ready to build.',
            links: '<a href="dreama.html" class="ring-pill ring-pill-ink">The Dreama page</a>' + out('https://dreama-site.vercel.app', 'Try it on a page &#8599;')
        }),

        education: () =>
            '<section class="about-section education">' +
                '<h2 class="about-h">Education</h2>' +
                '<p><strong>University of Southern California</strong> | Los Angeles, CA</p>' +
                '<p>Bachelor of Arts, Economics - Dean Scholar (Academic Merit Scholarship)</p>' +
                '<p>Minor: Mathematical Finance | Graduated May 2026</p>' +
                '<p>Hardware and Wearable Devices coursework, Viterbi School of Engineering</p>' +
                '<p>Courses: Making Smart Devices: Electronics and Wearables, Materials Science, Database Systems, Econometrics, Statistics for Economists, Financial Markets, and Economic Applications of Machine Learning</p>' +
            '</section>' +
            '<section class="betta-milestones ring-award">' +
                '<div class="betta-stats"><div class="betta-stat">' +
                    '<span class="betta-stat-headline">Top 4 of 221</span>' +
                    '<p>Betta placed 4th of 221 teams at USC\'s 2026 New Venture Seed Competition and received a $10,000 award.</p>' +
                '</div></div>' +
                '<figure class="betta-cheque">' +
                    '<img src="images/betta_nvsc_cheque.jpg" alt="Accepting the $10,000 NVSC award at USC" width="1170" height="1594" loading="lazy" decoding="async">' +
                    '<figcaption>Accepting the award at USC, April 2026.</figcaption>' +
                '</figure>' +
            '</section>',

        economics: () =>
            '<ul class="ring-work">' +
                '<li><strong>Plume Token Yield Vaults</strong>A yield product for Plume Network\'s token, with my own risk rating and allocation formula, built to earn more than the network\'s existing offerings. ' +
                    '<a href="https://1drv.ms/x/c/933edcbe437d6d8e/IQCObX1Dvtw-IICT8QAAAAAAAZDvoEZcrmQfKaM4GBRI_Q0" target="_blank" rel="noopener noreferrer">Open the spreadsheet &#8599;</a></li>' +
                '<li><strong>Ethereum Validators</strong>With a classmate, an incentive system for validators that makes the network more decentralized. ' +
                    '<a href="https://docs.google.com/presentation/d/1iWLCOoLZ2Rc2Mj3XaIiYThyZ5qNMzqDJLamOjiv3Fmw/edit?usp=sharing" target="_blank" rel="noopener noreferrer">Read the slides &#8599;</a></li>' +
            '</ul>' +
            '<p class="ring-status">Skills: financial modeling (LBO, DCF, M&amp;A), valuation, quantitative analysis, risk management, A/B testing, Python, SQL, and Excel.</p>' +
            grid(['yield-vaults', 'ethereum-validators']) +
            '<section class="plain-projects ring-rows" aria-label="Side Quests">' +
                '<div class="plain-group"><h2 class="section-h">Side Quests</h2><ul class="plain-list">' +
                    '<li>The Medici Network. I built research packets on the speakers and themes ahead of Medici LA 26. After the event, I wrote the 10 Key Takeaways report and produced it print-ready.</li>' +
                '</ul></div>' +
            '</section>',

        writing: () =>
            line('essays on Medium') +
            '<div class="publications-list">' +
                '<a href="https://medium.com/@abbaquant/redeeming-the-internets-original-sin-x402-autonomous-economies-6ca416807e53" target="_blank" rel="noopener noreferrer" class="publication-item">' +
                    '<div class="publication-date">NOV 22, 2025</div>' +
                    '<div class="publication-content"><h2 class="publication-title">Redeeming the Internet\'s Original Sin: X402 Autonomous Economies</h2>' +
                    '<p class="publication-hook">The web never learned to move money, so it sold ads; a dormant HTTP status code could finally fix that.</p></div>' +
                '</a>' +
                '<a href="https://medium.com/@abbawada_63188/a-new-hope-13b7e42c79bd" target="_blank" rel="noopener noreferrer" class="publication-item">' +
                    '<div class="publication-date">JUL 22, 2024</div>' +
                    '<div class="publication-content"><h2 class="publication-title">A New Hope</h2>' +
                    '<p class="publication-hook">A year of getting past self-doubt, choosing to build before writing the novel, and learning that execution beats the perfect concept.</p></div>' +
                '</a>' +
                '<a href="https://medium.com/@abbawada_63188/the-world-is-yours-de54e80b2fb3" target="_blank" rel="noopener noreferrer" class="publication-item">' +
                    '<div class="publication-date">MAY 10, 2024</div>' +
                    '<div class="publication-content"><h2 class="publication-title">The World is Yours</h2>' +
                    '<p class="publication-hook">On plans that feel too big, told through Shadrack, a formerly homeless engineer I built alongside.</p></div>' +
                '</a>' +
            '</div>' +
            '<p class="ring-viewall"><a href="https://medium.com/@abbawada_63188" target="_blank" rel="noopener noreferrer" class="publications-view-all">VIEW ALL →</a></p>',

        projects: () =>
            line('wearables, robots, IoT, and lessons') +
            '<p class="ring-lab-links"><button type="button" class="ring-pill ring-pill-ink" data-go="memora">Now building: Memora</button><button type="button" class="ring-pill ring-pill-ink" data-go="dreama">Now building: Dreama</button></p>' +
            grid(['posture-cue', 'visual-mapping', 'bluetooth-car', 'home-temp-monitor']) +
            '<p class="ring-panel-line">Learn Photon 2: interactive 3D lessons for USC\'s smart-devices course. ' +
                '<a href="https://learn-photon2.vercel.app" target="_blank" rel="noopener noreferrer" class="ring-inline-link">Try the lessons &rarr;</a></p>' +
            '<p class="ring-panel-line ring-sky-line">Skydiving, in the making: a jump instrument with a barometer, LiDAR, GPS, and haptics. ' +
                '<a href="' + REEL + '" target="_blank" rel="noopener noreferrer" class="ring-inline-link">The reel &rarr;</a></p>' +
            (dom.canJump && dom.canJump() ? '<p class="ring-lab-links"><button type="button" class="ring-pill" data-jump>Jump from the helicopter</button></p>' : '') +
            '<section class="plain-projects ring-rows" aria-label="Side Quests">' +
                '<div class="plain-group"><h2 class="section-h">Side Quests</h2><ul class="plain-list">' +
                    '<li>Wheelchair basketball. Volunteering with adaptive sports programs.' +
                        '<video controls preload="none" poster="images/wheelchair_poster.jpg" src="videos/Wheelchair_Basketball.mp4" width="1280" height="720" playsinline aria-label="Wheelchair basketball video"></video>' +
                    '</li>' +
                '</ul></div>' +
            '</section>',

        /* round 7: the lab, the drawn timeline of building Betta, at whatever stage the screen on the map is showing */
        journey: () =>
            line('building Betta, from a robot car to the sleeve') +
            '<div class="ring-lab" data-live="lab"></div>' +
            '<p class="ring-lab-links">' + out('https://trainbetta.tech', 'trainbetta.tech &#8599;') + '<a href="betta.html" class="ring-pill">The Betta page</a></p>',

        contact: () =>
            '<section class="about-section contact">' +
                '<h2 class="about-h">Contact</h2>' +
                '<p class="contact-sub">Let\'s build something together</p>' +
                '<div class="contact-info">' +
                    '<a href="mailto:abba.wada10@gmail.com" class="contact-link"><span class="contact-label">Email</span><span class="contact-value">abba.wada10@gmail.com</span></a>' +
                    '<button type="button" class="ring-copy" data-copy="abba.wada10@gmail.com" aria-live="polite">Copy email</button>' +
                    '<a href="' + LINKEDIN + '" target="_blank" rel="noopener noreferrer" class="contact-link"><span class="contact-label">LinkedIn</span><span class="contact-value">linkedin.com/in/abbawada1</span></a>' +
                    '<a href="' + RESUME + '" class="contact-link"><span class="contact-label">Resume</span><span class="contact-value">Ask for my resume by email</span></a>' +
                '</div>' +
            '</section>'
    };

    function render(loc) {
        clear();
        const body = dom.panelBody;
        body.innerHTML = T[loc.id] ? T[loc.id]() : '';
        const g = body.querySelector('.ring-grid');
        if (g && window.CaseShelf) {
            const ids = g.dataset.cases.split(',');
            const cases = ids.map(id => window.CaseShelf.CASES.find(c => c.id === id)).filter(Boolean);
            engine = window.CaseShelf.mount({ shelf: g, stage: dom.stage, cases, layout: 'grid', onCase: dom.onCase });
        }
        const labEl = body.querySelector('[data-live="lab"]');
        if (labEl) {
            const token = ++renderToken;
            mountLive('lab.js', m => {
                if (token !== renderToken || !labEl.isConnected) return;
                const ctl = m.mountLab(labEl, { start: dom.labStart ? dom.labStart() : 0,
                    onInteract: () => { if (dom.onCase) dom.onCase('betta', 'row'); },
                    onStage: i => { if (dom.onLabStage) dom.onLabStage(i); } });   // a scrub here moves the screen on the map too
                if (ctl) live.push(ctl);
            });
        }
        const jumpBtn = body.querySelector('[data-jump]');
        if (jumpBtn) jumpBtn.addEventListener('click', () => { if (dom.onJump) dom.onJump(); });
        for (const b of body.querySelectorAll('[data-go]')) b.addEventListener('click', () => { if (dom.onGo) dom.onGo(b.dataset.go); });
        for (const b of body.querySelectorAll('[data-route]')) b.addEventListener('click', () => { if (dom.onRoute) dom.onRoute(b.dataset.route); });
        const copy = body.querySelector('.ring-copy');
        if (copy) copy.addEventListener('click', () => {
            const text = copy.dataset.copy;
            const done = () => { copy.textContent = 'Copied'; setTimeout(() => { copy.textContent = 'Copy email'; }, 1800); };
            if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, done);
            else done();
        });
    }
    let renderToken = 0;   // a mount that resolves after its panel closed must not land in the next one
    function clear() {
        renderToken++;
        while (live.length) { const ctl = live.pop(); try { ctl.destroy(); } catch (e) { /* already gone */ } }
        if (engine) { engine.destroy(); engine = null; }
        if (dom.onCase) dom.onCase(null, 'close');   // a live piece that was feeding a car stops feeding it
        dom.panelBody.innerHTML = '';
    }
    return { render, clear, engine: () => engine };
}
