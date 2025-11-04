export const getCurrentUser = () => {
  try {
    const user = localStorage.getItem('codesensei-user');
    return user ? JSON.parse(user) : null;
  } catch {
    return null;
  }
};

export const setCurrentUser = (user) => {
  localStorage.setItem('codesensei-user', JSON.stringify(user));
};

export const clearCurrentUser = () => {
  localStorage.removeItem('codesensei-user');
};

export const getUserProgress = () => {
  try {
    const saved = localStorage.getItem('codesensei-progress');
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (error) {
    console.error('Error loading progress:', error);
  }
  return {
    topics: {},
    totalQuestions: 0,
    streak: 0,
    lastActiveDate: new Date().toISOString().split('T')[0]
  };
};

export const saveUserProgress = (progress) => {
  try {
    localStorage.setItem('codesensei-progress', JSON.stringify(progress));
  } catch (error) {
    console.error('Error saving progress:', error);
  }
};

export const getUsersStore = () => {
  try {
    return JSON.parse(localStorage.getItem('codesensei-users') || '{}');
  } catch {
    return {};
  }
};

export const saveUsersStore = (store) => {
  localStorage.setItem('codesensei-users', JSON.stringify(store));
};

export const hashPassword = async (password) => {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
};

export const getHistoryKey = (emailOrGuest) => {
  return `codesensei-history-${emailOrGuest}`;
};

export const getSearchHistory = (emailOrGuest) => {
  const key = getHistoryKey(emailOrGuest);
  try {
    return JSON.parse(localStorage.getItem(key) || '[]');
  } catch {
    return [];
  }
};

export const addSearchHistory = (emailOrGuest, query) => {
  const key = getHistoryKey(emailOrGuest);
  const history = getSearchHistory(emailOrGuest);
  history.push({ query, time: new Date().toISOString() });
  const recentHistory = history.slice(-50);
  localStorage.setItem(key, JSON.stringify(recentHistory));
};

export const clearSearchHistory = (emailOrGuest) => {
  const key = getHistoryKey(emailOrGuest);
  localStorage.removeItem(key);
};

