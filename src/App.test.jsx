import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, beforeEach } from 'vitest';
import App from './App';

describe('Application Routing', () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    window.history.replaceState({}, '', '/');
  });

  it('displays the home page', () => {
    render(<App />);

    expect(
      screen.getByRole('button', { name: /find recipes/i })
    ).toBeInTheDocument();
  });

  it('navigates to the search page', () => {
    render(<App />);

    fireEvent.click(
      screen.getByRole('link', { name: 'Search Recipes' })
    );

    expect(
      screen.getByPlaceholderText('Search for a recipe...')
    ).toBeInTheDocument();
  });

  it('redirects unauthenticated users to login', () => {
    window.history.replaceState({}, '', '/favorites');

    render(<App />);

    expect(
      screen.getByText('Login to RecipeBox')
    ).toBeInTheDocument();
  });

  it('displays the 404 page for an invalid route', () => {
    window.history.replaceState({}, '', '/invalid-page');

    render(<App />);

    expect(screen.getByText(/404/i)).toBeInTheDocument();
  });
});