/* ============================================================
   StudentSkill Marketplace — UI Components & Utilities
   ============================================================ */

/* ── Toast Notifications ─────────────────────────────────── */
const Toast = {
  container: null,

  init() {
    if (!this.container) {
      this.container = document.createElement('div');
      this.container.className = 'toast-container';
      document.body.appendChild(this.container);
    }
  },

  show(message, type = 'info', duration = 3500) {
    this.init();
    const icons = { success: '✅', error: '❌', info: 'ℹ️' };
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.innerHTML = `<span>${icons[type]}</span><span>${message}</span>`;
    this.container.appendChild(el);
    setTimeout(() => {
      el.style.animation = 'slideInRight 0.3s ease reverse';
      setTimeout(() => el.remove(), 300);
    }, duration);
  },

  success(msg) { this.show(msg, 'success'); },
  error(msg)   { this.show(msg, 'error'); },
  info(msg)    { this.show(msg, 'info'); },
};

/* ── Navbar Component ────────────────────────────────────── */
function renderNavbar(activePage = '') {
  const user = SSM.state.currentUser;
  const isStudent = user && user.role === 'student';

  const navHTML = `
    <nav class="navbar">
      <div class="nav-inner">
        <a href="index.html" class="logo">
          <div class="logo-icon">🎓</div>
          <span>StudentSkill</span>
        </a>

        <div class="nav-search">
          <input type="text" placeholder="Search services…" id="navSearchInput">
          <button onclick="performNavSearch()">🔍 Search</button>
        </div>

        <div class="nav-links">
          <a href="browse.html" class="${activePage === 'browse' ? 'active' : ''} hide-mobile">Browse</a>
          ${user ? `
            <a href="dashboard.html" class="${activePage === 'dashboard' ? 'active' : ''} hide-mobile">Dashboard</a>
            ${isStudent ? `<a href="pages/create-service.html" class="btn btn-outline btn-sm hide-mobile">+ New Service</a>` : ''}
          ` : `
            <a href="login.html" class="${activePage === 'login' ? 'active' : ''} hide-mobile">Log In</a>
            <a href="signup.html" class="btn btn-primary btn-sm">Sign Up</a>
          `}
        </div>

        ${user ? `
          <div class="nav-user">
            <div class="user-avatar" onclick="toggleDropdown()">${user.avatar}</div>
            <div class="dropdown" id="userDropdown">
              <a href="profile.html?id=${user.id}">👤 My Profile</a>
              <a href="dashboard.html">📊 Dashboard</a>
              ${isStudent ? `<a href="pages/create-service.html">➕ Create Service</a>` : ''}
              <a href="pages/messages.html">💬 Messages</a>
              <div class="divider"></div>
              <a href="#" onclick="doLogout(event)">🚪 Logout</a>
            </div>
          </div>
        ` : ''}

        <button class="hamburger" onclick="toggleMobileMenu()">☰</button>
      </div>
    </nav>

    <!-- Mobile Menu -->
    <div id="mobileMenu" style="display:none; background:#fff; border-bottom:1px solid var(--border); padding:1rem 1.5rem;">
      <a href="browse.html" style="display:block; padding:.5rem 0; font-size:.9rem; border-bottom:1px solid var(--border);">Browse Services</a>
      ${user ? `
        <a href="dashboard.html" style="display:block; padding:.5rem 0; font-size:.9rem; border-bottom:1px solid var(--border);">Dashboard</a>
        <a href="pages/messages.html" style="display:block; padding:.5rem 0; font-size:.9rem; border-bottom:1px solid var(--border);">Messages</a>
        ${isStudent ? `<a href="pages/create-service.html" style="display:block; padding:.5rem 0; font-size:.9rem; border-bottom:1px solid var(--border);">+ New Service</a>` : ''}
        <a href="#" onclick="doLogout(event)" style="display:block; padding:.5rem 0; font-size:.9rem; color:var(--danger);">Logout</a>
      ` : `
        <a href="login.html" style="display:block; padding:.5rem 0; font-size:.9rem; border-bottom:1px solid var(--border);">Log In</a>
        <a href="signup.html" style="display:block; padding:.5rem 0; font-size:.9rem;">Sign Up Free</a>
      `}
    </div>
  `;

  const container = document.getElementById('navbar-container');
  if (container) container.innerHTML = navHTML;

  // Set search input value from URL
  const searchInput = document.getElementById('navSearchInput');
  if (searchInput) {
    const urlParams = new URLSearchParams(window.location.search);
    const q = urlParams.get('q') || '';
    searchInput.value = q;
    searchInput.addEventListener('keydown', e => { if (e.key === 'Enter') performNavSearch(); });
  }
}

function performNavSearch() {
  const val = document.getElementById('navSearchInput')?.value?.trim();
  if (val) window.location.href = `browse.html?q=${encodeURIComponent(val)}`;
}

function toggleDropdown() {
  document.getElementById('userDropdown')?.classList.toggle('open');
}

function toggleMobileMenu() {
  const m = document.getElementById('mobileMenu');
  m.style.display = m.style.display === 'none' ? 'block' : 'none';
}

function doLogout(e) {
  e.preventDefault();
  SSM.logout();
  Toast.success('Logged out successfully');
  setTimeout(() => window.location.href = 'index.html', 800);
}

// Close dropdown when clicking outside
document.addEventListener('click', e => {
  const dropdown = document.getElementById('userDropdown');
  if (dropdown && !e.target.closest('.nav-user')) dropdown.classList.remove('open');
});

