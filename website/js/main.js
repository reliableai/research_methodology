/**
 * Research Methodology for AI Systems - Course Website
 * Main JavaScript file
 */

(function() {
  'use strict';

  // --------------------------------------------------------------------------
  // Navigation scroll effect
  // --------------------------------------------------------------------------
  const nav = document.querySelector('.main-nav');

  function handleNavScroll() {
    if (window.scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });

  // --------------------------------------------------------------------------
  // Smooth scroll for anchor links
  // --------------------------------------------------------------------------
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');

      if (href === '#') return;

      const target = document.querySelector(href);

      if (target) {
        e.preventDefault();
        const navHeight = nav ? nav.offsetHeight : 0;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight - 20;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // --------------------------------------------------------------------------
  // Intersection Observer for scroll animations
  // --------------------------------------------------------------------------
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const animateOnScroll = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
        animateOnScroll.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe elements that should animate on scroll
  const animatableElements = document.querySelectorAll(
    '.focus-card, .session-card, .concept, .material-card, .antipattern-card'
  );

  animatableElements.forEach(el => {
    el.style.opacity = '0';
    animateOnScroll.observe(el);
  });

  // --------------------------------------------------------------------------
  // Active navigation highlighting
  // --------------------------------------------------------------------------
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  function highlightNavOnScroll() {
    const scrollY = window.pageYOffset;
    const navHeight = nav ? nav.offsetHeight : 0;

    sections.forEach(section => {
      const sectionTop = section.offsetTop - navHeight - 100;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', highlightNavOnScroll, { passive: true });

  // --------------------------------------------------------------------------
  // Initial setup
  // --------------------------------------------------------------------------
  document.addEventListener('DOMContentLoaded', function() {
    // Run initial checks
    handleNavScroll();
    highlightNavOnScroll();

    // Add loaded class to body for any CSS transitions
    document.body.classList.add('loaded');
  });

})();
