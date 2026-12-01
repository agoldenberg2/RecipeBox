import { render, screen, fireEvent, within } from '@testing-library/react';
import { describe, it, expect, beforeEach } from 'vitest';
import MealPlannerPage from './MealPlannerPage';
import { RecipeProvider } from '../context/RecipeContext';
import { AuthProvider } from '../context/AuthContext';
const recipe = {
  idMeal: '1',
  strMeal: 'Chicken Soup',
  strMealThumb: 'chicken.jpg',
  strCategory: 'Chicken'
};

function renderPage() {
  return render(
    <AuthProvider>
      <RecipeProvider>
        <MealPlannerPage />
      </RecipeProvider>
    </AuthProvider>
  );
}

describe('MealPlannerPage', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('displays all seven days of the week', () => {
    renderPage();

    const days = [
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
      'Sunday'
    ];

    days.forEach((day) => {
      expect(screen.getByText(day)).toBeInTheDocument();
    });
  });

  it('adds a recipe to the meal planner', () => {
    localStorage.setItem('favorites_guest', JSON.stringify([recipe]));

    renderPage();

    fireEvent.change(screen.getAllByRole('combobox')[0], {
      target: { value: '1' }
    });

    expect(screen.getByText('Remove Meal')).toBeInTheDocument();
  });

  it('removes a planned meal', () => {
    localStorage.setItem(
      'mealPlan_guest',
      JSON.stringify({ Monday: recipe })
    );

    renderPage();

    fireEvent.click(screen.getByText('Remove Meal'));

    expect(screen.queryByText('Remove Meal')).not.toBeInTheDocument();
  });

  it('keeps meals saved after reloading', () => {
    localStorage.setItem('favorites_guest', JSON.stringify([recipe]));

    const { unmount } = renderPage();

    fireEvent.change(screen.getAllByRole('combobox')[0], {
      target: { value: '1' }
    });

    unmount();
    renderPage();

    expect(screen.getByText('Remove Meal')).toBeInTheDocument();
  });

  it('handles an empty favorites list', () => {
    renderPage();

    const dropdown = screen.getAllByRole('combobox')[0];

    expect(within(dropdown).getAllByRole('option')).toHaveLength(1);
    expect(within(dropdown).getByText('Choose a recipe')).toBeInTheDocument();
  });
});