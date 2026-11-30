/**
 * main.js — Email obfuscation, smooth scrolling, nav highlight, mobile menu
 * Liang Wu — Academic Website
 */
(function () {
  'use strict';

  const navLinks = document.getElementById('navLinks');
  const menuToggle = document.getElementById('menuToggle');

  // ----- Email Obfuscation (assembled in JS to deter scrapers) -----
  document.querySelectorAll('.email-link[data-u][data-d]').forEach(function (link) {
    const addr = link.getAttribute('data-u') + '@' + link.getAttribute('data-d');
    link.setAttribute('href', 'mailto:' + addr);
    link.textContent = addr;
  });

  // ----- Smooth Scroll -----
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
        if (navLinks) navLinks.classList.remove('open');
      }
    });
  });

  // ----- Nav Highlight on Scroll -----
  const sections = [];
  document.querySelectorAll('section[id], header[id]').forEach(function (s) {
    sections.push(s);
  });

  const navLinksItems = document.querySelectorAll('.nav-links a');

  function highlightNav() {
    const scrollPos = window.scrollY + 100;
    let currentId = '';
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

    if (atBottom && sections.length > 0) {
      currentId = sections[sections.length - 1].getAttribute('id');
    } else {
      sections.forEach(function (section) {
        if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
          currentId = section.getAttribute('id');
        }
      });
    }
    navLinksItems.forEach(function (link) {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + currentId) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', highlightNav, { passive: true });
  highlightNav();

  // ----- Back to Top -----
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 400) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    }, { passive: true });

    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ----- Mobile Menu -----
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', function () {
      navLinks.classList.toggle('open');
    });

    document.addEventListener('click', function (e) {
      if (!e.target.closest('#navLinks') && !e.target.closest('#menuToggle')) {
        navLinks.classList.remove('open');
      }
    });
  }

})();
