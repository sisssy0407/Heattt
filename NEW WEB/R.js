// SIMPLE JS FOR CAROUSEL AND VIDEO ONLY

// --- VIDEO MODAL ---

function openVideo(videoId) {
  const modal = document.getElementById('videoModal');
  const iframe = document.getElementById('videoFrame');
  iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
  modal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function closeVideo() {
  const modal = document.getElementById('videoModal');
  const iframe = document.getElementById('videoFrame');
  iframe.src = '';
  modal.style.display = 'none';
  document.body.style.overflow = 'auto';
}

// --- IMPACT CAROUSEL ---

let currentSlide = 0;

function slideImpact(direction) {
  const carousel = document.querySelector('.impact-carousel');
  const cards = document.querySelectorAll('.impact-card');
  const dots = document.querySelectorAll('.dot');
  const totalCards = cards.length;

  if (totalCards === 0) return; // safety check

  if (direction === 'left') {
    currentSlide = (currentSlide - 1 + totalCards) % totalCards;
  } else {
    currentSlide = (currentSlide + 1) % totalCards;
  }

  // Apply transform
  carousel.style.transform = `translateX(-${currentSlide * 100}%)`;
  
  // Update dots
  updateDots();
}

function updateDots() {
  const dots = document.querySelectorAll('.dot');
  dots.forEach((dot, index) => {
    if (index === currentSlide) {
      dot.classList.add('active');
    } else {
      dot.classList.remove('active');
    }
  });
}

// Initialize carousel on page load
function initCarousel() {
  const carousel = document.querySelector('.impact-carousel');
  if (carousel) {
    carousel.style.transform = 'translateX(0)';
    updateDots();
  }
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// Close video modal when clicking outside
const modal = document.getElementById('videoModal');
if (modal) {
  modal.addEventListener('click', function(event) {
    if (event.target === modal) closeVideo();
  });
}

// Initialize carousel when DOM is loaded
document.addEventListener('DOMContentLoaded', initCarousel);


// Navigation Menu Functions
function toggleMenu() {
  const nav = document.getElementById('mainNav');
  nav.classList.toggle('active');
  
  const icon = document.querySelector('.menu-toggle i');
  if (nav.classList.contains('active')) {
    icon.classList.remove('fa-bars');
    icon.classList.add('fa-times');
  } else {
    icon.classList.remove('fa-times');
    icon.classList.add('fa-bars');
  }
}

function closeMenu() {
  const nav = document.getElementById('mainNav');
  const icon = document.querySelector('.menu-toggle i');
  if (nav) nav.classList.remove('active');
  if (icon) {
    icon.classList.remove('fa-times');
    icon.classList.add('fa-bars');
  }
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const headerOffset = 1;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// Change header background on scroll
window.addEventListener('scroll', function() {
  const header = document.querySelector('header');
  if (window.scrollY > 50) {
    header.style.background = 'rgba(27, 94, 32, 0.98)';
  } else {
    header.style.background = 'rgba(46, 125, 50, 0.95)';
  }
});