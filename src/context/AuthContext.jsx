import { createContext, useContext, useState, useEffect } from 'react';
import bcrypt from 'bcryptjs';

const AuthContext = createContext(null);

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }

  return context;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem('authUser'));

      if (saved && saved.expiresAt > Date.now()) {
        return saved;
      }

      return null;
    } catch {
      return null;
    }
  });

  const isAuthenticated = user !== null;

  // Register a new demo account
  async function register(username, password) {
    username = username.trim().toLowerCase();

    if (username.length < 3 || password.length < 8) {
      throw new Error('Username or password is too short');
    }

    // Validate username characters
    if (!/^[a-zA-Z0-9_]{3,30}$/.test(username)) {
      throw new Error(
        'Username must contain 3-30 letters, numbers, or underscores'
      );
    }

    // Validate password length
    if (password.length > 64) {
      throw new Error('Password cannot exceed 64 characters');
    }

    const users = JSON.parse(
      localStorage.getItem('registeredUsers') || '[]'
    );

    if (users.some((item) => item.username === username)) {
      throw new Error('Username already exists');
    }

    const passwordHash = await bcrypt.hash(password, 10);

    users.push({
      username,
      passwordHash,
      role: 'regular'
    });

    localStorage.setItem(
      'registeredUsers',
      JSON.stringify(users)
    );
  }

  // Verify demo account creds
  async function login(username, password) {
    username = username.trim().toLowerCase();

    const users = JSON.parse(
      localStorage.getItem('registeredUsers') || '[]'
    );

    const account = users.find(
      (item) => item.username === username
    );

    if (!account || !(await bcrypt.compare(password, account.passwordHash))) {
      throw new Error('Invalid username or password');
    }

    const userData = {
      username: account.username,
      role: 'regular',
      token: `mock_jwt_token_${crypto.randomUUID()}`,
      expiresAt: Date.now() + 60 * 60 * 1000
    };

    sessionStorage.setItem('authUser', JSON.stringify(userData));
    setUser(userData);

    return userData;
  }

  // Clear authentication information
  function logout() {
    setUser(null);
    sessionStorage.removeItem('authUser');
    sessionStorage.removeItem('authToken');
  }

  // Automatically log out when the session expires
  useEffect(() => {
    if (!user) {
      sessionStorage.removeItem('authUser');
      return;
    }

    const remainingTime = user.expiresAt - Date.now();

    const timer = setTimeout(() => {
      logout();
    }, Math.max(0, remainingTime));

    return () => clearTimeout(timer);
  }, [user]);

  function hasRole(role) {
    return user?.role === role;
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        register,
        login,
        logout,
        hasRole
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}