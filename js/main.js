/* ===========================
   AG Tour and Travels
   Main JavaScript
   =========================== */

document.addEventListener('DOMContentLoaded', () => {

  // ---------- Navbar & Top Bar Scroll Effect ----------
  const navbar = document.querySelector('.navbar');
  const siteHeader = document.querySelector('.site-header');
  const backToTop = document.querySelector('.back-to-top');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    // Header & Navbar background
    if (scrollY > 50) {
      if (siteHeader) siteHeader.classList.add('scrolled');
      if (navbar) navbar.classList.add('scrolled');
    } else {
      if (siteHeader) siteHeader.classList.remove('scrolled');
      if (navbar) navbar.classList.remove('scrolled');
    }

    // Back to top button
    if (backToTop) {
      if (scrollY > 500) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    }
  });

  // ---------- Mobile Menu ----------
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      mobileMenu.classList.toggle('active');
      document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // ---------- Scroll Reveal ----------
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ---------- Testimonial Slider ----------
  const testimonials = document.querySelectorAll('.testimonial-item');
  const dots = document.querySelectorAll('.testimonial-dots .dot');
  let currentSlide = 0;
  let slideInterval;

  function showSlide(index) {
    testimonials.forEach(t => t.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));

    currentSlide = index;
    if (currentSlide >= testimonials.length) currentSlide = 0;
    if (currentSlide < 0) currentSlide = testimonials.length - 1;

    testimonials[currentSlide]?.classList.add('active');
    dots[currentSlide]?.classList.add('active');
  }

  function startSlider() {
    if (testimonials.length > 0) {
      slideInterval = setInterval(() => {
        showSlide(currentSlide + 1);
      }, 5000);
    }
  }

  if (dots.length > 0) {
    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        clearInterval(slideInterval);
        showSlide(i);
        startSlider();
      });
    });
  }

  startSlider();

  // ---------- Contact Form ----------
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.querySelector('.form-success');

  // Pre-select destination from URL query param (?destination=Rajasthan)
  const urlParams = new URLSearchParams(window.location.search);
  const destParam = urlParams.get('destination');
  if (destParam) {
    const destSelect = document.getElementById('destination');
    if (destSelect) {
      for (let i = 0; i < destSelect.options.length; i++) {
        if (destSelect.options[i].value.toLowerCase().includes(destParam.toLowerCase()) ||
            destParam.toLowerCase().includes(destSelect.options[i].value.toLowerCase())) {
          destSelect.selectedIndex = i;
          break;
        }
      }
    }
  }

  if (contactForm) {
    // 1. Standard Form Submission
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Simple validation
      const name = contactForm.querySelector('#name');
      const email = contactForm.querySelector('#email');
      const message = contactForm.querySelector('#message');
      let valid = true;

      [name, email, message].forEach(field => {
        if (field && !field.value.trim()) {
          field.style.borderColor = '#e74c3c';
          valid = false;
        } else if (field) {
          field.style.borderColor = '#ddd';
        }
      });

      if (email && email.value && !isValidEmail(email.value)) {
        email.style.borderColor = '#e74c3c';
        valid = false;
      }

      if (valid) {
        contactForm.style.display = 'none';
        if (formSuccess) {
          formSuccess.classList.add('show');
        }
      }
    });

    // 2. Direct WhatsApp Inquiry Submission
    const btnWhatsApp = document.getElementById('btnWhatsApp');
    if (btnWhatsApp) {
      btnWhatsApp.addEventListener('click', () => {
        const nameField = contactForm.querySelector('#name');
        const emailField = contactForm.querySelector('#email');
        const phoneField = contactForm.querySelector('#phone');
        const destField = contactForm.querySelector('#destination');
        const dateField = contactForm.querySelector('#travelDate');
        const guestsField = contactForm.querySelector('#guests');
        const msgField = contactForm.querySelector('#message');

        const name = nameField?.value.trim() || '';
        const email = emailField?.value.trim() || '';
        const phone = phoneField?.value.trim() || '';
        const destination = destField?.value || 'Custom Destination';
        const travelDate = dateField?.value || 'Flexible';
        const guests = guestsField?.value || '2 Travelers';
        const message = msgField?.value.trim() || '';

        if (!name) {
          if (nameField) {
            nameField.style.borderColor = '#e74c3c';
            nameField.focus();
          }
          alert('Please enter your Name before sending via WhatsApp.');
          return;
        } else if (nameField) {
          nameField.style.borderColor = '#ddd';
        }

        let waText = `*New Travel Inquiry - AG Tour and Travels*\n\n`;
        waText += `*Guest Name:* ${name}\n`;
        if (phone) waText += `*Phone:* ${phone}\n`;
        if (email) waText += `*Email:* ${email}\n`;
        waText += `*Destination:* ${destination}\n`;
        waText += `*Estimated Travel Date:* ${travelDate}\n`;
        waText += `*Travelers:* ${guests}\n`;
        if (message) waText += `*Preferences / Notes:* ${message}\n`;

        const waUrl = `https://wa.me/919062727791?text=${encodeURIComponent(waText)}`;
        window.open(waUrl, '_blank');
      });
    }
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  // ---------- Back to Top ----------
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ---------- Active Nav Link ----------
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-links a, .mobile-menu a');

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ---------- Smooth Scroll for Anchor Links ----------
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ---------- Stat Counter Animation ----------
  const statNumbers = document.querySelectorAll('.stat-number');

  if (statNumbers.length > 0) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    statNumbers.forEach(el => counterObserver.observe(el));
  }

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'));
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 2000;
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current).toLocaleString() + suffix;
    }, 16);
  }

  // ---------- Destination Details Modal (Option C) ----------
  const destModal = document.getElementById('destModal');
  if (destModal) {
    const destData = {
      goa: {
        title: "Goa",
        tagline: "Sun-drenched Luxury & Heritage Villas \u2022 14 Experiences",
        duration: "5 Days / 4 Nights",
        season: "Nov \u2013 Mar",
        ideal: "Couples, Beach Lovers, Private Groups",
        stays: "5-Star Beachfront Resorts & Heritage Portuguese Villas",
        banner: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1200&q=80",
        desc: "Experience the refined, serene side of Goa. From private sunset catamaran charters on the Mandovi to secluded South Goa golden coves, restored 18th-century Portuguese estates in Fontainhas, and Michelin-caliber coastal gastronomy.",
        highlights: [
          "Private luxury catamaran sunset cruise with champagne & canap\u00e9s",
          "Exclusive heritage walking tour of Fontainhas Latin Quarter with an architectural historian",
          "Secluded beach day and private cabana service at Cabo de Rama",
          "Private chef's table featuring bespoke Goan-Portuguese tasting menu"
        ]
      },
      kerala: {
        title: "Kerala",
        tagline: "God's Own Country & Serene Backwaters \u2022 18 Experiences",
        duration: "7 Days / 6 Nights",
        season: "Sep \u2013 Mar",
        ideal: "Couples, Families, Wellness Seekers",
        stays: "Luxury Private Houseboats & Ayurvedic Rainforest Retreats",
        banner: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=1200&q=80",
        desc: "Drift in absolute tranquility along emerald palm-fringed backwaters on a private luxury kettuvallam, wake up to mist-kissed Munnar tea slopes, and deeply rejuvenate with authentic time-honored Ayurvedic therapies.",
        highlights: [
          "Overnight voyage on a dedicated 5-star private houseboat in Alleppey",
          "Exclusive single-estate tea picking & artisan tasting in Munnar highlands",
          "Personalized multi-day Ayurvedic wellness consultation and holistic spa therapy",
          "Private Kathakali and Kalaripayattu performance with master artists in Fort Kochi"
        ]
      },
      rajasthan: {
        title: "Rajasthan",
        tagline: "Land of Maharajas, Forts & Royal Palaces \u2022 22 Experiences",
        duration: "8 Days / 7 Nights",
        season: "Oct \u2013 Mar",
        ideal: "Culture Buffs, Luxury Connoisseurs, Photographers",
        stays: "Authentic Palaces & Heritage Haveli Suites",
        banner: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=1200&q=80",
        desc: "Step into an era of unmatched royal grandeur. From the pink-hued palaces of Jaipur and the romantic mirrored waters of Lake Pichola in Udaipur, to starlit champagne glamping amidst the golden dunes of the Thar Desert.",
        highlights: [
          "Private royal high tea overlooking Lake Pichola in Udaipur",
          "Curated VIP tour of Amber Fort, City Palace & astronomical Jantar Mantar",
          "Luxury Swiss tent glamping in Jaisalmer with candlelit dune banquets",
          "Exclusive Mehrangarh Fort evening walkthrough with traditional Sufi musicians"
        ]
      },
      kashmir: {
        title: "Kashmir",
        tagline: "Paradise on Earth & Alpine Meadows \u2022 16 Experiences",
        duration: "6 Days / 5 Nights",
        season: "Apr \u2013 Oct (Spring/Summer) | Dec \u2013 Feb (Snow)",
        ideal: "Couples, Families, Mountain Enthusiasts",
        stays: "Carved Cedar Wood Houseboats & Pine Mountain Chalets",
        banner: "https://images.unsplash.com/photo-1564329494258-3f72215ba175?w=1200&q=80",
        desc: "Glide upon the serene waters of Dal Lake in an ornate shikara at dawn, gaze out over snow-crowned Himalayan peaks in Gulmarg, and breathe the sweet mountain air of Pahalgam's pine-shaded valleys and saffron meadows.",
        highlights: [
          "Private sunrise Shikara voyage through the historic Dal Lake floating market",
          "VIP high-altitude Gondola ride to Apharwat Peak in Gulmarg",
          "Scenic valley drive along Lidder River to Betaab Valley & Aru Valley",
          "Lavish 12-course traditional Kashmiri Wazwan feast in a heritage cedar residence"
        ]
      },
      himachal: {
        title: "Himachal Pradesh",
        tagline: "Snow Peaks, Cedar Forests & Mountain Charm \u2022 12 Experiences",
        duration: "7 Days / 6 Nights",
        season: "Mar \u2013 Jun & Oct \u2013 Feb",
        ideal: "Adventure Seekers, Families, Alpine Romantics",
        stays: "Boutique Pine Lodges & Heritage Himalayan Chalets",
        banner: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=1200&q=80",
        desc: "From the colonial elegance of Shimla to the snow-covered heights of Solang Valley and the peaceful monastic sanctuaries of Dharamshala, immerse in the crisp air and alpine majesty of Himachal.",
        highlights: [
          "Heritage Kalka-Shimla mountain toy train private first-class cabin",
          "Spectacular scenic mountain crossing through the engineering marvel of Atal Tunnel",
          "Guided monastic meditation session and tea tasting in McLeod Ganj",
          "Riverside gourmet bonfire and stargazing dinner at a boutique apple orchard retreat"
        ]
      },
      andaman: {
        title: "Andaman Islands",
        tagline: "Pristine Turquoise Waters & Coral Reefs \u2022 10 Experiences",
        duration: "6 Days / 5 Nights",
        season: "Oct \u2013 May",
        ideal: "Honeymooners, Scuba Divers, Island Lovers",
        stays: "Private Beachfront Villas & Eco-Luxury Island Resorts",
        banner: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80",
        desc: "Tread upon powdery white sands, plunge into coral gardens teeming with marine life, and savor uninterrupted oceanic solitude on Havelock Island and Neil Island.",
        highlights: [
          "Private catamaran transfer to world-renowned Radhanagar Beach",
          "PADI-guided private scuba diving & reef snorkeling excursion",
          "Bioluminescent night kayaking through protected mangrove canals",
          "Historical private sunset tour & Light and Sound show at Cellular Jail"
        ]
      },
      northeast: {
        title: "Northeast India (Seven Sisters)",
        tagline: "Living Root Bridges, Tea Gardens & Untamed Hills \u2022 20 Experiences",
        duration: "9 Days / 8 Nights",
        season: "Oct \u2013 Apr",
        ideal: "Off-the-beaten-path Voyagers, Wildlife & Nature Lovers",
        stays: "Colonial Tea Bungalows & Hilltop Eco-Luxury Lodges",
        banner: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1200&q=80",
        desc: "Journey into India's most mystical frontier. Hike to centuries-old living root bridges in Meghalaya, awaken in historic colonial tea bungalows in Assam, and track the legendary one-horned rhinoceros in Kaziranga.",
        highlights: [
          "Private 4x4 wildlife safari in Kaziranga National Park with naturalist guide",
          "Guided expedition to the Double Decker Living Root Bridge in Nongriat, Cherrapunji",
          "Serene country-boat ride over the crystal-clear waters of Dawki's Umngot River",
          "Heritage stay with high tea at an operational 150-year-old Assam tea estate"
        ]
      }
    };

    const modalTitle = document.getElementById('modalTitle');
    const modalTagline = document.getElementById('modalTagline');
    const modalDuration = document.getElementById('modalDuration');
    const modalDesc = document.getElementById('modalDesc');
    const modalSeason = document.getElementById('modalSeason');
    const modalIdeal = document.getElementById('modalIdeal');
    const modalStays = document.getElementById('modalStays');
    const modalBanner = document.getElementById('modalBanner');
    const modalHighlights = document.getElementById('modalHighlights');
    const modalPlanBtn = document.getElementById('modalPlanBtn');
    const modalWhatsAppBtn = document.getElementById('modalWhatsAppBtn');
    const modalClose = document.getElementById('modalClose');
    const modalBackdrop = document.getElementById('modalBackdrop');

    function openModal(destKey) {
      const data = destData[destKey];
      if (!data) return;

      if (modalTitle) modalTitle.textContent = data.title;
      if (modalTagline) modalTagline.textContent = data.tagline;
      if (modalDuration) modalDuration.textContent = data.duration;
      if (modalDesc) modalDesc.textContent = data.desc;
      if (modalSeason) modalSeason.textContent = data.season;
      if (modalIdeal) modalIdeal.textContent = data.ideal;
      if (modalStays) modalStays.textContent = data.stays;
      if (modalBanner) modalBanner.style.backgroundImage = `url('${data.banner}')`;

      if (modalHighlights) {
        modalHighlights.innerHTML = data.highlights.map(h => `<li>${h}</li>`).join('');
      }

      if (modalPlanBtn) {
        modalPlanBtn.href = `contact.html?destination=${encodeURIComponent(data.title)}`;
      }

      if (modalWhatsAppBtn) {
        const waMsg = `Hi AG Tour and Travels, I am interested in planning a luxury trip to ${data.title} (${data.duration}). Could you please share the curated itinerary and details?`;
        modalWhatsAppBtn.href = `https://wa.me/919062727791?text=${encodeURIComponent(waMsg)}`;
      }

      destModal.classList.add('active');
      destModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }

    function closeModal() {
      destModal.classList.remove('active');
      destModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    // Attach click handler to all destination cards
    const destCards = document.querySelectorAll('.dest-page-card[data-dest-id]');
    destCards.forEach(card => {
      card.addEventListener('click', (e) => {
        e.preventDefault();
        const destKey = card.getAttribute('data-dest-id');
        openModal(destKey);
      });
    });

    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && destModal.classList.contains('active')) {
        closeModal();
      }
    });
  }

});
