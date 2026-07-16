// CLIENT SERVIS PARK DATA LOADED FROM clientservis.txt
const SERVICES_DATA = [
  // ДВС и ГБЦ (dvs)
  { id: '1', name: 'Ремонт ГБЦ', price: '5 000 ₽', category: 'dvs' },
  { id: '2', name: 'Замена ГБЦ', price: '8 000 ₽', category: 'dvs' },
  { id: '3', name: 'Регулировка клапанов', price: '1 900 ₽', category: 'dvs' },
  { id: '4', name: 'Замена ремня ГРМ и помпы', price: '3 700 ₽', category: 'dvs' },
  { id: '5', name: 'Замена прокладки клапанной крышки', price: '1 000 ₽', category: 'dvs' },
  { id: '6', name: 'Замена свечей зажигания', price: '600 ₽', category: 'dvs' },
  { id: '7', name: 'Эндоскопия двигателя', price: '1 200 ₽', category: 'dvs' },
  
  // КПП и Сцепление (transmission)
  { id: '8', name: 'Ремонт МКПП', price: '7 000 ₽', category: 'transmission' },
  { id: '9', name: 'Замена цилиндра сцепления', price: '1 500 ₽', category: 'transmission' },
  { id: '10', name: 'Адаптация АКПП', price: '1 000 ₽', category: 'transmission' },
  { id: '11', name: 'Замена сальника левого привода КПП', price: '1 500 ₽', category: 'transmission' },
  { id: '12', name: 'Замена масла в редукторе', price: '8 000 ₽', category: 'transmission' },
  
  // Ходовая и Тормоза (suspension)
  { id: '13', name: 'Развал-схождение', price: '1 600 ₽', category: 'suspension' },
  { id: '14', name: 'Шиномонтаж (комплекс)', price: '1 700 ₽', category: 'suspension' },
  { id: '15', name: 'Замена шруса наружного переднего', price: '1 500 ₽', category: 'suspension' },
  { id: '16', name: 'Перепресовка сайлентблока', price: '450 ₽', category: 'suspension' },
  { id: '17', name: 'Замена сайлентблоков задней балки', price: '4 000 ₽', category: 'suspension' },
  { id: '18', name: 'Замена рычага переднего', price: '1 500 ₽', category: 'suspension' },
  { id: '19', name: 'Замена подвесного подшипника кардана', price: '3 500 ₽', category: 'suspension' },
  { id: '20', name: 'Замена колодок тормозных задних', price: '1 700 ₽', category: 'suspension' },
  { id: '21', name: 'Замена амортизатора', price: '1 500 ₽', category: 'suspension' },
  
  // Кондиционеры & Отопление (cooling)
  { id: '22', name: 'Заправка кондиционера', price: '1 500 ₽', category: 'cooling' },
  { id: '23', name: 'Антибактериальная обработка отопителя', price: '600 ₽', category: 'cooling' },
  { id: '24', name: 'Замена подшипника компрессора кондиционера', price: '3 000 ₽', category: 'cooling' },
  { id: '25', name: 'Промывка отопителя печки', price: '2 000 ₽', category: 'cooling' },
  { id: '26', name: 'Замена радиатора отопителя печки', price: '2 500 ₽', category: 'cooling' },
  { id: '27', name: 'Опресовка радиатора', price: '1 000 ₽', category: 'cooling' },
  { id: '28', name: 'Мойка радиатора', price: '8 000 ₽', category: 'cooling' },
  { id: '29', name: 'Замена радиатора охлаждения ДВС', price: '1 500 ₽', category: 'cooling' },
  { id: '30', name: 'Замена радиатора кондиционера', price: '1 000 ₽', category: 'cooling' },
  { id: '31', name: 'Замена антифриза', price: '900 ₽', category: 'cooling' },
  
  // Прочее (other)
  { id: '32', name: 'Программирование ЭБУ', price: '1 000 ₽', category: 'other' },
  { id: '33', name: 'Сварка глушителя', price: '1 000 ₽', category: 'other' },
  { id: '34', name: 'Замена топливного фильтра', price: '650 ₽', category: 'other' },
  { id: '35', name: 'Замена генератора', price: '1 500 ₽', category: 'other' },
  { id: '36', name: 'Замена стартера', price: '900 ₽', category: 'other' },
  { id: '37', name: 'Замена лобового стекла', price: '4 000 ₽', category: 'other' }
];

