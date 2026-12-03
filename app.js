/*
  Owner RFI flow prototype (case study)
  - Step order follows today's desktop flow.
  - Steps not redesigned are kept as close to today's flow as possible.
  - "New (V2)" swaps in the redesigned Address and Contact info steps and a short
    moment of delight before Contact info. "Current" shows today's versions.
  - Switch with the bar at the top, or with ?version=current | ?version=new
*/
(function () {
  'use strict';

  // ---------- Icons ----------
  const icon = {
    pin: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    lock: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2E6B47" stroke-width="2" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
    check: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2E6B47" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/></svg>',
    tick: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2E6B47" stroke-width="2.4" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>',
    down: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',
    left: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>',
    right: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
    minus: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M5 12h14"/></svg>',
    plus: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    home: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/></svg>',
    homes: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M2 12l6-5 6 5"/><path d="M4 11v8h8v-8"/><path d="M12 8l5-4 5 4"/><path d="M20 7v12h-4"/></svg>',
    key: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="8" cy="14" r="4"/><path d="M11 11l9-9M17 5l2 2M15 7l2 2"/></svg>',
    door: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M6 21V4h12v17"/><path d="M3 21h18"/><circle cx="14.5" cy="12.5" r=".8" fill="currentColor"/></svg>',
    cal: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/></svg>',
    tent: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 20L12 4l9 16z"/><path d="M12 20l-3-6h6z"/></svg>',
    clock: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    phone: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
    mail: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>'
  };

  // ---------- Flow definition (desktop order) ----------
  const STEPS = ['start', 'type', 'beds', 'address', 'renting', 'furnished', 'timeline', 'contact', 'book', 'done'];
  const PROGRESS = { start: 6, type: 14, beds: 26, address: 42, renting: 54, furnished: 66, timeline: 78, celebrate: 88, contact: 90, book: 96, done: 100 };
  const CHIPS = {
    start: 'Industry-low fees starting at 10%',
    type: 'Owners earn up to 18% more than the market',
    beds: 'Listed everywhere guests are looking',
    address: '$1M liability coverage on every booking',
    renting: 'Smarter pricing for more bookings',
    furnished: '4.8★ average guest reviews',
    timeline: 'Welcome your first guest faster'
  };
  const PHOTO_TONE = { start: '#9DB0A0', type: '#A8B79A', beds: '#B9AFA0', address: '#8FA88A', renting: '#A4B3A9', furnished: '#BDB3A6', timeline: '#9FB09B', contact: '#8EB3C2', book: '#8EB3C2', done: '#8EB3C2' };

  const params = new URLSearchParams(location.search);
  const state = {
    version: params.get('version') === 'current' ? 'current' : 'new',
    step: 'start',
    celebrating: false,
    a: {
      start: null, type: null, beds: 0,
      manual: false, optionsOpen: false,
      renting: null, furnished: null, timeline: null,
      first: '', last: '', email: '', phone: '',
      day: null, slot: null
    }
  };

  const $ = (sel, root) => (root || document).querySelector(sel);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const isNew = () => state.version === 'new';
  // History calls can be refused in sandboxed previews; the prototype still works without them.
  const hist = (fn, st, url) => { try { history[fn](st, '', url); } catch (err) { /* ignore */ } };

  // ---------- Shared bits ----------
  const option = (key, value, label, opts) => {
    const o = opts || {};
    const pressed = state.a[key] === value;
    return `<button type="button" class="option" data-action="pick" data-key="${key}" data-value="${esc(value)}" aria-pressed="${pressed}">
      ${o.icon || ''}<span>${esc(label)}${o.small ? `<small>${esc(o.small)}</small>` : ''}</span></button>`;
  };
  const banner = (html) => `<div class="banner">${icon.check}<p>${html}</p></div>`;
  const consent = (btn) => `<p class="fine">By providing your contact information and clicking "${btn}", you agree to be contacted by Evolve via email, calls, and texts. You also agree to Evolve's <a href="#" onclick="return false">Terms of Use</a> and <a href="#" onclick="return false">Privacy Policy</a>. Giving this consent is not a condition of purchase. Message and data rates may apply.</p>`;
  const phoneField = () => `<label class="field">Phone
      <span class="phone"><span class="cc">+1 ${icon.down}</span>
      <input type="tel" inputmode="tel" autocomplete="tel-national" placeholder="(XXX) XXX-XXXX" data-field="phone" value="${esc(state.a.phone)}"></span></label>`;
  const textField = (label, field, auto, type) => `<label class="field">${label}<input class="input" type="${type || 'text'}" autocomplete="${auto}" data-field="${field}" value="${esc(state.a[field] || "")}"></label>`;

  // ---------- Screens ----------
  const screens = {
    start: () => `
      <h1>How would you like to get started with Evolve?</h1>
      <div class="options">
        ${option('start', 'one', 'Looking to rent out my property', { icon: icon.home })}
        ${option('start', 'multi', 'Looking to rent out multiple properties', { icon: icon.homes })}
        ${option('start', 'buy', 'Looking to buy a property', { icon: icon.key })}
      </div>`,

    type: () => `
      <h1>Which of these best describes your property?</h1>
      <div class="options">
        ${option('type', 'home', 'A whole home or condo', { icon: icon.home, small: 'house, cabin, townhouse, studio, tiny home, etc.' })}
        ${option('type', 'room', 'A private room', { icon: icon.door })}
        ${option('type', 'timeshare', 'A timeshare', { icon: icon.cal })}
        ${option('type', 'other', 'Something else', { icon: icon.tent, small: 'tent, houseboat, or movable camper' })}
      </div>`,

    beds: () => `
      ${banner('<strong>Over 30,000 owners trust Evolve</strong> to rent out homes like yours.')}
      <h1>How many bedrooms does your property have?</h1>
      <div class="stepper">
        <button type="button" data-action="beds" data-delta="-1" aria-label="Fewer bedrooms" ${state.a.beds <= 0 ? 'disabled' : ''}>${icon.minus}</button>
        <output aria-live="polite" aria-label="Bedrooms">${state.a.beds}</output>
        <button type="button" data-action="beds" data-delta="1" aria-label="More bedrooms">${icon.plus}</button>
      </div>
      <button type="button" class="btn" data-action="next">Next</button>`,

    address: () => (isNew() ? addressNew() : addressCurrent()),

    renting: () => `
      ${banner('<strong>Good news: we already host guests near you,</strong> so we know what travelers there are looking for.')}
      <h1>Are you currently renting it out as a vacation rental?</h1>
      <div class="options">${option('renting', 'yes', 'Yes')}${option('renting', 'no', 'No')}</div>`,

    furnished: () => `
      ${banner('<strong>Over half of our new owners are first-time hosts,</strong> and we guide each one through every step.')}
      <h1>Will you be renting out your property furnished or unfurnished?</h1>
      <div class="options">${option('furnished', 'furnished', 'Furnished')}${option('furnished', 'unfurnished', 'Unfurnished')}</div>`,

    timeline: () => `
      <h1>How soon would you like to get started?</h1>
      <div class="options">
        ${option('timeline', 'asap', 'As soon as possible')}
        ${option('timeline', '90', 'Within 90 days')}
        ${option('timeline', '6mo', 'Within the next 6 months')}
        ${option('timeline', 'none', 'No firm timeframe')}
      </div>`,

    contact: () => (isNew() ? contactNew() : contactCurrent()),

    book: bookScreen,
    done: doneScreen
  };

  function addressCurrent() {
    return `
      <h1>What's the address?</h1>
      <label class="input-icon">${icon.pin}<input aria-label="Property address" autocomplete="street-address"></label>
      <button type="button" class="btn" data-action="next">Next</button>`;
  }

  function addressNew() {
    const a = state.a;
    const search = `
      <div class="enter" style="display:flex;flex-direction:column;gap:4px">
        <label class="input-icon">${icon.pin}<input aria-label="Property address" placeholder="Start typing your address" autocomplete="street-address"></label>
        <button type="button" class="linkbtn" data-action="manual" style="align-self:flex-start">Can't find it? Enter it manually</button>
      </div>`;
    const manual = `
      <div class="enter stack-14">
        ${textField('Street address', 'street', 'address-line1')}
        ${textField('Apt, suite, unit (optional)', 'unit', 'address-line2')}
        ${textField('City', 'city', 'address-level2')}
        <div class="grid-2">
          <label class="field">State
            <span class="select-wrap"><select class="input" autocomplete="address-level1">
              <option value="">Select</option>${US_STATES.map((s) => `<option>${s}</option>`).join('')}
            </select>${icon.down}</span>
          </label>
          ${textField('ZIP code', 'zip', 'postal-code')}
        </div>
        <button type="button" class="linkbtn" data-action="search" style="align-self:flex-start">Search for my address instead</button>
      </div>`;
    return `
      <div class="head">
        <h1>What's the property's address?</h1>
        <p class="sub">We use it to estimate what your home could earn and to confirm we serve your area.</p>
      </div>
      ${a.manual ? manual : search}
      <div class="note">${icon.lock}<p><strong>Your address stays private.</strong> We only use it to estimate earnings. We don't share it or contact anyone about it.</p></div>
      <button type="button" class="btn" data-action="next">Next</button>
      <p class="center-line">Don't own a property yet?
        <button type="button" class="linkbtn" data-action="options" aria-expanded="${a.optionsOpen}" aria-controls="other-options" style="display:inline-flex;align-items:center;gap:4px">Explore other options <span class="chev ${a.optionsOpen ? 'open' : ''}" style="display:inline-flex">${icon.down}</span></button>
      </p>
      <div id="other-options" class="opts ${a.optionsOpen ? 'open' : ''}">
        <div><div class="opts-card">
          <p style="font-weight:700;font-size:15px">Don't have a property yet?</p>
          <p style="font-size:13px;line-height:1.45;color:var(--ink-2)">You can still talk with an advisor about what owning a vacation rental with Evolve looks like.</p>
          <a href="#" onclick="return false">Talk with an advisor <span aria-hidden="true">→</span></a>
          <a href="#" onclick="return false">See what homes earn in top markets <span aria-hidden="true">→</span></a>
        </div></div>
      </div>`;
  }

  function contactCurrent() {
    const t = state.a.timeline;
    const callout = t === 'asap'
      ? '<strong>You could be live in as little as a week.</strong> We\'ll handle the photos, listing, and pricing to get you there.'
      : t === 'none'
        ? '<strong>No rush.</strong> We\'ll plan your photoshoot and listing around whenever you\'re ready.'
        : '<strong>That\'s plenty of time to get it right.</strong> We\'ll plan your photoshoot and listing around your start date.';
    return `
      <h1>Great! Let's see if we're a fit</h1>
      ${textField('First name', 'first', 'given-name')}
      ${textField('Last name', 'last', 'family-name')}
      ${textField('Email', 'email', 'email', 'email')}
      ${phoneField()}
      <button type="button" class="btn" data-action="next">Complete</button>
      ${banner(callout)}
      ${consent('Complete')}`;
  }

  function contactNew() {
    return `
      <div class="head" style="gap:4px">
        <h1>Where can we reach you?</h1>
        <p class="sub">A Vacation Rental Advisor will use these to reach you about your home and walk you through what it could earn.</p>
      </div>
      <div class="stack-10" style="margin-top:4px">
        <div class="grid-2">
          ${textField('First name', 'first', 'given-name')}
          ${textField('Last name', 'last', 'family-name')}
        </div>
        ${textField('Email', 'email', 'email', 'email')}
        ${phoneField()}
      </div>
      <section aria-labelledby="next-h" style="display:flex;flex-direction:column;gap:8px;margin-top:4px">
        <h2 id="next-h" class="label-strong">What happens next</h2>
        <ol class="timeline">
          <li><div class="rail"><span class="dot">1</span><span class="line"></span></div><div class="txt"><strong>Pick a time</strong>Book a free 15-minute call with an advisor.</div></li>
          <li><div class="rail"><span class="dot">2</span><span class="line"></span></div><div class="txt"><strong>Talk with your advisor</strong>Get your earnings estimate and ask anything.</div></li>
          <li><div class="rail"><span class="dot">3</span></div><div class="txt" style="padding-bottom:0"><strong>Decide what's next</strong>No commitment. It's your call.</div></li>
        </ol>
      </section>
      <div class="stack-10" style="margin-top:4px">
        <div class="note">${icon.lock}<p><strong>Your info stays private.</strong> We only use your details to follow up about your property. We never sell your info.</p></div>
        <button type="button" class="btn" data-action="next">Schedule call</button>
        ${consent('Schedule call')}
      </div>`;
  }

  // Booking dates: five days starting ten days out
  const DAYS = (() => {
    const out = [];
    const d = new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() + 10);
    for (let i = 0; i < 5; i++) {
      const x = new Date(d);
      x.setDate(d.getDate() + i);
      out.push(x);
    }
    return out;
  })();
  const SLOTS = ['5:30 AM', '6:00 AM', '6:30 AM', '7:00 AM', '7:30 AM', '8:00 AM', '8:30 AM', '9:00 AM', '9:30 AM', '10:00 AM'];
  const fmt = (d, o) => d.toLocaleDateString('en-US', o);

  function bookScreen() {
    const a = state.a;
    if (a.day === null) a.day = 4;
    const range = `${fmt(DAYS[0], { month: 'short', day: 'numeric' })} to ${fmt(DAYS[4], { month: 'short', day: 'numeric' })}`;
    return `
      <div class="head">
        <h1>Your home is a great fit. Let's talk!</h1>
        <p class="sub">A Vacation Rental Advisor will walk you through your estimate and answer your questions. Most calls take about 15 minutes.</p>
      </div>
      <div class="row-between"><p class="label-strong">${range}</p>
        <div class="arrows"><button type="button" aria-label="Previous days" disabled>${icon.left}</button><button type="button" aria-label="Next days" disabled>${icon.right}</button></div>
      </div>
      <div class="days" role="group" aria-label="Day">
        ${DAYS.map((d, i) => `<button type="button" class="day" data-action="day" data-i="${i}" aria-pressed="${a.day === i}">${fmt(d, { weekday: 'short' })}<strong>${fmt(d, { month: 'short', day: 'numeric' })}</strong></button>`).join('')}
      </div>
      <p class="caption">Times in Pacific Time</p>
      <p class="label-strong">Morning</p>
      <div class="slots" role="group" aria-label="Time">
        ${SLOTS.map((s) => `<button type="button" class="slot" data-action="slot" data-v="${s}" aria-pressed="${a.slot === s}">${s}</button>`).join('')}
      </div>
      <button type="button" class="btn" data-action="next" ${a.slot ? '' : 'disabled'}>Book a call</button>`;
  }

  function doneScreen() {
    const a = state.a;
    const day = DAYS[a.day || 0];
    const when = `${fmt(day, { weekday: 'short', month: 'short', day: 'numeric' })} at ${a.slot || '10:00 AM'}`;
    const phone = a.phone ? esc(a.phone) : 'the number you shared';
    const email = a.email ? esc(a.email) : 'your email';
    return `
      <h1>You're booked for ${esc(when)}</h1>
      <div class="booked">
        <div class="who"><span class="avatar" aria-hidden="true">VA</span><div><strong>Your Vacation Rental Advisor</strong><div style="color:var(--ink-3);font-size:12px">[Advisor name]</div></div></div>
        <div class="line-item">${icon.clock}<span>${esc(when)} Pacific Time</span></div>
        <div class="line-item">${icon.phone}<span>Your advisor will call ${phone}</span></div>
        <div class="line-item">${icon.mail}<span>A calendar invite is on its way to ${email}</span></div>
        <p style="margin:0;color:var(--ink-3);font-size:12px">Need to change the time? Use the link in your calendar invite.</p>
      </div>
      <hr class="sep">
      <h2 class="label-strong" style="font-size:16px">Get ready for your call</h2>
      <p class="label-strong" style="font-size:13px">On the call we will:</p>
      <ul class="checklist">
        <li>${icon.tick}Talk through your goals and timeline</li>
        <li>${icon.tick}Walk through your estimate and how Evolve works</li>
        <li>${icon.tick}Confirm a few details about your home</li>
      </ul>
      <div class="handy"><strong>Helpful to have handy</strong>
        <ul><li>Any HOA rules about short-term rentals</li><li>Permit requirements in your area, if you know them</li><li>When your home could be ready for guests</li></ul>
      </div>
      <button type="button" class="btn btn-outline" data-action="restart">Start over</button>`;
  }

  function celebrateScreen() {
    return `
      <button type="button" class="celebrate enter" data-action="skip" aria-label="Continue to the last step">
        <svg class="check-ring" viewBox="0 0 72 72" fill="none" stroke="#2E6B47" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="36" cy="36" r="32"/><path d="M23 37l9 9 17-19"/>
        </svg>
        <span class="copy">
          <h1>Your home's details are in</h1>
          <span class="sub">Nice work. One last step and you'll be talking with an advisor.</span>
          <span class="skip">Continuing…</span>
        </span>
      </button>`;
  }

  const US_STATES = ['Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware', 'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire', 'New Jersey', 'New Mexico', 'New York', 'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota', 'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington', 'West Virginia', 'Wisconsin', 'Wyoming'];

  // ---------- Render ----------
  let celebrateTimer = null;

  function render(opts) {
    const o = opts || {};
    const step = state.step;
    const key = state.celebrating ? 'celebrate' : step;
    $('#bar').style.width = PROGRESS[key] + '%';

    // Photo + chip. V2 removes the chip on the Address step.
    const chip = (step === 'address' && isNew()) || state.celebrating ? '' : (CHIPS[step] || '');
    $('#chip-bg').textContent = chip;
    $('#chip-strip').textContent = chip;
    const tone = PHOTO_TONE[step] || '#8FA88A';
    $('#photo-bg').style.background = tone;
    $('#photo-strip').style.background = tone;
    document.body.classList.toggle('hide-photo', ['contact', 'book', 'done'].includes(step) || state.celebrating);

    const screen = $('#screen');
    screen.innerHTML = state.celebrating ? celebrateScreen() : screens[step]();
    if (!o.keepAnim && !state.celebrating) {
      screen.classList.remove('enter', 'enter-up');
      void screen.offsetWidth;
      screen.classList.add(o.up ? 'enter-up' : 'enter');
    }

    document.querySelectorAll('.proto-switch button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.version === state.version)));
    if (o.focus !== false) {
      const h = screen.querySelector('h1');
      if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
    }
    if (o.scroll !== false) { window.scrollTo(0, 0); const c = $('.card'); if (c) c.scrollTop = 0; }
  }

  function go(step, opts) {
    state.step = step;
    state.celebrating = false;
    hist('pushState', { step }, urlFor(step));
    render(opts);
  }

  function urlFor(step) {
    const p = new URLSearchParams(location.search);
    p.set('version', state.version);
    return `${location.pathname}?${p.toString()}#${step}`;
  }

  function next() {
    const i = STEPS.indexOf(state.step);
    if (i < STEPS.length - 1) go(STEPS[i + 1]);
  }

  function celebrateThenContact() {
    state.celebrating = true;
    render({ focus: false });
    const btn = $('.celebrate');
    if (btn) btn.focus({ preventScroll: true });
    clearTimeout(celebrateTimer);
    celebrateTimer = setTimeout(() => finishCelebrate(), 1700);
  }
  function finishCelebrate() {
    clearTimeout(celebrateTimer);
    if (!state.celebrating) return;
    go('contact', { up: true });
  }

  function restart() {
    clearTimeout(celebrateTimer);
    Object.assign(state.a, { start: null, type: null, beds: 0, manual: false, optionsOpen: false, renting: null, furnished: null, timeline: null, first: '', last: '', email: '', phone: '', day: null, slot: null });
    go('start');
  }

  // ---------- Events ----------
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-action],[data-version]');
    if (!t) return;

    if (t.dataset.version) {
      state.version = t.dataset.version;
      clearTimeout(celebrateTimer);
      state.celebrating = false;
      hist('replaceState', { step: state.step }, urlFor(state.step));
      render({ focus: false, scroll: false });
      return;
    }

    const a = state.a;
    switch (t.dataset.action) {
      case 'pick': {
        a[t.dataset.key] = t.dataset.value;
        t.closest('.options').querySelectorAll('.option').forEach((b) => b.setAttribute('aria-pressed', String(b === t)));
        const from = state.step;
        setTimeout(() => {
          if (state.step !== from) return;
          if (from === 'timeline' && isNew()) celebrateThenContact();
          else next();
        }, 180);
        break;
      }
      case 'beds':
        a.beds = Math.max(0, a.beds + Number(t.dataset.delta));
        render({ keepAnim: true, focus: false, scroll: false });
        break;
      case 'next':
        next();
        break;
      case 'manual':
        a.manual = true;
        render({ keepAnim: true, focus: false, scroll: false });
        { const f = $('[data-field="street"]'); if (f) f.focus(); }
        break;
      case 'search':
        a.manual = false;
        render({ keepAnim: true, focus: false, scroll: false });
        { const f = $('.input-icon input'); if (f) f.focus(); }
        break;
      case 'options': {
        // Toggle in place so the CSS transition plays.
        a.optionsOpen = !a.optionsOpen;
        t.setAttribute('aria-expanded', String(a.optionsOpen));
        const panel = $('#other-options');
        panel.classList.toggle('open', a.optionsOpen);
        const chev = t.querySelector('.chev');
        if (chev) chev.classList.toggle('open', a.optionsOpen);
        break;
      }
      case 'day':
        a.day = Number(t.dataset.i);
        render({ keepAnim: true, focus: false, scroll: false });
        break;
      case 'slot':
        a.slot = t.dataset.v;
        render({ keepAnim: true, focus: false, scroll: false });
        break;
      case 'skip':
        finishCelebrate();
        break;
      case 'restart':
        restart();
        break;
    }
  });

  document.addEventListener('input', (e) => {
    const f = e.target.dataset && e.target.dataset.field;
    if (f) state.a[f] = e.target.value;
  });

  window.addEventListener('popstate', (e) => {
    clearTimeout(celebrateTimer);
    const step = (e.state && e.state.step) || (location.hash.slice(1)) || 'start';
    state.step = STEPS.includes(step) ? step : 'start';
    state.celebrating = false;
    render();
  });

  // ---------- Boot ----------
  const initial = location.hash.slice(1);
  state.step = STEPS.includes(initial) ? initial : 'start';
  hist('replaceState', { step: state.step }, urlFor(state.step));
  render({ focus: false });
})();
