/* ==========================================================================
   DARK FROSTED GLASSMORPHISM — PORTFOLIO INTERACTIONS
   ========================================================================== */

const PROJECT_DETAILS = [
  {
    code: 'PROJECT 01 // 2026',
    title: 'PROJECT 01 — Branding & Visual Identity',
    category: 'Branding · Brand Identity System',
    challenge:
      'Build a cohesive new brand identity across digital assets and physical collateral tailored to a young target audience.',
    solution:
      'Developed a logo system, minimalist Dark Frosted color palette, clear typographic hierarchy, and multi-touchpoint brand guidelines.',
    impact:
      'Strengthened brand consistency across communication channels and reduced turnaround time for marketing collateral production.',
    tags: ['Brand Identity', 'Logo System', 'Typography', 'Brand Guideline']
  },
  {
    code: 'PROJECT 02 // 2025',
    title: 'PROJECT 02 — E-commerce & Storefront Design',
    category: 'E-commerce · Digital Storefront & Product Visuals',
    challenge:
      'Increase click-through rates and product viewing duration on e-commerce platforms within a visually saturated category.',
    solution:
      'Redesigned product image frames, storefront hero banners, and visual benefit callouts structured around rapid scanning behavior.',
    impact:
      'Significantly elevated visual appeal and storefront credibility throughout peak promotional campaigns.',
    tags: ['E-commerce Visual', 'Storefront Banner', 'Product Frame', 'Conversion UI']
  },
  {
    code: 'PROJECT 03 // 2025',
    title: 'PROJECT 03 — Brand & Packaging System',
    category: 'Branding · Packaging & Unboxing Experience',
    challenge:
      'Convey a modern brand personality through packaging materials and a clean, memorable product information layout.',
    solution:
      'Paired a structured grid layout with minimalist frosted material accents, optimizing visibility for product names and labels.',
    impact:
      'Delivered a unified brand experience from in-store retail displays to social media visuals.',
    tags: ['Packaging', 'Art Direction', 'Visual System', 'Print Ready']
  },
  {
    code: 'PROJECT 04 // 2024',
    title: 'PROJECT 04 — Social Media & POSM Campaign',
    category: 'Social & POSM · Omnichannel Marketing Campaign',
    challenge:
      'Roll out a synchronized series of social media assets and in-store POSM materials while preserving the core Key Visual spirit.',
    solution:
      'Built an adaptable Key Visual system that scales seamlessly across formats, from social posts to standees, posters, and wobblers.',
    impact:
      'Ensured rapid campaign deployment and cohesive online-to-offline visuals across every customer touchpoint.',
    tags: ['Key Visual', 'Social Campaign', 'POSM', 'Marketing Design']
  }
];

document.addEventListener('DOMContentLoaded', () => {
  initDossierTilt();
  initDossierInteractive();
  initNavigation();
  initScrollReveal();
  initProjectFilters();
  initProjectCarousel();
  initProjectCardsTilt();
  initStatCounters();
  initProjectModal();
  initContactActions();
});
/**
- 1. Interactive 3D Tilt & Specular Sheen on the Hero Frosted Cover
 */
function initDossierTilt() {
  const stage = document.getElementById('dossier-stage');
  const card = document.getElementById('dossier-card');
  const sheen = document.getElementById('cover-sheen');

  if (!stage || !card || !sheen) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  stage.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    const clampedX = Math.max(0, Math.min(1, x));
    const clampedY = Math.max(0, Math.min(1, y));

    const isOpen = card.classList.contains('is-open');
    const maxY = isOpen ? 5 : 14;
    const maxX = isOpen ? 4 : 12;

    const rotateY = (clampedX - 0.5) * maxY;
    const rotateX = (0.5 - clampedY) * maxX;

    card.style.setProperty('--tilt-x', `${rotateX.toFixed(2)}deg`);
    card.style.setProperty('--tilt-y', `${rotateY.toFixed(2)}deg`);
    sheen.style.background = `radial-gradient(circle at ${(clampedX * 100).toFixed(1)}% ${(clampedY * 100).toFixed(1)}%, rgba(235, 252, 255, 0.34) 0%, rgba(130, 206, 224, 0.1) 32%, transparent 62%)`;
  });

  stage.addEventListener('mouseleave', () => {
    card.style.setProperty('--tilt-x', '0deg');
    card.style.setProperty('--tilt-y', '0deg');
    sheen.style.background = 'radial-gradient(circle at 30% 25%, rgba(235, 252, 255, 0.24) 0%, transparent 58%)';
  });
}

/**
- 1b. Click-to-Open Frosted Folder & Document Sheet Navigation
 */
