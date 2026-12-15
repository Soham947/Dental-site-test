/**
 * Srinidhi Dental Clinic — Master Application Script
 * Modular, accessible, and high-performance client-side interactivity.
 */
'use strict';

document.addEventListener('DOMContentLoaded', () => {
  /* ==========================================================================
     1. Lucide Icons Initialization
     ========================================================================== */
  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }
  refreshIcons();

  /* ==========================================================================
     2. Dynamic Header Scroll Effect
     ========================================================================== */
  const headerNavbar = document.getElementById('headerNavbar');
  if (headerNavbar) {
    headerNavbar.classList.remove('bg-white', 'bg-white/95', 'shadow-md');
    let isScrolled = false;
    const handleScroll = () => {
      const scrollY = window.scrollY || window.pageYOffset;
      if (scrollY > 20 && !isScrolled) {
        isScrolled = true;
        headerNavbar.classList.add('is-scrolled');
      } else if (scrollY <= 20 && isScrolled) {
        isScrolled = false;
        headerNavbar.classList.remove('is-scrolled');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check on page load
  }

  /* ==========================================================================
     3. Mobile Navigation Menu Toggle
     ========================================================================== */
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');

  if (mobileMenuBtn && mobileMenu) {
    const toggleMobileMenu = (forceState) => {
      const isCurrentlyOpen = !mobileMenu.classList.contains('hidden');
      const shouldOpen = typeof forceState === 'boolean' ? forceState : !isCurrentlyOpen;

      if (shouldOpen) {
        mobileMenu.classList.remove('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', 'true');
      } else {
        mobileMenu.classList.add('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      }
    };

    mobileMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMobileMenu();
    });

    // Close when clicking any nav anchor link inside mobile menu
    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        toggleMobileMenu(false);
      });
    });

    // Close when clicking outside of the mobile drawer
    document.addEventListener('click', (e) => {
      if (!mobileMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
        if (!mobileMenu.classList.contains('hidden')) {
          toggleMobileMenu(false);
        }
      }
    });

    // Close on Escape key press for keyboard accessibility
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !mobileMenu.classList.contains('hidden')) {
        toggleMobileMenu(false);
        mobileMenuBtn.focus();
      }
    });
  }

  /* ==========================================================================
     4. Interactive Before & After Smile Slider (Pointer Events)
     ========================================================================== */
  const sliderContainer = document.getElementById('sliderContainer');
  const beforeImageWrapper = document.getElementById('beforeImageWrapper');
  const sliderHandle = document.getElementById('sliderHandle');

  if (sliderContainer && beforeImageWrapper && sliderHandle) {
    const beforeImg = beforeImageWrapper.querySelector('img');
    const syncBeforeImgWidth = () => {
      if (beforeImg) {
        beforeImg.style.width = `${sliderContainer.clientWidth}px`;
      }
    };
    syncBeforeImgWidth();
    window.addEventListener('resize', syncBeforeImgWidth);

    let isSliding = false;
    let animationFrameId = null;

    const setSliderPosition = (clientX) => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }

      animationFrameId = requestAnimationFrame(() => {
        const rect = sliderContainer.getBoundingClientRect();
        let pos = (clientX - rect.left) / rect.width;
        // Clamp boundaries between 4% and 96%
        pos = Math.max(0.04, Math.min(0.96, pos));

        const percentage = (pos * 100).toFixed(2);
        beforeImageWrapper.style.width = `${percentage}%`;
        sliderHandle.style.left = `${percentage}%`;
        sliderContainer.setAttribute('aria-valuenow', Math.round(pos * 100));
      });
    };

    // Unified pointer events for mouse, touch, and stylus
    const startSliding = (e) => {
      isSliding = true;
      try {
        sliderContainer.setPointerCapture(e.pointerId);
      } catch (_) {
        // Fallback if pointer capture unsupported
      }
      setSliderPosition(e.clientX);
    };

    const stopSliding = (e) => {
      if (isSliding) {
        isSliding = false;
        try {
          sliderContainer.releasePointerCapture(e.pointerId);
        } catch (_) {}
      }
    };

    const moveSliding = (e) => {
      if (!isSliding) return;
      setSliderPosition(e.clientX);
    };

    sliderContainer.addEventListener('pointerdown', startSliding);
    sliderContainer.addEventListener('pointerup', stopSliding);
    sliderContainer.addEventListener('pointercancel', stopSliding);
    sliderContainer.addEventListener('pointermove', moveSliding);

    // Keyboard accessibility: Left/Right arrow keys adjust slider
    sliderContainer.setAttribute('tabindex', '0');
    sliderContainer.setAttribute('role', 'slider');
    sliderContainer.setAttribute('aria-label', 'Before and After smile transformation slider');
    sliderContainer.setAttribute('aria-valuemin', '4');
    sliderContainer.setAttribute('aria-valuemax', '96');
    sliderContainer.setAttribute('aria-valuenow', '50');

    sliderContainer.addEventListener('keydown', (e) => {
      const rect = sliderContainer.getBoundingClientRect();
      const currentWidthPct = parseFloat(beforeImageWrapper.style.width || '50');
      let targetPct = currentWidthPct;

      if (e.key === 'ArrowLeft') {
        targetPct = Math.max(4, currentWidthPct - 5);
        e.preventDefault();
      } else if (e.key === 'ArrowRight') {
        targetPct = Math.min(96, currentWidthPct + 5);
        e.preventDefault();
      } else if (e.key === 'Home') {
        targetPct = 4;
        e.preventDefault();
      } else if (e.key === 'End') {
        targetPct = 96;
        e.preventDefault();
      }

      if (targetPct !== currentWidthPct) {
        const clientX = rect.left + (targetPct / 100) * rect.width;
        setSliderPosition(clientX);
      }
    });
  }

  /* ==========================================================================
     5. Treatment Fee Estimator Logic
     ========================================================================== */
  const feeButtons = document.querySelectorAll('.fee-btn');
  const teethCountContainer = document.getElementById('teethCountContainer');
  const teethRange = document.getElementById('teethRange');
  const teethDisplay = document.getElementById('teethDisplay');
  const totalFeeDisplay = document.getElementById('totalFeeDisplay');
  const feeDescription = document.getElementById('feeDescription');

  let currentFeeRate = 500;
  let currentTeethCount = 1;

  const inrFormatter = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  });

  const recalculateFee = () => {
    if (!totalFeeDisplay) return;
    const total = currentFeeRate * currentTeethCount;
    totalFeeDisplay.textContent = inrFormatter.format(total);
  };

  const handleProcedureSelection = (button) => {
    if (!button) return;

    currentFeeRate = parseInt(button.dataset.rate, 10) || 500;
    const desc = button.dataset.desc || '';
    const allowMulti = button.dataset.multi === 'true';

    // Update active visual button styling
    feeButtons.forEach((btn) => {
      btn.classList.remove('active', 'bg-peach-100', 'border-peach-400', 'text-slatewarm-900');
      btn.classList.add('border-peach-200', 'bg-white/70', 'text-slatewarm-800');
      btn.setAttribute('aria-pressed', 'false');
    });

    button.classList.add('active', 'bg-peach-100', 'border-peach-400', 'text-slatewarm-900');
    button.classList.remove('border-peach-200', 'bg-white/70');
    button.setAttribute('aria-pressed', 'true');

    // Show or hide multi-unit slider
    if (teethCountContainer) {
      if (allowMulti) {
        teethCountContainer.classList.remove('hidden');
        if (teethRange) {
          teethRange.value = 1;
        }
        currentTeethCount = 1;
        if (teethDisplay) {
          teethDisplay.textContent = '1 Tooth';
        }
      } else {
        teethCountContainer.classList.add('hidden');
        currentTeethCount = 1;
      }
    }

    if (feeDescription) {
      feeDescription.textContent = desc;
    }

    recalculateFee();
  };

  feeButtons.forEach((btn) => {
    btn.addEventListener('click', () => handleProcedureSelection(btn));
  });

  if (teethRange) {
    teethRange.addEventListener('input', (e) => {
      currentTeethCount = parseInt(e.target.value, 10) || 1;
      if (teethDisplay) {
        teethDisplay.textContent = `${currentTeethCount} Tooth / Unit${currentTeethCount > 1 ? 's' : ''}`;
      }
      recalculateFee();
    });
  }

  // Initial calculation on page render
  recalculateFee();

  /* ==========================================================================
     6. Accessible FAQ Accordion
     ========================================================================== */
  const faqButtons = document.querySelectorAll('.faq-toggle-btn');

  faqButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const content = btn.nextElementSibling;
      if (!content) return;

      const icon = btn.querySelector('[data-lucide]');
      const isExpanded = !content.classList.contains('hidden');

      // Collapse all other accordion items
      faqButtons.forEach((otherBtn) => {
        if (otherBtn !== btn) {
          const otherContent = otherBtn.nextElementSibling;
          if (otherContent) {
            otherContent.classList.add('hidden');
          }
          otherBtn.setAttribute('aria-expanded', 'false');
          const otherIcon = otherBtn.querySelector('[data-lucide]');
          if (otherIcon) {
            otherIcon.setAttribute('data-lucide', 'plus');
          }
        }
      });

      // Toggle current item
      if (isExpanded) {
        content.classList.add('hidden');
        btn.setAttribute('aria-expanded', 'false');
        if (icon) icon.setAttribute('data-lucide', 'plus');
      } else {
        content.classList.remove('hidden');
        btn.setAttribute('aria-expanded', 'true');
        if (icon) icon.setAttribute('data-lucide', 'minus');
      }

      refreshIcons();
    });
  });

  /* ==========================================================================
     7. Smooth Scrolling for Internal Navigation Links
     ========================================================================== */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || !targetId) return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
        history.pushState(null, '', targetId);
      }
    });
  });

  /* ==========================================================================
     8. 1x3 Revolving Animated Testimonial Carousel
     ========================================================================== */
  const carouselContainer = document.getElementById('testimonialsCarousel');
  const track = document.getElementById('testimonialTrack');
  const prevBtn = document.getElementById('prevTestimonialBtn');
  const nextBtn = document.getElementById('nextTestimonialBtn');
  const dotsContainer = document.getElementById('testimonialDots');

  if (carouselContainer && track) {
    const cards = track.children;
    const totalCards = cards.length;
    let currentIndex = 0;
    let autoRevolveTimer = null;
    let isHovered = false;

    // Determine how many cards are visible simultaneously based on screen width
    const getVisibleCardsCount = () => {
      if (window.innerWidth >= 1024) return 3; // 1x3 grid on desktop
      if (window.innerWidth >= 768) return 2;  // 2 cards on tablet
      return 1;                                // 1 card on mobile
    };

    const getMaxIndex = () => {
      const visible = getVisibleCardsCount();
      return Math.max(0, totalCards - visible);
    };

    // Update pagination dots
    const updateDots = () => {
      if (!dotsContainer) return;
      dotsContainer.innerHTML = '';
      const maxIndex = getMaxIndex();
      const numDots = maxIndex + 1;

      for (let i = 0; i < numDots; i++) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = `carousel-dot ${i === currentIndex ? 'active' : ''}`;
        dot.setAttribute('aria-label', `Go to testimonial slide ${i + 1}`);
        dot.addEventListener('click', () => {
          goToIndex(i);
        });
        dotsContainer.appendChild(dot);
      }
    };

    const updateCarousel = (animate = true) => {
      if (!track || totalCards === 0) return;
      const cardWidth = cards[0].getBoundingClientRect().width;
      const offset = currentIndex * cardWidth;

      track.style.transition = animate ? 'transform 0.6s cubic-bezier(0.2, 1, 0.3, 1)' : 'none';
      track.style.transform = `translateX(-${offset}px)`;

      // Update dot active classes
      if (dotsContainer) {
        const dots = dotsContainer.children;
        for (let i = 0; i < dots.length; i++) {
          if (i === currentIndex) {
            dots[i].classList.add('active');
          } else {
            dots[i].classList.remove('active');
          }
        }
      }
    };

    const goToIndex = (index) => {
      const maxIndex = getMaxIndex();
      if (index > maxIndex) {
        currentIndex = 0; // Wrap around to start
      } else if (index < 0) {
        currentIndex = maxIndex; // Wrap around to end
      } else {
        currentIndex = index;
      }
      updateCarousel();
    };

    const nextSlide = () => {
      goToIndex(currentIndex + 1);
    };

    const prevSlide = () => {
      goToIndex(currentIndex - 1);
    };

    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);

    // Auto-revolve every 4.5 seconds
    const startAutoRevolve = () => {
      stopAutoRevolve();
      autoRevolveTimer = setInterval(() => {
        if (!isHovered) {
          nextSlide();
        }
      }, 4500);
    };

    const stopAutoRevolve = () => {
      if (autoRevolveTimer) {
        clearInterval(autoRevolveTimer);
        autoRevolveTimer = null;
      }
    };

    // Pause on hover so patient reviews can be read comfortably
    carouselContainer.addEventListener('mouseenter', () => {
      isHovered = true;
    });
    carouselContainer.addEventListener('mouseleave', () => {
      isHovered = false;
    });

    // Touch swipe support for mobile/tablet devices
    let startX = 0;
    let currentX = 0;
    let isSwiping = false;

    carouselContainer.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
      currentX = startX;
      isSwiping = true;
      stopAutoRevolve();
    }, { passive: true });

    carouselContainer.addEventListener('touchmove', (e) => {
      if (!isSwiping) return;
      currentX = e.touches[0].clientX;
    }, { passive: true });

    carouselContainer.addEventListener('touchend', () => {
      if (!isSwiping) return;
      isSwiping = false;
      const diffX = startX - currentX;
      if (Math.abs(diffX) > 40) {
        if (diffX > 0) {
          nextSlide();
        } else {
          prevSlide();
        }
      }
      startAutoRevolve();
    });

    // Handle window resize dynamically
    window.addEventListener('resize', () => {
      const maxIndex = getMaxIndex();
      if (currentIndex > maxIndex) {
        currentIndex = maxIndex;
      }
      updateDots();
      updateCarousel(false);
    });

    // Initialize carousel dots and auto-revolve
    updateDots();
    updateCarousel(false);
    startAutoRevolve();
  }
});


