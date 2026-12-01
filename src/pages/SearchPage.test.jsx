import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import SearchPage from './SearchPage';
import { RecipeProvider } from '../context/RecipeContext';
import { searchRecipes } from '../services/RecipeApi';
import { AuthProvider } from '../context/AuthContext';
vi.mock('../services/RecipeApi');

function renderPage() {
  return render(
    <AuthProvider>
      <RecipeProvider>
        <SearchPage />
      </RecipeProvider>
    </AuthProvider>
  );
}

describe('SearchPage', () => {
  beforeEach(() => {
    vi.resetAllMocks();
    localStorage.clear();
  });

  it('displays the search page', () => {
    renderPage();

    expect(screen.getByText('Search Recipes')).toBeInTheDocument();
  });

  it('displays recipes after searching', async () => {
    searchRecipes.mockResolvedValue([
      {
        idMeal: '1',
        strMeal: 'Chicken Soup',
        strMealThumb: 'chicken.jpg',
        strCategory: 'Chicken'
      }
    ]);

    renderPage();

    fireEvent.change(
      screen.getByPlaceholderText('Search for a recipe...'),
      { target: { value: 'chicken' } }
    );

    fireEvent.click(screen.getByText('Search'));

    expect(
      await screen.findByText('Chicken Soup')
    ).toBeInTheDocument();
  });

  it('displays an error when the API fails', async () => {
    searchRecipes.mockRejectedValue(new Error('API error'));

    renderPage();

    fireEvent.change(
      screen.getByPlaceholderText('Search for a recipe...'),
      { target: { value: 'chicken' } }
    );

    fireEvent.click(screen.getByText('Search'));

    expect(
      await screen.findByText('Something went wrong. Please try again.')
    ).toBeInTheDocument();
  });

  it('does not search when the input is empty', () => {
    renderPage();

    fireEvent.click(screen.getByText('Search'));

    expect(searchRecipes).not.toHaveBeenCalled();
  });
});