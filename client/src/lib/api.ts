// API client functions for backend integration

const API_BASE = '/api';

// Helper function to handle API responses
async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Request failed' }));
    throw new Error(error.message || `Request failed with status ${response.status}`);
  }
  return response.json();
}

// Auth API
export const authApi = {
  register: async (data: { name: string; email: string; password: string }) => {
    const response = await fetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
      credentials: 'include',
    });
    return handleResponse(response);
  },

  login: async (data: { email: string; password: string }) => {
    const response = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
      credentials: 'include',
    });
    return handleResponse(response);
  },

  logout: async () => {
    const response = await fetch(`${API_BASE}/auth/logout`, {
      method: 'POST',
      credentials: 'include',
    });
    return handleResponse(response);
  },

  me: async () => {
    const response = await fetch(`${API_BASE}/auth/me`, {
      credentials: 'include',
    });
    return handleResponse(response);
  },
};

// Posts API
export const postsApi = {
  create: async (data: { title: string; content: string; category: string; tags: string[] }) => {
    const response = await fetch(`${API_BASE}/posts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
      credentials: 'include',
    });
    return handleResponse(response);
  },

  getAll: async (filters?: { status?: string; category?: string; authorId?: string }) => {
    const params = new URLSearchParams(filters as any);
    const response = await fetch(`${API_BASE}/posts?${params}`, {
      credentials: 'include',
    });
    return handleResponse(response);
  },

  getOne: async (id: string) => {
    const response = await fetch(`${API_BASE}/posts/${id}`, {
      credentials: 'include',
    });
    return handleResponse(response);
  },

  approve: async (id: string, notes?: string) => {
    const response = await fetch(`${API_BASE}/posts/${id}/approve`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ notes }),
      credentials: 'include',
    });
    return handleResponse(response);
  },

  reject: async (id: string, notes?: string) => {
    const response = await fetch(`${API_BASE}/posts/${id}/reject`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ notes }),
      credentials: 'include',
    });
    return handleResponse(response);
  },

  upvote: async (id: string) => {
    const response = await fetch(`${API_BASE}/posts/${id}/upvote`, {
      method: 'POST',
      credentials: 'include',
    });
    return handleResponse(response);
  },
};

// Comments API
export const commentsApi = {
  create: async (data: { postId: string; content: string }) => {
    const response = await fetch(`${API_BASE}/comments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
      credentials: 'include',
    });
    return handleResponse(response);
  },

  markSolution: async (id: string) => {
    const response = await fetch(`${API_BASE}/comments/${id}/mark-solution`, {
      method: 'PATCH',
      credentials: 'include',
    });
    return handleResponse(response);
  },
};

// Rewards API
export const rewardsApi = {
  getAll: async () => {
    const response = await fetch(`${API_BASE}/rewards`, {
      credentials: 'include',
    });
    return handleResponse(response);
  },

  redeem: async (id: string) => {
    const response = await fetch(`${API_BASE}/rewards/${id}/redeem`, {
      method: 'POST',
      credentials: 'include',
    });
    return handleResponse(response);
  },
};

// Notifications API
export const notificationsApi = {
  getAll: async () => {
    const response = await fetch(`${API_BASE}/notifications`, {
      credentials: 'include',
    });
    return handleResponse(response);
  },

  markRead: async (id: string) => {
    const response = await fetch(`${API_BASE}/notifications/${id}/read`, {
      method: 'PATCH',
      credentials: 'include',
    });
    return handleResponse(response);
  },
};

// Users API
export const usersApi = {
  getProfile: async (id: string) => {
    const response = await fetch(`${API_BASE}/users/${id}`, {
      credentials: 'include',
    });
    return handleResponse(response);
  },

  updateRole: async (id: string, role: string) => {
    const response = await fetch(`${API_BASE}/users/${id}/role`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ role }),
      credentials: 'include',
    });
    return handleResponse(response);
  },
};

// Leaderboards API
export const leaderboardsApi = {
  get: async (period: string) => {
    const response = await fetch(`${API_BASE}/leaderboards/${period}`, {
      credentials: 'include',
    });
    return handleResponse(response);
  },
};

// Merits API
export const meritsApi = {
  getUserHistory: async (userId: string) => {
    const response = await fetch(`${API_BASE}/merits/user/${userId}`, {
      credentials: 'include',
    });
    return handleResponse(response);
  },

  award: async (data: { userId: string; points: number; type?: string; referenceId?: string }) => {
    const response = await fetch(`${API_BASE}/merits/award`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
      credentials: 'include',
    });
    return handleResponse(response);
  },
};
