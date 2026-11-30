/**
 * 911 Plumbing America - Component Loader & Navbar/Footer Handler (Water Heaters)
 */
(function () {
  'use strict';

  const homeUrl = '../index.html';
  const servicesUrl = '#services-section';
  const waterHeatersUrl = 'index.html';
  const sewerUrl = '../sewer-drains/index.html';
  const locationsUrl = '../../commercial/locations.html';
  const reviewsUrl = 'https://www.google.com/maps?q=911+Plumbing+America,+400+N+Bowen+Rd+Ste+400,+Arlington,+TX+76012&ftid=0xf982a5f7c66b171:0x64d42a6ab66aad33&entry=gps&shh=CAE&lucs=,94297699,94231188,100821555,47071704,94218641,94282134,94286869,100820247,100822504,100838877,121816461&g_ep=CAISEjI2LjQ1LjEuMDExNzM4Mjc5MBgAIIgnKmgsOTQyOTc2OTksOTQyMzExODgsMTAwODIxNTU1LDQ3MDcxNzA0LDk0MjE4NjQxLDk0MjgyMTM0LDk0Mjg2ODY5LDEwMDgyMDI0NywxMDA4MjI1MDQsMTAwODM4ODc3LDEyMTgxNjQ2MUICVVM%3D&skid=7d6ccaff-7a5d-4064-956e-3b8d3c6c5087&g_st=ic';

  const navbarHtml = `
<div class="top-bar">
    <div class="container top-bar-inner">
        <div class="top-bar-left">
            <a href="${locationsUrl}" class="top-bar-location-link" title="View Our Location" style="color: inherit; text-decoration: none; display: inline-flex; align-items: center; gap: 7px;"><i class="fa-solid fa-location-dot" style="color: #60a5fa;"></i> 13601 Preston Rd, W786, Dallas, TX 75240</a>
            <span><i class="fa-solid fa-shield-halved" style="color: #60a5fa;"></i> Licensed &amp; Insured</span>
        </div>
        <div class="top-bar-center">
            <a href="${reviewsUrl}" target="_blank" rel="noopener noreferrer" class="top-bar-center-link" title="Read Google Reviews">
                <span class="stars-yellow">★★★★★</span>
                <span>5.0 (20+ Reviews)</span>
            </a>
        </div>
        <div class="top-bar-right">
            <span><i class="fa-solid fa-credit-card" style="color: #60a5fa;"></i> Financing Available</span>
        </div>
    </div>
</div>
<header class="site-header main-header">
    <div class="container navbar-container">
        <a href="${homeUrl}" class="logo-wrapper logo-link" aria-label="911 Plumbing America Homepage">
            <img src="images/logo.png" alt="911 Plumbing America Logo" class="logo-img site-logo" onerror="this.src='images/911-logo.png'">
        </a>
        <nav aria-label="Main Navigation">
            <ul class="nav-menu">
                <li><a href="${homeUrl}" class="nav-link">Home</a></li>
                <li><a href="${servicesUrl}" class="nav-link">Services</a></li>
                <li><a href="${waterHeatersUrl}" class="nav-link active">Water Heaters</a></li>
                <li><a href="${sewerUrl}" class="nav-link">Sewer &amp; Drains</a></li>
                <li><a href="${locationsUrl}" class="nav-link">Location</a></li>
                <li><a href="${reviewsUrl}" class="nav-link" target="_blank" rel="noopener noreferrer">Reviews</a></li>
            </ul>
        </nav>
        <div class="header-cta-wrapper">
            <a href="tel:8176595098" class="header-phone-btn" title="Call Now 817-659-5098">
                <i class="fa-solid fa-phone"></i>
                <span>817-659-5098</span>
            </a>
            <span class="emergency-tag">24/7 Emergency Service</span>
        </div>
        <button class="mobile-menu-toggle" id="mobileMenuBtn" aria-label="Open Navigation Menu" onclick="toggleMobileMenu(true)">
            <i class="fa-solid fa-bars"></i>
        </button>
    </div>
</header>
<div class="drawer-backdrop" id="drawerBackdrop" onclick="toggleMobileMenu(false)"></div>
<div class="mobile-nav-drawer" id="mobileNavDrawer" aria-hidden="true">
    <div class="drawer-header">
        <img src="images/logo.png" alt="911 Plumbing America" class="drawer-logo" onerror="this.src='images/911-logo.png'">
        <button class="drawer-close-btn" onclick="toggleMobileMenu(false)" aria-label="Close menu">&times;</button>
    </div>
    <ul class="drawer-nav-list">
        <li><a href="${homeUrl}" onclick="toggleMobileMenu(false)">Home</a></li>
        <li><a href="${servicesUrl}" onclick="toggleMobileMenu(false)">Services</a></li>
        <li><a href="${waterHeatersUrl}" class="active" onclick="toggleMobileMenu(false)">Water Heaters</a></li>
        <li><a href="${sewerUrl}" onclick="toggleMobileMenu(false)">Sewer &amp; Drains</a></li>
        <li><a href="${locationsUrl}" onclick="toggleMobileMenu(false)">Location</a></li>
        <li><a href="${reviewsUrl}" target="_blank" rel="noopener noreferrer" onclick="toggleMobileMenu(false)">Reviews</a></li>
    </ul>
    <div class="drawer-actions">
        <a href="tel:8176595098" class="drawer-btn-call">
            <i class="fa-solid fa-phone"></i> Call 817-659-5098
        </a>
        <button class="drawer-btn-schedule site-schedule-btn" type="button" onclick="handleScheduleClick(event)">
            <i class="fa-regular fa-calendar-check"></i> Schedule Online
        </button>
    </div>
</div>`;

  const footerHtml = `
<footer class="main-footer-bar">
    <div class="container bottom-bar-inner">
        <a href="tel:8176595098" class="bottom-phone-link" title="Call 911 Plumbing America">
            <i class="fa-solid fa-phone phone-icon-svg"></i>
            <span>817-659-5098</span>
        </a>
        <button class="bottom-schedule-badge site-schedule-btn open-modal-btn" type="button" aria-label="Schedule Service Online" onclick="handleScheduleClick(event)">
            <i class="fa-regular fa-calendar-days"></i>
            <div class="badge-text-box">
                <span class="badge-label">Schedule Service</span>
                <span class="badge-sub">Online Now</span>
            </div>
        </button>
        <div class="bottom-sameday-text">
            Same Day Service
        </div>
    </div>
</footer>`;

  window.toggleMobileMenu = function (open) {
    const drawer = document.getElementById('mobileNavDrawer');
    const backdrop = document.getElementById('drawerBackdrop');
    if (!drawer) return;
    const shouldOpen = open === undefined ? !drawer.classList.contains('active') : Boolean(open);
    if (shouldOpen) {
      drawer.classList.add('active');
      if (backdrop) backdrop.classList.add('active');
      document.body.style.overflow = 'hidden';
    } else {
      drawer.classList.remove('active');
      if (backdrop) backdrop.classList.remove('active');
      document.body.style.overflow = '';
    }
  };

  window.handleScheduleClick = function (event) {
    if (event) event.preventDefault();
    window.toggleMobileMenu(false);
    if (typeof window.openScheduleModal === 'function') {
      window.openScheduleModal();
      return;
    }
    const scheduleModal = document.getElementById('scheduleModal');
    if (scheduleModal) scheduleModal.style.display = 'flex';
  };

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') window.toggleMobileMenu(false);
  });

  function init() {
    const headerElem = document.getElementById('site-header');
    const footerElem = document.getElementById('site-footer');
    if (headerElem) {
      headerElem.innerHTML = navbarHtml;
      headerElem.classList.add('sticky-navbar-header');
      window.addEventListener('scroll', function () {
        if (window.scrollY > 38) {
          headerElem.classList.add('is-scrolled');
        } else {
          headerElem.classList.remove('is-scrolled');
        }
      }, { passive: true });
    }
    if (footerElem) footerElem.innerHTML = footerHtml;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

