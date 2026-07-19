/**
 * Aura Luxe Salon - Client Interaction & Animation Engine
 * Developed for: High-Performance, Luxury Minimalist aesthetic
 * OS: Mac Safari & Chrome Optimized, Progressive Fallbacks for Firefox
 */

document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initCustomCursor();
  initHeaderScroll();
  initMobileMenu();
  initMagneticButtons();
  initStatsCounters();
  initTestimonialsSlider();
  initLightbox();
  initFaqAccordion();
  initBookingSystem();
  initScrollRevealFallbacks();
  initBackToTop();
  initMoveableTicker();
  init3DTilt();
  initMobileFloatingBooking();
});

/* -------------------------------------------------------------
   1. Preloader Screen Handler
------------------------------------------------------------- */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  const line = document.getElementById('preloader-line');
  const percentage = document.getElementById('preloader-percentage');
  const fadeElements = document.querySelectorAll('.fade-in-element');
  
  if (!preloader) return;

  // Prevent scrolling during loading
  document.body.style.overflow = 'hidden';

  let currentPercent = 0;
  const loadSpeed = 25; // ms per increment

  const interval = setInterval(() => {
    currentPercent += 1;
    if (line) line.style.width = `${currentPercent}%`;
    if (percentage) percentage.textContent = `${currentPercent}%`;

    if (currentPercent >= 100) {
      clearInterval(interval);
      setTimeout(() => {
        // Slide up preloader
        preloader.classList.add('slide-up');
        preloader.setAttribute('aria-hidden', 'true');
        
        // Restore scrolling
        document.body.style.overflow = '';
        
        // Trigger Hero entry animations
        fadeElements.forEach((el, index) => {
          setTimeout(() => {
            el.classList.add('active');
          }, index * 200);
        });

        setTimeout(() => {
          preloader.style.display = 'none';
        }, 1200);
      }, 500);
    }
  }, loadSpeed);
}

/* -------------------------------------------------------------
   2. Custom Cursor & Spotlight Movement
------------------------------------------------------------- */
function initCustomCursor() {
  const cursor = document.getElementById('custom-cursor');
  const cursorDot = document.getElementById('custom-cursor-dot');
  const spotlight = document.getElementById('spotlight-effect');
  
  if (!cursor || !cursorDot) return;

  let mouseX = 0, mouseY = 0;
  let cursorX = 0, cursorY = 0;
  const speed = 0.12; // LERP speed factor for lag effect

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Immediate dot update
    cursorDot.style.left = `${mouseX}px`;
    cursorDot.style.top = `${mouseY}px`;

    // Spotlight gradient follow
    if (spotlight) {
      spotlight.style.background = `radial-gradient(circle 320px at ${mouseX}px ${mouseY}px, rgba(199, 167, 108, 0.05), transparent 80%)`;
    }
  });

  // Smooth custom cursor follow using requestAnimationFrame (LERP)
  function animateCursor() {
    cursorX += (mouseX - cursorX) * speed;
    cursorY += (mouseY - cursorY) * speed;
    
    cursor.style.left = `${cursorX}px`;
    cursor.style.top = `${cursorY}px`;
    
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Hover states expansion
  const interactiveSelectors = 'a, button, input, select, textarea, .gallery-item, .faq-trigger, .service-card';
  const interactives = document.querySelectorAll(interactiveSelectors);

  interactives.forEach(item => {
    item.addEventListener('mouseenter', () => {
      cursor.classList.add('hovered');
      cursorDot.style.transform = 'translate(-50%, -50%) scale(1.5)';
      cursorDot.style.backgroundColor = '#FAF8F5';
    });
    
    item.addEventListener('mouseleave', () => {
      cursor.classList.remove('hovered');
      cursorDot.style.transform = 'translate(-50%, -50%) scale(1)';
      cursorDot.style.backgroundColor = 'var(--accent-gold)';
    });
  });
}

