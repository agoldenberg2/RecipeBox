import { render, screen } from '@testing-library/react';
import { describe, it, expect, beforeEach } from 'vitest';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import ProtectedRoute from './ProtectedRoute';

describe('ProtectedRoute', () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  function renderProtectedRoute() {
    return render(
      <AuthProvider>
        <MemoryRouter initialEntries={['/favorites']}>
          <Routes>
            <Route
              path="/favorites"
              element={
                <ProtectedRoute>
                  <h2>My Favorites</h2>
                </ProtectedRoute>
              }
            />

            <Route
              path="/login"
              element={<h2>Login Page</h2>}
            />
          </Routes>
        </MemoryRouter>
      </AuthProvider>
    );
  }

  it('redirects unauthenticated users to login', () => {
    renderProtectedRoute();

    expect(screen.getByText('Login Page')).toBeInTheDocument();
    expect(screen.queryByText('My Favorites')).not.toBeInTheDocument();
  });

  it('allows authenticated users to access protected pages', () => {
    sessionStorage.setItem(
      'authUser',
      JSON.stringify({
        username: 'testuser',
        role: 'regular',
        token: 'mock_jwt_token',
        expiresAt: Date.now() + 3600000
      })
    );

    renderProtectedRoute();

    expect(screen.getByText('My Favorites')).toBeInTheDocument();
  });

  it('redirects users with expired sessions to login', () => {
    sessionStorage.setItem(
      'authUser',
      JSON.stringify({
        username: 'testuser',
        role: 'regular',
        token: 'mock_jwt_token',
        expiresAt: Date.now() - 1000
      })
    );

    renderProtectedRoute();

    expect(screen.getByText('Login Page')).toBeInTheDocument();
  });
});