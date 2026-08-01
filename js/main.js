/* ════════════════════════════════════
   TradeConnect — Main JavaScript
   ════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ──────────────────────────────────
     1. CATEGORY PILL FILTERING
     ────────────────────────────────── */
  const categoryPills = document.querySelectorAll('.cat-pill');

  categoryPills.forEach(pill => {
    pill.addEventListener('click', () => {
      categoryPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');

      const category = pill.textContent.trim().replace(/^.\s/, '');
      const params = new URLSearchParams();
      if (category !== 'All Trades') params.set('service', category);
      window.location.href = `search.html?${params.toString()}`;
    });
  });


  /* ──────────────────────────────────
     2. SEARCH BAR — wired to search.html
     ────────────────────────────────── */
  const searchForms = document.querySelectorAll('.hero-search, .nav-search');

  searchForms.forEach(formArea => {
    const searchBtn = formArea.querySelector('.btn-primary');
    const inputs    = formArea.querySelectorAll('input');

    if (searchBtn) {
      searchBtn.addEventListener('click', (e) => {
        e.preventDefault();

        const serviceInput  = inputs[0]?.value.trim() || '';
        const locationInput = inputs[1]?.value.trim() || '';

        const params = new URLSearchParams();
        if (serviceInput)  params.set('service', serviceInput);
        if (locationInput) params.set('location', locationInput);

        window.location.href = `search.html?${params.toString()}`;
      });
    }

    inputs.forEach(input => {
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          searchBtn?.click();
        }
      });
    });
  });


  /* ──────────────────────────────────
     3. BROWSE ALL button
     ────────────────────────────────── */
  const browseBtn = document.querySelector('.btn-ghost');
  if (browseBtn && browseBtn.textContent.includes('Browse All')) {
    browseBtn.addEventListener('click', () => {
      window.location.href = 'search.html';
    });
  }


  /* ──────────────────────────────────
     4. COMPANY CARD CLICKS
     ────────────────────────────────── */
  const companyCards = document.querySelectorAll('.sponsored-card, .logo-tile');

  companyCards.forEach(card => {
    card.addEventListener('click', () => {
      const name = card.querySelector('.company-name, .logo-name')?.textContent.trim();
      console.log('Company clicked:', name);
      // TODO: window.location.href = `profile.html?id=...`;
    });
  });


  /* ──────────────────────────────────
     5. NAVBAR SCROLL EFFECT
     ────────────────────────────────── */
  const navbar = document.querySelector('.navbar');

  window.addEventListener('scroll', () => {
    if (navbar) {
      navbar.style.boxShadow = window.scrollY > 10
        ? '0 4px 20px rgba(0,0,0,0.3)'
        : 'none';
    }
  });

});
