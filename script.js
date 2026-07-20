/* ============================================
   МЕМО DETAILING — PREMIUM LANDING PAGE
   JavaScript: Animations, Interactions, Form
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ============================================
  // PRELOADER
  // ============================================
  const preloader = document.getElementById('preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        preloader.classList.add('hidden');
        document.body.style.overflow = '';
      }, 1200);
    });
    // Fallback — hide after 3s max
    setTimeout(() => {
      preloader.classList.add('hidden');
      document.body.style.overflow = '';
    }, 3000);
  }

  // ============================================
  // CUSTOM CURSOR FOLLOWER
  // ============================================
  const cursor = document.getElementById('cursor');
  if (cursor && window.matchMedia('(pointer: fine)').matches) {
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    function animateCursor() {
      cursorX += (mouseX - cursorX) * 0.12;
      cursorY += (mouseY - cursorY) * 0.12;
      cursor.style.left = cursorX + 'px';
      cursor.style.top = cursorY + 'px';
      requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Hover effect on interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .service-card, .ps-card, .review-card, .about__card, .comfort__feature, input, select, textarea');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });
  } else if (cursor) {
    cursor.style.display = 'none';
  }

  // ============================================
  // HEADER SCROLL EFFECT
  // ============================================
  const header = document.getElementById('header');
  let lastScroll = 0;

  function handleHeaderScroll() {
    const scrollY = window.scrollY;
    if (scrollY > 80) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    lastScroll = scrollY;
  }

  window.addEventListener('scroll', handleHeaderScroll, { passive: true });

  // ============================================
  // MOBILE MENU
  // ============================================
  const burger = document.getElementById('burger');
  const mobileMenu = document.getElementById('mobileMenu');

  if (burger && mobileMenu) {
    burger.addEventListener('click', () => {
      burger.classList.toggle('active');
      mobileMenu.classList.toggle('active');
      document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close mobile menu on link click
    const mobileLinks = mobileMenu.querySelectorAll('.mobile-menu__link');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        burger.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // ============================================
  // SCROLL REVEAL ANIMATIONS (IntersectionObserver)
  // ============================================
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback: show everything
    revealElements.forEach(el => el.classList.add('visible'));
  }

  // ============================================
  // PROMO STICKER (Peel-off interaction)
  // ============================================
  const promoSticker = document.getElementById('promoSticker');
  const promoCta = document.getElementById('promoCta');

  if (promoSticker) {
    const promoFront = document.getElementById('promoFront');

    // Click to peel
    promoFront.addEventListener('click', () => {
      promoSticker.classList.add('peeled');
    });

    // CTA click: scroll to form and pre-select PPF service
    if (promoCta) {
      promoCta.addEventListener('click', (e) => {
        e.preventDefault();
        const heroForm = document.getElementById('hero-form');
        const serviceSelect = document.getElementById('service-select');

        if (serviceSelect) {
          serviceSelect.value = 'ppf';
        }

        if (heroForm) {
          const headerHeight = header ? header.offsetHeight : 0;
          const targetPos = heroForm.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
          window.scrollTo({ top: targetPos, behavior: 'smooth' });
        }
      });
    }
  }

  // ============================================
  // REVIEWS CAROUSEL
  // ============================================
  const carousel = document.getElementById('reviewsCarousel');
  const prevBtn = document.getElementById('reviewsPrev');
  const nextBtn = document.getElementById('reviewsNext');

  if (carousel && prevBtn && nextBtn) {
    const cardWidth = 400; // approx card width + gap

    prevBtn.addEventListener('click', () => {
      carousel.scrollBy({ left: -cardWidth, behavior: 'smooth' });
    });

    nextBtn.addEventListener('click', () => {
      carousel.scrollBy({ left: cardWidth, behavior: 'smooth' });
    });

    // Touch/drag support is native via CSS scroll-snap
  }

  // ============================================
  // PHONE MASK
  // ============================================
  function applyPhoneMask(input) {
    input.addEventListener('input', function(e) {
      let value = e.target.value.replace(/\D/g, '');
      
      if (value.startsWith('7') || value.startsWith('8')) {
        value = value.substring(1);
      }

      let formatted = '+7';
      if (value.length > 0) formatted += ' (' + value.substring(0, 3);
      if (value.length >= 3) formatted += ') ' + value.substring(3, 6);
      if (value.length >= 6) formatted += '-' + value.substring(6, 8);
      if (value.length >= 8) formatted += '-' + value.substring(8, 10);

      e.target.value = formatted;
    });

    input.addEventListener('focus', function(e) {
      if (!e.target.value) {
        e.target.value = '+7';
      }
    });

    input.addEventListener('keydown', function(e) {
      // Allow backspace to clear properly
      if (e.key === 'Backspace' && e.target.value === '+7') {
        e.preventDefault();
      }
    });
  }

  // Apply phone mask to all phone inputs
  const phoneInputs = document.querySelectorAll('input[type="tel"]');
  phoneInputs.forEach(input => applyPhoneMask(input));

  // ============================================
  // FORM SUBMISSION
  // ============================================
  function handleFormSubmit(form, successMessage) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const submitBtn = form.querySelector('.form-submit');
      const originalText = submitBtn.innerHTML;

      // Validate
      const phone = form.querySelector('input[type="tel"]');
      const name = form.querySelector('input[name="name"]');

      if (name && name.value.trim() === '') {
        shakeElement(name);
        name.focus();
        return;
      }

      if (phone) {
        const digits = phone.value.replace(/\D/g, '');
        if (digits.length < 11) {
          shakeElement(phone);
          phone.focus();
          return;
        }
      }

      // Simulate submission
      submitBtn.innerHTML = '<span style="display:inline-flex;align-items:center;gap:0.5rem;">Отправляем<span class="dots-anim">...</span></span>';
      submitBtn.disabled = true;
      submitBtn.style.opacity = '0.7';

      setTimeout(() => {
        submitBtn.innerHTML = '✓ Заявка отправлена!';
        submitBtn.style.background = '#38A169';
        submitBtn.style.opacity = '1';

        setTimeout(() => {
          submitBtn.innerHTML = originalText;
          submitBtn.style.background = '';
          submitBtn.disabled = false;
          form.reset();
        }, 3000);
      }, 1500);
    });
  }

  function shakeElement(el) {
    el.style.borderColor = '#E53E3E';
    el.style.animation = 'shake 0.4s ease';
    setTimeout(() => {
      el.style.borderColor = '';
      el.style.animation = '';
    }, 600);
  }

  // Add shake keyframes dynamically
  const shakeStyle = document.createElement('style');
  shakeStyle.textContent = `
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      20% { transform: translateX(-6px); }
      40% { transform: translateX(6px); }
      60% { transform: translateX(-4px); }
      80% { transform: translateX(4px); }
    }
  `;
  document.head.appendChild(shakeStyle);

  // Init forms
  const bookingForm = document.getElementById('bookingForm');
  const contactForm = document.getElementById('contactForm');
  
  if (bookingForm) handleFormSubmit(bookingForm);
  if (contactForm) handleFormSubmit(contactForm);

  // ============================================
  // SMOOTH SCROLL FOR ANCHOR LINKS
  // ============================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const headerHeight = header ? header.offsetHeight : 0;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // ============================================
  // COUNTER ANIMATION (Stats numbers)
  // ============================================
  function animateCounter(el, target, suffix = '') {
    let current = 0;
    const duration = 2000;
    const step = target / (duration / 16);
    const isFloat = target % 1 !== 0;

    function update() {
      current += step;
      if (current >= target) {
        current = target;
        el.textContent = (isFloat ? current.toFixed(1) : Math.round(current)) + suffix;
        return;
      }
      el.textContent = (isFloat ? current.toFixed(1) : Math.round(current)) + suffix;
      requestAnimationFrame(update);
    }
    update();
  }

  // Observe stats for counter animation
  const stats = document.querySelectorAll('.about__stat-number');
  if (stats.length && 'IntersectionObserver' in window) {
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const text = el.textContent;
          
          if (text.includes('15')) {
            animateCounter(el, 15, '+');
          } else if (text.includes('5.0')) {
            animateCounter(el, 5.0, '');
          } else if (text.includes('62')) {
            animateCounter(el, 62, '+');
          }
          
          statsObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });

    stats.forEach(stat => statsObserver.observe(stat));
  }

  // ============================================
  // PARALLAX ON HERO BG (subtle)
  // ============================================
  const heroBg = document.querySelector('.hero__bg img');
  if (heroBg && window.matchMedia('(min-width: 768px)').matches) {
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      if (scrollY < window.innerHeight) {
        heroBg.style.transform = `scale(1.05) translateY(${scrollY * 0.15}px)`;
      }
    }, { passive: true });
  }

  // ============================================
  // SERVICE CARDS TILT EFFECT (subtle)
  // ============================================
  if (window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.service-card').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `translateY(-6px) perspective(500px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

});