const CATEGORY_NAMES = {
  dvs: 'Ремонт ДВС и ГБЦ',
  transmission: 'КПП и Сцепление',
  suspension: 'Ходовая и Тормоза',
  cooling: 'Кондиционер и Отопление',
  other: 'Другие работы'
};

document.addEventListener('DOMContentLoaded', () => {
  // Initialize UI Features
  initOpeningHoursCheck();
  initCustomDropdown();
  initServicesCatalog();
  initEngineRepairSpotlight();
  initReviewsCarousel();
  initFormSubmission();
  initStickerPromoScroll();
});

/* 1. DYNAMIC OPENING HOURS STATUS INDICATOR */
function initOpeningHoursCheck() {
  const statusContainer = document.getElementById('time-status-container');
  const statusDot = document.getElementById('status-dot');
  const statusText = document.getElementById('status-text');

  if (!statusContainer || !statusDot || !statusText) return;

  function updateStatus() {
    const now = new Date();
    // Adjust to local time of user system (which is 2026-07-16)
    const day = now.getDay(); // 0 is Sunday, 1 is Monday, etc.
    const hour = now.getHours();
    const minute = now.getMinutes();
    const timeValue = hour + minute / 60;

    let isOpen = false;
    let closingTime = '';

    // Schedule: Mon-Fri 09:00 - 21:00, Sat-Sun 10:00 - 18:00
    if (day >= 1 && day <= 5) {
      if (timeValue >= 9 && timeValue < 21) {
        isOpen = true;
        closingTime = 'ДО 21:00';
      }
    } else {
      // Sat-Sun
      if (timeValue >= 10 && timeValue < 18) {
        isOpen = true;
        closingTime = 'ДО 18:00';
      }
    }

    if (isOpen) {
      statusDot.className = 'status-dot green';
      statusText.innerHTML = `ОТКРЫТО // ${closingTime}`;
      statusContainer.style.borderColor = '#000000';
    } else {
      statusDot.className = 'status-dot red';
      statusText.innerHTML = 'ЗАКРЫТО // ЖДЕМ ВАС ЗАВТРА';
      statusContainer.style.borderColor = '#ff3b30';
    }
  }

  // Initial call and set interval
  updateStatus();
  setInterval(updateStatus, 60000); // update every minute
}

/* 2. CUSTOM BOOKING FORM DROPDOWN SYSTEM */
function initCustomDropdown() {
  const searchInput = document.getElementById('service-search');
  const dropdownToggle = document.getElementById('dropdown-toggle');
  const dropdownList = document.getElementById('services-dropdown-list');
  const hiddenInput = document.getElementById('selected-service-id');

  if (!searchInput || !dropdownList) return;

  // Build list dynamically on load
  renderDropdownList(SERVICES_DATA);

  // Toggle list visibility on click input or toggle button
  function toggleDropdown() {
    dropdownList.classList.toggle('active');
  }

  searchInput.addEventListener('click', () => {
    dropdownList.classList.add('active');
  });

  if (dropdownToggle) {
    dropdownToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleDropdown();
    });
  }

  // Filter list on typing
  searchInput.addEventListener('input', (e) => {
    dropdownList.classList.add('active');
    const query = e.target.value.toLowerCase().trim();
    
    if (query === '') {
      renderDropdownList(SERVICES_DATA);
      return;
    }

    const filtered = SERVICES_DATA.filter(s => 
      s.name.toLowerCase().includes(query) || 
      CATEGORY_NAMES[s.category].toLowerCase().includes(query)
    );

    renderDropdownList(filtered);
  });

  // Handle item selection
  dropdownList.addEventListener('click', (e) => {
    const item = e.target.closest('.dropdown-item');
    if (!item) return;

    const id = item.dataset.id;
    const serviceName = item.dataset.name;

    searchInput.value = serviceName;
    hiddenInput.value = id;
    dropdownList.classList.remove('active');

    // Add active styling
    document.querySelectorAll('.dropdown-item').forEach(el => el.classList.remove('selected'));
    item.classList.add('selected');
  });

  // Click outside closes dropdown
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.dropdown-group')) {
      dropdownList.classList.remove('active');
    }
  });

  function renderDropdownList(data) {
    dropdownList.innerHTML = '';
    if (data.length === 0) {
      dropdownList.innerHTML = '<div class="dropdown-item" style="cursor:default; justify-content:center;">Услуги не найдены</div>';
      return;
    }

    // Group data by category
    const grouped = {};
    data.forEach(service => {
      if (!grouped[service.category]) {
        grouped[service.category] = [];
      }
      grouped[service.category].push(service);
    });

    for (const [catCode, services] of Object.entries(grouped)) {
      // Add category divider
      const header = document.createElement('div');
      header.className = 'dropdown-category-title';
      header.textContent = CATEGORY_NAMES[catCode].toUpperCase();
      dropdownList.appendChild(header);

      // Add services
      services.forEach(s => {
        const item = document.createElement('div');
        item.className = 'dropdown-item';
        item.dataset.id = s.id;
        item.dataset.name = s.name;
        
        // Highlight active if match
        if (hiddenInput.value === s.id) {
          item.classList.add('selected');
        }

        item.innerHTML = `
          <span>${s.name}</span>
          <span class="item-price">${s.price}</span>
        `;
        dropdownList.appendChild(item);
      });
    }
  }
}

