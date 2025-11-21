/* ============================================================================
   SkillSwap Admin Panel - JavaScript
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function() {
  initAdmin();
});

// API base and helpers
const API_BASE = 'http://localhost:4000/api';
function getToken() {
  return localStorage.getItem('token');
}
function getAuthHeaders() {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

function initAdmin() {
  // Check admin authentication
  if (!checkAdminAuth()) {
    window.location.href = 'admin-login.html';
    return;
  }

  // Load admin name
  loadAdminInfo();

  // Setup navigation
  setupAdminNav();

  // Setup modals
  setupModals();

  // Setup buttons
  setupButtons();

  // Load data
  loadDashboardData();

  // Setup search and filters
  setupSearchAndFilters();
}

// Check if user is authenticated as admin
function checkAdminAuth() {
  const adminSession = localStorage.getItem('admin_session');
  return adminSession && JSON.parse(adminSession).authenticated;
}

// Load admin info
function loadAdminInfo() {
  const adminSession = localStorage.getItem('admin_session');
  if (adminSession) {
    const admin = JSON.parse(adminSession);
    document.getElementById('adminName').textContent = admin.name || 'Administrator';
  }
}

// Setup admin navigation
function setupAdminNav() {
  const navItems = document.querySelectorAll('.nav-item');
  
  navItems.forEach(item => {
    item.addEventListener('click', function(e) {
      e.preventDefault();
      
      const section = this.getAttribute('data-section');
      if (!section) return;

      // Remove active class from all items
      navItems.forEach(i => i.classList.remove('active'));
      
      // Add active class to clicked item
      this.classList.add('active');

      // Hide all sections
      document.querySelectorAll('.admin-section').forEach(sec => {
        sec.classList.remove('active');
      });

      // Show selected section
      const sectionEl = document.getElementById(section + '-section');
      if (sectionEl) {
        sectionEl.classList.add('active');
        document.getElementById('pageTitle').textContent = 
          this.querySelector('span:last-child').textContent;
      }

      // Load section specific data
      loadSectionData(section);
    });
  });

  // Setup logout
  document.getElementById('logoutBtn').addEventListener('click', function(e) {
    e.preventDefault();
    localStorage.removeItem('admin_session');
    localStorage.removeItem('token');
    window.location.href = 'index.html';
  });

  // Mobile menu toggle
  const menuToggle = document.getElementById('menuToggle');
  const sidebar = document.querySelector('.admin-sidebar');
  
  if (menuToggle) {
    menuToggle.addEventListener('click', function() {
      sidebar.classList.toggle('active');
    });
  }
}

// Load section specific data
function loadSectionData(section) {
  switch(section) {
    case 'users':
      loadUsers();
      break;
    case 'skills':
      loadSkills();
      break;
    case 'lessons':
      loadLessons();
      break;
    case 'categories':
      loadCategories();
      break;
  }
}

// Load dashboard data
function loadDashboardData() {
  // Get data from localStorage
  const users = JSON.parse(localStorage.getItem('ss_users') || '[]');
  
  // Update stats
  document.getElementById('totalUsers').textContent = users.length;
  document.getElementById('totalSkills').textContent = '24';
  document.getElementById('totalLessons').textContent = '12';
  document.getElementById('totalRevenue').textContent = '$4,560';

  // Load recent users
  const recentUsersList = document.getElementById('recentUsersList');
  recentUsersList.innerHTML = '';

  if (users.length === 0) {
    recentUsersList.innerHTML = '<p class="empty-state">Hali foydalanuvchi yo\'q</p>';
  } else {
    const recent = users.slice(-5).reverse();
    recent.forEach(user => {
      const item = document.createElement('div');
      item.className = 'recent-item';
      item.innerHTML = `
        <div>
          <p class="recent-item-name">${user.name || 'Noma\'lum'}</p>
          <p class="recent-item-date">${user.email}</p>
        </div>
        <span class="status-badge status-active">Faol</span>
      `;
      recentUsersList.appendChild(item);
    });
  }

  // Load recent skills
  const recentSkillsList = document.getElementById('recentSkillsList');
  recentSkillsList.innerHTML = `
    <div class="recent-item">
      <div>
        <p class="recent-item-name">Web Development</p>
        <p class="recent-item-date">By Alex Johnson</p>
      </div>
      <span class="status-badge status-active">Active</span>
    </div>
    <div class="recent-item">
      <div>
        <p class="recent-item-name">UI/UX Design</p>
        <p class="recent-item-date">By Sarah Design</p>
      </div>
      <span class="status-badge status-active">Active</span>
    </div>
    <div class="recent-item">
      <div>
        <p class="recent-item-name">JavaScript Basics</p>
        <p class="recent-item-date">By Mike Code</p>
      </div>
      <span class="status-badge status-active">Active</span>
    </div>
  `;
}

// Load users (from backend)
async function loadUsers() {
  const usersList = document.getElementById('usersList');
  usersList.innerHTML = '';
  try {
    const res = await fetch(`${API_BASE}/users`, { headers: { 'Content-Type': 'application/json', ...getAuthHeaders() } });
    if (!res.ok) {
      usersList.innerHTML = '<tr class="empty-row"><td colspan="7">Foydalanuvchi topilmadi</td></tr>';
      return;
    }
    const users = await res.json();
    if (!users || users.length === 0) {
      usersList.innerHTML = '<tr class="empty-row"><td colspan="7">Foydalanuvchi topilmadi</td></tr>';
      return;
    }

    users.forEach((user, index) => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>#${user.id}</td>
        <td>${user.name || 'N/A'}</td>
        <td>${user.email}</td>
        <td><span class="status-badge status-active">${user.is_admin ? 'Admin' : 'User'}</span></td>
        <td>${new Date(user.created_at).toLocaleDateString()}</td>
        <td><span class="status-badge status-active">Faol</span></td>
        <td>
          <button class="btn btn-small" onclick="editUser(${user.id})">Tahrirlash</button>
          <button class="btn btn-danger btn-small" onclick="deleteUser(${user.id})">Oʻchirish</button>
        </td>
      `;
      usersList.appendChild(row);
    });
  } catch (err) {
    usersList.innerHTML = '<tr class="empty-row"><td colspan="7">Foydalanuvchi topilmadi</td></tr>';
  }
}

// Load skills (from backend)
async function loadSkills() {
  const skillsList = document.getElementById('skillsList');
  skillsList.innerHTML = '';
  try {
    const res = await fetch(`${API_BASE}/skills`, { headers: { 'Content-Type': 'application/json' } });
    if (!res.ok) {
      skillsList.innerHTML = '<p class="empty-state">Hali ko\'nikma qo\'shilmagan</p>';
      return;
    }
    const skills = await res.json();
    if (!skills || skills.length === 0) {
      skillsList.innerHTML = '<p class="empty-state">Hali ko\'nikma qo\'shilmagan</p>';
      return;
    }

    skills.forEach(skill => {
      const item = document.createElement('div');
      item.className = 'skill-item';
      item.innerHTML = `
        <div class="skill-item-icon">${skill.icon || '🔹'}</div>
        <p class="skill-item-name">${skill.title}</p>
        <p class="skill-item-category">${skill.category_name || ''}</p>
        <span class="skill-item-count">${skill.members || 0} a'zo</span>
        <div style="margin-top: 1rem; display: flex; gap: 0.5rem;">
          <button class="btn btn-small" onclick="editSkill(${skill.id})">Tahrirlash</button>
          <button class="btn btn-danger btn-small" onclick="deleteSkill(${skill.id})">Oʻchirish</button>
        </div>
      `;
      skillsList.appendChild(item);
    });
  } catch (err) {
    skillsList.innerHTML = '<p class="empty-state">Hali ko\'nikma qo\'shilmagan</p>';
  }
}

// Load lessons (from backend)
async function loadLessons() {
  const lessonsList = document.getElementById('lessonsList');
  lessonsList.innerHTML = '';
  try {
    const res = await fetch(`${API_BASE}/lessons`, { headers: { 'Content-Type': 'application/json' } });
    if (!res.ok) {
      lessonsList.innerHTML = '<tr class="empty-row"><td colspan="7">Dars topilmadi</td></tr>';
      return;
    }
    const lessons = await res.json();
    if (!lessons || lessons.length === 0) {
      lessonsList.innerHTML = '<tr class="empty-row"><td colspan="7">Dars topilmadi</td></tr>';
      return;
    }

    lessons.forEach(lesson => {
      const row = document.createElement('tr');
      const statusClass = lesson.status === 'Active' ? 'status-active' : 'status-pending';
      const statusText = lesson.status === 'Active' ? 'Faol' : 'Qaralayotir';
      row.innerHTML = `
        <td>${lesson.id}</td>
        <td>${lesson.title}</td>
        <td>${lesson.instructor}</td>
        <td>${lesson.students || 0}</td>
        <td><span class="status-badge ${statusClass}">${statusText}</span></td>
        <td>${new Date(lesson.created_at).toLocaleDateString()}</td>
        <td>
          <button class="btn btn-small" onclick="editLesson(${lesson.id})">Tahrirlash</button>
          <button class="btn btn-danger btn-small" onclick="deleteLesson(${lesson.id})">Oʻchirish</button>
        </td>
      `;
      lessonsList.appendChild(row);
    });
  } catch (err) {
    lessonsList.innerHTML = '<tr class="empty-row"><td colspan="7">Dars topilmadi</td></tr>';
  }
}

// Load categories (from backend)
async function loadCategories() {
  const categoriesList = document.getElementById('categoriesList');
  categoriesList.innerHTML = '';
  try {
    const res = await fetch(`${API_BASE}/categories`, { headers: { 'Content-Type': 'application/json' } });
    if (!res.ok) {
      categoriesList.innerHTML = '<p class="empty-state">Kategoriya topilmadi</p>';
      return;
    }
    const categories = await res.json();
    if (!categories || categories.length === 0) {
      categoriesList.innerHTML = '<p class="empty-state">Kategoriya topilmadi</p>';
      return;
    }

    categories.forEach(category => {
      const item = document.createElement('div');
      item.className = 'category-item';
      item.innerHTML = `
        <div class="category-item-icon">${category.icon || '🔸'}</div>
        <p class="category-item-name">${category.name}</p>
        <p style="color: #94a3b8; font-size: 0.85rem; margin: 0.5rem 0;">${category.skills || 0} ko'nikma</p>
        <div style="margin-top: 1rem; display: flex; gap: 0.5rem;">
          <button class="btn btn-small" onclick="editCategory(${category.id})">Tahrirlash</button>
          <button class="btn btn-danger btn-small" onclick="deleteCategory(${category.id})">Oʻchirish</button>
        </div>
      `;
      categoriesList.appendChild(item);
    });
  } catch (err) {
    categoriesList.innerHTML = '<p class="empty-state">Kategoriya topilmadi</p>';
  }
}

// Setup modals
function setupModals() {
  const modals = document.querySelectorAll('.modal');
  const closeButtons = document.querySelectorAll('.modal-close');

  closeButtons.forEach(btn => {
    btn.addEventListener('click', function() {
      const modal = this.closest('.modal');
      modal.classList.remove('active');
    });
  });

  window.addEventListener('click', function(e) {
    modals.forEach(modal => {
      if (e.target === modal) {
        modal.classList.remove('active');
      }
    });
  });
}

// Setup buttons
function setupButtons() {
  // Add user button
  document.getElementById('addUserBtn').addEventListener('click', function() {
    document.getElementById('userModalTitle').textContent = 'Foydalanuvchi Qo\'shish';
    document.getElementById('userForm').reset();
    document.getElementById('userModal').classList.add('active');
  });

  // Add skill button
  document.getElementById('addSkillBtn').addEventListener('click', function() {
    document.getElementById('skillModalTitle').textContent = 'Ko\'nikma Qo\'shish';
    document.getElementById('skillForm').reset();
    document.getElementById('skillModal').classList.add('active');
  });

  // Close buttons
  document.getElementById('closeUserModal').addEventListener('click', function() {
    document.getElementById('userModal').classList.remove('active');
  });

  document.getElementById('closeSkillModal').addEventListener('click', function() {
    document.getElementById('skillModal').classList.remove('active');
  });

  // Form submissions
  document.getElementById('userForm').addEventListener('submit', function(e) {
    e.preventDefault();
    (async () => {
      const form = document.getElementById('userForm');
      const name = document.getElementById('userName').value;
      const email = document.getElementById('userEmail').value;
      const userId = form.dataset.userId;
      try {
        if (userId) {
          // update user
          const res = await fetch(`${API_BASE}/users/${userId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
            body: JSON.stringify({ name, email })
          });
          if (!res.ok) throw new Error('Update failed');
          alert('Foydalanuvchi muvaffaqiyatli yangilandi!');
        } else {
          // create user via auth/register (set temporary password)
          const password = 'changeme' + Date.now();
          const res = await fetch(`${API_BASE}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password })
          });
          const data = await res.json();
          if (!res.ok) throw new Error(data.message || 'Create failed');
          alert('Foydalanuvchi yaratildi. Iltimos, parolni foydalanuvchiga yetkazing.');
        }
        document.getElementById('userModal').classList.remove('active');
        delete form.dataset.userId;
        loadUsers();
      } catch (err) {
        alert(err.message || 'Xato');
      }
    })();
  });

  document.getElementById('skillForm').addEventListener('submit', function(e) {
    e.preventDefault();
    (async () => {
      const form = document.getElementById('skillForm');
      const title = document.getElementById('skillTitle').value;
      const skillId = form.dataset.skillId;
      try {
        if (skillId) {
          const res = await fetch(`${API_BASE}/skills/${skillId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
            body: JSON.stringify({ title })
          });
          if (!res.ok) throw new Error('Update failed');
          alert('Ko\'nikma muvaffaqiyatli yangilandi!');
        } else {
          const res = await fetch(`${API_BASE}/skills`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
            body: JSON.stringify({ title })
          });
          if (!res.ok) throw new Error('Create failed');
          alert('Ko\'nikma muvaffaqiyatli saqlandi!');
        }
        document.getElementById('skillModal').classList.remove('active');
        delete form.dataset.skillId;
        loadSkills();
      } catch (err) {
        alert(err.message || 'Xato');
      }
    })();
  });
}

// Setup search and filters
function setupSearchAndFilters() {
  const userSearch = document.getElementById('userSearch');
  if (userSearch) {
    userSearch.addEventListener('input', function() {
      const query = this.value.toLowerCase();
      const rows = document.querySelectorAll('#usersList tr');
      
      rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(query) ? '' : 'none';
      });
    });
  }

  const skillSearch = document.getElementById('skillSearch');
  if (skillSearch) {
    skillSearch.addEventListener('input', function() {
      // Search functionality for skills
    });
  }

  const categoryFilter = document.getElementById('categoryFilter');
  if (categoryFilter) {
    categoryFilter.addEventListener('change', function() {
      // Filter functionality for skills
    });
  }
}

// CRUD operations
async function editUser(id) {
  try {
    const res = await fetch(`${API_BASE}/users/${id}`, { headers: { 'Content-Type': 'application/json', ...getAuthHeaders() } });
    if (!res.ok) throw new Error('User not found');
    const user = await res.json();
    document.getElementById('userModalTitle').textContent = 'Foydalanuvchini Tahrirlash';
    document.getElementById('userName').value = user.name || '';
    document.getElementById('userEmail').value = user.email || '';
    document.getElementById('userForm').dataset.userId = user.id;
    document.getElementById('userModal').classList.add('active');
  } catch (err) {
    alert('Foydalanuvchi topilmadi');
  }
}

async function deleteUser(id) {
  if (!confirm('Siz ushbu foydalanuvchini oʻchirishga ishonasizmi?')) return;
  try {
    const res = await fetch(`${API_BASE}/users/${id}`, { method: 'DELETE', headers: { ...getAuthHeaders() } });
    if (!res.ok) throw new Error('Delete failed');
    alert('Foydalanuvchi muvaffaqiyatli oʻchirildi!');
    loadUsers();
  } catch (err) {
    alert(err.message || 'Xato');
  }
}

async function editSkill(id) {
  try {
    // fetch list and find by id (no single skill endpoint)
    const res = await fetch(`${API_BASE}/skills`);
    const skills = await res.json();
    const skill = skills.find(s => s.id === id);
    document.getElementById('skillModalTitle').textContent = 'Ko\'nikmani Tahrirlash';
    document.getElementById('skillTitle').value = skill ? skill.title : '';
    document.getElementById('skillForm').dataset.skillId = id;
    document.getElementById('skillModal').classList.add('active');
  } catch (err) {
    alert('Ko\'nikma topilmadi');
  }
}

async function deleteSkill(id) {
  if (!confirm('Siz ushbu ko\'nikmani oʻchirishga ishonasizmi?')) return;
  try {
    const res = await fetch(`${API_BASE}/skills/${id}`, { method: 'DELETE', headers: { ...getAuthHeaders() } });
    if (!res.ok) throw new Error('Delete failed');
    alert('Ko\'nikma muvaffaqiyatli oʻchirildi!');
    loadSkills();
  } catch (err) {
    alert(err.message || 'Xato');
  }
}

async function editLesson(id) {
  try {
    // no single-lesson endpoint; fetch all and find
    const res = await fetch(`${API_BASE}/lessons`);
    const lessons = await res.json();
    const lesson = lessons.find(l => l.id === id);
    if (!lesson) throw new Error('Dars topilmadi');
    alert('Darsni tahrirlash: ' + id);
  } catch (err) {
    alert(err.message || 'Xato');
  }
}

async function deleteLesson(id) {
  if (!confirm('Siz ushbu darsni oʻchirishga ishonasizmi?')) return;
  try {
    const res = await fetch(`${API_BASE}/lessons/${id}`, { method: 'DELETE', headers: { ...getAuthHeaders() } });
    if (!res.ok) throw new Error('Delete failed');
    alert('Dars muvaffaqiyatli oʻchirildi!');
    loadLessons();
  } catch (err) {
    alert(err.message || 'Xato');
  }
}

async function editCategory(id) {
  try {
    const res = await fetch(`${API_BASE}/categories`, { headers: { 'Content-Type': 'application/json' } });
    const categories = await res.json();
    const cat = categories.find(c => c.id === id);
    alert('Kategoriyani tahrirlash: ' + (cat ? cat.name : id));
  } catch (err) {
    alert('Kategoriya topilmadi');
  }
}

async function deleteCategory(id) {
  if (!confirm('Siz ushbu kategoriyani oʻchirishga ishonasizmi?')) return;
  try {
    const res = await fetch(`${API_BASE}/categories/${id}`, { method: 'DELETE', headers: { ...getAuthHeaders() } });
    if (!res.ok) throw new Error('Delete failed');
    alert('Kategoriya muvaffaqiyatli oʻchirildi!');
    loadCategories();
  } catch (err) {
    alert(err.message || 'Xato');
  }
}
