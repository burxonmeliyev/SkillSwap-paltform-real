/* ============================================================================
   SkillSwap Platform - JavaScript with Enhanced Animations
   ========================================================================== */

// Navigation Active Link Highlighting
document.addEventListener('DOMContentLoaded', function() {
  initThemeMode();
  updateActiveNav();
  setupFormValidation();
  setupFilters();
  setupSmoothScroll();
  setupMobileMenu();
  initAuth();
  setupPageTransitions();
  setupScrollAnimations();
  initAdvancedAnimations();
});

// Update active navigation based on current page
function updateActiveNav() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.main-nav a');
  
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

// Dark Mode Toggle Function
function initThemeMode() {
  const themeToggle = document.getElementById('themeToggle');
  const html = document.documentElement;
  
  // Check if user has a saved preference
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    html.classList.toggle('dark-mode', savedTheme === 'dark');
    updateThemeIcon(savedTheme === 'dark');
  } else {
    // Check system preference
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    html.classList.toggle('dark-mode', prefersDark);
    updateThemeIcon(prefersDark);
  }
  
  // Theme toggle button listener
  if (themeToggle) {
    themeToggle.addEventListener('click', function() {
      const isDarkMode = html.classList.toggle('dark-mode');
      localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
      updateThemeIcon(isDarkMode);
    });
  }
}

// Update theme toggle icon
function updateThemeIcon(isDarkMode) {
  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.textContent = isDarkMode ? '☀️' : '🌙';
  }
}

// ------------------------
// Simple client-side auth
// ------------------------
function initAuth() {
  updateNavAuthState();
  setupRegister();
  setupLogin();
  setupLogout();
}

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem('ss_users') || '[]');
  } catch (e) { return []; }
}

function saveUsers(users) {
  localStorage.setItem('ss_users', JSON.stringify(users));
}

function setupRegister() {
  const form = document.getElementById('registerForm');
  if (!form) return;
  form.addEventListener('submit', function(e){
    e.preventDefault();
    const name = document.getElementById('reg-name');
    const email = document.getElementById('reg-email');
    const password = document.getElementById('reg-password');

    if (!name.value.trim() || !email.value.trim() || password.value.length < 6) {
      showSuccess('Please fill all fields correctly');
      return;
    }

    const users = getUsers();
    if (users.some(u => u.email === email.value.trim().toLowerCase())) {
      showSuccess('An account with that email already exists');
      return;
    }

    users.push({ name: name.value.trim(), email: email.value.trim().toLowerCase(), password: password.value });
    saveUsers(users);
    localStorage.setItem('ss_session', JSON.stringify({ email: email.value.trim().toLowerCase() }));
    showSuccess('Registration successful! Redirecting...');
    setTimeout(() => { window.location.href = 'index.html'; }, 1200);
  });
}

function setupLogin() {
  const form = document.getElementById('loginForm');
  if (!form) return;
  form.addEventListener('submit', function(e){
    e.preventDefault();
    const email = document.getElementById('login-email');
    const password = document.getElementById('login-password');
    const users = getUsers();
    const user = users.find(u => u.email === email.value.trim().toLowerCase() && u.password === password.value);
    if (!user) {
      showSuccess('Invalid email or password');
      return;
    }
    localStorage.setItem('ss_session', JSON.stringify({ email: user.email }));
    showSuccess('Login successful! Redirecting...');
    setTimeout(() => { window.location.href = 'index.html'; }, 900);
  });
}

function setupLogout() {
  const logoutButtons = document.querySelectorAll('.ss-logout');
  logoutButtons.forEach(btn => btn.addEventListener('click', function(e){
    e.preventDefault();
    localStorage.removeItem('ss_session');
    showSuccess('Logged out');
    setTimeout(() => { window.location.href = 'index.html'; }, 700);
  }));
}

function getSession() {
  try { return JSON.parse(localStorage.getItem('ss_session') || 'null'); } catch(e){return null}
}