/* -------------------------------------------------------------
   3. Sticky Glass Header Shrink & Fallback Progress
------------------------------------------------------------- */
function initHeaderScroll() {
  const header = document.getElementById('main-header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // JS Fallback for Scroll Progress Indicator (Firefox / Legacy browsers)
  if (!CSS.supports('animation-timeline', 'scroll()')) {
    const progressBar = document.getElementById('scroll-progress');
    if (progressBar) {
      window.addEventListener('scroll', () => {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = window.scrollY;
        const progressPercent = docHeight > 0 ? (scrolled / docHeight) : 0;
        progressBar.style.transform = `scaleX(${progressPercent})`;
      });
    }
  }
}

/* -------------------------------------------------------------
   4. Mobile Menu Navigation overlay
------------------------------------------------------------- */
function initMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const overlay = document.getElementById('mobile-nav-overlay');
  
  if (!btn || !overlay) return;

  let isOpen = false;

  btn.addEventListener('click', () => {
    isOpen = !isOpen;
    btn.setAttribute('aria-expanded', isOpen);
    overlay.setAttribute('aria-hidden', !isOpen);
    overlay.classList.toggle('active', isOpen);
    
    // Lock background scroll when menu is active
    document.body.style.overflow = isOpen ? 'hidden' : '';
    
    // Burger animation
    const lines = btn.querySelectorAll('.menu-line');
    if (isOpen) {
      lines[0].style.transform = 'translateY(7px) rotate(45deg)';
      lines[1].style.transform = 'translateY(-7px) rotate(-45deg)';
    } else {
      lines[0].style.transform = 'none';
      lines[1].style.transform = 'none';
    }
  });

  // Close menu on navigation click
  overlay.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      isOpen = false;
      btn.setAttribute('aria-expanded', 'false');
      overlay.setAttribute('aria-hidden', 'true');
      overlay.classList.remove('active');
      document.body.style.overflow = '';
      
      const lines = btn.querySelectorAll('.menu-line');
      lines[0].style.transform = 'none';
      lines[1].style.transform = 'none';
    });
  });
}

/* -------------------------------------------------------------
   5. Magnetic Button physics
------------------------------------------------------------- */
function initMagneticButtons() {
  const btns = document.querySelectorAll('.magnetic-btn');
  
  btns.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const bound = btn.getBoundingClientRect();
      // Calculate mouse position relative to button center
      const x = e.clientX - (bound.left + bound.width / 2);
      const y = e.clientY - (bound.top + bound.height / 2);
      
      // Pull button slightly (magnetic pull range: 15px max)
      btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
      
      const text = btn.querySelector('span');
      if (text) {
        text.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
      }
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0px, 0px)';
      const text = btn.querySelector('span');
      if (text) {
        text.style.transform = 'translate(0px, 0px)';
      }
    });
  });
}

/* -------------------------------------------------------------
   6. Statistics Counter Animation
------------------------------------------------------------- */
function initStatsCounters() {
  const counters = document.querySelectorAll('.counter');
  
  const observerOptions = {
    threshold: 0.8,
    rootMargin: '0px'
  };

  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const targetNumber = parseInt(target.getAttribute('data-target'), 10);
        let currentNumber = 0;
        const duration = 1500; // Total count duration in ms
        const increment = targetNumber / (duration / 16); // ~60fps updates

        const count = () => {
          currentNumber += increment;
          if (currentNumber < targetNumber) {
            target.textContent = Math.floor(currentNumber);
            requestAnimationFrame(count);
          } else {
            target.textContent = targetNumber;
          }
        };
        count();
        observer.unobserve(target);
      }
    });
  }, observerOptions);

  counters.forEach(c => counterObserver.observe(c));
}

/* -------------------------------------------------------------
   7. Testimonials Carousel Autoplay
------------------------------------------------------------- */
function initTestimonialsSlider() {
  const slider = document.getElementById('testimonials-slider');
  const dots = document.querySelectorAll('.carousel-dot');
  if (!slider || dots.length === 0) return;

  const slides = slider.querySelectorAll('.testimonial-slide');
  let currentSlide = 0;
  let slideInterval;

  function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    slides[index].classList.add('active');
    dots[index].classList.add('active');
    currentSlide = index;
  }

  function startAutoplay() {
    slideInterval = setInterval(() => {
      let next = (currentSlide + 1) % slides.length;
      showSlide(next);
    }, 5500);
  }

  function resetAutoplay() {
    clearInterval(slideInterval);
    startAutoplay();
  }

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const slideIndex = parseInt(dot.getAttribute('data-slide'), 10);
      showSlide(slideIndex);
      resetAutoplay();
    });
  });

  startAutoplay();
}

/* -------------------------------------------------------------
   8. Lightbox Zoom Handler
------------------------------------------------------------- */
function initLightbox() {
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxVideo = document.getElementById('lightbox-video');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const closeBtn = document.getElementById('lightbox-close');

  if (!lightbox || !lightboxImg || galleryItems.length === 0) return;

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const src = item.getAttribute('data-src');
      const type = item.getAttribute('data-type');
      const desc = item.querySelector('img').getAttribute('alt');
      
      if (type === 'video') {
        lightboxImg.style.display = 'none';
        if (lightboxVideo) {
          lightboxVideo.style.display = 'block';
          lightboxVideo.src = src;
          lightboxVideo.load();
          lightboxVideo.play();
        }
      } else {
        if (lightboxVideo) {
          lightboxVideo.style.display = 'none';
          lightboxVideo.pause();
          lightboxVideo.src = '';
        }
        lightboxImg.style.display = 'block';
        lightboxImg.src = src;
      }
      
      lightboxCaption.textContent = desc || 'Aura Luxe Beauty Transformation';
      lightbox.classList.add('active');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });

  const closeLightbox = () => {
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    
    if (lightboxVideo) {
      lightboxVideo.pause();
      lightboxVideo.src = '';
    }
    
    // Clear src to prevent flash of old image next open
    setTimeout(() => { lightboxImg.src = ''; }, 400);
  };

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target.classList.contains('lightbox-content')) {
      closeLightbox();
    }
  });

  // Accessibility keyboard close
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
      closeLightbox();
    }
  });
}

