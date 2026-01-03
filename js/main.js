/* ================================================
   OZALP TRANSPORT - Main JavaScript
   ================================================ */

document.addEventListener('DOMContentLoaded', function() {
  
  // ============================================
  // HEADER SCROLL EFFECT
  // ============================================
  const header = document.querySelector('.header');
  
  function handleScroll() {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
  
  window.addEventListener('scroll', handleScroll);
  
  // ============================================
  // MOBILE MENU TOGGLE
  // ============================================
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');
  
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', function() {
      navMenu.classList.toggle('active');
      this.classList.toggle('active');
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
      if (!e.target.closest('.nav-menu') && !e.target.closest('.mobile-toggle')) {
        navMenu.classList.remove('active');
        mobileToggle.classList.remove('active');
      }
    });
    
    // Close menu when clicking a link
    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        mobileToggle.classList.remove('active');
      });
    });
  }
  
  // ============================================
  // SMOOTH SCROLL FOR ANCHOR LINKS
  // ============================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href !== '#') {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          const headerHeight = header.offsetHeight;
          const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
          
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      }
    });
  });
  
  // ============================================
  // FORM VALIDATION
  // ============================================
  const forms = document.querySelectorAll('form');
  
  forms.forEach(form => {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Basic validation
      let isValid = true;
      const requiredFields = form.querySelectorAll('[required]');
      
      requiredFields.forEach(field => {
        if (!field.value.trim()) {
          isValid = false;
          field.classList.add('error');
        } else {
          field.classList.remove('error');
        }
      });
      
      // Email validation
      const emailField = form.querySelector('input[type="email"]');
      if (emailField && emailField.value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailField.value)) {
          isValid = false;
          emailField.classList.add('error');
        }
      }
      
      if (isValid) {
        // Show success message
        const successMessage = document.createElement('div');
        successMessage.className = 'form-success';
        successMessage.innerHTML = '<p>Thank you! Your message has been sent. We will contact you shortly.</p>';
        form.innerHTML = '';
        form.appendChild(successMessage);
      }
    });
  });
  
  // ============================================
  // DROPDOWN MENU (Desktop)
  // ============================================
  const dropdowns = document.querySelectorAll('.dropdown');
  
  dropdowns.forEach(dropdown => {
    const link = dropdown.querySelector('a');
    const content = dropdown.querySelector('.dropdown-content');
    
    // For touch devices
    if ('ontouchstart' in window) {
      link.addEventListener('click', function(e) {
        e.preventDefault();
        content.classList.toggle('show');
      });
    }
  });
  
  // ============================================
  // SCROLL ANIMATIONS
  // ============================================
  const animateOnScroll = () => {
    const elements = document.querySelectorAll('.animate-on-scroll');
    
    elements.forEach(el => {
      const rect = el.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      if (rect.top < windowHeight * 0.85) {
        el.classList.add('animated');
      }
    });
  };
  
  window.addEventListener('scroll', animateOnScroll);
  animateOnScroll(); // Run on load
  
  // ============================================
  // COUNTER ANIMATION
  // ============================================
  const counters = document.querySelectorAll('.stat-number');
  let countersAnimated = false;
  
  const animateCounters = () => {
    if (countersAnimated) return;
    
    counters.forEach(counter => {
      const rect = counter.getBoundingClientRect();
      
      if (rect.top < window.innerHeight * 0.9) {
        countersAnimated = true;
        const target = parseInt(counter.getAttribute('data-target')) || parseInt(counter.textContent);
        const duration = 2000;
        const start = 0;
        const startTime = performance.now();
        
        const updateCounter = (currentTime) => {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const easeOut = 1 - Math.pow(1 - progress, 3);
          const current = Math.floor(start + (target - start) * easeOut);
          
          counter.textContent = current + (counter.getAttribute('data-suffix') || '');
          
          if (progress < 1) {
            requestAnimationFrame(updateCounter);
          } else {
            counter.textContent = target + (counter.getAttribute('data-suffix') || '');
          }
        };
        
        requestAnimationFrame(updateCounter);
      }
    });
  };
  
  window.addEventListener('scroll', animateCounters);
  animateCounters(); // Run on load
  
  // ============================================
  // CLICK TO CALL TRACKING
  // ============================================
  document.querySelectorAll('a[href^="tel:"]').forEach(link => {
    link.addEventListener('click', function() {
      // Track phone call clicks (for analytics)
      if (typeof gtag !== 'undefined') {
        gtag('event', 'click', {
          'event_category': 'Contact',
          'event_label': 'Phone Call'
        });
      }
    });
  });
  
  // ============================================
  // WHATSAPP TRACKING
  // ============================================
  document.querySelectorAll('a[href*="wa.me"]').forEach(link => {
    link.addEventListener('click', function() {
      // Track WhatsApp clicks (for analytics)
      if (typeof gtag !== 'undefined') {
        gtag('event', 'click', {
          'event_category': 'Contact',
          'event_label': 'WhatsApp'
        });
      }
    });
  });
  
});

// ============================================
// UTILITY: Add CSS class for form errors
// ============================================
const style = document.createElement('style');
style.textContent = `
  .form-group input.error,
  .form-group select.error,
  .form-group textarea.error {
    border-color: #e74c3c !important;
    background-color: #fdf2f2;
  }
  
  .form-success {
    text-align: center;
    padding: 40px 20px;
  }
  
  .form-success p {
    color: #00A651;
    font-size: 1.1rem;
    font-weight: 600;
  }
  
  .animate-on-scroll {
    opacity: 0;
    transform: translateY(30px);
    transition: opacity 0.6s ease, transform 0.6s ease;
  }
  
  .animate-on-scroll.animated {
    opacity: 1;
    transform: translateY(0);
  }
`;
document.head.appendChild(style);
