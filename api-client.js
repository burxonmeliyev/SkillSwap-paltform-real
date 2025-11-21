// API Configuration and Client
class SkillSwapAPI {
  constructor(baseURL = 'http://localhost:5000') {
    this.baseURL = baseURL;
    this.token = localStorage.getItem('skillswap_token');
  }

  // Set token
  setToken(token) {
    this.token = token;
    localStorage.setItem('skillswap_token', token);
  }

  // Get headers
  getHeaders() {
    const headers = {
      'Content-Type': 'application/json'
    };
    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }
    return headers;
  }

  // Make request
  async request(method, endpoint, data = null) {
    const options = {
      method,
      headers: this.getHeaders()
    };

    if (data) {
      options.body = JSON.stringify(data);
    }

    try {
      const response = await fetch(`${this.baseURL}${endpoint}`, options);
      const responseData = await response.json();

      if (!response.ok) {
        throw new Error(responseData.message || 'API request failed');
      }

      return responseData;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  // ============================================================================
  // AUTH ENDPOINTS
  // ============================================================================

  async register(name, email, password) {
    const data = await this.request('POST', '/api/auth/register', {
      name,
      email,
      password
    });
    this.setToken(data.token);
    return data;
  }

  async login(email, password) {
    const data = await this.request('POST', '/api/auth/login', {
      email,
      password
    });
    this.setToken(data.token);
    return data;
  }

  logout() {
    localStorage.removeItem('skillswap_token');
    this.token = null;
  }

  // ============================================================================
  // USER ENDPOINTS
  // ============================================================================

  async getUsers() {
    return this.request('GET', '/api/users');
  }

  async getUser(id) {
    return this.request('GET', `/api/users/${id}`);
  }

  async updateUserProfile(id, data) {
    return this.request('PUT', `/api/users/${id}`, data);
  }

  async deleteUser(id) {
    return this.request('DELETE', `/api/users/${id}`);
  }

  // ============================================================================
  // SKILLS ENDPOINTS
  // ============================================================================

  async getSkills(filters = {}) {
    const params = new URLSearchParams(filters);
    return this.request('GET', `/api/skills?${params}`);
  }

  async getSkill(id) {
    return this.request('GET', `/api/skills/${id}`);
  }

  async createSkill(data) {
    return this.request('POST', '/api/skills', data);
  }

  async updateSkill(id, data) {
    return this.request('PUT', `/api/skills/${id}`, data);
  }

  async deleteSkill(id) {
    return this.request('DELETE', `/api/skills/${id}`);
  }

  // ============================================================================
  // LESSONS ENDPOINTS
  // ============================================================================

  async getLessons(skillId) {
    return this.request('GET', `/api/skills/${skillId}/lessons`);
  }

  async createLesson(skillId, data) {
    return this.request('POST', `/api/skills/${skillId}/lessons`, data);
  }

  async updateLesson(id, data) {
    return this.request('PUT', `/api/lessons/${id}`, data);
  }

  async deleteLesson(id) {
    return this.request('DELETE', `/api/lessons/${id}`);
  }

  // ============================================================================
  // ENROLLMENT ENDPOINTS
  // ============================================================================

  async enrollSkill(skillId) {
    return this.request('POST', `/api/enroll/${skillId}`);
  }

  async getEnrollments() {
    return this.request('GET', '/api/enrollments');
  }

  async updateEnrollment(id, data) {
    return this.request('PUT', `/api/enrollments/${id}`, data);
  }

  // ============================================================================
  // REVIEW ENDPOINTS
  // ============================================================================

  async createReview(skillId, data) {
    return this.request('POST', `/api/skills/${skillId}/reviews`, data);
  }

  async getSkillReviews(skillId) {
    return this.request('GET', `/api/skills/${skillId}/reviews`);
  }

  // ============================================================================
  // CATEGORY ENDPOINTS
  // ============================================================================

  async getCategories() {
    return this.request('GET', '/api/categories');
  }

  async createCategory(data) {
    return this.request('POST', '/api/categories', data);
  }

  // ============================================================================
  // STATS ENDPOINTS
  // ============================================================================

  async getStats() {
    return this.request('GET', '/api/stats');
  }
}

// Export for use
if (typeof module !== 'undefined' && module.exports) {
  module.exports = SkillSwapAPI;
}

// Create global instance
const api = new SkillSwapAPI();