function updateNavAuthState() {
  const session = getSession();
  // Replace auth links in navs with profile/logout when logged in
  document.querySelectorAll('.main-nav').forEach(nav => {
    // remove existing auth links if present
    const loginLink = nav.querySelector('a[href="login.html"]');
    const regLink = nav.querySelector('a[href="register.html"]');
    if (loginLink) loginLink.remove();
    if (regLink) regLink.remove();

    const existingProfile = nav.querySelector('.ss-profile');
    if (existingProfile) existingProfile.remove();

    if (session && session.email) {
      const profile = document.createElement('a');
      profile.href = 'profile.html';
      profile.className = 'ss-profile';
      profile.innerHTML = `👤 Profile`;
      nav.appendChild(profile);

      const logout = document.createElement('a');
      logout.href = '#';
      logout.className = 'ss-logout';
      logout.textContent = 'Logout';
      nav.appendChild(logout);
    } else {
      const login = document.createElement('a');
      login.href = 'login.html';
      login.textContent = 'Login';
      nav.appendChild(login);

      const reg = document.createElement('a');
      reg.href = 'register.html';
      reg.textContent = 'Register';
      nav.appendChild(reg);
    }
  });
  setupLogout();
}

function setupFormValidation() {
  const form = document.querySelector('.skill-form');
  if (!form) return;

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const title = document.getElementById('skill-title');
    const category = document.getElementById('category');
    const level = document.getElementById('level');
    const duration = document.getElementById('duration');
    const description = document.getElementById('description');
    const requirements = document.getElementById('requirements');
    const format = document.querySelector('input[name="format"]:checked');
    
    let isValid = true;
    
    // Validate title
    if (!title.value.trim()) {
      showError(title, 'Please enter a skill title');
      isValid = false;
    } else if (title.value.trim().length < 5) {
      showError(title, 'Title must be at least 5 characters');
      isValid = false;
    } else {
      clearError(title);
    }
    
    // Validate category
    if (!category.value) {
      showError(category, 'Please select a category');
      isValid = false;
    } else {
      clearError(category);
    }
    
    // Validate level
    if (!level.value) {
      showError(level, 'Please select experience level');
      isValid = false;
    } else {
      clearError(level);
    }
    
    // Validate duration
    if (!duration.value) {
      showError(duration, 'Please enter session duration');
      isValid = false;
    } else if (duration.value < 30 || duration.value > 240) {
      showError(duration, 'Duration must be between 30-240 minutes');
      isValid = false;
    } else {
      clearError(duration);
    }
    
    // Validate description
    if (!description.value.trim()) {
      showError(description, 'Please enter a description');
      isValid = false;
    } else if (description.value.trim().length < 50) {
      showError(description, 'Description must be at least 50 characters');
      isValid = false;
    } else {
      clearError(description);
    }
    
    // Validate requirements
    if (!requirements.value.trim()) {
      showError(requirements, 'Please fill in requirements');
      isValid = false;
    } else {
      clearError(requirements);
    }
    
    // Validate format
    if (!format) {
      alert('Please select a teaching format');
      isValid = false;
    }
    
    if (isValid) {
      showSuccess('Skill posted successfully! 🎉');
      form.reset();
      setTimeout(() => {
        window.location.href = 'browse.html';
      }, 1500);
    }
  });
}

// Show error message on form field
function showError(field, message) {
  clearError(field);
  field.classList.add('error');
  const errorMsg = document.createElement('small');
  errorMsg.textContent = message;
  errorMsg.style.color = '#ef4444';
  errorMsg.style.display = 'block';
  field.parentNode.appendChild(errorMsg);
}

// Clear error message
function clearError(field) {
  field.classList.remove('error');
  const existingError = field.parentNode.querySelector('small:last-child');
  if (existingError && existingError.style.color === 'rgb(239, 68, 68)') {
    existingError.remove();
  }
}