/* ── Footer Component ────────────────────────────────────── */
function renderFooter() {
  const footerHTML = `
    <footer>
      <div class="footer-grid">
        <div class="footer-brand">
          <div class="logo flex align-center gap-1">
            <div class="logo-icon" style="width:28px;height:28px;font-size:.85rem;">🎓</div>
            <span>StudentSkill</span>
          </div>
          <p>The marketplace connecting talented students with customers who need affordable, quality services. Empowering the next generation.</p>
        </div>
        <div class="footer-col">
          <h5>For Customers</h5>
          <ul>
            <li><a href="browse.html">Browse Services</a></li>
            <li><a href="browse.html?cat=Graphic+Design">Graphic Design</a></li>
            <li><a href="browse.html?cat=Web+Development">Web Development</a></li>
            <li><a href="browse.html?cat=Tutoring">Tutoring</a></li>
            <li><a href="browse.html?cat=Writing">Writing</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h5>For Students</h5>
          <ul>
            <li><a href="signup.html?role=student">Become a Seller</a></li>
            <li><a href="pages/create-service.html">Create a Service</a></li>
            <li><a href="dashboard.html">My Dashboard</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h5>About</h5>
          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">How It Works</a></li>
            <li><a href="#">Trust & Safety</a></li>
            <li><a href="#">Support</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 StudentSkill Marketplace. All rights reserved.</span>
        <div class="flex gap-2">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
        </div>
      </div>
    </footer>
  `;
  const container = document.getElementById('footer-container');
  if (container) container.innerHTML = footerHTML;
}

/* ── Service Card Component ─────────────────────────────── */
function renderServiceCard(service, basePath = '') {
  const seller = SSM.getUser(service.sellerId);
  if (!seller) return '';
  return `
    <div class="card service-card" onclick="window.location.href='${basePath}service.html?id=${service.id}'">
      <div class="card-thumb">${service.emoji}</div>
      <div class="card-body">
        <span class="badge-category">${service.category}</span>
        <div class="seller-info">
          <div class="seller-avatar">${seller.avatar}</div>
          <span class="seller-name">${seller.name}</span>
        </div>
        <h4>${service.title}</h4>
        <div class="card-footer">
          <div class="rating">
            <span class="star">★</span>
            <span>${service.rating || '—'}</span>
            <span style="color:var(--text-muted)">(${service.reviews})</span>
          </div>
          <div class="price">${SSM.formatCurrency(service.price)}</div>
        </div>
      </div>
    </div>
  `;
}

/* ── Modal Helpers ───────────────────────────────────────── */
const Modal = {
  open(id) {
    document.getElementById(id)?.classList.add('open');
    document.body.style.overflow = 'hidden';
  },
  close(id) {
    document.getElementById(id)?.classList.remove('open');
    document.body.style.overflow = '';
  },
};

// Close modal on overlay click
document.addEventListener('click', e => {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('open');
    document.body.style.overflow = '';
  }
});

/* ── Validator Helpers ───────────────────────────────────── */
const Validator = {
  required(val) { return val && val.trim().length > 0; },
  email(val)    { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val); },
  minLen(val, n){ return val && val.trim().length >= n; },
  maxLen(val, n){ return !val || val.trim().length <= n; },
  number(val)   { return !isNaN(val) && val > 0; },

  showError(inputEl, msg) {
    inputEl.classList.add('error');
    const err = inputEl.nextElementSibling;
    if (err && err.classList.contains('form-error')) {
      err.textContent = msg;
      err.classList.add('show');
    }
  },

  clearError(inputEl) {
    inputEl.classList.remove('error');
    const err = inputEl.nextElementSibling;
    if (err && err.classList.contains('form-error')) err.classList.remove('show');
  },

  clearAll(formEl) {
    formEl.querySelectorAll('.form-control').forEach(i => this.clearError(i));
  },
};

/* ── Tabs ────────────────────────────────────────────────── */
function initTabs(container) {
  const tabs = container.querySelectorAll('.tab-btn');
  const panels = container.querySelectorAll('.tab-content');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      const target = container.querySelector(`#${tab.dataset.tab}`);
      if (target) target.classList.add('active');
    });
  });
}

/* ── Star Rating Widget ──────────────────────────────────── */
function initStarRating(container, onChange) {
  const stars = container.querySelectorAll('.star');
  let currentRating = 0;
  stars.forEach(star => {
    star.addEventListener('mouseover', () => {
      const val = parseInt(star.dataset.val);
      stars.forEach((s, i) => s.classList.toggle('filled', i < val));
    });
    star.addEventListener('mouseout', () => {
      stars.forEach((s, i) => s.classList.toggle('filled', i < currentRating));
    });
    star.addEventListener('click', () => {
      currentRating = parseInt(star.dataset.val);
      stars.forEach((s, i) => s.classList.toggle('filled', i < currentRating));
      if (onChange) onChange(currentRating);
    });
  });
}

/* ── Auth Guard ──────────────────────────────────────────── */
function requireAuth(role) {
  if (!SSM.state.currentUser) {
    Toast.error('Please log in to continue');
    setTimeout(() => window.location.href = 'login.html', 1000);
    return false;
  }
  if (role && SSM.state.currentUser.role !== role) {
    Toast.error(`This page is for ${role}s only`);
    setTimeout(() => window.location.href = 'index.html', 1000);
    return false;
  }
  return true;
}

/* ── URL Params Helper ───────────────────────────────────── */
function getParam(key) {
  return new URLSearchParams(window.location.search).get(key);
}