/* -------------------------------------------------------------
   9. Interactive FAQs Accordion
------------------------------------------------------------- */
function initFaqAccordion() {
  const triggers = document.querySelectorAll('.faq-trigger');

  triggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const parent = trigger.parentElement;
      const panel = trigger.nextElementSibling;
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';

      // Close all other panels
      document.querySelectorAll('.faq-item').forEach(item => {
        if (item !== parent) {
          item.classList.remove('active');
          const otherTrigger = item.querySelector('.faq-trigger');
          otherTrigger.setAttribute('aria-expanded', 'false');
          item.querySelector('.faq-panel').style.maxHeight = null;
        }
      });

      // Toggle current panel
      parent.classList.toggle('active');
      trigger.setAttribute('aria-expanded', !isExpanded);

      if (!isExpanded) {
        panel.style.maxHeight = `${panel.scrollHeight}px`;
      } else {
        panel.style.maxHeight = null;
      }
    });
  });
}

/* -------------------------------------------------------------
   10. Online Appointment System & Booking Validation
------------------------------------------------------------- */
function initBookingSystem() {
  const form = document.getElementById('appointment-form');
  const dateInput = document.getElementById('booking-date');
  const successOverlay = document.getElementById('success-overlay');
  const closeSuccessBtn = document.getElementById('close-success-btn');

  if (!form) return;

  // Set minimum date picker selection to today
  if (dateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    dateInput.min = `${yyyy}-${mm}-${dd}`;
  }

  // Real-time validation inputs
  const inputs = form.querySelectorAll('.form-input, .form-select');
  inputs.forEach(input => {
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('input', () => {
      // Clear invalid state on type
      const group = input.closest('.form-group');
      if (group) group.classList.remove('invalid');
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isFormValid = true;

    inputs.forEach(input => {
      if (!validateField(input)) {
        isFormValid = false;
      }
    });

    if (isFormValid) {
      triggerSuccessBooking();
    }
  });

  function validateField(input) {
    const group = input.closest('.form-group');
    if (!group) return true;

    let isValid = true;

    // Check custom patterns
    if (input.required && !input.value.trim()) {
      isValid = false;
    } else if (input.id === 'booking-name' && input.value.trim().length < 3) {
      isValid = false;
    } else if (input.id === 'booking-phone') {
      const phonePattern = /^[6-9]\d{9}$/;
      if (!phonePattern.test(input.value.trim())) {
        isValid = false;
      }
    } else if (input.id === 'booking-email' && input.value.trim()) {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(input.value.trim())) {
        isValid = false;
      }
    } else if (input.id === 'booking-date') {
      const selectedDate = new Date(input.value);
      const today = new Date();
      today.setHours(0,0,0,0);
      if (selectedDate < today) {
        isValid = false;
      }
    }

    if (!isValid) {
      group.classList.add('invalid');
    } else {
      group.classList.remove('invalid');
    }

    return isValid;
  }

  function triggerSuccessBooking() {
    const name = document.getElementById('booking-name').value;
    const service = document.getElementById('booking-service').value;
    const date = document.getElementById('booking-date').value;
    const phone = document.getElementById('booking-phone').value;

    // Format Date beautifully
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const formattedDate = new Date(date).toLocaleDateString('en-US', options);

    // Populate Success UI
    document.getElementById('success-client-name').textContent = name;
    document.getElementById('success-service').textContent = service;
    document.getElementById('success-date').textContent = formattedDate;
    document.getElementById('success-phone').textContent = phone;

    // Display Success Screen
    if (successOverlay) {
      successOverlay.classList.add('active');
      successOverlay.setAttribute('aria-hidden', 'false');
    }

    // Reset Form fields
    form.reset();
  }

  if (closeSuccessBtn && successOverlay) {
    closeSuccessBtn.addEventListener('click', () => {
      successOverlay.classList.remove('active');
      successOverlay.setAttribute('aria-hidden', 'true');
    });
  }
}

/* -------------------------------------------------------------
   11. Scroll Reveal Fallbacks (Firefox, etc.)
------------------------------------------------------------- */
function initScrollRevealFallbacks() {
  // If CSS supports view() animation timelines, let native CSS handle it for optimal GPU performance
  if (CSS.supports('(animation-timeline: view()) and (animation-range: entry)')) {
    return;
  }

  // Fallback using IntersectionObserver for elements
  const reveals = document.querySelectorAll('.scroll-reveal, .scroll-reveal-item');
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15
  });

  reveals.forEach(el => revealObserver.observe(el));

  // Fallback for parallax image zoom on bridal scroll
  const bridalSec = document.getElementById('bridal');
  const parallaxImg = document.querySelector('.parallax-element');

  if (bridalSec && parallaxImg) {
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      const rect = bridalSec.getBoundingClientRect();
      const sectionTop = rect.top + scrollY;
      const windowHeight = window.innerHeight;

      if (scrollY >= sectionTop - windowHeight && scrollY <= sectionTop + rect.height) {
        // Calculate scroll percentage through the bridal section
        const percent = (scrollY - (sectionTop - windowHeight)) / (rect.height + windowHeight);
        // Map percent to scaling (1.1 to 1.0)
        const scaleVal = 1.1 - (percent * 0.1);
        parallaxImg.style.transform = `scale(${Math.max(1, Math.min(1.1, scaleVal))})`;
      }
    });
  }
}

