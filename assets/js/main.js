(function() {
  "use strict";

  const select = (el, all = false) => {
    el = el.trim();
    return all ? [...document.querySelectorAll(el)] : document.querySelector(el);
  };

  const on = (type, el, listener, all = false) => {
    const selectEl = select(el, all);
    if (!selectEl) return;
    if (all) {
      selectEl.forEach(e => e.addEventListener(type, listener));
    } else {
      selectEl.addEventListener(type, listener);
    }
  };

  const scrollto = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  // Mobile nav toggle
  on('click', '.mobile-nav-toggle', function() {
    select('#navbar').classList.toggle('navbar-mobile');
    this.classList.toggle('bi-list');
    this.classList.toggle('bi-x');
  });

  // Navigation link switching
  on('click', '#navbar .nav-link', function(e) {
    const section = select(this.hash);
    if (!section) return;

    e.preventDefault();

    const navbar = select('#navbar');
    const header = select('#header');
    const sections = select('section', true);
    const navlinks = select('#navbar .nav-link', true);

    navlinks.forEach(item => item.classList.remove('active'));
    this.classList.add('active');

    if (navbar.classList.contains('navbar-mobile')) {
      navbar.classList.remove('navbar-mobile');
      const navbarToggle = select('.mobile-nav-toggle');
      navbarToggle.classList.toggle('bi-list');
      navbarToggle.classList.toggle('bi-x');
    }

    if (this.hash === '#header') {
      header.classList.remove('header-top');
      sections.forEach(item => item.classList.remove('section-show'));
      return;
    }

    if (!header.classList.contains('header-top')) {
      header.classList.add('header-top');
      setTimeout(() => {
        sections.forEach(item => item.classList.remove('section-show'));
        section.classList.add('section-show');
      }, 350);
    } else {
      sections.forEach(item => item.classList.remove('section-show'));
      section.classList.add('section-show');
    }

    scrollto();
  }, true);

  // Activate section on load with hash links
  window.addEventListener('load', () => {
    if (!window.location.hash) return;
    const initialNav = select(window.location.hash);
    if (!initialNav) return;

    const header = select('#header');
    const navlinks = select('#navbar .nav-link', true);

    header.classList.add('header-top');
    navlinks.forEach(item => {
      item.classList.toggle('active', item.getAttribute('href') === window.location.hash);
    });

    setTimeout(() => {
      initialNav.classList.add('section-show');
    }, 350);

    scrollto();
  });

  // Skills progress bar animation
  const skillsContent = select('.skills-content');
  if (skillsContent && typeof Waypoint !== 'undefined') {
    new Waypoint({
      element: skillsContent,
      offset: '80%',
      handler: function() {
        select('.progress .progress-bar', true).forEach(el => {
          el.style.width = el.getAttribute('aria-valuenow') + '%';
        });
      }
    });
  }

  // Web Share API button
  const shareBtn = document.getElementById('shareBtn');
  if (shareBtn) {
    shareBtn.addEventListener('click', () => {
      if (navigator.share) {
        navigator.share({
          title: 'Websites by Hansraj Kondeda',
          text: 'Digitizing Creativity Is All That We Do So Well ,   Check Our Creativity 👇🏻 & Digitalize Your Creativity: ',
          url: 'https://hansrajweb.netlify.app'
        }).catch(err => console.error(err));
      } else {
        alert('The current browser does not support the share function. Please, manually share the link');
      }
    });
  }

  // Contact form EmailJS submission
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
      event.preventDefault();

      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const number = document.getElementById('number').value;
      const subject = document.getElementById('subject').value;
      const message = document.getElementById('message').value;

      if (typeof emailjs === 'undefined') return;
      emailjs.init('fLI6ux95aNzX0ndO7');

      emailjs.send('service_0vcsjux', 'template_vei2tvm', {
        name,
        email,
        number,
        subject,
        message
      }).then(() => {
        alert('Email sent successfully!');
        contactForm.reset();
      }, error => {
        console.error('Email sending failed:', error);
      });
    });
  }

  // Contact form field validation (merged from main.js)
  if (window.jQuery) {
    const $ = window.jQuery;
    const inputs = $('.validate-input .input100');

    function validate(input) {
      if ($(input).attr('type') === 'email' || $(input).attr('name') === 'email') {
        if ($(input).val().trim().match(/^([a-zA-Z0-9_\-.]+)@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.)|(([a-zA-Z0-9-]+\.)+))([a-zA-Z]{1,5}|[0-9]{1,3})(\]?)$/) == null) {
          return false;
        }
      } else if ($(input).val().trim() === '') {
        return false;
      }
    }

    function showValidate(input) {
      const thisAlert = $(input).parent();
      $(thisAlert).addClass('alert-validate');
      $(thisAlert).append('<span class="btn-hide-validate">&#xf135;</span>');
      $('.btn-hide-validate').off('click').on('click', function() {
        hideValidate(this);
      });
    }

    function hideValidate(input) {
      const thisAlert = $(input).parent();
      $(thisAlert).removeClass('alert-validate');
      $(thisAlert).find('.btn-hide-validate').remove();
    }

    inputs.each(function() {
      $(this).on('blur', function() {
        if (validate(this) === false) {
          showValidate(this);
        } else {
          $(this).parent().addClass('true-validate');
        }
      });
    });

    $('.validate-form').on('submit', function() {
      let check = true;
      for (let i = 0; i < inputs.length; i++) {
        if (validate(inputs[i]) === false) {
          showValidate(inputs[i]);
          check = false;
        }
      }
      return check;
    });

    $('.validate-form .input100').each(function() {
      $(this).focus(function() {
        hideValidate(this);
        $(this).parent().removeClass('true-validate');
      });
    });
  }

  // Disable right-click context menu
  document.addEventListener('contextmenu', e => e.preventDefault());
})();