/* ==========================================================================
   RAKA Agencies Limited — shared JavaScript
   Vanilla JavaScript only. No frameworks, no dependencies.

   Contents
   1. Config (phone, WhatsApp, opening hours helpers)
   2. Sticky header shadow
   3. Mobile menu
   4. Active page highlighting
   5. Scroll reveal animations
   6. Back-to-top button
   7. FAQ accordion
   8. Contact / quote form (validation, WhatsApp handoff, endpoint ready)
   9. Small utilities (footer year, service preselect)
   ========================================================================== */

(function () {
  'use strict';

  /* 1. Config ----------------------------------------------------------- */
  var CONFIG = {
    // WhatsApp number in international format, digits only (Uganda +256)
    whatsappNumber: '256789390108',
    whatsappGreeting: 'Hello RAKA Agencies, I would like to request a quote.'
  };

  /* 2. Sticky header shadow --------------------------------------------- */
  var header = document.getElementById('siteHeader');

  function onScroll() {
    if (header) {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* 3. Mobile menu ------------------------------------------------------ */
  var navToggle = document.getElementById('navToggle');
  var primaryNav = document.getElementById('primaryNav');

  function closeMenu() {
    if (!navToggle || !primaryNav) return;
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open menu');
    primaryNav.classList.remove('is-open');
  }

  function openMenu() {
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.setAttribute('aria-label', 'Close menu');
    primaryNav.classList.add('is-open');
  }

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', function () {
      var isOpen = navToggle.getAttribute('aria-expanded') === 'true';
      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    // Close the menu when a link inside it is chosen (mobile use)
    primaryNav.addEventListener('click', function (event) {
      if (event.target.closest('a')) closeMenu();
    });

    // Close on Escape for keyboard users
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeMenu();
    });

    // Close if the user taps outside the panel
    document.addEventListener('click', function (event) {
      if (
        primaryNav.classList.contains('is-open') &&
        !primaryNav.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        closeMenu();
      }
    });

    // Reset the menu when the desktop layout returns
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 960) closeMenu();
    });
  }

  /* 4. Active page highlighting ----------------------------------------- */
  var currentPage = window.location.pathname.split('/').pop() || 'index.html';

  document.querySelectorAll('.nav-link').forEach(function (link) {
    var href = (link.getAttribute('href') || '').split('#')[0].split('?')[0];
    if (href && href === currentPage) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });

  /* 5. Scroll reveal animations ----------------------------------------- */
  var revealItems = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window && revealItems.length) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });
  } else {
    // Old browser: show everything at once
    revealItems.forEach(function (item) {
      item.classList.add('is-visible');
    });
  }

  /* 6. Back-to-top button ----------------------------------------------- */
  var toTop = document.getElementById('toTop');

  if (toTop) {
    window.addEventListener(
      'scroll',
      function () {
        toTop.classList.toggle('is-visible', window.scrollY > 420);
      },
      { passive: true }
    );

    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      // Put keyboard focus back at the top of the page for accessibility
      var skipTarget = document.getElementById('main');
      if (skipTarget) {
        skipTarget.setAttribute('tabindex', '-1');
        skipTarget.focus({ preventScroll: true });
      }
    });
  }

  /* 7. FAQ accordion ---------------------------------------------------- */
  var faqButtons = document.querySelectorAll('.faq-question');

  faqButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      var item = button.closest('.faq-item');
      if (!item) return;

      var isOpen = item.classList.contains('is-open');

      // One panel open at a time keeps the page tidy on phones
      document.querySelectorAll('.faq-item.is-open').forEach(function (openItem) {
        if (openItem !== item) {
          openItem.classList.remove('is-open');
          var otherButton = openItem.querySelector('.faq-question');
          if (otherButton) otherButton.setAttribute('aria-expanded', 'false');
        }
      });

      item.classList.toggle('is-open', !isOpen);
      button.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
    });
  });

  /* 8. Contact / quote form --------------------------------------------- */
  var form = document.getElementById('contactForm');

  if (form) {
    var statusBox = document.getElementById('formStatus');
    var whatsappButton = document.getElementById('sendWhatsApp');
    var fields = {
      name: form.querySelector('#name'),
      company: form.querySelector('#company'),
      phone: form.querySelector('#phone'),
      email: form.querySelector('#email'),
      service: form.querySelector('#service'),
      message: form.querySelector('#message')
    };

    var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
    var PHONE_PATTERN = /^[+]?[\d\s()\-]{7,20}$/;

    /**
     * Show or clear the error message for one field.
     * The error text lives in a <span class="error-msg"> inside the field.
     */
    function setFieldError(field, message) {
      if (!field) return;
      var errorBox = document.getElementById('err-' + field.id);

      if (message) {
        field.setAttribute('aria-invalid', 'true');
        if (errorBox) {
          errorBox.textContent = message;
          errorBox.hidden = false;
        }
      } else {
        field.removeAttribute('aria-invalid');
        if (errorBox) {
          errorBox.textContent = '';
          errorBox.hidden = true;
        }
      }
    }

    function validPhone(value) {
      var digits = value.replace(/\D/g, '');
      return PHONE_PATTERN.test(value) && digits.length >= 7;
    }

    function validateField(key) {
      var field = fields[key];
      if (!field) return true;
      var value = field.value.trim();

      switch (key) {
        case 'name':
          if (value.length < 2) {
            setFieldError(field, 'Please enter your name.');
            return false;
          }
          break;
        case 'phone':
          if (!value) {
            setFieldError(field, 'Please enter a phone number so we can call you back.');
            return false;
          }
          if (!validPhone(value)) {
            setFieldError(field, 'Please enter a valid phone number, for example 0782244353.');
            return false;
          }
          break;
        case 'email':
          if (!value) {
            setFieldError(field, 'Please enter your email address.');
            return false;
          }
          if (!EMAIL_PATTERN.test(value)) {
            setFieldError(field, 'Please check the email address, for example name@company.com.');
            return false;
          }
          break;
        case 'service':
          if (!value) {
            setFieldError(field, 'Please choose the service you need.');
            return false;
          }
          break;
        case 'message':
          if (value.length < 10) {
            setFieldError(field, 'Please tell us a little about the consignment (10 characters or more).');
            return false;
          }
          break;
        default:
          break;
      }

      setFieldError(field, '');
      return true;
    }

    function validateForm() {
      // Validate in visual order so focus moves to the first problem
      var order = ['name', 'phone', 'email', 'service', 'message'];
      var firstInvalid = null;

      order.forEach(function (key) {
        if (!validateField(key) && !firstInvalid) firstInvalid = fields[key];
      });

      return firstInvalid;
    }

    // Clear an error as soon as the visitor fixes the field
    Object.keys(fields).forEach(function (key) {
      var field = fields[key];
      if (!field) return;
      var eventName = field.tagName === 'SELECT' ? 'change' : 'input';
      field.addEventListener(eventName, function () {
        if (field.getAttribute('aria-invalid') === 'true') validateField(key);
      });
      field.addEventListener('blur', function () {
        if (field.value.trim() !== '') validateField(key);
      });
    });

    function showStatus(state, message) {
      if (!statusBox) return;
      statusBox.dataset.state = state;
      statusBox.textContent = message;
      statusBox.hidden = false;
    }

    function collectDetails() {
      return (
        'Hello RAKA Agencies, I would like to request a quote.\n\n' +
        'Name: ' + (fields.name.value.trim() || '-') + '\n' +
        'Company: ' + (fields.company.value.trim() || '-') + '\n' +
        'Phone: ' + (fields.phone.value.trim() || '-') + '\n' +
        'Email: ' + (fields.email.value.trim() || '-') + '\n' +
        'Service needed: ' + (fields.service.value || '-') + '\n' +
        'Message: ' + (fields.message.value.trim() || '-')
      );
    }

    /* --- Primary submit: email path ------------------------------------
       The form sends its fields as JSON to the address in data-endpoint
       (or action) on the <form> tag in contact.html. That address is a
       form service such as Formspree, which emails the message to
       the office inbox. Nothing is sent until the endpoint is pasted in.
       ------------------------------------------------------------------ */
    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var firstInvalid = validateForm();

      if (firstInvalid) {
        showStatus('error', 'Please check the highlighted fields and try again.');
        firstInvalid.focus();
        return;
      }

      var endpoint = (
        form.getAttribute('data-endpoint') ||
        form.getAttribute('action') ||
        ''
      ).trim();
      var honey = form.querySelector('#website');
      var subjectField = form.querySelector('[name="_subject"]');
      var payload = {
        name: fields.name.value.trim(),
        company: fields.company.value.trim(),
        phone: fields.phone.value.trim(),
        email: fields.email.value.trim(),
        service: fields.service.value,
        message: fields.message.value.trim(),
        _subject:
          (subjectField && subjectField.value) ||
          'New quote request from the RAKA Agencies website'
      };

      // Spam trap: a person never fills this field, so a filled one is a bot.
      // Pretend it worked and send nothing.
      if (honey && honey.value !== '') {
        form.reset();
        showStatus('success', 'Thank you. Your request has been received.');
        return;
      }

      // No endpoint yet: tell the visitor how to reach us, and warn the owner
      // in the browser console so the missing setting is easy to find.
      if (!endpoint) {
        console.warn(
          'RAKA Agencies: the contact form has no endpoint. Paste your Formspree ' +
            'address into action and data-endpoint on the form in contact.html.'
        );
        showStatus(
          'error',
          'This form is not connected yet. Please call 0782 244 353, email ' +
            'bamwiner@gmail.com, or tap the WhatsApp button.'
        );
        statusBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        return;
      }

      showStatus('success', 'Sending your request…');

      // Give up after 20 seconds so the visitor is not left waiting
      var controller = typeof AbortController === 'function' ? new AbortController() : null;
      var timer = controller
        ? setTimeout(function () { controller.abort(); }, 20000)
        : null;

      fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(payload),
        signal: controller ? controller.signal : undefined
      })
        .then(function (response) {
          if (timer) clearTimeout(timer);
          if (!response.ok) throw new Error('The form service answered ' + response.status);

          form.reset();
          Object.keys(fields).forEach(function (key) {
            setFieldError(fields[key], '');
          });
          showStatus(
            'success',
            'Thank you, ' + payload.name + '. Your request has been sent. ' +
              'We will contact you within one working day.'
          );
          statusBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        })
        .catch(function () {
          if (timer) clearTimeout(timer);
          showStatus(
            'error',
            'Sorry, the message could not be sent. Please call 0782 244 353, ' +
              'email bamwiner@gmail.com, or use the WhatsApp button below.'
          );
          statusBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
    });

    /* --- Alternative submit: WhatsApp ---------------------------------- */
    if (whatsappButton) {
      whatsappButton.addEventListener('click', function () {
        var text = collectDetails();
        var url =
          'https://wa.me/' + CONFIG.whatsappNumber + '?text=' + encodeURIComponent(text);
        window.open(url, '_blank', 'noopener');
      });
    }

    /* --- Preselect a service from a link, e.g.
           contact.html?service=Customs%20clearing ----------------------- */
    var params = new URLSearchParams(window.location.search);
    var requestedService = params.get('service');
    var requestedBudget = params.get('budget'); // reserved, not used in the form

    if (requestedService && fields.service) {
      var wanted = requestedService.trim().toLowerCase();
      Array.prototype.forEach.call(fields.service.options, function (option) {
        if (option.value.trim().toLowerCase() === wanted) {
          fields.service.value = option.value;
        }
      });
      if (!fields.service.value) {
        // Try a looser match (e.g. "Freight forwarding" vs "Freight forwarding (sea, air, road)")
        Array.prototype.forEach.call(fields.service.options, function (option) {
          if (!fields.service.value && option.value.toLowerCase().indexOf(wanted) === 0) {
            fields.service.value = option.value;
          }
        });
      }
      // A visitor who followed a service link has chosen it already
      setFieldError(fields.service, '');
    }

    if (requestedBudget) {
      // Kept for future use; avoid an unused-variable warning in strict linters
      void requestedBudget;
    }
  }

  /* 9. Small utilities -------------------------------------------------- */
  // Footer copyright year
  document.querySelectorAll('[data-year]').forEach(function (node) {
    node.textContent = new Date().getFullYear();
  });

  // Default WhatsApp links (used by floating button and inline buttons)
  document.querySelectorAll('[data-whatsapp]').forEach(function (link) {
    var message = link.getAttribute('data-whatsapp-message') || CONFIG.whatsappGreeting;
    link.setAttribute(
      'href',
      'https://wa.me/' + CONFIG.whatsappNumber + '?text=' + encodeURIComponent(message)
    );
  });
})();
