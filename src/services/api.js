const API_BASE_URL = 'http://localhost:5000/api';

export const api = {
  // Helper for requests
  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const headers = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    try {
      const response = await fetch(url, { ...options, headers });
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP Error ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.warn(`[API Call Failed] ${url}:`, error.message);
      throw error;
    }
  },

  // GET all tasks with filters
  async getTasks(filters = {}) {
    const params = new URLSearchParams();
    if (filters.search) params.append('search', filters.search);
    if (filters.status && filters.status !== 'All') params.append('status', filters.status);
    if (filters.priority && filters.priority !== 'All') params.append('priority', filters.priority);
    if (filters.category && filters.category !== 'All') params.append('category', filters.category);
    if (filters.sortBy) params.append('sortBy', filters.sortBy);

    const queryString = params.toString() ? `?${params.toString()}` : '';
    return this.request(`/tasks${queryString}`);
  },

  // GET dashboard statistics
  async getStats() {
    return this.request('/tasks/stats');
  },

  // POST create task
  async createTask(taskData) {
    return this.request('/tasks', {
      method: 'POST',
      body: JSON.stringify(taskData),
    });
  },

  // PUT update task
  async updateTask(id, taskData) {
    return this.request(`/tasks/${id}`, {
      method: 'PUT',
      body: JSON.stringify(taskData),
    });
  },

  // PATCH update status
  async updateTaskStatus(id, status) {
    return this.request(`/tasks/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
  },

  // DELETE task
  async deleteTask(id) {
    return this.request(`/tasks/${id}`, {
      method: 'DELETE',
      body: JSON.stringify({}),
    });
  },
};