function initDossierInteractive() {
  const stage = document.getElementById('dossier-stage');
  const card = document.getElementById('dossier-card');
  const coverTrigger = document.getElementById('dossier-cover-trigger');
  const interior = document.getElementById('dossier-interior');
  const closeBtn = document.getElementById('dossier-close-btn');

  if (!stage || !card || !coverTrigger || !interior) return;

  const docSheets = card.querySelectorAll('.doc-sheet');

  const setDossierOpen = (open) => {
    card.classList.toggle('is-open', open);
    stage.classList.toggle('is-open', open);
    coverTrigger.setAttribute('aria-expanded', String(open));
    coverTrigger.setAttribute(
      'aria-label',
      open ? 'Đóng thư mục portfolio' : 'Mở thư mục portfolio để xem các mục'
    );
    interior.setAttribute('aria-hidden', String(!open));

    const tabIndexValue = open ? '0' : '-1';
    if (closeBtn) closeBtn.setAttribute('tabindex', tabIndexValue);
    docSheets.forEach((sheet) => sheet.setAttribute('tabindex', tabIndexValue));

    if (!open) {
      card.style.setProperty('--tilt-x', '0deg');
      card.style.setProperty('--tilt-y', '0deg');
    }
  };

  coverTrigger.addEventListener('click', (e) => {
    e.stopPropagation();
    setDossierOpen(!card.classList.contains('is-open'));
  });

  coverTrigger.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setDossierOpen(!card.classList.contains('is-open'));
    }
  });

  card.addEventListener('click', (e) => {
    if (!card.classList.contains('is-open')) {
      e.stopPropagation();
      setDossierOpen(true);
    }
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setDossierOpen(false);
      coverTrigger.focus();
    });
  }

  docSheets.forEach((sheet) => {
    sheet.addEventListener('click', (e) => {
      e.stopPropagation();
    });
  });

  document.addEventListener('click', (e) => {
    if (card.classList.contains('is-open') && !card.contains(e.target)) {
      setDossierOpen(false);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && card.classList.contains('is-open')) {
      setDossierOpen(false);
      coverTrigger.focus();
    }
  });
}

/**
- 2. Navigation ScrollSpy & Mobile Drawer Toggle
 */
function initNavigation() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.getElementById('nav-links');
  const links = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main > section[id]');

  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    links.forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  if (!sections.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        links.forEach((link) => {
          const isMatch = link.getAttribute('href') === `#${id}`;
          link.classList.toggle('active', isMatch);
        });
      });
    },
    { rootMargin: '-40% 0px -50% 0px' }
  );

  sections.forEach((sec) => observer.observe(sec));
}

/**
- 3. Scroll Reveal for Glass Panels
 */
function initScrollReveal() {
  const revealItems = document.querySelectorAll('.reveal');
  if (!revealItems.length) return;

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealItems.forEach((item) => observer.observe(item));
}

/**
 * 4. Project Category Filters
 */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-sleeve');
  const track = document.getElementById('projects-grid');

  if (!filterBtns.length || !cards.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.filter;

      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });

      cards.forEach((card) => {
        const match = target === 'all' || card.dataset.category === target;
        card.classList.toggle('is-hidden', !match);
      });

      if (track) {
        track.scrollTo({ left: 0, behavior: 'smooth' });
        track.dispatchEvent(new Event('scroll'));
      }
    });
  });
}

/**
 * 4b. Project Horizontal Carousel (Arrows + Mouse Drag)
 */
function initProjectCarousel() {
  const track = document.getElementById('projects-grid');
  const prevBtn = document.getElementById('projects-prev');
  const nextBtn = document.getElementById('projects-next');

  if (!track || !prevBtn || !nextBtn) return;

 const getStepSize = () => {
    const firstVisible = track.querySelector('.project-sleeve:not(.is-hidden)');
    return firstVisible ? firstVisible.offsetWidth + 20 : 280;
  };

  const updateNavState = () => {
    const maxScroll = track.scrollWidth - track.clientWidth;
    prevBtn.disabled = track.scrollLeft <= 4;
    nextBtn.disabled = maxScroll <= 4 || track.scrollLeft >= maxScroll - 4;
  };

  prevBtn.addEventListener('click', () => {
    track.scrollBy({ left: -getStepSize(), behavior: 'smooth' });
  });

  nextBtn.addEventListener('click', () => {
    track.scrollBy({ left: getStepSize(), behavior: 'smooth' });
  });

  // Hỗ trợ giữ chuột trái kéo ngang trên Desktop
  let isDown = false;
  let hasDragged = false;
  let startX = 0;
  let startScrollLeft = 0;

  track.addEventListener('mousedown', (e) => {
    if (e.button !== 0) return;
    isDown = true;
    hasDragged = false;
    startX = e.pageX;
    startScrollLeft = track.scrollLeft;
    track.classList.add('is-dragging');
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    const dx = e.pageX - startX;
    if (Math.abs(dx) > 6) hasDragged = true;
    track.scrollLeft = startScrollLeft - dx * 1.35;
  });

  window.addEventListener('mouseup', () => {
    if (!isDown) return;
    isDown = false;
    track.classList.remove('is-dragging');
  });

  // Ngăn mở nhầm link Detail khi người dùng đang kéo chuột lướt card
  track.addEventListener(
    'click',
    (e) => {
      if (hasDragged) {
        e.preventDefault();
        e.stopPropagation();
        hasDragged = false;
      }
    },
    true
  );

  track.addEventListener('scroll', updateNavState, { passive: true });
  window.addEventListener('resize', updateNavState);
  updateNavState();
}

