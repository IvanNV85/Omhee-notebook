const coachPanels = ['bcDashboard', 'bcTracks', 'bcLearning', 'bcOffline', 'bcProfilePanel'];

function coachView(id) {
  coachPanels.forEach(k => {
    const el = document.getElementById(k);
    if (el) el.hidden = k !== id;
  });
  document.querySelectorAll('.bc-nav button').forEach(b => {
    b.classList.toggle('active', Boolean(b.getAttribute('onclick')?.includes("'" + id + "'")));
  });
  requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
}

function showModule(id, scroll = true) {
  const candidate = ['lotrinh', 'taichinh'].includes(id) ? document.getElementById(id) : null;
  const sub = candidate && !candidate.hasAttribute('data-module') ? candidate : null;
  if (sub) id = id === 'lotrinh' ? 'kienthuc' : 'mohinh';

  const target = document.getElementById(id);
  if (!target) return;

  const isModule = target.hasAttribute('data-module');
  document.querySelectorAll('[data-module]').forEach(e => {
    e.hidden = e !== target;
  });
  document.querySelectorAll('#tongquan, #gallery, #chucnang, #khonggian, #vechungtoi, .brand-strip').forEach(e => {
    e.hidden = isModule;
  });
  if (isModule && id === 'coach') {
    coachPanels.forEach(k => {
      const el = document.getElementById(k);
      if (el) el.hidden = true;
    });
  }

  document.querySelectorAll('.nav a, .personal-side a, .mobile-drawer a').forEach(a => {
    a.classList.toggle('active', a.hash === '#' + id);
  });

  if (sub) sub.open = true;
  if (scroll) {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const dest = sub || target;
        const headerH = document.querySelector('.topbar')?.offsetHeight || 80;
        const y = dest.getBoundingClientRect().top + window.scrollY - headerH - 12;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      });
    });
  }
}

document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const id = a.hash.slice(1);
  if (!document.getElementById(id)) return;
  e.preventDefault();
  if (coachPanels.includes(id)) {
    coachView(id);
    return;
  }
  if (location.hash !== a.hash) history.pushState(null, '', a.hash);
  showModule(id);
});

window.addEventListener('hashchange', () => showModule(location.hash.slice(1) || 'tongquan'));
window.addEventListener('popstate', () => showModule(location.hash.slice(1) || 'tongquan'));
showModule(location.hash.slice(1) || 'tongquan', false);
