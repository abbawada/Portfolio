/* Case shelf engine, shared by projects.html and the Wada Ring stop panels.
   Extracted from the inline script projects.html shipped with; the case
   markup, the chrome, the flip stage and every interaction are unchanged.
   mount() takes the elements the page provides and returns a controller.
   layout: 'grid' skips the horizontal-shelf mechanics for a panel grid. */
(function () {
    'use strict';
        var ICONS = {
            wearables: '<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="9" y="3" width="10" height="22" rx="5"></rect><circle cx="14" cy="10" r="1.6" fill="currentColor" stroke="none"></circle><line x1="9" y1="17" x2="19" y2="17"></line></svg>',
            robotics: '<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="6" y="11" width="16" height="12" rx="2"></rect><circle cx="11.5" cy="17" r="1.4" fill="currentColor" stroke="none"></circle><circle cx="16.5" cy="17" r="1.4" fill="currentColor" stroke="none"></circle><line x1="14" y1="11" x2="14" y2="6"></line><circle cx="14" cy="4.5" r="1.4"></circle></svg>',
            iot: '<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="14" cy="21" r="1.6" fill="currentColor" stroke="none"></circle><path d="M8.5 15.5a8 8 0 0 1 11 0"></path><path d="M5 11.5a13 13 0 0 1 18 0"></path></svg>',
            quests: '<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M14 4 L22 14 L14 24 L6 14 Z"></path><path d="M21 4.5 L22.2 7 L24.7 8.2 L22.2 9.4 L21 12 L19.8 9.4 L17.3 8.2 L19.8 7 Z" fill="currentColor" stroke="none"></path></svg>',
            tokens: '<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="14" cy="14" r="10"></circle><path d="M8.5 17.5 L12 13.5 L14.5 16 L19.5 10.5"></path><circle cx="19.5" cy="10.5" r="1.2" fill="currentColor" stroke="none"></circle></svg>'
        };

        /* Case chrome: vector spine mounted over the art per the Design chrome
           SPEC (600 by 900 grid, spine 12%). The opaque spine guarantees a
           correct monogram, category and serial over whatever the art bakes
           into that band. Rating boxes and the author line ship baked in the
           cover art. All text is live SVG text; page grain supplies texture. */
        var CHROME_MONO = '<g transform="translate(16 22) scale(0.4167)" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><rect x="10.5" y="10.5" width="75" height="75" rx="17"></rect><path d="M23 61 L32 35 L41 61"></path><path d="M26.5 52.5 L37.5 52.5"></path><path d="M46 35 L52.5 61 L59 40 L65.5 61 L72 35"></path></g>';

        function chromeLabel(cat) {
            return cat === 'Side Quests' ? 'SIDE QUEST' : cat.toUpperCase();
        }

        /* V1.1 Part 6: the era spine. A district stripe across the top of the
           spine band (Wearables gold, Token Economics green, the rest cool
           grey, paper on a coloured spine) and a WADA RING edition tag above
           the serial. Art, monogram, wordmark and serial are as they were. */
        var SPINE_STRIPE = { 'Wearables': '#c6a15b', 'Token Economics': '#3fa565', 'Robotics': '#9aa8b4', 'IoT': '#9aa8b4', 'Side Quests': '#9aa8b4' };

        function chromeSVG(c) {
            var label = chromeLabel(c.cat);
            var stripe = c.spineColor ? '#f7f5f0' : (SPINE_STRIPE[c.cat] || '#9aa8b4');
            return '<svg class="case-chrome" viewBox="0 0 600 900" aria-hidden="true" focusable="false">' +
                '<rect width="72" height="900" fill="' + (c.spineColor || '#141414') + '"></rect>' +
                '<rect width="72" height="9" fill="' + stripe + '"></rect>' +
                '<line x1="71.25" y1="0" x2="71.25" y2="900" stroke="#FFFFFF" stroke-opacity="0.14" stroke-width="1.5"></line>' +
                CHROME_MONO +
                '<text transform="translate(36 108) rotate(90)" dominant-baseline="central" font-family="&#39;Chakra Petch&#39;,sans-serif" font-weight="600" font-style="italic" font-size="30" letter-spacing="10.2" fill="#FFFFFF">' + label + '</text>' +
                '<text x="36" y="866" text-anchor="middle" font-family="&#39;Chakra Petch&#39;,sans-serif" font-weight="600" font-style="italic" font-size="6.5" letter-spacing="1.2" fill="#FFFFFF" fill-opacity="0.85">WADA RING</text>' +
                '<text x="36" y="882" text-anchor="middle" font-family="&#39;Schibsted Grotesk&#39;,sans-serif" font-weight="600" font-size="9" letter-spacing="0.2" fill="#FFFFFF" fill-opacity="0.8">' + c.serial + '</text>' +
                '</svg>';
        }

        /* Cover files are swappable; nothing below depends on image contents. */
        var CASES = [
            { id: 'betta', cat: 'Wearables', title: 'Betta', serial: 'AWUS-30250', dom: '#27211b',
              line: 'Make your best form a habit.',
              blurb: 'Your own shot, not a textbook one. Two sensors, on the back of your hand and your forearm, read every shot, and the sleeve buzzes when your form is right.',
              video: { src: 'videos/betta_court_rep.mp4', poster: 'images/betta_poster_court.jpg', w: 720, h: 1280,
                       alt: 'A player shoots a free throw in the Betta sleeve',
                       cap: 'FIRST COURT SESSION · 21 OF 28 REPS BUZZED.' },
              shots: [],
              /* capture: true mounts the recorded-rep graphic from betta-capture.js
                 (the 4 Aug 2026 curl session on the rig) beside the hero. Its
                 kicker says "one session", which next to the court clip read as
                 the same session, and that label is not this file's to change,
                 so the court clip stands alone here; the rig keeps its place on
                 betta.html with its own dated caption. */
              capture: false,
              links: [['VIEW FULL CASE STUDY', 'betta.html'], ['TRAINBETTA.TECH', 'https://trainbetta.tech']] },
            { id: 'posture-cue', cat: 'Wearables', title: 'Posture Cue', serial: 'AWUS-30311', dom: '#78625a',
              line: 'Wearable that tracks spinal alignment and cues you upright after 15 seconds of slouching.',
              blurb: 'Your spine keeps the score. Posture Cue tracks your alignment through the whole day and cues you upright after 15 seconds of slouching.',
              shots: [{ src: 'images/Posture_Cue_Thumbnail.jpg', w: 1382, h: 1450, alt: 'Posture Cue prototype held up' }],
              links: [['WATCH ON YOUTUBE', 'https://www.youtube.com/watch?v=Hr_AOARKWCw']] },
            { id: 'visual-mapping', cat: 'Robotics', title: 'Visual Mapping for Autonomous Robots', serial: 'AWUS-30342', dom: '#1c1f19',
              line: 'Simulation software for autonomous mobile robots to optimize routes and prevent factory congestion.',
              blurb: 'Five robots. Eighteen shelves. One quiet night shift. Plan the routes, dodge the pileups, and keep the warehouse floor moving until morning.',
              shots: [{ src: 'images/Visual_Mapping_Robot.jpg', w: 1064, h: 1044, alt: 'Warehouse simulation screen' }],
              links: [['GITHUB', 'https://github.com/abbawada/Robot-Facility'], ['WATCH ON YOUTUBE', 'https://www.youtube.com/watch?v=rWP7KaduHdg']] },
            { id: 'bluetooth-car', cat: 'Robotics', title: 'Bluetooth Car', serial: 'AWUS-30188', dom: '#693e29', spineColor: '#A31621',
              line: 'Bluetooth-controlled robot car.',
              blurb: 'Strip the shell, keep the wires. Pair your phone, drop the hammer, and drive the breadboard like you built it. Because you did.',
              shots: [{ src: 'images/Bluetooth_Car.jpg', w: 1162, h: 998, alt: 'Breadboard robot car' }],
              links: [['WATCH ON YOUTUBE', 'https://www.youtube.com/watch?v=rMxsd21XIwQ']] },
            { id: 'home-temp-monitor', cat: 'IoT', title: 'Home Temperature Monitor', serial: 'AWUS-30129', dom: '#77655b',
              line: 'IoT unit that logs temperature and humidity in real time.',
              blurb: 'Every degree on record. The little red unit on the shelf logs temperature and humidity around the clock and never asks for a day off.',
              shots: [{ src: 'images/Home_monitor.jpg', w: 1186, h: 1048, alt: 'Temperature monitor display' }],
              links: [['WATCH THE DEMO', 'videos/Temp_Home_Monitor.mp4']] },
            { id: 'yield-vaults', cat: 'Token Economics', title: 'Plume Token Yield Vaults', serial: 'AWUS-30366', dom: '#2d2315',
              line: 'A yield vault design with its own risk rating system',
              blurb: 'Behind this door, yield. A vault design for Plume native tokens with its own risk rating system and an allocation formula tuned for higher native yield.',
              shots: [],
              links: [['VIEW PROJECT DOCUMENT', 'https://1drv.ms/x/c/933edcbe437d6d8e/IQCObX1Dvtw-IICT8QAAAAAAAZDvoEZcrmQfKaM4GBRI_Q0']] },
            { id: 'ethereum-validators', cat: 'Token Economics', title: 'Ethereum Validators', serial: 'AWUS-30402', dom: '#171716',
              line: 'An incentive design that pushes Ethereum toward more validators',
              blurb: 'The network is only as strong as its validators. An incentive design that pushes Ethereum toward more of them.',
              shots: [],
              links: [['VIEW PRESENTATION', 'https://docs.google.com/presentation/d/1iWLCOoLZ2Rc2Mj3XaIiYThyZ5qNMzqDJLamOjiv3Fmw/edit?usp=sharing']] }
        ];
        var FILTERS = [
            { key: 'All', icon: null },
            { key: 'Wearables', icon: ICONS.wearables },
            { key: 'Robotics', icon: ICONS.robotics },
            { key: 'IoT', icon: ICONS.iot },
            { key: 'Token Economics', icon: ICONS.tokens }
        ];


        /* The projects without cover art yet. They appear as rows under a
           panel grid until their cases exist; text verbatim from the plain list.
           Skydiving has no cover and no case: its only link is the reel. */
        var EXTRA = [
            { id: 'wheelchair', cat: 'Side Quests', title: 'Wheelchair basketball', serial: 'AWUS-30437',
              line: 'Volunteering with adaptive sports programs.',
              video: { src: 'videos/Wheelchair_Basketball.mp4', poster: 'images/wheelchair_poster.jpg', w: 1280, h: 720, alt: 'Wheelchair basketball video' } },
            { id: 'medici', cat: 'Side Quests', title: 'The Medici Network', serial: 'AWUS-30475',
              line: 'I built research packets on the speakers and themes ahead of Medici LA 26. After the event, I wrote the 10 Key Takeaways report and produced it print-ready.' },
            { id: 'learn-photon2', cat: 'IoT', title: 'Learn Photon 2', serial: 'AWUS-30533',
              line: 'Interactive 3D lessons for USC\'s smart-devices course on the Particle Photon 2.',
              links: [['OPEN THE LESSONS', 'https://learn-photon2.vercel.app']] },
            { id: 'skydiving', cat: 'Wearables', title: 'Skydiving', serial: 'AWUS-30510',
              line: 'A jump instrument in the making: barometer, LiDAR, GPS, haptics.',
              links: [['WATCH THE REEL', 'https://www.instagram.com/reel/Ddv8Qr_gruP/']] }
        ];

    function mount(opts) {
        var zone = opts.zone || null;
        var plain = opts.plain || null;
        var shelf = opts.shelf;
        var stage = opts.stage;
        var filters = opts.filters || null;
        var shelfPrev = opts.prev || null;
        var shelfNext = opts.next || null;
        var cases = opts.cases || CASES;
        var filterList = filters ? (opts.filterList || FILTERS) : [];
        var grid = opts.layout === 'grid';
        var onCase = opts.onCase || null;   /* which project case is on stage, for the circuit's live order */
        var extra = opts.extra || null;     /* a .plain-group under the shelf for the projects without a case */
        var bound = [];   /* every listener this mount adds (document, window, the stage, the shelf, the chips), removed by destroy() */
        var cleanup = []; /* teardown steps that are not a removeEventListener */
        function on(target, type, fn, o) { target.addEventListener(type, fn, o); bound.push([target, type, fn, o]); }
        if (!shelf || !stage) return null;
        if (plain) plain.hidden = true;
        if (zone) zone.hidden = false;

        var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
        var filter = 'All';
        var focused = 0;
        var flipped = null;   /* the CASES entry currently on stage */

        var chips = [];   /* the filter chips this mount appended, removed by destroy() */
        filterList.forEach(function (f) {
            var b = document.createElement('button');
            b.className = 'chip'; b.type = 'button';
            b.setAttribute('aria-pressed', String(f.key === filter));
            b.innerHTML = (f.icon || '') + '<span>' + f.key + '</span>';
            chips.push(b);
            on(b, 'click', function () {
                filter = f.key;
                chips.forEach(function (c, i) {
                    c.setAttribute('aria-pressed', String(filterList[i].key === filter));
                });
                closeStage(true);
                focused = 0;
                render();
            });
            filters.appendChild(b);
        });

        function visibleCases() {
            return cases.filter(function (c) {
                return filter === 'All' || c.cat === filter;
            });
        }

        var dragMoved = false;

        function render() {
            shelf.innerHTML = '';
            visibleCases().forEach(function (c, i) {
                var el = document.createElement('div');
                el.className = 'pcase';
                el.tabIndex = 0;
                el.setAttribute('role', 'button');
                el.setAttribute('data-cat', c.cat);
                el.setAttribute('aria-label', c.title + ', ' + c.cat + ' project. Press Enter to flip the case.');
                var eager = i < 3 ? '' : ' loading="lazy"';
                el.innerHTML =
                    '<div class="pcase-box">' +
                      '<div class="pcase-spine3d" aria-hidden="true"><span>' + c.title + '</span></div>' +
                      '<div class="pcase-front" style="background-color:' + c.dom + '">' +
                        '<img src="covers/' + c.id + '.webp" alt="' + c.title + ' game case cover" width="1024" height="1536"' + eager + ' decoding="async">' +
                        chromeSVG(c) +
                        '<div class="pcase-grain" aria-hidden="true"></div>' +
                        '<div class="pcase-gloss" aria-hidden="true"></div>' +
                        '<div class="pcase-lip" aria-hidden="true"></div>' +
                      '</div>' +
                    '</div>';
                el.addEventListener('click', function () { if (!dragMoved) openStage(c, el); });
                el.addEventListener('keydown', function (e) {
                    if (e.key === 'Enter' || e.key === ' ') { openStage(c, el); e.preventDefault(); }
                });
                el.addEventListener('pointermove', function (e) {
                    if (reduced.matches) return;
                    var r = el.getBoundingClientRect();
                    var px = (e.clientX - r.left) / r.width - 0.5;
                    var py = (e.clientY - r.top) / r.height - 0.5;
                    el.style.setProperty('--tx', (py * -7) + 'deg');
                    el.style.setProperty('--ty', (px * 10) + 'deg');
                    el.style.setProperty('--gx', (px * 130 + 50) + '%');
                });
                el.addEventListener('pointerleave', function () {
                    el.style.setProperty('--tx', '0deg');
                    el.style.setProperty('--ty', '0deg');
                });
                shelf.appendChild(el);
            });
            syncShelfNav();
            renderExtra();
        }

        /* The projects without a case yet, as rows under the shelf, in the same
           filter as the cases. The circuit's Projects panel lists them the same way. */
        function renderExtra() {
            if (!extra) return;
            var list = extra.querySelector('ul');
            var rows = EXTRA.filter(function (x) { return filter === 'All' || x.cat === filter; });
            extra.hidden = !rows.length;
            if (!list) return;
            list.innerHTML = rows.map(function (x) {
                var link = x.links && x.links[0];
                var h = '<li>' + (link
                    ? '<a href="' + link[1] + '" target="_blank" rel="noopener noreferrer">' + x.title + ' &rarr;</a> '
                    : x.title + '. ') + x.line;
                if (x.video) {
                    h += '<video controls preload="none" poster="' + x.video.poster + '" src="' + x.video.src +
                         '" width="' + x.video.w + '" height="' + x.video.h + '" playsinline aria-label="' + x.video.alt + '"></video>';
                }
                return h + '</li>';
            }).join('');
        }

        /* Shelf arrows: the visible cue that the shelf scrolls. Shown only
           when the cases overflow, dimmed at either end, and each press
           moves a screen of cases with one held over for context. */
        function shelfPad() {
            return parseFloat(getComputedStyle(shelf).paddingLeft) || 0;
        }

        function syncShelfNav() {
            if (!shelfPrev || !shelfNext) return;
            var over = shelf.scrollWidth - shelf.clientWidth > 2;
            shelfPrev.hidden = !over;
            shelfNext.hidden = !over;
            if (!over) return;
            shelfPrev.disabled = shelf.scrollLeft <= 1;
            shelfNext.disabled = shelf.scrollLeft + shelf.clientWidth >= shelf.scrollWidth - 1;
        }

        function stepShelf(d) {
            var kids = shelf.children, n = kids.length;
            if (!n) return;
            var pad = shelfPad();
            var caseW = kids[0].offsetWidth;
            var gap = n > 1 ? kids[1].offsetLeft - kids[0].offsetLeft - caseW : 0;
            /* the first case at least half in view counts as the lead case */
            var first = 0;
            for (var i = 0; i < n; i++) {
                if (kids[i].offsetLeft - pad >= shelf.scrollLeft - caseW / 2) { first = i; break; }
            }
            var perView = Math.max(1, Math.floor((shelf.clientWidth - pad * 2 + gap) / (caseW + gap)));
            var step = Math.max(1, perView - 1);
            focused = Math.max(0, Math.min(n - 1, first + d * step));
            shelf.scrollTo({ left: kids[focused].offsetLeft - pad, behavior: reduced.matches ? 'auto' : 'smooth' });
        }

        if (shelfPrev && shelfNext) {
            on(shelfPrev, 'click', function () { stepShelf(-1); });
            on(shelfNext, 'click', function () { stepShelf(1); });
            on(shelf, 'scroll', syncShelfNav, { passive: true });
            on(window, 'resize', syncShelfNav);
        }

        var PLATE = { 'Wearables': 'wearables', 'Robotics': 'robotics', 'IoT': 'iot', 'Token Economics': 'tokens', 'Side Quests': 'quests' };

        /* A landscape panel crops a phone photo through the middle, which on
           these shots is a torso. Portrait sources sit higher. */
        function shotPos(s) {
            return s.h > s.w * 1.2 ? 'center 28%' : 'center';
        }

        /* Left panel of the spread: a hero shot that fills the panel, with the
           other shots as a strip that swaps into it. Cases with no shots get a
           typographic plate so the panel is never dead space. */
        function mediaHTML(c) {
            /* a video hero autoplays muted while the case is open; the
               caption is the only words on the media side, and one button
               stops the picture itself (under reduced motion it starts it).
               The button keeps the site's top-right corner: the shooter
               stands a quarter in from the left, so his raised ball is never
               there. In the stacked spread (under 920px) the picture fills
               the top of the card and the case's close X sits in that corner,
               so there the button drops 2.75rem, about 15px under the X
               (34px tall, 10px from the card's top); the top-left corner was
               tried first and sat on the ball at the set. Set here because
               styles.css is not this module's file; one rule in the 919px
               media block, .back-hero .video-motion-toggle { top: 2.75rem },
               would replace the inline style. */
            if (c.video) {
                var v = c.video;
                var stacked = window.innerWidth < 920;   /* the same break as stageSize() and the stacked-spread media query */
                return '<div class="back-hero is-video">' +
                       '<video src="' + v.src + '" poster="' + v.poster + '" muted loop playsinline ' +
                           'preload="metadata"' + (reduced.matches ? '' : ' autoplay') +
                           ' width="' + v.w + '" height="' + v.h + '" aria-label="' + v.alt + '"></video>' +
                       '<button class="video-motion-toggle" type="button" aria-pressed="false"' + (stacked ? ' style="top:2.75rem"' : '') + '>Play video</button>' +
                       (v.cap ? '<p class="back-vcap">' + v.cap + '</p>' : '') +
                       '</div>';
            }
            if (!c.shots.length) {
                return '<div class="back-plate">' + (ICONS[PLATE[c.cat]] || '') +
                       '<span>' + chromeLabel(c.cat) + '</span></div>';
            }
            var s = c.shots[0];
            return '<div class="back-hero">' +
                   '<img src="' + s.src + '" alt="' + s.alt + '" width="' + s.w + '" height="' + s.h +
                   '" style="object-position:' + shotPos(s) + '" decoding="async"></div>';
        }

        function frontHTML(c) {
            return '<img src="covers/' + c.id + '.webp" alt="" width="1024" height="1536" decoding="async">' +
                   chromeSVG(c) +
                   '<div class="pcase-grain" aria-hidden="true"></div>';
        }

        function backHTML(c) {
            var h = '<div class="back-inner" style="--dom:' + c.dom + '">';
            h += '<button class="back-close" type="button" aria-label="Close ' + c.title + '">&#10005;</button>';
            h += '<div class="back-media">' + mediaHTML(c) + '</div>';
            h += '<div class="back-info">';
            h += '<p class="back-kicker"><span>' + chromeLabel(c.cat) + '</span></p>';
            h += '<h2 class="back-title">' + c.title + '</h2>';
            h += '<p class="back-line">' + c.line + '</p>';
            if (c.capture) h += '<div class="back-live" data-live></div>';
            h += '<div class="back-bar">';
            h += '<span class="back-serial">' + c.serial + '</span>';
            h += '<span class="back-barcode" aria-hidden="true"></span>';
            h += '<span class="back-links">' + c.links.map(function (l) {
                var ext = l[1].indexOf('http') === 0;
                return '<a href="' + l[1] + '"' + (ext ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' + l[0] + '</a>';
            }).join('') + '</span>';
            h += '</div></div></div>';
            return h;
        }

        /* The case keeps its 2:3 shape on the shelf, then opens out to a
           landscape spread as it flips, so the back has room for the media and
           the gist side by side. The front face stays at case size throughout. */
        function stageSize() {
            var vw = window.innerWidth, vh = window.innerHeight;
            var caseH = Math.min(vh * 0.8, 620);
            var caseW = caseH * (2 / 3);
            if (caseW > vw * 0.86) { caseW = vw * 0.86; caseH = caseW * 1.5; }
            var wide = vw >= 920;
            return {
                caseW: caseW,
                caseH: caseH,
                w: wide ? Math.min(vw * 0.9, 1060) : Math.max(caseW, Math.min(vw * 0.92, 560)),
                h: wide ? caseH : Math.max(caseH, Math.min(vh * 0.82, 700))
            };
        }

        var stageIndex = -1;
        var stageSource = null;
        var stageTimer = null;
        var swapTimer = null;  /* the 170 ms case swap in stepStage */
        var closing = false;   /* an animated close is in flight */
        var openToken = 0;     /* bumped on every open and close: late frames of an old open do nothing */

        /* the transform that puts the centred case over a shelf slot */
        function slotTransform(r, sz) {
            var sx = r.width / sz.caseW, sy = r.height / sz.caseH;
            var dx = r.left + r.width / 2 - window.innerWidth / 2;
            var dy = r.top + r.height / 2 - window.innerHeight / 2;
            return 'translate(' + dx + 'px,' + dy + 'px) scale(' + sx + ',' + sy + ')';
        }

        function openStage(c, sourceEl) {
            if (flipped) return;
            clearTimeout(stageTimer);
            stageTimer = null;
            closing = false;
            var token = ++openToken;
            flipped = c;
            if (onCase) onCase(c.id, 'open');
            stageSource = sourceEl;
            stageIndex = visibleCases().indexOf(c);
            var r = sourceEl.getBoundingClientRect();
            var sz = stageSize();
            stage.hidden = false;
            stage.classList.remove('is-in', 'is-open');
            stage.innerHTML =
                '<div class="stage-backdrop"></div>' +
                '<button class="stage-nav prev" type="button" aria-label="Previous project">&#8249;</button>' +
                '<button class="stage-nav next" type="button" aria-label="Next project">&#8250;</button>' +
                '<p class="stage-hint">Arrow keys for the next case &middot; Esc closes</p>' +
                '<div class="flipper" role="dialog" aria-modal="true" aria-label="' + c.title + ' case, back cover">' +
                  '<div class="flip3d">' +
                    '<div class="flip-face flip-front" style="background-color:' + c.dom + '">' + frontHTML(c) + '</div>' +
                    '<div class="flip-face flip-back">' + backHTML(c) + '</div>' +
                  '</div>' +
                '</div>';
            document.body.classList.add('stage-open');
            var flipper = stage.querySelector('.flipper');
            flipper.style.setProperty('--case-w', sz.caseW + 'px');
            flipper.style.setProperty('--case-h', sz.caseH + 'px');
            flipper.style.width = sz.caseW + 'px';
            flipper.style.height = sz.caseH + 'px';
            /* beat one: the case lifts from its shelf slot to the centre.
               beat two: it turns over and opens out, the chrome following. */
            if (reduced.matches) {
                flipper.style.width = sz.w + 'px';
                flipper.style.height = sz.h + 'px';
                flipper.classList.add('flipped');
                stage.classList.add('is-in', 'is-open');
            } else {
                flipper.style.transform = slotTransform(r, sz);
                requestAnimationFrame(function () {
                    requestAnimationFrame(function () {
                        if (token !== openToken) return;
                        stage.classList.add('is-in');
                        flipper.style.transform = 'translate(0,0) scale(1)';
                        stageTimer = setTimeout(function () {
                            flipper.style.width = sz.w + 'px';
                            flipper.style.height = sz.h + 'px';
                            flipper.classList.add('flipped');
                            stage.classList.add('is-open');
                        }, 240);
                    });
                });
            }
            var close = stage.querySelector('.back-close');
            if (close) close.focus({ preventScroll: true });
            wireVideo();
            if (c.capture) mountCapture();
        }

        /* the clip's own play/pause; its listeners live on nodes the close discards */
        function wireVideo() {
            var hero = stage.querySelector('.back-hero.is-video');
            if (!hero) return;
            var vid = hero.querySelector('video'), btn = hero.querySelector('.video-motion-toggle');
            if (!vid || !btn) return;
            function sync() {
                var playing = !vid.paused && !vid.ended;
                btn.textContent = playing ? 'Pause video' : 'Play video';
                btn.setAttribute('aria-pressed', String(playing));
            }
            btn.addEventListener('click', function () {
                if (vid.paused) vid.play().catch(sync); else vid.pause();
            });
            vid.addEventListener('play', sync);
            vid.addEventListener('pause', sync);
            sync();
        }

        /* step through the shelf without leaving the spread */
        function stepStage(d) {
            if (!flipped) return;
            var list = visibleCases();
            if (list.length < 2) return;
            stageIndex = (stageIndex + d + list.length) % list.length;
            var c = list[stageIndex];
            flipped = c;
            if (onCase) onCase(c.id, 'open');
            stageSource = shelf.children[stageIndex] || stageSource;
            var flipper = stage.querySelector('.flipper');
            flipper.classList.add('swapping');
            dropCapture();
            heldClip = false; heldLive = false;
            /* the swap timer carries the open token: a close inside its 170 ms
               (destroy, a filter chip, a reduced-motion Esc) empties the stage
               and bumps the token, and the late callback then does nothing */
            var token = openToken;
            clearTimeout(swapTimer);
            swapTimer = setTimeout(function () {
                swapTimer = null;
                if (token !== openToken || !flipped) return;
                var front = stage.querySelector('.flip-front');
                if (!front) return;
                front.style.backgroundColor = c.dom;
                front.innerHTML = frontHTML(c);
                stage.querySelector('.flip-back').innerHTML = backHTML(c);
                flipper.setAttribute('aria-label', c.title + ' case, back cover');
                flipper.classList.remove('swapping');
                if (stageSource && !grid) {
                    shelf.scrollTo({ left: stageSource.offsetLeft - 48, behavior: 'auto' });
                }
                wireVideo();
                if (c.capture) mountCapture();
            }, reduced.matches ? 0 : 170);
        }

        var capPanel = null;

        function dropCapture() {
            if (capPanel) { capPanel.destroy(); capPanel = null; }
        }

        function mountCapture() {
            var slot = stage.querySelector('[data-live]');
            if (!slot || !window.__bettaCapture) return;
            dropCapture();
            capPanel = window.__bettaCapture.mount(slot);
        }

        /* the reverse: chrome away, turn back to the cover and draw in,
           then settle into the shelf slot as the blur clears */
        /* the stage emptied and hidden: the end of every close */
        function settle(back) {
            closing = false;
            stageTimer = null;
            clearTimeout(swapTimer);
            swapTimer = null;
            stage.hidden = true;
            stage.innerHTML = '';
            stage.classList.remove('is-in', 'is-open');
            document.body.classList.remove('stage-open');
            if (back) back.focus({ preventScroll: true });
        }

        function closeStage(instant) {
            if (!flipped) {
                /* an animated close may still be in flight: an instant close (destroy,
                   a filter change) finishes it now, so no timer of ours fires later on
                   a stage another engine has taken over */
                if (instant && closing) { clearTimeout(stageTimer); settle(null); }
                return;
            }
            clearTimeout(stageTimer);
            stageTimer = null;
            openToken++;
            dropCapture();
            flipped = null;
            heldClip = false; heldLive = false;
            if (onCase) onCase(null, 'close');
            stageIndex = -1;
            var back = stageSource;
            stageSource = null;
            var flipper = stage.querySelector('.flipper');
            if (instant || reduced.matches || !flipper) { settle(instant ? null : back); return; }
            var sz = stageSize();
            closing = true;
            stage.classList.remove('is-open');
            flipper.style.width = sz.caseW + 'px';
            flipper.style.height = sz.caseH + 'px';
            flipper.classList.remove('flipped');
            stageTimer = setTimeout(function () {
                var r = back ? back.getBoundingClientRect() : null;
                if (r && r.right > 0 && r.left < window.innerWidth) {
                    flipper.style.transform = slotTransform(r, sz);
                } else {
                    flipper.style.transform = 'scale(0.9)';
                    flipper.style.opacity = '0';
                }
                stage.classList.remove('is-in');
                stageTimer = setTimeout(function () { settle(back); }, 320);
            }, 360);
        }

        /* Clicking the case no longer dismisses it: the spread is the content.
           Closing is the X, Esc, or a deliberate press and release on the
           backdrop outside the case. */
        var downOnBackdrop = false;

        on(stage, 'pointerdown', function (e) {
            downOnBackdrop = e.target.classList.contains('stage-backdrop');
        });

        on(stage, 'click', function (e) {
            var t = e.target;
            if (t.closest('.back-close')) { closeStage(); return; }
            var nav = t.closest('.stage-nav');
            if (nav) { stepStage(nav.classList.contains('next') ? 1 : -1); return; }
            if (t.classList.contains('stage-backdrop') && downOnBackdrop) closeStage();
        });

        /* an Escape that closes a case ends there: under reduced motion the
           close settles synchronously and body.stage-open is already gone by
           the time the event reaches window, where the Wada Ring's nav gates
           on that class (and honours defaultPrevented) and the poster
           fallback gates on the class alone; without this, one Esc closed
           the case and the panel behind it together */
        on(document, 'keydown', function (e) {
            if (e.key === 'Escape') {
                if (flipped) { e.preventDefault(); e.stopPropagation(); closeStage(); }
                return;
            }
            if (e.key === 'Tab' && flipped) trapTab(e);
        });

        /* A live change to reduced motion, or the tab going to the background,
           stops the open case's clip and its rep graphic (betta.html's rig
           video does the same through script.js). Back in view, or with motion
           allowed again, only what this code stopped resumes; a clip the
           visitor paused stays paused. The graphic is driven through its own
           Pause button, so betta-capture.js needs no change. */
        var heldClip = false, heldLive = false;
        function heroVideo() { return stage.querySelector('.back-hero.is-video video'); }
        function liveButton(playing) {
            return stage.querySelector('[data-live] .live-play[aria-pressed="' + playing + '"]');
        }
        function holdMotion() {
            var vid = heroVideo();
            if (vid && !vid.paused) { vid.pause(); heldClip = true; }
            var b = liveButton(true);
            if (b) { b.click(); heldLive = true; }
        }
        function releaseMotion() {
            if (reduced.matches || document.hidden) return;
            if (heldClip) {
                heldClip = false;
                var vid = heroVideo();
                if (vid && vid.paused) vid.play().catch(function () {});
            }
            if (heldLive) {
                heldLive = false;
                var b = liveButton(false);
                if (b) b.click();
            }
        }
        function onMotionChange() { if (reduced.matches) holdMotion(); else releaseMotion(); }
        if (typeof reduced.addEventListener === 'function') {
            on(reduced, 'change', onMotionChange);
        } else if (typeof reduced.addListener === 'function') {
            reduced.addListener(onMotionChange);
            cleanup.push(function () { reduced.removeListener(onMotionChange); });
        }
        on(document, 'visibilitychange', function () {
            if (document.hidden) holdMotion(); else releaseMotion();
        });

        /* aria-modal says the spread is the whole page while it is open, so Tab
           cycles through the stage's own controls instead of walking out under
           the backdrop. Shift+Tab cycles the other way; Esc still closes. */
        function trapTab(e) {
            var list = [].filter.call(
                stage.querySelectorAll('button, a[href], input, select, textarea, video[controls], [tabindex]:not([tabindex="-1"])'),
                function (el) { return !el.disabled && el.getClientRects().length > 0; });
            if (!list.length) return;
            var first = list[0], last = list[list.length - 1], a = document.activeElement;
            var inside = stage.contains(a);
            if (e.shiftKey) {
                if (!inside || a === first) { last.focus(); e.preventDefault(); }
            } else if (!inside || a === last) {
                first.focus(); e.preventDefault();
            }
        }

        /* drag to scroll; a grid has nothing to scroll */
        var dragging = false, startX = 0, startLeft = 0;
        if (!grid) {
            on(shelf, 'pointerdown', function (e) {
                dragging = true; dragMoved = false;
                startX = e.clientX; startLeft = shelf.scrollLeft;
                shelf.classList.add('dragging');
            });
            on(window, 'pointermove', function (e) {
                if (!dragging) return;
                var dx = e.clientX - startX;
                if (Math.abs(dx) > 6) dragMoved = true;
                shelf.scrollLeft = startLeft - dx;
            });
            on(window, 'pointerup', function () {
                dragging = false;
                shelf.classList.remove('dragging');
            });
            on(shelf, 'wheel', function (e) {
                if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
                    /* round 8: at either end the wheel goes on scrolling the page, which the shelf no longer traps */
                    if (e.deltaY > 0 ? shelf.scrollLeft + shelf.clientWidth >= shelf.scrollWidth - 1 : shelf.scrollLeft <= 0) return;
                    shelf.scrollLeft += e.deltaY;
                    e.preventDefault();
                }
            }, { passive: false });
        }

        /* arrow keys, a supplement */
        on(window, 'keydown', function (e) {
            if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
            var t = e.target;
            if (t && (t.tagName === 'VIDEO' || t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable)) return;
            if (flipped) { stepStage(e.key === 'ArrowRight' ? 1 : -1); e.preventDefault(); return; }
            var n = shelf.children.length;
            if (!n) return;
            focused = e.key === 'ArrowRight' ? Math.min(focused + 1, n - 1) : Math.max(focused - 1, 0);
            var el = shelf.children[focused];
            el.focus({ preventScroll: true });
            if (!grid) shelf.scrollTo({ left: el.offsetLeft - 48, behavior: reduced.matches ? 'auto' : 'smooth' });
            if (window.__wave) {
                var r = el.getBoundingClientRect();
                window.__wave.setFocus(r.left + r.width / 2, r.top + r.height / 2, true);
            }
            e.preventDefault();
        });

        render();
        return {
            render: render,
            openStage: openStage,
            closeStage: closeStage,
            stepStage: stepStage,
            visibleCases: visibleCases,
            destroy: function () {
                closeStage(true);
                bound.forEach(function (b) { b[0].removeEventListener(b[1], b[2], b[3]); });
                bound = [];
                cleanup.forEach(function (f) { f(); });
                cleanup = [];
                /* the engine's own nodes go with it: the cases (and the
                   listeners on them), the rows under the shelf, the chips it
                   appended and the arrows it showed. A dead engine must not
                   be able to open a stage nothing can close. */
                shelf.innerHTML = '';
                if (extra) {
                    var list = extra.querySelector('ul');
                    if (list) list.innerHTML = '';
                    extra.hidden = true;
                }
                chips.forEach(function (b) { if (b.parentNode) b.parentNode.removeChild(b); });
                chips = [];
                if (shelfPrev) shelfPrev.hidden = true;
                if (shelfNext) shelfNext.hidden = true;
            }
        };
    }

    window.CaseShelf = { ICONS: ICONS, CASES: CASES, FILTERS: FILTERS, EXTRA: EXTRA, chromeSVG: chromeSVG, chromeLabel: chromeLabel, mount: mount };
})();
