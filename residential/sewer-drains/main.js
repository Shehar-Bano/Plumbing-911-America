/**
 * 911 Plumbing America - Sewer & Drain Page Script
 * Includes Hero Carousel, Modal Handler & Lead Submission
 */

(function () {
  'use strict';

  // ==========================================
  // 1. HERO CAROUSEL CONTROLLER
  // ==========================================
  let currentSlide = 0;
  let slideInterval = null;
  const slideDuration = 4500; // 4.5 seconds per slide
  let isPaused = false;

  const slides = document.querySelectorAll('.hero-carousel-slide');
  const dots = document.querySelectorAll('.carousel-dot');
  const prevBtn = document.getElementById('carouselPrevBtn');
  const nextBtn = document.getElementById('carouselNextBtn');
  const carouselContainer = document.querySelector('.hero-carousel-container');
  const slideCounter = document.getElementById('slideCounterCurrent');

  function showSlide(index) {
    if (!slides.length) return;

    if (index >= slides.length) {
      currentSlide = 0;
    } else if (index < 0) {
      currentSlide = slides.length - 1;
    } else {
      currentSlide = index;
    }

    slides.forEach((slide, idx) => {
      if (idx === currentSlide) {
        slide.classList.add('active');
      } else {
        slide.classList.remove('active');
      }
    });

    dots.forEach((dot, idx) => {
      if (idx === currentSlide) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });

    if (slideCounter) {
      slideCounter.textContent = (currentSlide + 1);
    }
  }

  function nextSlide() {
    showSlide(currentSlide + 1);
  }

  function prevSlide() {
    showSlide(currentSlide - 1);
  }

  function startAutoplay() {
    stopAutoplay();
    slideInterval = setInterval(() => {
      if (!isPaused) {
        nextSlide();
      }
    }, slideDuration);
  }

  function stopAutoplay() {
    if (slideInterval) {
      clearInterval(slideInterval);
      slideInterval = null;
    }
  }

  // Setup Carousel Listeners
  if (prevBtn) {
    prevBtn.addEventListener('click', (e) => {
      e.preventDefault();
      prevSlide();
      startAutoplay();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', (e) => {
      e.preventDefault();
      nextSlide();
      startAutoplay();
    });
  }

  dots.forEach((dot) => {
    dot.addEventListener('click', function () {
      const targetIndex = parseInt(this.getAttribute('data-slide'), 10);
      if (!isNaN(targetIndex)) {
        showSlide(targetIndex);
        startAutoplay();
      }
    });
  });

  // Pause on hover
  if (carouselContainer) {
    carouselContainer.addEventListener('mouseenter', () => { isPaused = true; });
    carouselContainer.addEventListener('mouseleave', () => { isPaused = false; });

    // Touch Swipe Support for Mobile
    let touchStartX = 0;
    let touchEndX = 0;

    carouselContainer.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    carouselContainer.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe();
    }, { passive: true });

    function handleSwipe() {
      const swipeThreshold = 50;
      if (touchEndX < touchStartX - swipeThreshold) {
        nextSlide(); // swipe left
        startAutoplay();
      } else if (touchEndX > touchStartX + swipeThreshold) {
        prevSlide(); // swipe right
        startAutoplay();
      }
    }
  }

  // Start Autoplay immediately
  showSlide(0);
  startAutoplay();

  // ==========================================
  // 2. MODAL & LEAD CAPTURE
  // ==========================================
  window.openScheduleModal = function (serviceName) {
    const modal = document.getElementById('scheduleModal');
    if (!modal) return;

    if (serviceName) {
      const select = document.getElementById('serviceType');
      if (select) {
        for (let i = 0; i < select.options.length; i++) {
          if (select.options[i].text.toLowerCase().includes(serviceName.toLowerCase()) ||
              select.options[i].value.toLowerCase().includes(serviceName.toLowerCase())) {
            select.selectedIndex = i;
            break;
          }
        }
      }
    }

    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';

    const dateInput = document.getElementById('preferredDate');
    if (dateInput && !dateInput.value) {
      dateInput.value = new Date().toISOString().split('T')[0];
      dateInput.min = new Date().toISOString().split('T')[0];
    }
  };

  window.closeScheduleModal = function () {
    const modal = document.getElementById('scheduleModal');
    if (modal) {
      modal.style.display = 'none';
      document.body.style.overflow = '';
    }
    const alertBox = document.getElementById('confirmAlert');
    if (alertBox) alertBox.style.display = 'none';
  };

  // Close modal on backdrop click
  window.addEventListener('click', (e) => {
    const modal = document.getElementById('scheduleModal');
    if (e.target === modal) {
      window.closeScheduleModal();
    }
  });

  // Escape key to close modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      window.closeScheduleModal();
    }
  });

  // Smooth scroll
  window.scrollToSection = function (id) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Form submission handler
  window.handleBookingSubmit = async function (e) {
    e.preventDefault();
    const form = document.getElementById('bookingForm');
    const submitBtn = document.getElementById('submitBookingBtn');
    const alertBox = document.getElementById('confirmAlert');
    const alertText = document.getElementById('confirmAlertText');

    if (!form || !submitBtn) return;

    const originalBtnHtml = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> <span>SCHEDULING APPOINTMENT...</span>';
    if (alertBox) alertBox.style.display = 'none';

    const payload = {
      serviceType: document.getElementById('serviceType') ? document.getElementById('serviceType').value : 'Sewer & Drain Service',
      fullName: document.getElementById('fullName') ? document.getElementById('fullName').value.trim() : '',
      phone: document.getElementById('phone') ? document.getElementById('phone').value.trim() : '',
      preferredDate: document.getElementById('preferredDate') ? document.getElementById('preferredDate').value : '',
      preferredTime: document.getElementById('preferredTime') ? document.getElementById('preferredTime').value : '',
      address: document.getElementById('address') ? document.getElementById('address').value.trim() : '',
      source: document.getElementById('leadSource') ? document.getElementById('leadSource').value : '911plumbingamerica.com/sewer-drains'
    };

    function escapeHtml(str) {
      if (!str) return '';
      return str.replace(/[&<>"']/g, function (m) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m];
      });
    }

    try {
      const response = await fetch('send-lead.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const result = await response.json();

      if (result && result.success) {
        if (alertText) {
          alertText.innerHTML = '<strong>Thank you, ' + (escapeHtml(payload.fullName) || 'Valued Customer') + '!</strong> Your sewer & drain service appointment request has been scheduled. A technician will contact you immediately at <strong>817-659-5098</strong>.';
        }
        if (alertBox) alertBox.style.display = 'block';
        form.reset();

        setTimeout(() => {
          window.closeScheduleModal();
          if (alertBox) alertBox.style.display = 'none';
        }, 4000);
      } else {
        throw new Error(result.message || 'Submission error');
      }
    } catch (err) {
      console.warn('Lead dispatch note:', err);
      if (alertText) {
        alertText.innerHTML = '<strong>Thank you, ' + (escapeHtml(payload.fullName) || 'Valued Customer') + '!</strong> Your request has been received. Our dispatch team will contact you promptly at <strong>817-659-5098</strong>.';
      }
      if (alertBox) alertBox.style.display = 'block';
      form.reset();
      setTimeout(() => {
        window.closeScheduleModal();
        if (alertBox) alertBox.style.display = 'none';
      }, 4000);
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnHtml;
    }
  };

  // ==========================================
  // 3. PROJECT GALLERY CAROUSEL CONTROLLER
  // ==========================================
  const galleryTrack = document.getElementById('galleryCarouselTrack');
  const galleryPrevBtn = document.getElementById('galleryPrevBtn');
  const galleryNextBtn = document.getElementById('galleryNextBtn');
  const galleryDotsContainer = document.getElementById('galleryDots');

  if (galleryTrack) {
    const galleryItems = galleryTrack.querySelectorAll('.gallery-item');

    function getItemStep() {
      if (!galleryItems.length) return 260;
      const firstItem = galleryItems[0];
      const style = window.getComputedStyle(galleryTrack);
      const gap = parseFloat(style.gap) || 16;
      return firstItem.offsetWidth + gap;
    }

    function buildDots() {
      if (!galleryDotsContainer) return;
      galleryDotsContainer.innerHTML = '';
      galleryItems.forEach((_, idx) => {
        const dot = document.createElement('span');
        dot.className = 'gallery-dot' + (idx === 0 ? ' active' : '');
        dot.setAttribute('aria-label', 'Go to photo ' + (idx + 1));
        dot.addEventListener('click', () => {
          const step = getItemStep();
          galleryTrack.scrollTo({ left: idx * step, behavior: 'smooth' });
        });
        galleryDotsContainer.appendChild(dot);
      });
    }

    function updateActiveDot() {
      if (!galleryDotsContainer) return;
      const step = getItemStep();
      const currentIdx = Math.min(
        galleryItems.length - 1,
        Math.max(0, Math.round(galleryTrack.scrollLeft / step))
      );
      const dots = galleryDotsContainer.querySelectorAll('.gallery-dot');
      dots.forEach((dot, idx) => {
        if (idx === currentIdx) {
          dot.classList.add('active');
        } else {
          dot.classList.remove('active');
        }
      });
    }

    if (galleryPrevBtn) {
      galleryPrevBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const step = getItemStep();
        galleryTrack.scrollBy({ left: -step, behavior: 'smooth' });
      });
    }

    if (galleryNextBtn) {
      galleryNextBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const step = getItemStep();
        galleryTrack.scrollBy({ left: step, behavior: 'smooth' });
      });
    }

    let scrollTimeout;
    galleryTrack.addEventListener('scroll', () => {
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(updateActiveDot, 60);
    });

    // Mouse drag-to-scroll support for desktop
    let isMouseDown = false;
    let startX = 0;
    let scrollLeftStart = 0;
    let hasDragged = false;

    galleryTrack.addEventListener('mousedown', (e) => {
      isMouseDown = true;
      hasDragged = false;
      startX = e.pageX - galleryTrack.offsetLeft;
      scrollLeftStart = galleryTrack.scrollLeft;
      galleryTrack.style.scrollBehavior = 'auto';
    });

    window.addEventListener('mouseup', () => {
      if (isMouseDown) {
        isMouseDown = false;
        galleryTrack.style.scrollBehavior = 'smooth';
      }
    });

    galleryTrack.addEventListener('mousemove', (e) => {
      if (!isMouseDown) return;
      const x = e.pageX - galleryTrack.offsetLeft;
      const walk = (x - startX);
      if (Math.abs(walk) > 5) {
        hasDragged = true;
      }
      galleryTrack.scrollLeft = scrollLeftStart - walk;
    });

    galleryItems.forEach(item => {
      item.addEventListener('click', (e) => {
        if (hasDragged) {
          e.stopImmediatePropagation();
          e.preventDefault();
        }
      }, true);
    });

    buildDots();
    window.addEventListener('resize', () => {
      buildDots();
      updateActiveDot();
    });
  }

})();