/* 3. SERVICES CATALOGUE FUNCTIONALITY (ACCORDION CATEGORIES & CARDS) */
function initServicesCatalog() {
  const accordionRoot = document.getElementById('services-accordion-root');
  const searchInput = document.getElementById('services-search-input');

  if (!accordionRoot) return;

  let searchQuery = '';

  // Render accordions initially
  renderAccordionCatalog();

  // Search input handling
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.toLowerCase().trim();
      renderAccordionCatalog(true); // force expand on typing
    });
  }

  // Toggle accordion open/close on click header
  accordionRoot.addEventListener('click', (e) => {
    const header = e.target.closest('.accordion-header');
    if (!header) return;

    const accordion = header.closest('.category-accordion');
    if (!accordion) return;

    const isActive = accordion.classList.contains('active');
    
    // Toggle active state
    if (isActive) {
      accordion.classList.remove('active');
      accordion.querySelector('.accordion-content').style.maxHeight = null;
    } else {
      accordion.classList.add('active');
      const content = accordion.querySelector('.accordion-content');
      content.style.maxHeight = content.scrollHeight + 'px';
    }
  });

  // Delegate click event on cards inside the accordion
  accordionRoot.addEventListener('click', (e) => {
    const bookBtn = e.target.closest('.btn-mini-book');
    const serviceCard = e.target.closest('.service-card');
    if (!bookBtn && !serviceCard) return;

    // Prevent accordion header toggle since it's inside content
    e.stopPropagation();

    const targetCard = serviceCard;
    const name = targetCard.dataset.name;
    const id = targetCard.dataset.id;

    // Fill booking form
    const serviceSearchInput = document.getElementById('service-search');
    const selectedServiceHidden = document.getElementById('selected-service-id');

    if (serviceSearchInput && selectedServiceHidden) {
      serviceSearchInput.value = name;
      selectedServiceHidden.value = id;

      // Scroll to booking card
      const bookingCard = document.getElementById('booking-card');
      if (bookingCard) {
        bookingCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        bookingCard.classList.add('border-pulse');
        setTimeout(() => {
          bookingCard.classList.remove('border-pulse');
        }, 1500);
      }
    }
  });

  function renderAccordionCatalog(forceOpen = false) {
    accordionRoot.innerHTML = '';

    // Group services by category
    const categories = ['dvs', 'transmission', 'suspension', 'cooling', 'other'];
    let displayedCount = 0;

    categories.forEach((catCode, index) => {
      // Filter services in this category matching search query
      const servicesInCat = SERVICES_DATA.filter(s => 
        s.category === catCode && 
        (s.name.toLowerCase().includes(searchQuery) || 
         CATEGORY_NAMES[s.category].toLowerCase().includes(searchQuery))
      );

      if (servicesInCat.length === 0) return; // skip category with no matches

      displayedCount++;

      // Create category accordion row
      const accordion = document.createElement('div');
      accordion.className = 'category-accordion border-box';
      
      // Keep first one open by default, or all if searching/typing
      const shouldBeOpen = forceOpen || (searchQuery !== '') || (index === 0);
      if (shouldBeOpen) {
        accordion.classList.add('active');
      }

      // Build header
      const numStr = String(index + 1).padStart(2, '0');
      const servicesWord = getRussianServicesWord(servicesInCat.length);

      accordion.innerHTML = `
        <div class="accordion-header">
          <span class="category-num">${numStr} //</span>
          <h3 class="category-title">${CATEGORY_NAMES[catCode]}</h3>
          <div class="accordion-right">
            <span class="services-count">${servicesInCat.length} ${servicesWord}</span>
            <span class="accordion-arrow">▼</span>
          </div>
        </div>
        <div class="accordion-content">
          <div class="services-subgrid">
            <!-- service cards injected dynamically -->
          </div>
        </div>
      `;

      const subgrid = accordion.querySelector('.services-subgrid');
      servicesInCat.forEach(s => {
        const card = document.createElement('div');
        card.className = 'service-card border-box';
        card.dataset.id = s.id;
        card.dataset.name = s.name;
        card.innerHTML = `
          <div class="service-card-top">
            <span class="service-category-badge">${CATEGORY_NAMES[s.category].toUpperCase()}</span>
            <h3 class="service-title">${s.name}</h3>
          </div>
          <div class="service-card-bottom">
            <span class="service-price">${s.price}</span>
            <button class="btn-mini-book" aria-label="Записаться на ${s.name}">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>
          </div>
        `;
        subgrid.appendChild(card);
      });

      accordionRoot.appendChild(accordion);

      // Apply initial height transition if active
      if (shouldBeOpen) {
        const content = accordion.querySelector('.accordion-content');
        // Wait minor tick to allow scrollHeight calculation after DOM append
        setTimeout(() => {
          content.style.maxHeight = content.scrollHeight + 'px';
        }, 10);
      }
    });

    if (displayedCount === 0) {
      accordionRoot.innerHTML = `
        <div class="border-box" style="padding: 40px; text-align: center; font-weight: bold;">
          УСЛУГИ СООТВЕТСТВУЮЩИЕ ЗАПРОСУ НЕ НАЙДЕНЫ. ПОПРОБУЙТЕ ДРУГОЙ ПОИСКОВЫЙ ЗАПРОС.
        </div>
      `;
    }
  }

  function getRussianServicesWord(count) {
    const lastDigit = count % 10;
    const lastTwoDigits = count % 100;
    if (lastTwoDigits >= 11 && lastTwoDigits <= 19) return 'услуг';
    if (lastDigit === 1) return 'услуга';
    if (lastDigit >= 2 && lastDigit <= 4) return 'услуги';
    return 'услуг';
  }
}

