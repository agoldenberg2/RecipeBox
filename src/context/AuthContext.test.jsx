import { renderHook, act } from '@testing-library/react';
import { describe, it, expect, beforeEach } from 'vitest';
import { AuthProvider, useAuth } from './AuthContext';

describe('AuthContext', () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  it('starts with no authenticated user', () => {
    const { result } = renderHook(() => useAuth(), {
      wrapper: AuthProvider
    });

    expect(result.current.isAuthenticated).toBe(false);
  });

  it('registers a new user', async () => {
    const { result } = renderHook(() => useAuth(), {
      wrapper: AuthProvider
    });

    await act(async () => {
      await result.current.register('testuser', 'Password123');
    });

    const users = JSON.parse(
      localStorage.getItem('registeredUsers')
    );

    expect(users[0].username).toBe('testuser');
    expect(users[0].passwordHash).not.toBe('Password123');
  });

  it('allows a registered user to log in', async () => {
    const { result } = renderHook(() => useAuth(), {
      wrapper: AuthProvider
    });

    await act(async () => {
      await result.current.register('testuser', 'Password123');
      await result.current.login('testuser', 'Password123');
    });

    expect(result.current.isAuthenticated).toBe(true);
    expect(result.current.user.username).toBe('testuser');
  });

  it('rejects incorrect login credentials', async () => {
    const { result } = renderHook(() => useAuth(), {
      wrapper: AuthProvider
    });

    await expect(
      result.current.login('unknownuser', 'wrongpassword')
    ).rejects.toThrow('Invalid username or password');
  });

  it('allows a user to log out', async () => {
    const { result } = renderHook(() => useAuth(), {
      wrapper: AuthProvider
    });

    await act(async () => {
      await result.current.register('testuser', 'Password123');
      await result.current.login('testuser', 'Password123');
    });

    act(() => {
      result.current.logout();
    });

    expect(result.current.isAuthenticated).toBe(false);
    expect(sessionStorage.getItem('authUser')).toBeNull();
  });

  it('rejects duplicate usernames', async () => {
    const { result } = renderHook(() => useAuth(), {
      wrapper: AuthProvider
    });

    await act(async () => {
      await result.current.register('testuser', 'Password123');
    });

    await expect(
      result.current.register('testuser', 'Password123')
    ).rejects.toThrow('Username already exists');
  });

  it('rejects invalid username characters', async () => {
    const { result } = renderHook(() => useAuth(), {
      wrapper: AuthProvider
    });

    await expect(
      result.current.register('<script>', 'Password123')
    ).rejects.toThrow(
      'Username must contain 3-30 letters, numbers, or underscores'
    );
  });
});