// Show success message
function showSuccess(message) {
  const notification = document.createElement('div');
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: #10b981;
    color: white;
    padding: 1rem 1.5rem;
    border-radius: 8px;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
    z-index: 1000;
    animation: slideIn 0.3s ease;
  `;
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => notification.remove(), 300);
  }, 1500);
}

// Setup filters on browse page
function setupFilters() {
  const filterCheckboxes = document.querySelectorAll('.filters input[type="checkbox"]');
  if (filterCheckboxes.length === 0) return;

  filterCheckboxes.forEach(checkbox => {
    checkbox.addEventListener('change', function() {
      filterSkills();
    });
  });
}

// Filter skills based on selected filters
function filterSkills() {
  const selectedFilters = [];
  const checkboxes = document.querySelectorAll('.filters input[type="checkbox"]:checked');
  
  checkboxes.forEach(cb => {
    selectedFilters.push(cb.nextElementSibling.textContent.toLowerCase());
  });

  const skillListings = document.querySelectorAll('.skill-listing');
  let visibleCount = 0;

  skillListings.forEach(listing => {
    const tags = listing.querySelectorAll('.tag');
    let shouldShow = selectedFilters.length === 0;

    if (selectedFilters.length > 0) {
      shouldShow = Array.from(tags).some(tag => {
        const tagText = tag.textContent.toLowerCase();
        return selectedFilters.some(filter => tagText.includes(filter));
      });
    }

    if (shouldShow) {
      listing.style.opacity = '1';
      listing.style.pointerEvents = 'auto';
      listing.style.display = 'grid';
      visibleCount++;
    } else {
      listing.style.opacity = '0.4';
      listing.style.pointerEvents = 'none';
    }
  });

  // Show message if no results
  const noResults = document.querySelector('.no-results');
  if (visibleCount === 0 && !noResults) {
    const message = document.createElement('p');
    message.className = 'no-results';
    message.textContent = 'No skills match your filters. Try adjusting your selection.';
    message.style.cssText = 'text-align: center; padding: 2rem; color: #64748b; grid-column: 1/-1;';
    document.querySelector('.skills-list').appendChild(message);
  } else if (visibleCount > 0 && noResults) {
    noResults.remove();
  }
}

// Smooth scroll to sections
function setupSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

// Mobile menu toggle (for future implementation)
function setupMobileMenu() {
  const header = document.querySelector('.header');
  if (!header) return;

  // Check if we're on mobile
  if (window.innerWidth <= 768) {
    // Mobile menu logic can be added here
  }

  window.addEventListener('resize', () => {
    if (window.innerWidth <= 768) {
      // Handle mobile view
    } else {
      // Handle desktop view
    }
  });
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(400px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }

  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(400px);
      opacity: 0;
    }
  }

  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes fadeInDown {
    from {
      opacity: 0;
      transform: translateY(-30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes scaleIn {
    from {
      opacity: 0;
      transform: scale(0.9);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }

  @keyframes rotate {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }

  .form-group input.error,
  .form-group textarea.error,
  .form-group select.error {
    border-color: #ef4444 !important;
    background-color: #fef2f2;
    animation: shake 0.5s ease;
  }

  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-10px); }
    75% { transform: translateX(10px); }
  }

  .skill-listing {
    transition: all 0.3s ease;
  }

  .hidden-element {
    opacity: 0;
    transform: translateY(20px);
    transition: all 0.6s ease;
  }

  .visible-element {
    opacity: 1;
    transform: translateY(0);
  }
`;
document.head.appendChild(style);

// Utility: Log activity (for analytics/tracking)
function logActivity(event, data) {
  console.log(`[${new Date().toLocaleTimeString()}] ${event}:`, data);
}

// Track CTA button clicks
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', function() {
    logActivity('Button Click', {
      text: this.textContent,
      href: this.href || 'N/A'
    });
  });
});

