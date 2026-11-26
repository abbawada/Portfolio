/* Wada Ring without WebGL: the rendered poster with the seven stops as
   clickable regions. Same panels, same content, no camera. */
export function mountPoster(L, dom, stops) {
    'use strict';
    const P = window.CircuitPoster;
    if (!P || !dom.poster) return null;
    const SVG = 'http://www.w3.org/2000/svg';
    const byId = {}; L.LOCATIONS.forEach(l => { byId[l.id] = l; });
    let open = null, returnTo = null, route = L.LAP;

    const box = document.createElement('div'); box.className = 'ring-poster-box';
    const img = document.createElement('img');
    img.src = P.image; img.width = P.width; img.height = P.height; img.decoding = 'async';
    img.alt = 'Wada Ring, an isometric circuit. Each stop opens a section of the portfolio.';
    box.appendChild(img);
    const svg = document.createElementNS(SVG, 'svg');
    svg.setAttribute('viewBox', '0 0 100 100'); svg.setAttribute('preserveAspectRatio', 'none');
    svg.classList.add('ring-poster-areas'); svg.setAttribute('aria-label', 'Stops on the map'); svg.setAttribute('role', 'group');
    for (const a of P.areas) {
        const loc = byId[a.id]; if (!loc) continue;
        const poly = document.createElementNS(SVG, 'polygon');
        poly.setAttribute('points', a.points.map(p => p[0].toFixed(2) + ',' + p[1].toFixed(2)).join(' '));
        poly.setAttribute('role', 'button'); poly.setAttribute('tabindex', '0');
        poly.setAttribute('aria-label', 'Stop ' + loc.num + ', ' + loc.name + ', ' + loc.section);
        poly.addEventListener('click', () => go(loc, poly));
        poly.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(loc, poly); } });
        svg.appendChild(poly);
        const pin = document.createElement('span'); pin.className = 'ring-pin is-live'; pin.setAttribute('aria-hidden', 'true');
        pin.style.left = a.label[0] + '%'; pin.style.top = a.label[1] + '%';
        pin.innerHTML = '<span class="ring-pin-dot"></span><span class="ring-pin-text"><span class="ring-pin-name"><span class="ring-pin-num">' + loc.num + '</span>' + loc.name + '</span></span>';
        box.appendChild(pin);
    }
    box.appendChild(svg);
    dom.poster.appendChild(box);
    dom.poster.hidden = false;

    /* without the world, the tour is the panel stepping through a route */
    function tour(key) {
        route = L.ROUTES[key] || L.LAP;
        const start = open === route[0] && key ? 1 : 0;
        go(byId[route[start]], dom.lapBtn);
    }
    function hops(id) {
        if (!dom.hopPrev || !dom.hopNext) return;
        const order = route.indexOf(id) > -1 ? route : L.LAP, i = order.indexOf(id), n = order.length;
        const prev = byId[order[(i - 1 + n) % n]], next = byId[order[(i + 1) % n]];
        dom.hopPrev.textContent = '\u2190 ' + prev.num + '  ' + prev.name; dom.hopPrev.dataset.id = prev.id;
        dom.hopNext.textContent = next.num + '  ' + next.name + ' \u2192'; dom.hopNext.dataset.id = next.id;
    }
    if (dom.hopPrev && dom.hopNext) for (const b of [dom.hopPrev, dom.hopNext]) b.addEventListener('click', () => go(byId[b.dataset.id], returnTo));
    if (dom.lapBtn) dom.lapBtn.addEventListener('click', () => tour(null));
    function go(loc, from) {
        open = loc.id; returnTo = from;
        dom.panelKicker.textContent = loc.num + ' ' + loc.section;
        dom.panelTitle.textContent = loc.name;
        dom.panel.dataset.id = loc.id;
        hops(loc.id);
        stops.render(loc);
        dom.panel.hidden = false; dom.panel.classList.add('is-open');
        dom.panel.scrollTop = 0;
        document.body.classList.add('ring-open');
        dom.panelClose.focus({ preventScroll: true });
    }
    function close() {
        if (!open) return;
        open = null;
        dom.panel.classList.remove('is-open'); dom.panel.hidden = true;
        document.body.classList.remove('ring-open');
        stops.clear();
        if (returnTo) { returnTo.focus({ preventScroll: true }); returnTo = null; }
    }
    dom.panelClose.addEventListener('click', close);
    window.addEventListener('keydown', e => {
        if (e.key === 'Escape' && !document.body.classList.contains('stage-open')) close();
    });
    return { go: id => { const loc = byId[id]; if (loc) go(loc, svg.querySelector('[aria-label*="' + loc.name + '"]')); }, tour, close, state: () => ({ open }) };
}
