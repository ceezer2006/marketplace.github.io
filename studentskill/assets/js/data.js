/* ============================================================
   StudentSkill Marketplace — App Data & State
   ============================================================ */

const SSM = {

  /* ── Current App State ──────────────────────────────────── */
  state: {
    currentUser: null,
    cart: [],
    filters: { category: [], priceMax: 500, rating: 0, delivery: '' },
    searchQuery: '',
    activeConversation: null,
  },

  /* ── Sample Users ───────────────────────────────────────── */
  users: [
    {
      id: 'u1', role: 'student',
      name: 'Chidi Nwosu', email: 'chidi@example.com', password: 'demo123',
      university: 'University of Lagos', avatar: 'CN',
      bio: 'Final-year Computer Science student specializing in web development and UI/UX design. 3+ years of freelance experience.',
      rating: 4.8, completedOrders: 47, joinedDate: '2023-01-15',
      skills: ['HTML/CSS', 'JavaScript', 'React', 'Figma'],
      portfolio: ['p1', 'p2'],
    },
    {
      id: 'u2', role: 'student',
      name: 'Amaka Obi', email: 'amaka@example.com', password: 'demo123',
      university: 'Obafemi Awolowo University', avatar: 'AO',
      bio: 'Graphic design student with a passion for brand identity and print design. Adobe Creative Suite expert.',
      rating: 4.9, completedOrders: 63, joinedDate: '2022-11-20',
      skills: ['Photoshop', 'Illustrator', 'InDesign', 'Canva'],
    },
    {
      id: 'u3', role: 'student',
      name: 'Emeka Eze', email: 'emeka@example.com', password: 'demo123',
      university: 'University of Nigeria, Nsukka', avatar: 'EE',
      bio: 'Mathematics and Statistics student offering tutoring services for all levels. Patient and detail-oriented teacher.',
      rating: 4.7, completedOrders: 31, joinedDate: '2023-03-10',
      skills: ['Mathematics', 'Statistics', 'Python', 'SPSS'],
    },
    {
      id: 'u4', role: 'student',
      name: 'Fatima Bello', email: 'fatima@example.com', password: 'demo123',
      university: 'Ahmadu Bello University', avatar: 'FB',
      bio: 'Mass Communication student and content writer. SEO-optimized articles, blog posts and academic typing.',
      rating: 4.6, completedOrders: 58, joinedDate: '2022-09-05',
      skills: ['Content Writing', 'SEO', 'Copywriting', 'Research'],
    },
    {
      id: 'u5', role: 'student',
      name: 'Tobi Adeyemi', email: 'tobi@example.com', password: 'demo123',
      university: 'Covenant University', avatar: 'TA',
      bio: 'Film and Media Arts student. Video editing, motion graphics and YouTube content creation.',
      rating: 4.8, completedOrders: 29, joinedDate: '2023-05-18',
      skills: ['Premiere Pro', 'After Effects', 'DaVinci Resolve'],
    },
    {
      id: 'c1', role: 'customer',
      name: 'Ngozi Adaeze', email: 'ngozi@example.com', password: 'demo123',
      university: '', avatar: 'NA',
      bio: 'Small business owner looking for affordable creative services.',
      rating: 0, completedOrders: 0, joinedDate: '2024-01-01',
    },
  ],

  /* ── Sample Services ────────────────────────────────────── */
  services: [
    {
      id: 's1', sellerId: 'u1', category: 'Web Development',
      title: 'Build a responsive website using HTML, CSS and JavaScript',
      description: `I will design and develop a professional, responsive website tailored to your needs. Whether it's a portfolio, landing page, or business site, I deliver clean code and pixel-perfect design.\n\nWhat's included:\n• Fully responsive layout (mobile, tablet, desktop)\n• Modern UI design with animations\n• Contact form integration\n• SEO-friendly structure\n• Up to 5 pages\n\nI have built 40+ websites for clients across Nigeria and internationally. Your satisfaction is guaranteed.`,
      price: 15000, deliveryDays: 5, revisions: 3,
      rating: 4.8, reviews: 24, orders: 47,
      tags: ['website', 'html', 'css', 'javascript', 'responsive'],
      emoji: '💻', active: true,
    },
    {
      id: 's2', sellerId: 'u2', category: 'Graphic Design',
      title: 'Design a professional logo for your brand or business',
      description: `Your logo is the face of your brand. I will create a unique, professional logo that captures your brand identity perfectly.\n\nDeliverables:\n• 3 initial concepts\n• Unlimited revisions until satisfied\n• Final files in PNG, JPG, SVG, PDF\n• Full copyright ownership\n• Source files (AI/PSD)\n\nOver 60 satisfied clients with 5-star reviews. Let's build your brand together.`,
      price: 8000, deliveryDays: 3, revisions: 5,
      rating: 4.9, reviews: 38, orders: 63,
      tags: ['logo', 'branding', 'graphic design', 'identity'],
      emoji: '🎨', active: true,
    },
    {
      id: 's3', sellerId: 'u3', category: 'Tutoring',
      title: 'Mathematics and statistics tutoring for university students',
      description: `Struggling with calculus, statistics, or linear algebra? I will help you understand and master these subjects with personalized tutoring sessions.\n\nSubjects covered:\n• Calculus I & II\n• Linear Algebra\n• Probability & Statistics\n• Numerical Methods\n• Data Analysis with Python/SPSS\n\nSessions are conducted via Zoom/Google Meet. Notes and practice problems included.`,
      price: 5000, deliveryDays: 1, revisions: 0,
      rating: 4.7, reviews: 19, orders: 31,
      tags: ['tutoring', 'mathematics', 'statistics', 'calculus'],
      emoji: '📐', active: true,
    },
    {
      id: 's4', sellerId: 'u4', category: 'Writing',
      title: 'Type and format your academic assignment or project work',
      description: `I will type, format, and proofread your academic assignments, reports, or projects to professional standards.\n\nServices:\n• Typing from handwritten notes\n• APA, MLA, Chicago formatting\n• Table of contents & references\n• Proofreading & grammar check\n• Fast turnaround (within 24hrs)\n\nUp to 20 pages covered per order. Additional pages available as an add-on.`,
      price: 3500, deliveryDays: 2, revisions: 2,
      rating: 4.6, reviews: 41, orders: 58,
      tags: ['typing', 'assignment', 'formatting', 'academic', 'writing'],
      emoji: '📝', active: true,
    },
    {
      id: 's5', sellerId: 'u5', category: 'Video Editing',
      title: 'Edit your YouTube video or social media content professionally',
      description: `I will edit your raw video footage into a polished, engaging content piece ready to publish on YouTube, Instagram, TikTok, or any platform.\n\nIncludes:\n• Color grading & correction\n• Background music (royalty-free)\n• Text overlays & captions\n• Intro/outro animations\n• Up to 10-minute video\n\nFast delivery and professional quality guaranteed.`,
      price: 10000, deliveryDays: 4, revisions: 2,
      rating: 4.8, reviews: 17, orders: 29,
      tags: ['video', 'editing', 'youtube', 'social media', 'content'],
      emoji: '🎬', active: true,
    },
    {
      id: 's6', sellerId: 'u1', category: 'Web Development',
      title: 'Create a full-stack web app with Node.js and MongoDB',
      description: `I will build a complete full-stack web application using Node.js, Express, and MongoDB. Perfect for startups and small businesses needing a custom backend solution.\n\nFeatures:\n• RESTful API design\n• User authentication (JWT)\n• Database design & setup\n• Admin dashboard\n• Deployment to Render/Railway`,
      price: 35000, deliveryDays: 10, revisions: 2,
      rating: 4.9, reviews: 8, orders: 12,
      tags: ['nodejs', 'mongodb', 'fullstack', 'api', 'backend'],
      emoji: '🚀', active: true,
    },
    {
      id: 's7', sellerId: 'u2', category: 'Graphic Design',
      title: 'Design social media graphics pack for your business',
      description: `Get a consistent, professional social media presence with a custom-designed graphics pack for Instagram, Facebook, and Twitter.\n\nIncludes:\n• 10 post templates\n• Story templates\n• Profile & cover photos\n• Canva or PSD editable files\n• Brand color palette`,
      price: 12000, deliveryDays: 4, revisions: 3,
      rating: 4.7, reviews: 22, orders: 34,
      tags: ['social media', 'instagram', 'graphics', 'templates'],
      emoji: '📱', active: true,
    },
    {
      id: 's8', sellerId: 'u4', category: 'Writing',
      title: 'Write SEO-optimized blog posts and articles for your website',
      description: `Drive organic traffic to your website with well-researched, SEO-optimized blog posts and articles written by a professional content writer.\n\nWhat you get:\n• 800-1500 words per article\n• Keyword research & integration\n• Meta description & title tag\n• Plagiarism-free content\n• 1 free revision`,
      price: 6000, deliveryDays: 3, revisions: 1,
      rating: 4.5, reviews: 29, orders: 41,
      tags: ['blog', 'seo', 'content', 'writing', 'articles'],
      emoji: '✍️', active: true,
    },
  ],

  /* ── Sample Orders ──────────────────────────────────────── */
  orders: [
    {
      id: 'o1', serviceId: 's1', buyerId: 'c1', sellerId: 'u1',
      status: 'completed', amount: 15000,
      createdAt: '2024-10-05', deliveredAt: '2024-10-10',
      requirements: 'I need a portfolio website with 4 pages.',
      review: { rating: 5, text: 'Excellent work! Delivered on time and exceeded my expectations.', date: '2024-10-12' },
    },
    {
      id: 'o2', serviceId: 's2', buyerId: 'c1', sellerId: 'u2',
      status: 'in_progress', amount: 8000,
      createdAt: '2024-11-01', deliveredAt: null,
      requirements: 'Logo for my catering business — gold and black theme.',
    },
    {
      id: 'o3', serviceId: 's4', buyerId: 'c1', sellerId: 'u4',
      status: 'pending', amount: 3500,
      createdAt: '2024-11-15', deliveredAt: null,
      requirements: 'Need my 15-page report typed and formatted in APA.',
    },
  ],

  /* ── Sample Messages ────────────────────────────────────── */
  messages: [
    {
      id: 'm1', conversationId: 'conv1',
      senderId: 'c1', receiverId: 'u1',
      text: 'Hello! I saw your web development service. Can you handle an e-commerce site?',
      timestamp: '2024-11-14T10:00:00',
    },
    {
      id: 'm2', conversationId: 'conv1',
      senderId: 'u1', receiverId: 'c1',
      text: 'Hi! Yes, definitely. E-commerce sites are my specialty. What platform are you targeting?',
      timestamp: '2024-11-14T10:15:00',
    },
    {
      id: 'm3', conversationId: 'conv1',
      senderId: 'c1', receiverId: 'u1',
      text: 'I want a custom one. Budget is around ₦25,000. Is that doable?',
      timestamp: '2024-11-14T10:22:00',
    },
    {
      id: 'm4', conversationId: 'conv1',
      senderId: 'u1', receiverId: 'c1',
      text: "That works! I can build you a full e-commerce site with cart and checkout. Let me send you a detailed quote.",
      timestamp: '2024-11-14T10:30:00',
    },
    {
      id: 'm5', conversationId: 'conv2',
      senderId: 'c1', receiverId: 'u2',
      text: 'Hi Amaka! I love your logo portfolio. Do you work with food brands?',
      timestamp: '2024-11-13T14:00:00',
    },
    {
      id: 'm6', conversationId: 'conv2',
      senderId: 'u2', receiverId: 'c1',
      text: 'Absolutely! Food branding is one of my favorites. I can create something warm and appetizing for you.',
      timestamp: '2024-11-13T14:45:00',
    },
  ],

  conversations: [
    { id: 'conv1', participants: ['c1', 'u1'], serviceId: 's1' },
    { id: 'conv2', participants: ['c1', 'u2'], serviceId: 's2' },
  ],

  categories: [
    { name: 'Graphic Design', icon: '🎨', count: 12 },
    { name: 'Web Development', icon: '💻', count: 9 },
    { name: 'Writing', icon: '✍️', count: 15 },
    { name: 'Tutoring', icon: '📚', count: 11 },
    { name: 'Video Editing', icon: '🎬', count: 7 },
    { name: 'Music', icon: '🎵', count: 4 },
    { name: 'Photography', icon: '📸', count: 6 },
    { name: 'Translation', icon: '🌍', count: 3 },
  ],

  /* ── Auth Methods ───────────────────────────────────────── */
  login(email, password) {
    const user = this.users.find(u => u.email === email && u.password === password);
    if (user) {
      this.state.currentUser = user;
      localStorage.setItem('ssm_user', JSON.stringify(user));
      return { success: true, user };
    }
    return { success: false, error: 'Invalid email or password' };
  },

  signup(data) {
    if (this.users.find(u => u.email === data.email)) {
      return { success: false, error: 'Email already registered' };
    }
    const user = {
      id: 'u' + Date.now(),
      role: data.role,
      name: data.name,
      email: data.email,
      password: data.password,
      university: data.university || '',
      avatar: data.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2),
      bio: '',
      rating: 0,
      completedOrders: 0,
      joinedDate: new Date().toISOString().split('T')[0],
      skills: [],
    };
    this.users.push(user);
    this.state.currentUser = user;
    localStorage.setItem('ssm_user', JSON.stringify(user));
    return { success: true, user };
  },

  logout() {
    this.state.currentUser = null;
    localStorage.removeItem('ssm_user');
  },

  restoreSession() {
    const saved = localStorage.getItem('ssm_user');
    if (saved) {
      const savedUser = JSON.parse(saved);
      // Re-sync with live users array
      const live = this.users.find(u => u.id === savedUser.id);
      this.state.currentUser = live || savedUser;
    }
  },

  /* ── Service Methods ────────────────────────────────────── */
  getService(id) { return this.services.find(s => s.id === id); },
  getServicesBySeller(sellerId) { return this.services.filter(s => s.sellerId === sellerId); },
  getUser(id) { return this.users.find(u => u.id === id); },

  createService(data) {
    const svc = {
      id: 's' + Date.now(),
      sellerId: this.state.currentUser.id,
      ...data,
      rating: 0, reviews: 0, orders: 0,
      active: true,
    };
    this.services.push(svc);
    return svc;
  },

  updateService(id, data) {
    const idx = this.services.findIndex(s => s.id === id);
    if (idx > -1) {
      this.services[idx] = { ...this.services[idx], ...data };
      return this.services[idx];
    }
  },

  deleteService(id) {
    this.services = this.services.filter(s => s.id !== id);
  },

  /* ── Order Methods ──────────────────────────────────────── */
  placeOrder(serviceId, requirements) {
    const svc = this.getService(serviceId);
    if (!svc) return null;
    const order = {
      id: 'o' + Date.now(),
      serviceId, requirements,
      buyerId: this.state.currentUser.id,
      sellerId: svc.sellerId,
      status: 'pending',
      amount: svc.price,
      createdAt: new Date().toISOString().split('T')[0],
      deliveredAt: null,
    };
    this.orders.push(order);
    return order;
  },

  updateOrderStatus(orderId, status) {
    const order = this.orders.find(o => o.id === orderId);
    if (order) { order.status = status; }
    return order;
  },

  submitReview(orderId, rating, text) {
    const order = this.orders.find(o => o.id === orderId);
    if (order) {
      order.review = { rating, text, date: new Date().toISOString().split('T')[0] };
      order.status = 'completed';
      // Update service rating
      const svc = this.getService(order.serviceId);
      if (svc) {
        const reviews = this.orders.filter(o => o.serviceId === svc.id && o.review);
        const avg = reviews.reduce((a, b) => a + b.review.rating, 0) / reviews.length;
        svc.rating = Math.round(avg * 10) / 10;
        svc.reviews = reviews.length;
      }
    }
    return order;
  },

  /* ── Message Methods ────────────────────────────────────── */
  sendMessage(conversationId, text) {
    const msg = {
      id: 'm' + Date.now(),
      conversationId,
      senderId: this.state.currentUser.id,
      text,
      timestamp: new Date().toISOString(),
    };
    this.messages.push(msg);
    return msg;
  },

  getConversationMessages(conversationId) {
    return this.messages.filter(m => m.conversationId === conversationId);
  },

  getUserConversations(userId) {
    return this.conversations.filter(c => c.participants.includes(userId));
  },

  /* ── Search ─────────────────────────────────────────────── */
  search(query, filters = {}) {
    let results = [...this.services];
    if (query) {
      const q = query.toLowerCase();
      results = results.filter(s =>
        s.title.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.tags.some(t => t.includes(q))
      );
    }
    if (filters.category && filters.category.length) {
      results = results.filter(s => filters.category.includes(s.category));
    }
    if (filters.priceMax) {
      results = results.filter(s => s.price <= filters.priceMax);
    }
    if (filters.rating) {
      results = results.filter(s => s.rating >= filters.rating);
    }
    if (filters.delivery) {
      results = results.filter(s => s.deliveryDays <= parseInt(filters.delivery));
    }
    return results;
  },

  /* ── Helpers ────────────────────────────────────────────── */
  formatCurrency(amount) {
    return '₦' + Number(amount).toLocaleString('en-NG');
  },

  formatDate(dateStr) {
    return new Date(dateStr).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' });
  },

  renderStars(rating, interactive = false) {
    let html = '';
    for (let i = 1; i <= 5; i++) {
      html += `<span class="star ${i <= rating ? 'filled' : ''}" data-val="${i}">★</span>`;
    }
    return html;
  },

  getStatusBadge(status) {
    const map = {
      pending:   { label: 'Pending',     cls: 'badge-pending' },
      in_progress: { label: 'In Progress', cls: 'badge-progress' },
      delivered: { label: 'Delivered',   cls: 'badge-delivered' },
      completed: { label: 'Completed',   cls: 'badge-completed' },
      cancelled: { label: 'Cancelled',   cls: 'badge-cancelled' },
    };
    const s = map[status] || { label: status, cls: '' };
    return `<span class="badge ${s.cls}">${s.label}</span>`;
  },
};

/* ── Auto-restore session on load ─────────────────────────── */
SSM.restoreSession();
