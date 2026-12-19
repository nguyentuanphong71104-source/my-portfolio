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
  initLanguageSwitcher();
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
// Tự động chọn sẵn gói dịch vụ khi bấm nút ở Section Pricing
  const scopeSelect = document.getElementById('project-type');
  document.querySelectorAll('[data-select-scope]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (scopeSelect) {
        scopeSelect.value = btn.dataset.selectScope;
      }
    });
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
/**
 * 9. Quick Language Switcher (EN <-> VI)
 */
const I18N_DICTIONARY = {
  en: {
    'nav.cta': 'Available for Work',
    'hero.greeting': "Hi, I'm Phong!",
    'hero.subtitle':
      'Marketing & Brand Management student at the University of Commerce, with hands-on experience in creative graphic, e-commerce design, and branding applications.',
    'hero.explore': 'Explore',
    'hero.aboutBtn': 'About Me',
    'hero.locLabel': 'LOCATION',
    'hero.locVal': 'Ha Noi',
    'hero.majorLabel': 'MAJOR',
    'hero.majorVal': 'Graphic Design',
    'hero.statusLabel': 'STATUS',
    'hero.statusVal': 'Open to Projects',
    'about.title': 'ABOUT ME',
    'about.lead':
      'Combining strategic marketing thinking with creative visual design to build impactful brand experiences.',
    'about.expK': 'EXPERIENCE',
    'about.expV': '2+ Years',
    'about.langK': 'LANGUAGES',
    'about.langV': 'Vietnamese, English',
    'about.eduK': 'EDUCATION',
    'about.eduV': 'Brand Marketing',
    'about.bio':
      'As a Marketing & Brand Management student and <strong>Graphic Designer</strong>, I bring hands-on experience across brand identity, e-commerce visuals, social media campaign posts, and print/POSM production.',
    'about.stat1': 'Creative Projects',
    'about.stat2': 'Client Satisfaction',
    'about.tl1':
      'Created product visuals for e-commerce, social media, and brand communication channels.',
    'about.tl2':
      'Designed Listing and A+ contents for 20+ Amazon sellers, ensuring visual consistency and alignment with brand identity.',
    'about.tl3':
      'Collaborated on the development of visual concepts and content for products in the household goods category.',
    'projects.title': 'Featured <span class="ice-muted">Projects</span>',
    'projects.lead':
      'Selected design works and visual systems crafted across branding, e-commerce, and digital media.',
    'exp.title': 'Expertise <span class="ice-muted">&amp; Skills</span>',
    'exp.lead':
      'Core creative and marketing capabilities developed through academic training and real-world design execution.',
    'exp.c1Title': 'Branding & Visual Identity',
    'exp.c1Desc':
      'Building cohesive brand systems, logos, typography hierarchies, and visual guidelines that strengthen brand recognition across touchpoints.',
    'exp.c2Title': 'E-commerce Design',
    'exp.c2Desc':
      'Designing conversion-focused product visuals, storefront banners, key visual frames, and promotional layouts tailored for online marketplaces.',
    'exp.c3Title': 'Social Media & Campaign Posts',
    'exp.c3Desc':
      'Crafting scroll-stopping social media visuals, seasonal campaign key visuals, and consistent content templates aligned with marketing goals.',
    'exp.c4Title': 'Print & POSM Design',
    'exp.c4Desc':
      'Producing print-ready packaging, standees, brochures, and point-of-sale materials with precise color profiles and production layout specs.',
   'price.title': 'Service <span class="ice-muted">Packages</span>',
    'price.lead':
      'Flexible design packages tailored for social media growth, e-commerce conversion, and brand consistency.',
    'price.badgePopular': 'MOST POPULAR',
    'price.from': 'From',
    'price.cta': 'Choose Package',
    'price.p1Name': '1-Month Social Design (25 Posts)',
    'price.p1Val': '4.5M VND',
    'price.p1Unit': '/ month',
    'price.p1Desc':
      'Full monthly visual production for fanpage and social channels with consistent brand key visuals.',
    'price.p1f1': '25 custom social media posts & banners',
    'price.p1f2': 'Unified brand layout & typography system',
    'price.p1f3': 'Fast turnaround & flexible revisions',
    'price.p2Name': 'Listing & A+ Content Design',
    'price.p2Val': '2.0M VND',
    'price.p2Desc':
      'High-converting product image sets and A+ brand story modules for Amazon, Shopee, and marketplaces.',
    'price.p2f1': 'Main hero image, infographics & lifestyle',
    'price.p2f2': 'Complete A+ Content visual modules',
    'price.p2f3': 'Product retouching & detail enhancement',
    'price.p3Name': 'Office & Brand Stationery Kit',
    'price.p3Val': '1.5M VND',
    'price.p3Unit': '/ package',
    'price.p3Desc':
      'Essential corporate identity collateral prepared with accurate print-ready color profiles and bleed specs.',
    'price.p3f1': 'Name card, letterhead, folder & envelope',
    'price.p3f2': 'Consistent brand grid & color system',
    'price.p3f3': 'Print-ready CMYK & editable source files',
    'price.addonTitle': 'Small Items: Poster, Standee & Single Visuals',
    'price.addonDesc':
      'Quick-turnaround design for event standees, promotional posters, banners, and standalone social graphics.',
    'price.addonVal': '300k VND',
    'price.addonCta': 'Request Quote',
    'contact.optPkg1': '1-Month Design Package (25 Posts) — 4.5M',
    'contact.optPkg2': 'Listing & A+ Content Package — From 2M',
    'contact.optPkg3': 'Office Stationery Package — 1.5M',
    'contact.optPkg4': 'Small Items (Poster, Standee) — From 300k',
     'contact.title': 'GET IN TOUCH',
    'contact.lead':
      'Have a new product in mind or looking to elevate your digital brand identity? Drop a message via the brief below.',
    'contact.headline': 'Let’s build beyond the standard.',
    'contact.copy':
      'Responses within 24 business hours. Available for select freelance projects, Brand & Visual Design consulting, and creative roles.',
    'contact.nameLabel': 'Full Name',
    'contact.emailLabel': 'Contact Email',
    'contact.scopeLabel': 'Project Scope',
    'contact.opt1': 'Branding & Visual Identity',
    'contact.opt2': 'E-commerce & Storefront Design',
    'contact.opt3': 'Social Media & POSM Campaign',
    'contact.msgLabel': 'Project Details',
    'contact.submit': 'Send Project Brief'
  },
  vi: {
    'nav.cta': 'Sẵn sàng nhận dự án',
    'hero.greeting': 'Xin chào, mình là Phong!',
    'hero.subtitle':
      'Cử nhân Marketing Quản trị Thương hiệu (ĐH Thương mại) với kinh nghiệm thực chiến trong thiết kế đồ họa sáng tạo, hình ảnh thương mại điện tử và nhận diện thương hiệu.',
    'hero.explore': 'Khám phá',
    'hero.aboutBtn': 'Về mình',
    'hero.locLabel': 'ĐỊA ĐIỂM',
    'hero.locVal': 'Hà Nội',
    'hero.majorLabel': 'CHUYÊN MÔN',
    'hero.majorVal': 'Thiết kế Đồ họa',
    'hero.statusLabel': 'TRẠNG THÁI',
    'hero.statusVal': 'Sẵn sàng hợp tác',
    'about.title': 'GIỚI THIỆU',
    'about.lead':
      'Kết hợp tư duy chiến lược Marketing với thiết kế thị giác sáng tạo để kiến tạo trải nghiệm thương hiệu ấn tượng.',
    'about.expK': 'KINH NGHIỆM',
    'about.expV': '2+ Năm',
    'about.langK': 'NGÔN NGỮ',
    'about.langV': 'Tiếng Việt, Tiếng Anh',
    'about.eduK': 'HỌC VẤN',
    'about.eduV': 'Marketing Thương hiệu',
    'about.bio':
      'Với nền tảng Marketing Quản trị Thương hiệu cùng vai trò <strong>Graphic Designer</strong>, mình có kinh nghiệm triển khai trọn vẹn từ nhận diện thương hiệu, hình ảnh sàn TMĐT, ấn phẩm truyền thông mạng xã hội đến thiết kế in ấn & POSM.',
    'about.stat1': 'Dự án hoàn thành',
    'about.stat2': 'Khách hàng hài lòng',
    'about.tl1':
      'Thiết kế hình ảnh sản phẩm cho các kênh thương mại điện tử, mạng xã hội và truyền thông thương hiệu.',
    'about.tl2':
      'Thiết kế bộ ảnh Listing và nội dung A+ cho hơn 20 nhà bán hàng Amazon, đảm bảo tính đồng bộ thị giác và chuẩn nhận diện thương hiệu.',
    'about.tl3':
      'Phối hợp xây dựng ý tưởng thị giác và nội dung hình ảnh cho các dòng sản phẩm ngành hàng gia dụng.',
    'projects.title': 'Dự án <span class="ice-muted">Tiêu biểu</span>',
    'projects.lead':
      'Các dự án thiết kế và hệ thống hình ảnh chọn lọc thuộc mảng thương hiệu, thương mại điện tử và truyền thông số.',
    'exp.title': 'Chuyên môn <span class="ice-muted">&amp; Kỹ năng</span>',
    'exp.lead':
      'Năng lực sáng tạo và tư duy marketing cốt lõi được tích lũy qua đào tạo chuyên ngành và triển khai dự án thực tế.',
    'exp.c1Title': 'Nhận diện Thương hiệu',
    'exp.c1Desc':
      'Xây dựng hệ thống nhận diện đồng bộ từ logo, phân cấp kiểu chữ đến bộ quy chuẩn hình ảnh giúp tăng độ nhận biết thương hiệu trên mọi điểm chạm.',
    'exp.c2Title': 'Thiết kế Thương mại Điện tử',
    'exp.c2Desc':
      'Thiết kế hình ảnh sản phẩm tối ưu tỷ lệ chuyển đổi, banner gian hàng, khung Key Visual và bố cục khuyến mãi chuyên biệt cho các sàn TMĐT.',
    'exp.c3Title': 'Ấn phẩm Social & Chiến dịch',
    'exp.c3Desc':
      'Sáng tạo ấn phẩm mạng xã hội thu hút ánh nhìn, Key Visual chiến dịch theo mùa và hệ thống template đồng nhất với mục tiêu marketing.',
    'exp.c4Title': 'Hậu Kỳ & Ghép Ảnh',
    'exp.c4Desc':
      'Cắt ghép hậu kỳ chuyên sâu, xử lý ánh sáng, phối màu và retouch sản phẩm sắc nét để tạo ra các Key Visual và hình ảnh thương mại ấn tượng.',
    'price.title': 'Bảng Giá <span class="ice-muted">Dịch Vụ</span>',
    'price.lead':
      'Các gói thiết kế linh hoạt tối ưu cho truyền thông mạng xã hội, chuyển đổi sàn TMĐT và đồng bộ nhận diện thương hiệu.',
    'price.badgePopular': 'PHỔ BIẾN NHẤT',
    'price.from': 'Từ',
    'price.cta': 'Chọn gói này',
    'price.p1Name': 'Gói thiết kế 1 tháng (25 Post)',
    'price.p1Val': '4.500.000đ',
    'price.p1Unit': '/ tháng',
    'price.p1Desc':
      'Sản xuất trọn gói hình ảnh truyền thông hàng tháng cho fanpage với hệ thống Key Visual đồng nhất.',
    'price.p1f1': '25 ấn phẩm social media & banner theo tháng',
    'price.p1f2': 'Đồng bộ bố cục, màu sắc & nhận diện thương hiệu',
    'price.p1f3': 'Bàn giao đúng tiến độ & hỗ trợ chỉnh sửa linh hoạt',
    'price.p2Name': 'Gói thiết kế Listing & A+ Content',
    'price.p2Val': '2.000.000đ',
    'price.p2Desc':
      'Bộ ảnh sản phẩm tối ưu tỷ lệ chuyển đổi và nội dung A+ chuyên nghiệp cho Amazon, Shopee và sàn TMĐT.',
    'price.p2f1': 'Ảnh chính, ảnh tính năng infographic & lifestyle',
    'price.p2f2': 'Thiết kế trọn bộ module A+ Content',
    'price.p2f3': 'Retouch sản phẩm & xử lý chi tiết sắc nét',
    'price.p3Name': 'Gói ấn phẩm văn phòng',
    'price.p3Val': '1.500.000đ',
    'price.p3Unit': '/ trọn gói',
    'price.p3Desc':
      'Bộ ấn phẩm nhận diện văn phòng chuẩn quy cách in ấn, giúp nâng tầm hình ảnh chuyên nghiệp cho doanh nghiệp.',
    'price.p3f1': 'Name card, tiêu đề thư, kẹp file & phong bì',
    'price.p3f2': 'Hệ thống lưới bố cục & màu sắc đồng bộ',
    'price.p3f3': 'Xuất file chuẩn in CMYK & bàn giao file gốc',
    'price.addonTitle': 'Các hạng mục nhỏ: Poster, Standee & Ấn phẩm lẻ',
    'price.addonDesc':
      'Thiết kế nhanh gọn cho standee sự kiện, poster khuyến mãi, banner và các ấn phẩm truyền thông lẻ.',
    'price.addonVal': '300.000đ',
    'price.addonCta': 'Nhận báo giá',
    'contact.optPkg1': 'Gói thiết kế 1 tháng (25 Post) — 4tr5',
    'contact.optPkg2': 'Gói thiết kế Listing & A+ Content — Từ 2tr',
    'contact.optPkg3': 'Gói ấn phẩm văn phòng — 1tr5',
    'contact.optPkg4': 'Các hạng mục nhỏ (Poster, Standee) — Từ 300k',
     'contact.title': 'LIÊN HỆ HỢP TÁC',
    'contact.lead':
      'Bạn đang ấp ủ sản phẩm mới hoặc muốn nâng tầm hình ảnh thương hiệu số? Hãy gửi thông tin qua biểu mẫu bên dưới.',
    'contact.headline': 'Cùng tạo nên những thiết kế vượt chuẩn.',
    'contact.copy':
      'Phản hồi trong vòng 24 giờ làm việc. Sẵn sàng cho các dự án Freelance chọn lọc, tư vấn thiết kế thương hiệu và vị trí sáng tạo.',
    'contact.nameLabel': 'Họ và tên',
    'contact.emailLabel': 'Email liên hệ',
    'contact.scopeLabel': 'Hạng mục dự án',
    'contact.opt1': 'Nhận diện Thương hiệu',
    'contact.opt2': 'Thiết kế Gian hàng & TMĐT',
    'contact.opt3': 'Chiến dịch Social & POSM',
    'contact.msgLabel': 'Chi tiết dự án',
    'contact.submit': 'Gửi yêu cầu dự án'
  }
};

