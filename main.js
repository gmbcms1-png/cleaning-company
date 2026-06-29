document.addEventListener('DOMContentLoaded', () => {
  // Navigation Mobile Toggle
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', !isExpanded);
      navLinks.classList.toggle('open');
    });

    // Close mobile nav on link click
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.setAttribute('aria-expanded', 'false');
        navLinks.classList.remove('open');
      });
    });
  }

  // Hero Animation Trigger
  setTimeout(() => {
    const hero = document.getElementById('hero');
    if (hero) hero.classList.add('animate');
  }, 100);

  // Populate Gallery
  const galleryGrid = document.getElementById('galleryGrid');
  const galleryImages = [
    { src: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=800&auto=format&fit=crop', caption: 'Kitchen deep clean - March 2024' },
    { src: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?q=80&w=800&auto=format&fit=crop', caption: 'Living room refresh' },
    { src: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800&auto=format&fit=crop', caption: 'Bathroom sanitization' },
    { src: 'https://images.unsplash.com/photo-1585412727339-54e4bae3bbf9?q=80&w=800&auto=format&fit=crop', caption: 'Move out clean - Bedroom' },
    { src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop', caption: 'Commercial office space' },
    { src: 'https://images.unsplash.com/photo-1523699289804-55347c09047d?q=80&w=800&auto=format&fit=crop', caption: 'Dining area detail' },
    { src: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=800&auto=format&fit=crop', caption: 'Standard home clean' },
    { src: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?q=80&w=800&auto=format&fit=crop', caption: 'Living space tidy up' },
    { src: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800&auto=format&fit=crop', caption: 'Sparkling fixtures' }
  ];

  if (galleryGrid) {
    galleryImages.forEach((img, index) => {
      const item = document.createElement('div');
      item.className = 'gallery-item';
      item.setAttribute('tabindex', '0');
      item.setAttribute('role', 'button');
      item.innerHTML = `
        <img src="${img.src}" alt="${img.caption}" loading="lazy">
        <div class="gallery-caption">${img.caption}</div>
      `;
      
      const openLightboxHandler = () => openLightbox(img.src, img.caption);
      
      item.addEventListener('click', openLightboxHandler);
      item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightboxHandler();
        }
      });
      
      galleryGrid.appendChild(item);
    });
  }

  // Lightbox functionality
  const lightboxOverlay = document.getElementById('lightboxOverlay');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxCloseBtn = document.querySelector('.lightbox-close');

  function openLightbox(src, caption) {
    if (lightboxOverlay) {
      lightboxOverlay.style.display = 'flex';
      lightboxImg.src = src;
      lightboxCaption.textContent = caption;
      document.body.style.overflow = 'hidden';
      lightboxCloseBtn.focus();
    }
  }

  function closeLightbox() {
    if (lightboxOverlay) {
      lightboxOverlay.style.display = 'none';
      document.body.style.overflow = '';
    }
  }

  if (lightboxOverlay) {
    lightboxCloseBtn.addEventListener('click', closeLightbox);
    lightboxOverlay.addEventListener('click', (e) => {
      if (e.target === lightboxOverlay) {
        closeLightbox();
      }
    });
    
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightboxOverlay.style.display === 'flex') {
        closeLightbox();
      }
    });
  }

  // Set min date for booking date input
  const dateInput = document.getElementById('date');
  if (dateInput) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const yyyy = tomorrow.getFullYear();
    const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
    const dd = String(tomorrow.getDate()).padStart(2, '0');
    dateInput.min = `${yyyy}-${mm}-${dd}`;
  }

  // Booking Form Submission
  const bookingForm = document.getElementById('bookingForm');
  const bookingStatus = document.getElementById('bookingStatus');
  const submitBtn = document.querySelector('.submit-btn');
  const btnText = document.querySelector('.btn-text');
  const spinner = document.querySelector('.spinner');

  if (bookingForm) {
    // Validate on blur
    bookingForm.querySelectorAll('input, select, textarea').forEach(field => {
      field.addEventListener('blur', () => {
        validateField(field);
      });
    });

    function validateField(field) {
      const formGroup = field.closest('.form-group');
      const errorMsg = formGroup.querySelector('.error-msg');
      
      if (!field.checkValidity()) {
        formGroup.classList.add('has-error');
        if (field.validity.valueMissing) {
          errorMsg.textContent = 'This field is required.';
        } else if (field.validity.typeMismatch || field.validity.patternMismatch) {
          errorMsg.textContent = 'Please enter a valid value.';
        } else if (field.validity.tooShort) {
          errorMsg.textContent = `Must be at least ${field.minLength} characters.`;
        } else {
          errorMsg.textContent = field.validationMessage;
        }
        return false;
      } else {
        formGroup.classList.remove('has-error');
        errorMsg.textContent = '';
        return true;
      }
    }

    bookingForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      let isValid = true;
      let firstInvalidField = null;

      bookingForm.querySelectorAll('input[required], select[required]').forEach(field => {
        if (!validateField(field)) {
          isValid = false;
          if (!firstInvalidField) firstInvalidField = field;
        }
      });

      if (!isValid) {
        firstInvalidField.focus();
        return;
      }

      // Prepare data
      const formData = new FormData(bookingForm);
      const data = Object.fromEntries(formData.entries());

      // Loading state
      submitBtn.disabled = true;
      btnText.style.display = 'none';
      spinner.style.display = 'inline-block';
      bookingStatus.className = 'booking-status';
      bookingStatus.textContent = '';

      try {
        const res = await fetch('/api/bookings', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data)
        });
        
        const result = await res.json();
        
        if (res.ok) {
          // Success
          bookingForm.style.display = 'none';
          bookingStatus.className = 'booking-status success';
          bookingStatus.innerHTML = `
            <h3>✓ Booking Received!</h3>
            <p>We'll confirm your ${data.service} Clean for ${data.date} at ${data.time_slot} within 2 hours.</p>
            <p>Confirmation sent to ${data.email}.</p>
          `;
        } else {
          // Validation error from server
          if (result.field) {
            const field = document.getElementById(result.field);
            if (field) {
              const formGroup = field.closest('.form-group');
              formGroup.classList.add('has-error');
              formGroup.querySelector('.error-msg').textContent = result.error;
              field.focus();
            }
          }
          bookingStatus.className = 'booking-status error';
          bookingStatus.textContent = result.error || 'Something went wrong. Please try again.';
        }
      } catch (err) {
        bookingStatus.className = 'booking-status error';
        bookingStatus.textContent = 'Network error. Please try again or call us at (416) 555-0199.';
      } finally {
        submitBtn.disabled = false;
        btnText.style.display = 'inline-block';
        spinner.style.display = 'none';
      }
    });
  }

  // Active section highlighted via IntersectionObserver
  const sections = document.querySelectorAll('section');
  const navItems = document.querySelectorAll('.nav-links a');

  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -80% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navItems.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => {
    observer.observe(section);
  });
});
