// Magnetic button hover
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * 6; // tilt intensity
    const rotateY = ((x - centerX) / centerX) * -6;
    btn.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = 'rotateX(0) rotateY(0)';
  });
});

// Card tilt
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * 8;
    const rotateY = ((x - centerX) / centerX) * -8;
    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'rotateX(0) rotateY(0)';
  });
});

// Add to cart micro-interaction
document.querySelectorAll('.btn-ghost').forEach(btn => {
  btn.addEventListener('click', () => {
    // Pulse effect
    btn.classList.add('btn-pulse');
    setTimeout(() => btn.classList.remove('btn-pulse'), 600);

    // Toast notification
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = 'Added to cart!';
    document.getElementById('toast-container').appendChild(toast);

    // Auto-remove toast
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(120%)';
      setTimeout(() => toast.remove(), 400);
    }, 2000);
  });
});
// Existing interactions (magnetic buttons, card tilt, toast)...

// Theme toggle
const toggleBtn = document.getElementById('theme-toggle');
toggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('light-theme');
  // Update icon
  if (document.body.classList.contains('light-theme')) {
    toggleBtn.textContent = '☀️';
  } else {
    toggleBtn.textContent = '🌙';
  }
});
// Hamburger menu toggle
const hamburger = document.getElementById('hamburger');
const links = document.querySelector('.links');

hamburger.addEventListener('click', () => {
  links.style.display = links.style.display === 'flex' ? 'none' : 'flex';
});
// Swipe gestures for product cards
document.querySelectorAll('.card').forEach(card => {
  let startX = 0;
  let currentX = 0;
  let isDragging = false;

  card.addEventListener('touchstart', e => {
    startX = e.touches[0].clientX;
    isDragging = true;
    card.classList.add('swiping');
  });

  card.addEventListener('touchmove', e => {
    if (!isDragging) return;
    currentX = e.touches[0].clientX - startX;
    card.style.transform = `translateX(${currentX}px) rotate(${currentX * 0.05}deg)`;
  });

  card.addEventListener('touchend', () => {
    isDragging = false;
    card.classList.remove('swiping');

    if (Math.abs(currentX) > 100) {
      // Swipe threshold reached
      card.classList.add('swiped');
      // Optionally trigger toast
      const toast = document.createElement('div');
      toast.className = 'toast';
      toast.textContent = currentX > 0 ? 'Saved for later!' : 'Skipped!';
      document.getElementById('toast-container').appendChild(toast);
      setTimeout(() => toast.remove(), 2000);
    } else {
      // Reset position
      card.style.transform = '';
    }
    currentX = 0;
  });
});
const stack = document.querySelector('.card-stack');
let cards = stack.querySelectorAll('.card');

cards.forEach(card => {
  let startX = 0;
  let currentX = 0;
  let isDragging = false;

  card.addEventListener('touchstart', e => {
    startX = e.touches[0].clientX;
    isDragging = true;
    card.style.transition = 'none';
  });

  card.addEventListener('touchmove', e => {
    if (!isDragging) return;
    currentX = e.touches[0].clientX - startX;
    card.style.transform = `translateX(${currentX}px) rotate(${currentX * 0.05}deg)`;
  });

  card.addEventListener('touchend', () => {
    isDragging = false;
    card.style.transition = 'transform 0.3s ease';

    if (Math.abs(currentX) > 100) {
      // Swipe away
      card.style.transform = `translateX(${currentX > 0 ? 500 : -500}px) rotate(${currentX * 0.1}deg)`;
      card.style.opacity = '0';

      // After animation, remove card and restack
      setTimeout(() => {
        stack.removeChild(card);
        restack();
      }, 300);
    } else {
      // Reset
      card.style.transform = '';
    }
    currentX = 0;
  });
});

function restack() {
  cards = stack.querySelectorAll('.card');
  cards.forEach((c, i) => {
    c.style.transition = 'transform 0.3s ease';
    if (i === 0) {
      c.style.zIndex = 3;
      c.style.transform = '';
    } else if (i === 1) {
      c.style.zIndex = 2;
      c.style.transform = 'scale(0.96) translateY(12px)';
    } else if (i === 2) {
      c.style.zIndex = 1;
      c.style.transform = 'scale(0.92) translateY(24px)';
    }
  });
}
const slides = document.querySelector('.banner-slides');
const images = slides.querySelectorAll('img');
let index = 0;

function showSlide(i) {
  index = (i + images.length) % images.length;
  slides.style.transform = `translateX(-${index * 100}%)`;
}

document.querySelector('.prev').addEventListener('click', () => showSlide(index - 1));
document.querySelector('.next').addEventListener('click', () => showSlide(index + 1));

// Auto-rotate every 5s
setInterval(() => showSlide(index + 1), 5000);
const searchInput = document.getElementById('search-input');
const suggestions = document.getElementById('suggestions');
const trendingList = document.getElementById('trending-list');

// Mock product data (replace with backend or API)
const products = [
  "Sneakers 2025",
  "Smart Watches",
  "Eco Hoodies",
  "Wireless Earbuds",
  "Titanium Sunglasses",
  "Minimalist Backpacks",
  "Performance Jackets"
];

// Live suggestions
searchInput.addEventListener('input', () => {
  const query = searchInput.value.toLowerCase();
  suggestions.innerHTML = '';
  if (query.length > 0) {
    const matches = products.filter(p => p.toLowerCase().includes(query));
    matches.forEach(match => {
      const li = document.createElement('li');
      li.textContent = match;
      li.addEventListener('click', () => {
        searchInput.value = match;
        suggestions.style.display = 'none';
      });
      suggestions.appendChild(li);
    });
    suggestions.style.display = matches.length ? 'block' : 'none';
  } else {
    suggestions.style.display = 'none';
  }
});

// Trending search click
trendingList.querySelectorAll('li').forEach(item => {
  item.addEventListener('click', () => {
    searchInput.value = item.textContent;
    suggestions.style.display = 'none';
  });
});
const contactVideo = document.getElementById('contact-video');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  // Move video slightly slower than scroll for parallax
  contactVideo.style.transform = `translateY(${scrollY * 0.2}px)`;
});
// Scroll reveal
const reveals = document.querySelectorAll('.reveal');

function revealOnScroll() {
  const windowHeight = window.innerHeight;
  reveals.forEach(el => {
    const elementTop = el.getBoundingClientRect().top;
    if (elementTop < windowHeight - 100) {
      el.classList.add('active');
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll); // trigger on load