/* 4. ENGINE REPAIR SPOTLIGHT (INTERACTIVE ACCORDION-LIKE CLICKS) */
function initEngineRepairSpotlight() {
  const symptomList = document.querySelector('.symptom-list');
  const flowCards = document.querySelectorAll('.step-flow-card');

  if (!symptomList) return;

  symptomList.addEventListener('click', (e) => {
    const item = e.target.closest('.symptom-item');
    if (!item) return;

    // Toggle active state for item
    document.querySelectorAll('.symptom-item').forEach(el => el.classList.remove('active'));
    item.classList.add('active');

    // Highlight timeline cards corresponding to steps
    const symptomNum = parseInt(item.dataset.symptom);

    flowCards.forEach(card => {
      card.style.borderColor = '#000000';
      card.style.backgroundColor = '#ffffff';
    });

    // Map symptoms to highlights of specific timeline cards
    if (symptomNum === 1) {
      // Noise - highlights diagnostic (1) & recovery (4)
      highlightStep(1);
      highlightStep(4);
    } else if (symptomNum === 2 || symptomNum === 4) {
      // Consumption / low pressure - highlights diagnostics (1), defection (3), rebuild (4)
      highlightStep(1);
      highlightStep(3);
      highlightStep(4);
    } else if (symptomNum === 3) {
      // Smoke - highlights disassembly (2), rebuild (4), testing (6)
      highlightStep(2);
      highlightStep(4);
      highlightStep(6);
    } else if (symptomNum === 5) {
      // Power loss - highlights all steps in flow
      flowCards.forEach(card => {
        card.style.backgroundColor = '#fdf0d5';
      });
    }
  });

  function highlightStep(stepNum) {
    const card = document.querySelector(`.step-flow-card[data-step="${stepNum}"]`);
    if (card) {
      card.style.borderColor = '#ff3b30';
      card.style.backgroundColor = '#ffd600';
    }
  }

  // Custom click helpers for quick link booking from timeline
  document.querySelectorAll('.select-service-helper').forEach(link => {
    link.addEventListener('click', (e) => {
      const searchVal = link.dataset.serviceSearch;
      if (searchVal) {
        const searchInput = document.getElementById('service-search');
        if (searchInput) {
          searchInput.value = searchVal;
          // Trigger search input list update
          searchInput.dispatchEvent(new Event('input'));
        }
      }
    });
  });
}