function initLanguageSwitcher() {
  const langBtns = document.querySelectorAll('.lang-btn');
  const i18nNodes = document.querySelectorAll('[data-i18n]');
  if (!langBtns.length || !i18nNodes.length) return;

  const placeholders = {
    en: {
      name: 'e.g., Alex Morgan',
      email: 'an@company.com',
      message: 'Briefly describe your goals, scope, and estimated timeline...'
    },
    vi: {
      name: 'VD: Nguyễn Văn An',
      email: 'an@congty.com',
      message: 'Mô tả ngắn gọn mục tiêu, phạm vi công việc và thời gian dự kiến...'
    }
  };

  const applyLanguage = (lang) => {
    const dict = I18N_DICTIONARY[lang] || I18N_DICTIONARY.en;
    document.documentElement.lang = lang;

    i18nNodes.forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) {
        el.innerHTML = dict[key];
      }
    });

    const ph = placeholders[lang] || placeholders.en;
    const nameInput = document.getElementById('sender-name');
    const emailInput = document.getElementById('sender-email');
    const msgInput = document.getElementById('sender-message');
    if (nameInput) nameInput.placeholder = ph.name;
    if (emailInput) emailInput.placeholder = ph.email;
    if (msgInput) msgInput.placeholder = ph.message;

    langBtns.forEach((btn) => {
      const isMatch = btn.dataset.lang === lang;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-pressed', String(isMatch));
    });

    try {
      localStorage.setItem('portfolio_lang', lang);
    } catch {}
  };

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.dataset.lang);
    });
  });

  let savedLang = 'en';
  try {
    savedLang = localStorage.getItem('portfolio_lang') || 'en';
  } catch {}
  if (savedLang !== 'en') {
    applyLanguage(savedLang);
  }
}
