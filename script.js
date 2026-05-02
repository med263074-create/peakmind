// ===== PROGRESS BAR =====
const progressBar = document.createElement('div');
progressBar.className = 'progress-bar';
document.body.prepend(progressBar);

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight =
    document.documentElement.scrollHeight -
    window.innerHeight;
  const progress = (scrollTop / docHeight) * 100;
  progressBar.style.width = progress + '%';
});

// ===== BACK TO TOP =====
const backToTop = document.createElement('button');
backToTop.className = 'back-to-top';
backToTop.innerHTML = '↑';
document.body.appendChild(backToTop);

window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    backToTop.classList.add('show');
  } else {
    backToTop.classList.remove('show');
  }
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== HAMBURGER MENU =====
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('nav ul');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('open');
  });
}

// ===== SCROLL ANIMATIONS =====
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.1 }
);

document.querySelectorAll(
  '.fade-up, .fade-left, .fade-right'
).forEach((el) => {
  observer.observe(el);
});

// ===== COUNTER ANIMATION =====
function animateCounter(el, target, duration = 2000) {
  let start = 0;
  const increment = target / (duration / 16);
  const timer = setInterval(() => {
    start += increment;
    if (start >= target) {
      el.textContent = target + '+';
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(start) + '+';
    }
  }, 16);
}

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target);
        animateCounter(el, target);
        counterObserver.unobserve(el);
      }
    });
  },
  { threshold: 0.5 }
);

document.querySelectorAll('.counter').forEach((el) => {
  counterObserver.observe(el);
});

// ===== CONTACT FORM =====
const form = document.querySelector('.contact-form');
const formSuccess = document.querySelector('.form-success');

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    form.style.display = 'none';
    if (formSuccess) {
      formSuccess.style.display = 'block';
    }
  });
}

// ===== NEWSLETTER FORM =====
const newsletterForm = document.querySelector(
  '.newsletter-form'
);
const newsletterSuccess = document.querySelector(
  '.newsletter-success'
);

if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    newsletterForm.style.display = 'none';
    if (newsletterSuccess) {
      newsletterSuccess.style.display = 'block';
    }
  });
}

// ===== DARK LIGHT MODE =====
const themeToggle = document.createElement('button');
themeToggle.className = 'theme-toggle';
themeToggle.innerHTML = '☀️';
themeToggle.title = 'Toggle Light/Dark Mode';
document.body.appendChild(themeToggle);

let isDark = true;

themeToggle.addEventListener('click', () => {
  isDark = !isDark;
  document.body.classList.toggle('light-mode');
  themeToggle.innerHTML = isDark ? '☀️' : '🌙';
  localStorage.setItem(
    'theme',
    isDark ? 'dark' : 'light'
  );
});

// Load saved theme
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
  document.body.classList.add('light-mode');
  themeToggle.innerHTML = '🌙';
  isDark = false;
}

// ===== SEARCH FUNCTION =====
const searchToggle = document.querySelector(
  '.search-toggle'
);
const searchBox = document.querySelector('.search-box');
const searchInput = document.querySelector(
  '.search-input'
);
const searchResults = document.querySelector(
  '.search-results'
);

const pages = [
  {
    title: 'Math Mastery',
    desc: 'Learn how to study math effectively',
    url: 'math.html',
    icon: '📐',
  },
  {
    title: 'Student Fitness',
    desc: 'Workouts and fitness for students',
    url: 'fitness.html',
    icon: '🏋️',
  },
  {
    title: 'Discipline & Focus',
    desc: 'Build habits and manage your time',
    url: 'discipline.html',
    icon: '⏰',
  },
  {
    title: 'Physics',
    desc: 'Understand physics concepts easily',
    url: 'physics.html',
    icon: '⚛️',
  },
  {
    title: 'Chemistry',
    desc: 'Master chemistry step by step',
    url: 'chemistry.html',
    icon: '🧪',
  },
  {
    title: 'Biology',
    desc: 'Learn biology the smart way',
    url: 'biology.html',
    icon: '🧬',
  },
  {
    title: 'History',
    desc: 'Understand and remember history',
    url: 'history.html',
    icon: '📜',
  },
  {
    title: 'English',
    desc: 'Improve your English and writing',
    url: 'english.html',
    icon: '📝',
  },
  {
    title: 'About Me',
    desc: 'The story behind PeakMind',
    url: 'about.html',
    icon: '👤',
  },
  {
    title: 'Contact',
    desc: 'Get in touch with me',
    url: 'contact.html',
    icon: '✉️',
  },
];

if (searchToggle) {
  searchToggle.addEventListener('click', () => {
    searchBox.classList.toggle('open');
    if (searchBox.classList.contains('open')) {
      searchInput.focus();
    }
  });
}

