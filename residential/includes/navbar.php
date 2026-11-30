<?php
/**
 * 911 Plumbing America - Shared Navbar Component (Residential)
 */
$root_prefix = '../';
$home_url = 'index.html';
$water_heaters_url = 'water-heaters/index.html';
$sewer_url = 'sewer-drains/index.html';
$services_url = '#services';
$locations_url = '../commercial/locations.html';
$reviews_url = 'https://www.google.com/maps?q=911+Plumbing+America,+400+N+Bowen+Rd+Ste+400,+Arlington,+TX+76012&ftid=0xf982a5f7c66b171:0x64d42a6ab66aad33&entry=gps&shh=CAE&lucs=,94297699,94231188,100821555,47071704,94218641,94282134,94286869,100820247,100822504,100838877,121816461&g_ep=CAISEjI2LjQ1LjEuMDExNzM4Mjc5MBgAIIgnKmgsOTQyOTc2OTksOTQyMzExODgsMTAwODIxNTU1LDQ3MDcxNzA0LDk0MjE4NjQxLDk0MjgyMTM0LDk0Mjg2ODY5LDEwMDgyMDI0NywxMDA4MjI1MDQsMTAwODM4ODc3LDEyMTgxNjQ2MUICVVM%3D&skid=7d6ccaff-7a5d-4064-956e-3b8d3c6c5087&g_st=ic';

$home_active = 'active';
$water_heaters_active = '';
$sewer_active = '';
?>
<!-- Top Announcement Bar (Header Bar) -->
<div class="top-bar">
    <div class="container top-bar-inner">
        <div class="top-bar-left">
            <a href="<?php echo $locations_url; ?>" class="top-bar-location-link" title="View Our Location" style="color: inherit; text-decoration: none; display: inline-flex; align-items: center; gap: 7px;"><i class="fa-solid fa-location-dot" style="color: #60a5fa;"></i> 13601 Preston Rd, W786, Dallas, TX 75240</a>
            <span><i class="fa-solid fa-shield-halved" style="color: #60a5fa;"></i> Licensed &amp; Insured</span>
        </div>
        <div class="top-bar-center">
            <a href="<?php echo $reviews_url; ?>" target="_blank" rel="noopener noreferrer" class="top-bar-center-link" title="Read Google Reviews">
                <span class="stars-yellow">★★★★★</span>
                <span>5.0 (20+ Reviews)</span>
            </a>
        </div>
        <div class="top-bar-right">
            <span><i class="fa-solid fa-credit-card" style="color: #60a5fa;"></i> Financing Available</span>
        </div>
    </div>
</div>

<!-- Main Navigation Header / Navbar -->
<header class="site-header main-header">
    <div class="container navbar-container">
        <!-- Logo -->
        <a href="<?php echo $home_url; ?>" class="logo-wrapper logo-link" aria-label="911 Plumbing America Homepage">
            <img src="images/logo.png" alt="911 Plumbing America Logo" class="logo-img site-logo" onerror="this.src='../images/logo.png'">
        </a>

        <!-- Desktop Navigation Menu -->
        <nav aria-label="Main Navigation">
            <ul class="nav-menu">
                <li><a href="<?php echo $home_url; ?>" class="nav-link <?php echo $home_active; ?>">Home</a></li>
                <li><a href="<?php echo $services_url; ?>" class="nav-link">Services</a></li>
                <li><a href="<?php echo $water_heaters_url; ?>" class="nav-link <?php echo $water_heaters_active; ?>">Water Heaters</a></li>
                <li><a href="<?php echo $sewer_url; ?>" class="nav-link <?php echo $sewer_active; ?>">Sewer &amp; Drains</a></li>
                <li><a href="<?php echo $locations_url; ?>" class="nav-link">Location</a></li>
                <li><a href="<?php echo $reviews_url; ?>" class="nav-link" target="_blank" rel="noopener noreferrer">Reviews</a></li>
            </ul>
        </nav>

        <!-- Right Call CTA Button -->
        <div class="header-cta-wrapper">
            <a href="tel:8176595098" class="header-phone-btn" title="Call Now 817-659-5098">
                <i class="fa-solid fa-phone"></i>
                <span>817-659-5098</span>
            </a>
            <span class="emergency-tag">24/7 Emergency Service</span>
        </div>

        <!-- Mobile Hamburger Button -->
        <button class="mobile-menu-toggle" id="mobileMenuBtn" aria-label="Open Navigation Menu" onclick="toggleMobileMenu(true)">
            <i class="fa-solid fa-bars"></i>
        </button>
    </div>
</header>

<!-- Mobile Navigation Drawer Backdrop -->
<div class="drawer-backdrop" id="drawerBackdrop" onclick="toggleMobileMenu(false)"></div>

<!-- Mobile Navigation Drawer -->
<div class="mobile-nav-drawer" id="mobileNavDrawer" aria-hidden="true">
    <div class="drawer-header">
        <img src="images/logo.png" alt="911 Plumbing America" class="drawer-logo" onerror="this.src='../images/logo.png'">
        <button class="drawer-close-btn" onclick="toggleMobileMenu(false)" aria-label="Close menu">&times;</button>
    </div>
    <ul class="drawer-nav-list">
        <li><a href="<?php echo $home_url; ?>" class="<?php echo $home_active; ?>" onclick="toggleMobileMenu(false)">Home</a></li>
        <li><a href="<?php echo $services_url; ?>" onclick="toggleMobileMenu(false)">Services</a></li>
        <li><a href="<?php echo $water_heaters_url; ?>" class="<?php echo $water_heaters_active; ?>" onclick="toggleMobileMenu(false)">Water Heaters</a></li>
        <li><a href="<?php echo $sewer_url; ?>" class="<?php echo $sewer_active; ?>" onclick="toggleMobileMenu(false)">Sewer &amp; Drains</a></li>
        <li><a href="<?php echo $locations_url; ?>" onclick="toggleMobileMenu(false)">Location</a></li>
        <li><a href="<?php echo $reviews_url; ?>" target="_blank" rel="noopener noreferrer" onclick="toggleMobileMenu(false)">Reviews</a></li>
    </ul>
    <div class="drawer-actions">
        <a href="tel:8176595098" class="drawer-btn-call">
            <i class="fa-solid fa-phone"></i> Call 817-659-5098
        </a>
        <button class="drawer-btn-schedule site-schedule-btn" type="button" onclick="handleScheduleClick(event)">
            <i class="fa-regular fa-calendar-check"></i> Schedule Online
        </button>
    </div>
</div>

