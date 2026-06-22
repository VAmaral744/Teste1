/**
 * ROCHA | ARQ - INTERACTIVE INTERFACE LOGIC
 * Luxury, Fluidity, and Trust-focused JS animations and behaviors
 */

document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================
  // 0. PRELOADER HIDING LOGIC
  // ==========================================
  const preloader = document.getElementById('preloader');
  
  if (preloader) {
    // Prevent scrolling while preloader is active
    document.body.style.overflow = 'hidden';
    
    // We set a minimum time of 2.2 seconds (matching progress bar animation loop)
    const minPreloaderTime = 2200;
    const startTime = Date.now();
    
    const hidePreloader = () => {
      const elapsed = Date.now() - startTime;
      const remainingTime = Math.max(0, minPreloaderTime - elapsed);
      
      setTimeout(() => {
        preloader.classList.add('fade-out');
        document.body.style.overflow = '';
        
        // Remove from DOM after transition completes (800ms matching CSS transition)
        setTimeout(() => {
          if (preloader.parentNode) {
            preloader.remove();
          }
        }, 800);
      }, remainingTime);
    };
    
    // Check if page already loaded
    if (document.readyState === 'complete') {
      hidePreloader();
    } else {
      window.addEventListener('load', hidePreloader);
    }
    
    // Safety fallback: hide preloader after 4.5 seconds if load event doesn't fire
    setTimeout(() => {
      if (document.getElementById('preloader')) {
        hidePreloader();
      }
    }, 4500);
  }

  // ==========================================
  // 1. HEADER SCROLL EFFECT
  // ==========================================
  const header = document.getElementById('main-header');
  
  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  
  window.addEventListener('scroll', handleScroll);
  // Run once in case page starts scrolled
  handleScroll();

  // ==========================================
  // 2. MOBILE MENU TOGGLE
  // ==========================================
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  
  const toggleMenu = () => {
    menuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    // Prevent body scrolling when menu is open on mobile
    if (navMenu.classList.contains('active')) {
      document.body.style.overflow = 'hidden';
      header.classList.add('menu-open');
    } else {
      document.body.style.overflow = '';
      header.classList.remove('menu-open');
    }
  };
  
  menuToggle.addEventListener('click', toggleMenu);
  
  // Close menu when clicking on a nav link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu.classList.contains('active')) {
        toggleMenu();
      }
    });
  });
  
  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (navMenu.classList.contains('active') && 
        !navMenu.contains(e.target) && 
        !menuToggle.contains(e.target)) {
      toggleMenu();
    }
  });

  // ==========================================
  // 3. HERO SLIDER / SLIDESHOW
  // ==========================================
  const slides = document.querySelectorAll('.hero-slide');
  let currentSlideIndex = 0;
  const slideIntervalTime = 6000; // 6 seconds for high-end luxury transition speed
  
  const nextSlide = () => {
    // Remove active class from current slide
    slides[currentSlideIndex].classList.remove('active');
    
    // Move to next slide
    currentSlideIndex = (currentSlideIndex + 1) % slides.length;
    
    // Add active class to new slide
    slides[currentSlideIndex].classList.add('active');
  };
  
  if (slides.length > 1) {
    setInterval(nextSlide, slideIntervalTime);
  }

  // ==========================================
  // 4. SCROLL REVEAL ANIMATIONS (Intersection Observer)
  // ==========================================
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  
  const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Once the animation is triggered, we can stop observing it
        observer.unobserve(entry.target);
      }
    });
  };
  
  const revealOptions = {
    root: null, // viewport
    rootMargin: '0px',
    threshold: 0.15 // trigger when 15% of the element is visible
  };
  
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(revealCallback, revealOptions);
    revealElements.forEach(element => {
      observer.observe(element);
    });
  } else {
    // Fallback if IntersectionObserver is not supported: show all immediately
    revealElements.forEach(element => {
      element.classList.add('active');
    });
  }

  // ==========================================
  // 5. INTERACTIVE BRIEFING FORM
  // ==========================================
  const briefingForm = document.getElementById('briefing-form');
  const formStatus = document.getElementById('form-status-msg');
  const submitBtn = document.getElementById('form-submit-btn');
  
  if (briefingForm) {
    briefingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Get field values
      const name = document.getElementById('form-name').value.trim();
      const phone = document.getElementById('form-phone').value.trim();
      const email = document.getElementById('form-email').value.trim();
      const projectTypeSelect = document.getElementById('form-type');
      const projectType = projectTypeSelect.options[projectTypeSelect.selectedIndex].text;
      
      // Update UI to submitting state
      submitBtn.disabled = true;
      submitBtn.textContent = 'Enviando Briefing...';
      formStatus.style.display = 'none';
      formStatus.className = 'form-status';
      
      // Simulate API request with luxury delay (1.5 seconds)
      setTimeout(() => {
        try {
          // Validation check (basic fallback)
          if (!name || !phone || !email || !projectTypeSelect.value) {
            throw new Error('Por favor, preencha todos os campos obrigatórios.');
          }
          
          // Form success response
          formStatus.classList.add('success');
          formStatus.innerHTML = `
            <strong>Briefing Enviado com Sucesso!</strong><br>
            Obrigado, <strong>${name}</strong>. Recebemos suas preferências para o projeto <em>"${projectType}"</em>.<br>
            Rafael Rocha e nossa equipe entrarão em contato em até 48 horas pelo WhatsApp <strong>${phone}</strong> ou pelo e-mail <strong>${email}</strong> para agendar sua reunião de alinhamento.
          `;
          
          // Clear form fields
          briefingForm.reset();
          
        } catch (error) {
          formStatus.classList.add('error');
          formStatus.textContent = error.message || 'Ocorreu um erro ao enviar o formulário. Por favor, tente novamente.';
        } finally {
          // Restore button state
          submitBtn.disabled = false;
          submitBtn.textContent = 'Enviar Briefing';
          // Smooth scroll to the status message so the user sees it
          formStatus.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }, 1500);
    });
  }
});