if (searchInput) {
  searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase();

    if (query.length < 2) {
      searchResults.innerHTML = '';
      searchResults.style.display = 'none';
      return;
    }

    const filtered = pages.filter(
      (p) =>
        p.title.toLowerCase().includes(query) ||
        p.desc.toLowerCase().includes(query)
    );

    if (filtered.length === 0) {
      searchResults.innerHTML =
        '<p class="no-results">No results found.</p>';
      searchResults.style.display = 'block';
      return;
    }

    searchResults.innerHTML = filtered
      .map(
        (p) => `
      <a href="${p.url}" class="search-result-item">
        <span class="sr-icon">${p.icon}</span>
        <div>
          <strong>${p.title}</strong>
          <p>${p.desc}</p>
        </div>
      </a>
    `
      )
      .join('');

    searchResults.style.display = 'block';
  });

  document.addEventListener('click', (e) => {
    if (!searchBox.contains(e.target) &&
        e.target !== searchToggle) {
      searchBox.classList.remove('open');
      searchResults.style.display = 'none';
    }
  });
}

// ===== ACTIVE NAV LINK =====
const navLinks = document.querySelectorAll(
  'nav ul li a'
);
const currentPage = window.location.pathname
  .split('/')
  .pop();

navLinks.forEach((link) => {
  const linkPage = link.getAttribute('href');
  if (
    linkPage === currentPage ||
    (currentPage === '' && linkPage === 'index.html')
  ) {
    link.style.color = '#f0a500';
  }
});

// ===== READING TIME =====
const article = document.querySelector('.article');
const readingTimeEl = document.querySelector(
  '.reading-time'
);

if (article && readingTimeEl) {
  const text = article.innerText;
  const words = text.split(' ').length;
  const minutes = Math.ceil(words / 200);
  readingTimeEl.textContent =
    `${minutes} min read`;
}

// ===== COPY CODE BUTTON =====
document.querySelectorAll('pre').forEach((pre) => {
  const btn = document.createElement('button');
  btn.className = 'copy-btn';
  btn.textContent = 'Copy';
  pre.style.position = 'relative';
  pre.appendChild(btn);

  btn.addEventListener('click', () => {
    navigator.clipboard.writeText(
      pre.textContent.replace('Copy', '')
    );
    btn.textContent = 'Copied!';
    setTimeout(() => {
      btn.textContent = 'Copy';
    }, 2000);
  });
});
// ===== PARTICLES =====
function createParticles() {
  const container = document.querySelector('.particles');
  if (!container) return;

  for (let i = 0; i < 30; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';

    const size = Math.random() * 4 + 2;
    const left = Math.random() * 100;
    const duration = Math.random() * 15 + 10;
    const delay = Math.random() * 10;

    particle.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${left}%;
      animation-duration: ${duration}s;
      animation-delay: -${delay}s;
      opacity: ${Math.random() * 0.5 + 0.1};
    `;

    container.appendChild(particle);
  }
}

createParticles();

// ===== SUBJECT FILTER =====
const filterBtns = document.querySelectorAll('.filter-btn');
const subjectCards = document.querySelectorAll(
  '.subject-card-new'
);
const categorySections = document.querySelectorAll(
  '.category-section'
);
const searchCountEl = document.querySelector('.search-count');

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    let visibleCount = 0;

    if (filter === 'all') {
      categorySections.forEach((section) => {
        section.style.display = 'block';
      });
      subjectCards.forEach((card) => {
        card.style.display = 'flex';
        visibleCount++;
      });
    } else {
      categorySections.forEach((section) => {
        const cat = section.dataset.category;
        if (cat === filter) {
          section.style.display = 'block';
        } else {
          section.style.display = 'none';
        }
      });

      subjectCards.forEach((card) => {
        if (card.dataset.category === filter) {
          card.style.display = 'flex';
          visibleCount++;
        } else {
          card.style.display = 'none';
        }
      });
    }

    if (searchCountEl) {
      searchCountEl.textContent =
        `Showing ${visibleCount} subjects`;
    }
  });
});

// ===== SUBJECT SEARCH =====
const subjectSearch = document.querySelector(
  '.subjects-search-input'
);

if (subjectSearch) {
  subjectSearch.addEventListener('input', () => {
    const query = subjectSearch.value.toLowerCase();
    let visibleCount = 0;

    subjectCards.forEach((card) => {
      const name = card.querySelector(
        '.card-name'
      )?.textContent.toLowerCase();
      const desc = card.querySelector(
        '.card-desc'
      )?.textContent.toLowerCase();

      if (
        name?.includes(query) ||
        desc?.includes(query)
      ) {
        card.style.display = 'flex';
        visibleCount++;
      } else {
        card.style.display = 'none';
      }
    });

    categorySections.forEach((section) => {
      const visibleInSection =
        section.querySelectorAll(
          '.subject-card-new[style*="flex"]'
        ).length;
      section.style.display =
        visibleInSection > 0 ? 'block' : 'none';
    });

    if (searchCountEl) {
      searchCountEl.textContent =
        `Showing ${visibleCount} subjects`;
    }
  });
}

// ===== VIEW TOGGLE =====
const viewBtns = document.querySelectorAll('.view-btn');
const subjectsGrids = document.querySelectorAll(
  '.subjects-grid'
);

viewBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    viewBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    const view = btn.dataset.view;
    subjectsGrids.forEach((grid) => {
      if (view === 'list') {
        grid.classList.add('list-view');
      } else {
        grid.classList.remove('list-view');
      }
    });
  });
});