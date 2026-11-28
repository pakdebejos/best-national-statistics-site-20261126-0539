// Hash router for Statistik Indonesia. Routes: #/ (overview), #/population,
// #/economy, #/energy, #/provinces, #/sources. Unknown hashes fall back home.
import { homeView, populationView, economyView, energyView, provincesView, sourcesView, afterRender } from './views.js';

const ROUTES = {
  '': homeView, '/': homeView,
  '/population': populationView,
  '/economy': economyView,
  '/energy': energyView,
  '/provinces': provincesView,
  '/sources': sourcesView,
};

function route() {
  const hash = location.hash.replace(/^#/, '') || '/';
  const view = ROUTES[hash] || homeView;
  const app = document.getElementById('app');
  app.innerHTML = view();
  document.querySelectorAll('[data-nav]').forEach((a) => {
    const key = a.dataset.nav;
    const active = (hash === '/' && key === 'home') || hash === '/' + key;
    a.classList.toggle('active', active);
    if (active) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  afterRender(hash);
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