/* -------------------------------------------------------------
   12. Back To Top Button toggle
------------------------------------------------------------- */
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 450) {
      btn.classList.add('visible');
      btn.setAttribute('aria-hidden', 'false');
    } else {
      btn.classList.remove('visible');
      btn.setAttribute('aria-hidden', 'true');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/* -------------------------------------------------------------
   13. Moveable Infinite Ticker Strip (Kinetic Scroll physics)
------------------------------------------------------------- */
function initMoveableTicker() {
  const ticker = document.getElementById('luxury-ticker');
  const track = ticker ? ticker.querySelector('.ticker-track') : null;
  if (!ticker || !track) return;

  // Add class to stop native CSS animation
  ticker.classList.add('js-ticker-active');

  let currentTranslate = 0;
  let scrollSpeed = 0;
  let lastScrollY = window.scrollY;
  const baseSpeed = 1.0; 
  const direction = -1; // Move left by default

  function animate() {
    const currentScrollY = window.scrollY;
    const diff = currentScrollY - lastScrollY;
    lastScrollY = currentScrollY;

    // Damped scroll velocity
    scrollSpeed += diff * 0.15;

    // Calculate absolute movement translation
    // Accelerates moving left on scroll down, reverses/slows down on scroll up
    const speed = baseSpeed * direction + (scrollSpeed * -0.15);
    currentTranslate += speed;

    // Reset point: seamless loop because track contents are duplicated
    const halfWidth = track.scrollWidth / 2;
    if (currentTranslate <= -halfWidth) {
      currentTranslate += halfWidth;
    } else if (currentTranslate >= 0) {
      currentTranslate -= halfWidth;
    }

    track.style.transform = `translate3d(${currentTranslate}px, 0, 0)`;

    // Decelerate scroll velocity back to base rate
    scrollSpeed *= 0.94;

    requestAnimationFrame(animate);
  }

  // Respect preferences
  const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!mediaQuery.matches) {
    animate();
  }
}

/* -------------------------------------------------------------
   20. 3D Tilt Effect on Premium Cards
------------------------------------------------------------- */
function init3DTilt() {
  const cards = document.querySelectorAll('.service-card, .about-card, .expert-card');
  
  // Only apply on desktop viewports to ensure high performance
  if (window.innerWidth < 992) return;

  cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      // Snappy response transition during hover
      card.style.transition = 'transform 0.12s cubic-bezier(0.25, 0.8, 0.25, 1)';
    });

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left; // x coordinate relative to card
      const y = e.clientY - rect.top;  // y coordinate relative to card
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      // Calculate tilt angle (max 8 degrees tilt)
      const tiltX = ((centerY - y) / centerY) * 8; 
      const tiltY = ((x - centerX) / centerX) * 8;
      
      card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.02, 1.02, 1.02)`;
    });
    
    card.addEventListener('mouseleave', () => {
      // Smooth return transition
      card.style.transition = 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });
  });
}

/* -------------------------------------------------------------
   20.8 Mobile Floating Booking Button Scroll Controller
------------------------------------------------------------- */
function initMobileFloatingBooking() {
  const btn = document.getElementById('mobile-floating-booking');
  if (!btn) return;
  
  window.addEventListener('scroll', () => {
    // Display after scrolling 300px down (past the hero buttons)
    if (window.scrollY > 300) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });
}