/* 5. REVIEWS SLIDER/CAROUSEL CONTROLS */
function initReviewsCarousel() {
  const carousel = document.getElementById('reviews-carousel-list');
  const prevBtn = document.getElementById('review-prev');
  const nextBtn = document.getElementById('review-next');

  if (!carousel || !prevBtn || !nextBtn) return;

  prevBtn.addEventListener('click', () => {
    const cardWidth = carousel.querySelector('.review-slide').offsetWidth;
    carousel.scrollBy({
      left: -(cardWidth + 20),
      behavior: 'smooth'
    });
  });

  nextBtn.addEventListener('click', () => {
    const cardWidth = carousel.querySelector('.review-slide').offsetWidth;
    carousel.scrollBy({
      left: cardWidth + 20,
      behavior: 'smooth'
    });
  });
}

/* 6. BOOKING FORM VALIDATION & SUBMISSION MODAL */
function initFormSubmission() {
  const form = document.getElementById('main-booking-form');
  const modal = document.getElementById('form-success-modal');
  const closeModalBtn = document.getElementById('close-success-modal');

  if (!form || !modal) return;

  // Phone input formatting mask simple helper
  const phoneInput = document.getElementById('client-phone');
  if (phoneInput) {
    phoneInput.addEventListener('input', (e) => {
      let x = e.target.value.replace(/\D/g, '').match(/(\d{0,1})(\d{0,3})(\d{0,3})(\d{0,2})(\d{0,2})/);
      if (!x[2]) {
        e.target.value = x[1] ? '+' + x[1] : '';
      } else {
        e.target.value = '+' + x[1] + ' (' + x[2] + ') ' + (x[3] ? x[3] : '') + (x[4] ? '-' + x[4] : '') + (x[5] ? '-' + x[5] : '');
      }
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Collect variables
    const name = document.getElementById('client-name').value;
    const phone = document.getElementById('client-phone').value;
    const service = document.getElementById('service-search').value;
    const date = document.getElementById('booking-date').value;
    const time = document.getElementById('booking-time').value;

    console.log('--- BOOKING LOG ---', { name, phone, service, date, time });

    // Show custom modal
    modal.classList.remove('hidden');
    
    // Smooth reset
    form.reset();
    const hiddenInput = document.getElementById('selected-service-id');
    if (hiddenInput) hiddenInput.value = '';
  });

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', () => {
      modal.classList.add('hidden');
    });
  }
}

/* 7. FLOATING STICKER SCROLL ANCHOR */
function initStickerPromoScroll() {
  const sticker = document.getElementById('promo-sticker');
  if (!sticker) return;

  sticker.addEventListener('click', () => {
    const bookingCard = document.getElementById('booking-card');
    const serviceSearchInput = document.getElementById('service-search');
    
    if (bookingCard && serviceSearchInput) {
      // Pre-fill free oil change
      serviceSearchInput.value = 'Шиномонтаж'; // default placeholder or focus
      // Let's set it specifically to something that matches oil change free
      const oilPromoName = 'Бесплатная замена масла (ROLF)';
      serviceSearchInput.value = oilPromoName;
      
      bookingCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      bookingCard.classList.add('border-pulse');
      setTimeout(() => {
        bookingCard.classList.remove('border-pulse');
      }, 1500);
    }
  });

  // Custom visual feedback CSS addition dynamically
  const style = document.createElement('style');
  style.textContent = `
    .border-pulse {
      animation: pulse-border-brutal 0.5s ease-in-out 3;
    }
    @keyframes pulse-border-brutal {
      0% { border-color: #000; box-shadow: 6px 6px 0px 0px #000; }
      50% { border-color: #ff3b30; box-shadow: 8px 8px 0px 0px #ff3b30; transform: scale(1.02); }
      100% { border-color: #000; box-shadow: 6px 6px 0px 0px #000; }
    }
  `;
  document.head.appendChild(style);
}
