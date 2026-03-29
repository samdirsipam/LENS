document.addEventListener('DOMContentLoaded', () => {
  // Sticky Navbar
  const navbar = document.getElementById('navbar');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Intersection Observer for Scroll Animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // observer.unobserve(entry.target); // Uncomment to animate only once
      }
    });
  }, observerOptions);

  const fadeElements = document.querySelectorAll('.fade-in');
  fadeElements.forEach(el => observer.observe(el));

  // Mobile Menu Logic
  const mobileToggle = document.getElementById('mobileToggle');
  const navContainer = document.getElementById('navContainer');
  const dropdowns = document.querySelectorAll('.dropdown');

  if(mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      mobileToggle.classList.toggle('active');
      navContainer.classList.toggle('open');
      document.body.style.overflow = navContainer.classList.contains('open') ? 'hidden' : 'auto';
    });
  }

  // Active Link Highlight
  const currentPath = window.location.pathname.split('/').pop();
  document.querySelectorAll('.nav-item').forEach(item => {
    const itemHref = item.getAttribute('href');
    if (!itemHref) return; // Skip dropdown headers with no target
    
    // Check if the current page matches the link
    if (itemHref === currentPath || (currentPath === '' && itemHref === 'index.html')) {
        item.classList.add('active');
    }
  });

  // Mobile Dropdown Toggle
  dropdowns.forEach(drop => {
    drop.addEventListener('click', (e) => {
      if(window.innerWidth <= 900) {
        drop.classList.toggle('open');
      }
    });
  });
});