// Scroll to top button (optional enhancement)
function createScrollToTopButton() {
  const button = document.createElement('button');
  button.textContent = '↑';
  button.id = 'scrollToTop';
  button.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    background: #2563eb;
    color: white;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    font-size: 1.5rem;
    display: none;
    z-index: 999;
    transition: all 0.3s ease;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  `;

  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
      button.style.display = 'flex';
      button.style.alignItems = 'center';
      button.style.justifyContent = 'center';
    } else {
      button.style.display = 'none';
    }
  });

  button.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  button.addEventListener('mouseover', () => {
    button.style.transform = 'scale(1.1)';
  });

  button.addEventListener('mouseout', () => {
    button.style.transform = 'scale(1)';
  });

  document.body.appendChild(button);
}

// Initialize scroll to top button
createScrollToTopButton();

// Advanced Animations Setup
function initAdvancedAnimations() {
  // Animate page on load
  animatePageLoad();
  
  // Setup parallax scrolling
  setupParallaxEffect();
  
  // Add hover effects to elements
  setupHoverEffects();
  
  // Initialize typing animation
  initTypingAnimation();
}

// Animate page load
function animatePageLoad() {
  const header = document.querySelector('.header');
  const main = document.querySelector('main');
  const footer = document.querySelector('.footer');
  
  if (header) {
    header.style.animation = 'fadeInDown 0.8s ease';
  }
  
  if (main) {
    main.style.animation = 'fadeInUp 0.8s ease 0.2s both';
  }
  
  if (footer) {
    footer.style.animation = 'fadeInUp 0.8s ease 0.4s both';
  }
}

// Parallax scrolling effect
function setupParallaxEffect() {
  const heroSection = document.querySelector('.hero');
  const ctaSection = document.querySelector('.cta-section');
  
  if (heroSection || ctaSection) {
    window.addEventListener('scroll', function() {
      const scrollPosition = window.scrollY;
      
      if (heroSection) {
        heroSection.style.backgroundPosition = '0 ' + (scrollPosition * 0.5) + 'px';
      }
      
      if (ctaSection) {
        ctaSection.style.backgroundPosition = '0 ' + (scrollPosition * 0.3) + 'px';
      }
    });
  }
}

// Setup hover effects
function setupHoverEffects() {
  const cards = document.querySelectorAll('.skill-card, .testimonial, .faq-item');
  
  cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = this.style.transform + ' perspective(1000px) rotateY(2deg)';
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.transform = '';
    });
  });
}

// Page transitions
function setupPageTransitions() {
  const links = document.querySelectorAll('a[href^=""]');
  
  links.forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      
      // Ignore external links and anchors
      if (href.startsWith('http') || href.startsWith('#') || href.startsWith('javascript')) {
        return;
      }
      
      e.preventDefault();
      
      // Fade out animation
      const main = document.querySelector('main');
      if (main) {
        main.style.animation = 'fadeOut 0.5s ease';
        setTimeout(() => {
          window.location.href = href;
        }, 300);
      }
    });
  });
}

// Scroll animations
function setupScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Add staggered animation delay
        setTimeout(() => {
          entry.target.classList.add('visible-element');
          entry.target.classList.remove('hidden-element');
        }, index * 100);
      }
    });
  }, observerOptions);
  
  // Observe all elements with animation classes
  document.querySelectorAll('.skill-card, .testimonial, .step, .faq-item, .skill-listing').forEach(el => {
    el.classList.add('hidden-element');
    observer.observe(el);
  });
}

// Initialize typing animation
function initTypingAnimation() {
  const heroHeading = document.querySelector('.hero h2');
  
  if (heroHeading) {
    const originalText = heroHeading.textContent;
    heroHeading.textContent = '';
    
    // Create a span with the text for typing animation
    const typingSpan = document.createElement('span');
    typingSpan.className = 'typing-animation';
    typingSpan.textContent = originalText;
    heroHeading.appendChild(typingSpan);
    
    // Optional: Reset typing animation every 5.5 seconds for continuous effect
    setInterval(() => {
      typingSpan.style.animation = 'none';
      setTimeout(() => {
        typingSpan.style.animation = 'typing 4s steps(50, end) infinite, blink 0.8s infinite';
      }, 10);
    }, 5500);
  }
}