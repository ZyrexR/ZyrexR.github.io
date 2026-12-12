document.addEventListener('DOMContentLoaded', () => {
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const projectCards = Array.from(document.querySelectorAll('.project-card'));
  const filterStatus = document.getElementById('filterStatus');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const copyEmailBtn = document.getElementById('copyEmailBtn');

  const categoryLabels = {
    all: 'all',
    data: 'Data & ML',
    gis: 'GIS & Blue Carbon',
    web: 'Web & Systems',
  };

  function applyFilter(filterKey) {
    let visibleCount = 0;
    projectCards.forEach((card) => {
      const cats = (card.dataset.categories || '').split(/\s+/).filter(Boolean);
      const show = filterKey === 'all' || cats.includes(filterKey);
      card.classList.toggle('is-hidden', !show);
      if (show) visibleCount += 1;
    });

    filterButtons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.filter === filterKey);
    });

    if (filterStatus) {
      const label = categoryLabels[filterKey] || filterKey;
      filterStatus.textContent =
        filterKey === 'all'
          ? `Showing all ${visibleCount} verified projects`
          : `Showing ${visibleCount} projects in ${label}`;
    }
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyFilter(btn.dataset.filter || 'all');
    });
  });

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  if (copyEmailBtn) {
    const email = copyEmailBtn.dataset.email || 'm.habibi0@upi.edu';
    const defaultLabel = copyEmailBtn.textContent;
    copyEmailBtn.addEventListener('click', async () => {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(email);
          copyEmailBtn.textContent = `Copied: ${email}`;
          setTimeout(() => {
            copyEmailBtn.textContent = defaultLabel;
          }, 2200);
          return;
        }
      } catch (_) {
        // Fallback below if clipboard API is unavailable
      }
      window.location.href = `mailto:${email}`;
    });
  }

  // Highlight active section link on scroll
  const sectionAnchors = Array.from(document.querySelectorAll('main section[id]'));
  const topNavLinks = Array.from(document.querySelectorAll('.nav-links a:not(.nav-cta)'));

  function updateActiveNav() {
    const scrollPos = window.scrollY + 110;
    let currentId = '';
    sectionAnchors.forEach((sec) => {
      if (sec.offsetTop <= scrollPos) {
        currentId = sec.id;
      }
    });
    topNavLinks.forEach((a) => {
      a.classList.toggle('active-nav', a.getAttribute('href') === `#${currentId}`);
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();
});
