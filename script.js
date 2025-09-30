 // Mobile menu toggle
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.getElementById('primary-nav');
    if (toggle && nav) {
      toggle.addEventListener('click', () => {
        const open = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', String(!open));
        nav.classList.toggle('nav-open');
      });
    }

    // Smooth scroll + close mobile nav after click
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', e => {
        const id = a.getAttribute('href');
        const el = document.querySelector(id);
        if (el) {
          e.preventDefault();
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          nav?.classList.remove('nav-open');
          toggle?.setAttribute('aria-expanded', 'false');
        }
      });
    });

    // Active link highlighting
    const sections = ['#home', '#products', '#contact'].map(s => document.querySelector(s)).filter(Boolean);
    const links = Array.from(document.querySelectorAll('.nav-link'));
    const setActive = (hash) => links.forEach(l => l.classList.toggle('is-active', l.getAttribute('href') === hash));
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => { if (entry.isIntersecting) setActive('#' + entry.target.id); });
    }, { rootMargin: '-40% 0px -50% 0px', threshold: 0.01 });
    sections.forEach(sec => io.observe(sec));

    // // Add-to-cart badge (simple demo)
    // let cartCount = 0;
    // const cartBadge = document.querySelector('.cart-badge');
    // document.querySelectorAll('.add-to-cart').forEach(btn => {
    //   btn.addEventListener('click', () => {
    //     cartCount += 1;
    //     if (cartBadge) cartBadge.textContent = String(cartCount);
    //     btn.textContent = 'Added ✓';
    //     setTimeout(() => btn.textContent = 'Add to Cart', 900);
    //   });
    // });

    // WhatsApp handler — replace with your real number, intl format without '+' or spaces
    const WHATSAPP_NUMBER = '2347000000000';
    const waAnchor = document.getElementById('waNumber');
    if (waAnchor) waAnchor.href = 'https://wa.me/' + WHATSAPP_NUMBER;

    const form = document.getElementById('contactForm');
    if (form) {
      form.addEventListener('submit', function(e){
        e.preventDefault();
        const name = document.getElementById('name').value.trim();
        const topic = document.getElementById('topic').value;
        const msg = document.getElementById('message').value.trim();
        const text =
          `Hi GADGETBROS_HUB,%0A` +
          `Name: ${encodeURIComponent(name)}%0A` +
          `Topic: ${encodeURIComponent(topic)}%0A` +
          `Message: ${encodeURIComponent(msg)}`;
        const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
        window.open(url, '_blank', 'noopener');
      });
    }

    // Footer year
    const yr = document.getElementById('yr');
    if (yr) yr.textContent = new Date().getFullYear();