/**
- 5. Project Detail Modal
 */
function initProjectModal() {
  const modal = document.getElementById('project-modal');
  const closeBtn = document.getElementById('modal-close');
  const openBtns = document.querySelectorAll('button.project-open-btn');

  if (!modal || !closeBtn) return;

  const elCode = document.getElementById('modal-code');
  const elTitle = document.getElementById('modal-title');
  const elCategory = document.getElementById('modal-category');
  const elChallenge = document.getElementById('modal-challenge');
  const elSolution = document.getElementById('modal-solution');
  const elImpact = document.getElementById('modal-impact');
  const elTags = document.getElementById('modal-tags');

  const openModal = (index) => {
    const data = PROJECT_DETAILS[index];
    if (!data) return;

    elCode.textContent = data.code;
    elTitle.textContent = data.title;
    elCategory.textContent = data.category;
    elChallenge.textContent = data.challenge;
    elSolution.textContent = data.solution;
    elImpact.textContent = data.impact;
    elTags.innerHTML = data.tags.map((tag) => `<span>${tag}</span>`).join('');

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  openBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const sleeve = btn.closest('.project-sleeve');
      const idx = Number(sleeve?.dataset.projectId ?? -1);
      openModal(idx);
    });
  });

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      closeModal();
    }
  });
}

/**
- 6. Copy Email & Contact Form Handling
 */
function initContactActions() {
  const copyBtn = document.querySelector('.copy-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const value = copyBtn.dataset.copy;
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        copyBtn.textContent = 'Copied ✓';
        setTimeout(() => {
          copyBtn.textContent = 'Copy';
        }, 2000);
      } catch {
        copyBtn.textContent = value;
      }
    });
  }

  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');
  if (!form || !feedback) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      feedback.textContent = 'Please fill in your full name, email address, and project details.';
      feedback.classList.add('is-error');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      feedback.textContent = 'Please enter a valid email address.';
      feedback.classList.add('is-error');
      return;
    }

    feedback.classList.remove('is-error');
    feedback.textContent = `Thank you, ${name}! Your project brief has been received. I will get back to you within 24 hours.`;
    form.reset();
  });
}
/**
 * 7. Micro 3D Tilt & Specular Glow on Project Cards
 */
function initProjectCardsTilt() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
  if (prefersReduced || isTouchDevice) return;

  const sleeves = document.querySelectorAll('.project-sleeve');
  if (!sleeves.length) return;

  sleeves.forEach((sleeve) => {
    const card = sleeve.querySelector('.project-card');
    const backing = sleeve.querySelector('.sleeve-backing');
    if (!card) return;

    sleeve.addEventListener('mousemove', (e) => {
      const rect = sleeve.getBoundingClientRect();
      const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const y = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));

      const rotateY = (x - 0.5) * 11; // Nghiêng trái/phải tối đa ±5.5deg
      const rotateX = (0.5 - y) * 11; // Nghiêng lên/xuống tối đa ±5.5deg

      card.style.setProperty('--rx', `${rotateX.toFixed(2)}deg`);
      card.style.setProperty('--ry', `${rotateY.toFixed(2)}deg`);
      card.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
      card.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);

      if (backing) {
        const shiftX = (0.5 - x) * 8;
        const shiftY = (0.5 - y) * 8;
        backing.style.transform = `translate(${shiftX.toFixed(1)}px, ${shiftY.toFixed(1)}px) rotate(2deg)`;
      }
    });

    sleeve.addEventListener('mouseleave', () => {
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
      if (backing) {
        backing.style.transform = '';
      }
    });
  });
}

/**
 * 8. Animated Number Counter on Scroll (About Stats)
 */
function initStatCounters() {
  const statNumbers = document.querySelectorAll('.stat-number');
  if (!statNumbers.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const animateValue = (el) => {
    const rawText = el.textContent.trim();
    const match = rawText.match(/^([^\d.-]*)([\d.,]+)(.*)$/);
    if (!match) return;

    const prefix = match[1];
    const target = parseFloat(match[2].replace(/,/g, ''));
    const suffix = match[3];
    const decimals = (match[2].split('.')[1] || '').length;
    const duration = 1400; // Thời gian chạy số: 1.4 giây
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      // Ease-out cubic: chạy nhanh lúc đầu và chậm dần khi chạm đích
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;

      const formatted =
        decimals > 0 ? current.toFixed(decimals) : Math.round(current).toLocaleString('en-US');

      el.textContent = `${prefix}${formatted}${suffix}`;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = rawText;
      }
    };

    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateValue(entry.target);
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.45 }
  );

  statNumbers.forEach((num) => observer.observe(num));
}
