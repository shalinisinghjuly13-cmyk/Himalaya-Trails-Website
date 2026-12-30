const PHONE = '917703007370';

const packages = [
  { name: 'Manali & Solang Escape', destination: 'Manali', region: 'himachal', days: 5, nights: 4, price: 15900, months: ['January', 'February', 'March', 'April', 'May', 'June', 'September', 'October', 'December'], img: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=80' },
  { name: 'Shimla Heritage Holiday', destination: 'Shimla', region: 'himachal', days: 4, nights: 3, price: 12500, months: ['January', 'February', 'March', 'April', 'May', 'June', 'September', 'October', 'December'], img: 'https://images.unsplash.com/photo-1597074866923-dc0589150358?auto=format&fit=crop&w=900&q=80' },
  { name: 'Ladakh High-Altitude Journey', destination: 'Leh-Ladakh', region: 'ladakh', days: 7, nights: 6, price: 34900, months: ['May', 'June', 'July', 'August', 'September'], img: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=80' },
  { name: 'Spiti Valley Road Trip', destination: 'Spiti Valley', region: 'himachal', days: 8, nights: 7, price: 38900, months: ['May', 'June', 'July', 'August', 'September', 'October'], img: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80' },
  { name: 'Darjeeling & Sikkim', destination: 'Sikkim', region: 'northeast', days: 6, nights: 5, price: 24500, months: ['March', 'April', 'May', 'June', 'October', 'November'], img: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80' },
  { name: 'Kashmir Valley Retreat', destination: 'Kashmir', region: 'kashmir', days: 6, nights: 5, price: 27900, months: ['March', 'April', 'May', 'June', 'September', 'October', 'December'], img: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=900&q=80' }
];

const destinations = [
  ['Manali', 'himachal', 'Himachal Pradesh', packages[0].img],
  ['Shimla', 'himachal', 'Himachal Pradesh', packages[1].img],
  ['Leh-Ladakh', 'ladakh', 'Ladakh', packages[2].img],
  ['Spiti Valley', 'himachal', 'Himachal Pradesh', packages[3].img],
  ['Sikkim', 'northeast', 'North-East', packages[4].img],
  ['Kashmir', 'kashmir', 'Jammu & Kashmir', packages[5].img]
];

const activities = [
  { name: 'Solang Paragliding', place: 'Manali, Himachal', level: 'Beginner–Moderate', img: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=900&q=80' },
  { name: 'River Rafting in Beas', place: 'Kullu, Himachal', level: 'Moderate', img: 'https://images.unsplash.com/photo-1530866495561-507c9faab2ed?auto=format&fit=crop&w=900&q=80' },
  { name: 'High-Altitude Trekking', place: 'Ladakh & Spiti', level: 'Challenging', img: 'https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=900&q=80' }
];

const faqs = [
  { q: 'How do I book a trip with Himalaya Trails?', a: 'Fill in the enquiry form or tap WhatsApp Now. Our team will share a custom itinerary, hotel options and pricing before you confirm.' },
  { q: 'Are flights included in the package prices?', a: 'Package rates shown are indicative per person on land-only basis. Flights or train tickets can be arranged separately on request.' },
  { q: 'Do I need permits for Ladakh or Spiti?', a: 'Yes, certain protected areas require Inner Line Permits. We guide you through the required IDs and permit process ahead of departure.' },
  { q: 'Can I customise my itinerary for a family or private group?', a: 'Absolutely. All itineraries can be adjusted for pacing, stay category, transport and activities to suit your group.' }
];

const galleryPhotos = [
  { src: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80', cat: 'mountains', cap: 'Snow peaks in the early morning light' },
  { src: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80', cat: 'mountains', cap: 'Winding mountain roads across the valley' },
  { src: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=80', cat: 'lakes', cap: 'Starry skies over Leh-Ladakh' },
  { src: 'https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=900&q=80', cat: 'adventure', cap: 'On the trail toward high passes' },
  { src: 'https://images.unsplash.com/photo-1597074866923-dc0589150358?auto=format&fit=crop&w=900&q=80', cat: 'culture', cap: 'Hillside charm in Shimla' },
  { src: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=80', cat: 'mountains', cap: 'Winter views around Manali' }
];

const money = n => '₹' + n.toLocaleString('en-IN');

function card(p) {
  return `<article class="package-card">
    <img src="${p.img}" alt="${p.destination} landscape">
    <div class="package-content">
      <h3>${p.name}</h3>
      <p>${p.destination}</p>
      <div class="package-meta">
        <span>${p.days} Days / ${p.nights} Nights</span>
        <span>Per person</span>
      </div>
      <div class="package-bottom">
        <span class="package-price">${money(p.price)}</span>
        <a class="btn btn-green" href="contact.html?destination=${encodeURIComponent(p.destination)}">Enquire</a>
      </div>
    </div>
  </article>`;
}

function renderHomePackages() {
  const grid = document.getElementById('homePackages');
  if (!grid) return;
  grid.innerHTML = packages.slice(0, 3).map(card).join('');
}

function renderPackages() {
  const grid = document.getElementById('packageGrid');
  if (!grid) return;
  const q = new URLSearchParams(location.search);
  const d = q.get('destination') || '';
  const m = q.get('month') || '';
  const b = q.get('budget') || '';
  const budgetMatch = p => !b || b === 'Any budget' || (
    b === 'Under ₹15,000' ? p.price < 15000 :
    b === '₹15,000–₹30,000' ? p.price >= 15000 && p.price <= 30000 :
    b === '₹30,000–₹50,000' ? p.price > 30000 && p.price <= 50000 :
    p.price > 50000
  );
  const list = packages.filter(p =>
    (!d || p.destination.toLowerCase() === d.toLowerCase()) &&
    (!m || p.months.includes(m)) &&
    budgetMatch(p)
  );
  grid.innerHTML = list.length
    ? list.map(card).join('')
    : '<div class="no-results">No packages match all selected filters. Try another destination, month or budget.</div>';
}

function renderDestinations() {
  const g = document.getElementById('destinationGrid');
  if (!g) return;
  const r = document.getElementById('regionFilter')?.value || 'all';
  const b = document.getElementById('destinationBudget')?.value || 'all';
  const list = destinations.filter(d => {
    const pkg = packages.find(p => p.destination === d[0]);
    const matchRegion = r === 'all' || d[1] === r;
    const matchBudget = b === 'all' || (pkg && (
      b === 'low' ? pkg.price < 15000 :
      b === 'mid' ? pkg.price >= 15000 && pkg.price <= 30000 :
      pkg.price > 30000
    ));
    return matchRegion && matchBudget;
  });
  g.innerHTML = list.map(d =>
    `<a class="destination-card" href="packages.html?destination=${encodeURIComponent(d[0])}">
      <img src="${d[3]}" alt="${d[0]}">
      <div>
        <h3>${d[0]}</h3>
        <p>${d[2]}</p>
        <b>Explore trips ↗</b>
      </div>
    </a>`
  ).join('');
  const c = document.getElementById('filterCount');
  if (c) c.textContent = `${list.length} destinations`;
}

function renderActivities() {
  const g = document.getElementById('activityGrid');
  if (!g) return;
  g.innerHTML = activities.map(a =>
    `<article class="package-card">
      <img src="${a.img}" alt="${a.name}">
      <div class="package-content">
        <h3>${a.name}</h3>
        <p>${a.place}</p>
        <div class="package-meta">
          <span>Level: ${a.level}</span>
        </div>
        <a class="btn btn-green" href="contact.html">Ask about this ↗</a>
      </div>
    </article>`
  ).join('');
}

function renderFaqs() {
  const list = document.getElementById('faqList');
  if (!list) return;
  list.innerHTML = faqs.map(f =>
    `<div class="faq-item">
      <button class="faq-question" type="button">${f.q}<span>+</span></button>
      <div class="faq-answer">${f.a}</div>
    </div>`
  ).join('');
  list.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const open = item.classList.toggle('open');
      btn.querySelector('span').textContent = open ? '−' : '+';
    });
  });
}

function initGallery() {
  const grid = document.getElementById('galleryGrid');
  if (!grid) return;
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightboxImage');
  const lbCap = document.getElementById('lightboxCaption');
  let activeList = [...galleryPhotos];
  let lbIdx = 0;

  function draw(filter = 'all') {
    activeList = filter === 'all' ? [...galleryPhotos] : galleryPhotos.filter(p => p.cat === filter);
    grid.innerHTML = activeList.map((p, i) => `<img src="${p.src}" alt="${p.cap}" data-i="${i}">`).join('');
    grid.querySelectorAll('img').forEach(img => {
      img.addEventListener('click', () => {
        lbIdx = Number(img.dataset.i);
        updateLb();
        lb.classList.add('open');
        lb.setAttribute('aria-hidden', 'false');
      });
    });
  }

  function updateLb() {
    lbImg.src = activeList[lbIdx].src;
    lbImg.alt = activeList[lbIdx].cap;
    lbCap.textContent = activeList[lbIdx].cap;
  }

  document.querySelectorAll('[data-gallery-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-gallery-filter]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      draw(btn.dataset.galleryFilter);
    });
  });

  document.querySelector('.lightbox-close')?.addEventListener('click', () => {
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
  });
  document.querySelector('.lightbox-next')?.addEventListener('click', () => {
    lbIdx = (lbIdx + 1) % activeList.length;
    updateLb();
  });
  document.querySelector('.lightbox-prev')?.addEventListener('click', () => {
    lbIdx = (lbIdx - 1 + activeList.length) % activeList.length;
    updateLb();
  });

  draw();
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.current-year').forEach(e => e.textContent = new Date().getFullYear());

  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  toggle?.addEventListener('click', () => {
    nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', nav.classList.contains('open'));
  });

  document.querySelectorAll('.more-toggle').forEach(b => {
    b.addEventListener('click', e => {
      e.stopPropagation();
      b.nextElementSibling.classList.toggle('show');
    });
  });
  document.addEventListener('click', () => {
    document.querySelectorAll('.more-menu.show').forEach(m => m.classList.remove('show'));
  });

  const slides = [...document.querySelectorAll('.hero-slide')];
  let idx = 0;
  function show(n) {
    slides.forEach((x, i) => x.classList.toggle('active', i === n));
    const c = document.querySelector('.slide-count');
    if (c) c.textContent = `0${n + 1} / 0${slides.length}`;
  }
  document.querySelector('.slide-next')?.addEventListener('click', () => { idx = (idx + 1) % slides.length; show(idx); });
  document.querySelector('.slide-prev')?.addEventListener('click', () => { idx = (idx - 1 + slides.length) % slides.length; show(idx); });
  if (slides.length > 1) setInterval(() => { idx = (idx + 1) % slides.length; show(idx); }, 6500);

  renderHomePackages();
  renderPackages();
  renderDestinations();
  renderActivities();
  renderFaqs();
  initGallery();

  document.getElementById('regionFilter')?.addEventListener('change', renderDestinations);
  document.getElementById('destinationBudget')?.addEventListener('change', renderDestinations);

  document.querySelector('.trip-search')?.addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const q = new URLSearchParams();
    for (const k of ['destination', 'month', 'budget', 'date', 'travellers']) {
      if (fd.get(k)) q.set(k, fd.get(k));
    }
    location.href = 'packages.html?' + q.toString();
  });

  const form = document.getElementById('enquiryForm');
  form?.addEventListener('submit', e => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const d = Object.fromEntries(new FormData(form).entries());
    if (!/^\d{10}$/.test(d.phone)) {
      form.elements.phone.setCustomValidity('Please enter a valid 10-digit mobile number.');
      form.elements.phone.reportValidity();
      return;
    }
    form.elements.phone.setCustomValidity('');
    const msg = `Trip enquiry for Himalaya Trails%0AName: ${encodeURIComponent(d.name)}%0APhone: ${encodeURIComponent(d.phone)}%0AEmail: ${encodeURIComponent(d.email)}%0ADestination: ${encodeURIComponent(d.destination)}%0ATravel date: ${encodeURIComponent(d.date)}%0ANumber of persons: ${encodeURIComponent(d.persons)}%0AMessage: ${encodeURIComponent(d.message || 'Not specified')}`;
    const success = document.getElementById('formSuccess');
    if (success) success.textContent = 'Thank you! Your enquiry is ready in WhatsApp. Please tap Send there to complete submission.';
    window.open(`https://wa.me/${PHONE}?text=${msg}`, '_blank', 'noopener');
  });

  document.querySelectorAll('.newsletter-form').forEach(f => {
    f.addEventListener('submit', e => {
      e.preventDefault();
      const email = f.querySelector('input[type=email]').value;
      const s = f.querySelector('small');
      s.textContent = 'Thank you! Your email app will open with a subscription request.';
      location.href = `mailto:hello@himalayatrails.in?subject=Newsletter%20subscription&body=Please%20subscribe%20${encodeURIComponent(email)}`;
    });
  });

  const back = document.getElementById('backTop');
  window.addEventListener('scroll', () => {
    if (back) back.style.display = scrollY > 400 ? 'grid' : 'none';
  });
  back?.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
});
