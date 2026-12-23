/**
 * IESO 2027 — 20th International Earth Science Olympiad
 * Matsue, Shimane, Japan | August 22–28, 2027
 * Interactive Front-End Logic
 */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. News Article Data (for interactive reader modal)
     ------------------------------------------------------------------------ */
  const NEWS_ARTICLES = {
    'website-launch': {
      category: 'Official',
      badgeClass: 'badge--teal',
      date: 'December 2026',
      title: 'Welcome to the Official IESO 2027 Matsue Website',
      body: [
        'We are pleased to launch the preliminary official website for the 20th International Earth Science Olympiad (IESO 2027), to be hosted in Matsue City, Shimane Prefecture, Japan, from August 22 to 28, 2027.',
        'Marking the 20th anniversary of the Olympiad and Japan’s second time hosting since the 10th IESO in Mie (2016), this edition brings together young Earth scientists, mentors, and educators from around the globe to explore dynamic geological, atmospheric, oceanic, and planetary systems.',
        'Over the coming months, this website will be updated with the First Circular, detailed examination guidelines, field investigation previews, travel logistics, and confirmed partner announcements.'
      ]
    },
    'venues-confirmed': {
      category: 'Official',
      badgeClass: 'badge--teal',
      date: 'November 2026',
      title: 'Primary Event Venues: Kunibiki Messe & Sunlake',
      body: [
        'The Local Organizing Committee has designated two signature Matsue venues for IESO 2027: Kunibiki Messe (Shimane Prefectural Convention Center) and Sunlake (Shimane Prefectural Youth Center).',
        'Kunibiki Messe will host the Opening and Closing Ceremonies, Written and Practical Examinations, and multinational team presentations. Sunlake, situated beside the tranquil waters of Lake Shinji, will serve as a hub for student accommodation, collaborative workshops, and cultural exchange.',
        'Shuttle transportation between both venues, accommodation sites, and coastal fieldwork outcrops will be arranged for all registered delegations.'
      ]
    },
    'first-circular': {
      category: 'Registration',
      badgeClass: 'badge--terracotta',
      date: 'Early 2027 (Upcoming)',
      title: 'First Circular & Pre-Registration Timeline',
      body: [
        'The First Circular for National Committees and prospective delegations is scheduled for release in early 2027. It will include pre-registration deadlines, visa support guidance, participation fee structures, and accommodation policies.',
        'Each participating country or region may register up to four high school students and two mentors, with optional observer slots subject to availability.',
        'National coordinators wishing to receive direct updates may submit an inquiry through the contact form below by selecting "National Team / Delegation".'
      ]
    },
    'fieldwork-preview': {
      category: 'Program',
      badgeClass: 'badge--teal',
      date: 'Spring 2027 (Upcoming)',
      title: 'Shimane Coastal Fieldwork & ITFI Theme Preview',
      body: [
        'Shimane Prefecture sits along the Sea of Japan coast, offering extraordinary geological diversity within short travel distance of Matsue — from Miocene submarine volcanic strata and folded sedimentary sequences to the brackish ecosystem of Lake Shinji and Lake Nakaumi.',
        'During the International Team Field Investigation (ITFI), multinational teams will collaborate outdoors to collect field data, formulate hypotheses, and present their findings to an international jury.',
        'Safety protocols, required field gear lists, and weather contingency plans will be distributed to mentors ahead of arrival.'
      ]
    },
    'call-for-sponsors': {
      category: 'Sponsors',
      badgeClass: 'badge--gold',
      date: 'Open Now',
      title: 'Call for Official Sponsors, Partners & Academic Supporters',
      body: [
        'IESO 2027 welcomes partnerships from scientific organizations, technology and engineering firms, educational foundations, and local enterprises committed to nurturing the next generation of Earth and environmental scientists.',
        'Opportunities range from Platinum, Gold, and Silver sponsorships to targeted support for field equipment, student scholarships, cultural excursions, and sustainability initiatives.',
        'To request the Sponsorship Prospectus (English or Japanese), please reach out via the Contact section and select "Sponsorship & Partnership".'
      ]
    },
    'excursion-izumo': {
      category: 'Program',
      badgeClass: 'badge--neutral',
      date: 'Announcement',
      title: 'Cultural Exchange & Excursion to Izumo Taisha',
      body: [
        'In keeping with IESO’s tradition of uniting scientific excellence with cross-cultural friendship, the tentative program includes an excursion to Izumo Taisha Grand Shrine — one of Japan’s oldest and most revered cultural landmarks.',
        'The Izumo region is also closely tied to the ancient Kunibiki ("land-pulling") myth, a poetic reflection of the dynamic landscape along the Shimane Peninsula and Lake Shinji.',
        'Further cultural activities, including traditional Matsue hospitality and the Farewell Banquet, are planned for Friday, August 27, 2027.'
      ]
    }
  };

  /* ------------------------------------------------------------------------
     2. Live Countdown to August 22, 2027 09:00 JST (+09:00)
     ------------------------------------------------------------------------ */
  const TARGET_TIME = new Date('2027-08-22T09:00:00+09:00').getTime();
  const cdDays = document.getElementById('cd-days');
  const cdHours = document.getElementById('cd-hours');
  const cdMinutes = document.getElementById('cd-minutes');
  const cdSeconds = document.getElementById('cd-seconds');
  const cdDesc = document.getElementById('cd-desc');

  function pad(num) {
    return String(num).padStart(2, '0');
  }

  function updateCountdown() {
    if (!cdDays || !cdHours || !cdMinutes || !cdSeconds) return;
    const now = Date.now();
    const diff = TARGET_TIME - now;

    if (diff <= 0) {
      cdDays.textContent = '00';
      cdHours.textContent = '00';
      cdMinutes.textContent = '00';
      cdSeconds.textContent = '00';
      if (cdDesc) cdDesc.textContent = 'IESO 2027 is underway in Matsue, Shimane!';
      return;
    }

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    cdDays.textContent = String(days);
    cdHours.textContent = pad(hours);
    cdMinutes.textContent = pad(minutes);
    cdSeconds.textContent = pad(seconds);
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* ------------------------------------------------------------------------
     3. Header Scroll State & Scroll Spy
     ------------------------------------------------------------------------ */
  const header = document.getElementById('site-header');
  const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
  const observedSections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  function handleHeaderScroll() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 40);
  }

  handleHeaderScroll();
  window.addEventListener('scroll', handleHeaderScroll, { passive: true });

  if ('IntersectionObserver' in window && observedSections.length > 0) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === id);
            });
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );
    observedSections.forEach((section) => spyObserver.observe(section));
  }

  /* ------------------------------------------------------------------------
     4. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById('nav-toggle');
  const navDrawer = document.getElementById('nav-drawer');
  const navClose = document.getElementById('nav-close');
  const navBackdrop = document.getElementById('nav-backdrop');

  function openDrawer() {
    if (!navDrawer || !navToggle) return;
    navDrawer.classList.add('is-open');
    navDrawer.setAttribute('aria-hidden', 'false');
    navToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    if (!navDrawer || !navToggle) return;
    navDrawer.classList.remove('is-open');
    navDrawer.setAttribute('aria-hidden', 'true');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (navToggle) navToggle.addEventListener('click', openDrawer);
  if (navClose) navClose.addEventListener('click', closeDrawer);
  if (navBackdrop) navBackdrop.addEventListener('click', closeDrawer);
  if (navDrawer) {
    navDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });
  }

  /* ------------------------------------------------------------------------
     5. News Filter & Reader Modal
     ------------------------------------------------------------------------ */
  const newsFilterBtns = document.querySelectorAll('[data-news-filter]');
  const newsCards = document.querySelectorAll('[data-news-category]');

  newsFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-news-filter');
      newsFilterBtns.forEach((b) => {
        b.classList.toggle('is-active', b === btn);
        b.setAttribute('aria-pressed', String(b === btn));
      });
      newsCards.forEach((card) => {
        const cat = card.getAttribute('data-news-category');
        const show = target === 'all' || cat === target;
        card.classList.toggle('is-hidden', !show);
      });
    });
  });

  const modal = document.getElementById('news-modal');
  const modalClose = document.getElementById('modal-close');
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalBadge = document.getElementById('modal-badge');
  const modalDate = document.getElementById('modal-date');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');

  function openNewsModal(articleId) {
    const data = NEWS_ARTICLES[articleId];
    if (!data || !modal) return;
    modalBadge.className = `badge ${data.badgeClass}`;
    modalBadge.textContent = data.category;
    modalDate.textContent = data.date;
    modalTitle.textContent = data.title;
    modalBody.innerHTML = data.body.map((p) => `<p>${p}</p>`).join('');
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (modalClose) modalClose.focus();
  }

  function closeNewsModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-article]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openNewsModal(btn.getAttribute('data-open-article'));
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeNewsModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeNewsModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (modal && modal.classList.contains('is-open')) closeNewsModal();
      if (navDrawer && navDrawer.classList.contains('is-open')) closeDrawer();
    }
  });

  /* ------------------------------------------------------------------------
     6. Interactive Schedule Day Tabs
     ------------------------------------------------------------------------ */
  const dayTabs = document.querySelectorAll('[data-day-tab]');
  const dayPanels = document.querySelectorAll('[data-day-panel]');

  dayTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-day-tab');
      dayTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      dayPanels.forEach((panel) => {
        const match = panel.getAttribute('data-day-panel') === target;
        panel.classList.toggle('is-active', match);
        panel.hidden = !match;
      });
    });
  });

  /* ------------------------------------------------------------------------
     7. FAQ Filter & Accordion
     ------------------------------------------------------------------------ */
  const faqFilterBtns = document.querySelectorAll('[data-faq-filter]');
  const faqItems = document.querySelectorAll('.faq-item');

  faqFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-faq-filter');
      faqFilterBtns.forEach((b) => {
        b.classList.toggle('is-active', b === btn);
        b.setAttribute('aria-pressed', String(b === btn));
      });
      faqItems.forEach((item) => {
        const cat = item.getAttribute('data-faq-category');
        const show = target === 'all' || cat === target;
        item.classList.toggle('is-hidden', !show);
        if (!show) closeFaqItem(item);
      });
    });
  });

  function closeFaqItem(item) {
    item.classList.remove('is-open');
    const trigger = item.querySelector('.faq-trigger');
    const panel = item.querySelector('.faq-panel');
    if (trigger) trigger.setAttribute('aria-expanded', 'false');
    if (panel) panel.style.maxHeight = '0px';
  }

  faqItems.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    const panel = item.querySelector('.faq-panel');
    if (!trigger || !panel) return;

    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');
      faqItems.forEach((other) => {
        if (other !== item) closeFaqItem(other);
      });
      if (isOpen) {
        closeFaqItem(item);
      } else {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
        panel.style.maxHeight = `${panel.scrollHeight}px`;
      }
    });
  });

  /* ------------------------------------------------------------------------
     8. Pre-select Sponsorship Topic from Sponsor CTA
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-prefill-topic]').forEach((el) => {
    el.addEventListener('click', () => {
      const topicSelect = document.getElementById('contact-topic');
      if (topicSelect) {
        topicSelect.value = el.getAttribute('data-prefill-topic');
      }
    });
  });

  /* ------------------------------------------------------------------------
     9. Contact Form Client-Side Validation
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  function setFieldError(id, message) {
    const field = document.getElementById(id)?.closest('.form-field');
    if (!field) return;
    field.classList.toggle('has-error', Boolean(message));
    const errEl = field.querySelector('.field-error');
    if (errEl) errEl.textContent = message || '';
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contact-name').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const topic = document.getElementById('contact-topic').value;
      const message = document.getElementById('contact-message').value.trim();

      let valid = true;

      if (!name) {
        setFieldError('contact-name', 'Please enter your full name.');
        valid = false;
      } else {
        setFieldError('contact-name', '');
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email || !emailPattern.test(email)) {
        setFieldError('contact-email', 'Please enter a valid email address.');
        valid = false;
      } else {
        setFieldError('contact-email', '');
      }

      if (!topic) {
        setFieldError('contact-topic', 'Please select an inquiry topic.');
        valid = false;
      } else {
        setFieldError('contact-topic', '');
      }

      if (message.length < 10) {
        setFieldError('contact-message', 'Please provide at least a short message (10+ characters).');
        valid = false;
      } else {
        setFieldError('contact-message', '');
      }

      if (!valid) {
        if (formStatus) {
          formStatus.className = 'form-status';
          formStatus.textContent = '';
        }
        return;
      }

      if (formStatus) {
        formStatus.className = 'form-status is-success';
        formStatus.textContent = `Thank you, ${name}. Your inquiry has been validated in this preview site. Before public launch, connect this form to your official secretariat email service (e.g., Formspree, Netlify Forms, or server API).`;
      }
      contactForm.reset();
    });
  }

  /* ------------------------------------------------------------------------
     10. Subtle Scroll Reveal Animations
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }
})();
