import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const RecipeContext = createContext();

export function RecipeProvider({ children }) {
  const { user } = useAuth();

  const username = user?.username || 'guest';

  return (
    <UserRecipeProvider key={username} username={username}>
      {children}
    </UserRecipeProvider>
  );
}

function UserRecipeProvider({ children, username }) {
  const favoritesKey = `favorites_${username}`;
  const mealPlanKey = `mealPlan_${username}`;

  // Load favorites for the current user
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem(favoritesKey);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Load meal plans for the current user
  const [mealPlan, setMealPlan] = useState(() => {
    try {
      const saved = localStorage.getItem(mealPlanKey);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Save favorites whenever they change
  useEffect(() => {
    localStorage.setItem(favoritesKey, JSON.stringify(favorites));
  }, [favorites, favoritesKey]);

  // Save meal plans whenever they change
  useEffect(() => {
    localStorage.setItem(mealPlanKey, JSON.stringify(mealPlan));
  }, [mealPlan, mealPlanKey]);

  function addFavorite(recipe) {
    setFavorites((prev) => {
      if (prev.some((item) => item.idMeal === recipe.idMeal)) {
        return prev;
      }

      return [...prev, recipe];
    });
  }

  function removeFavorite(id) {
    setFavorites((prev) =>
      prev.filter((recipe) => recipe.idMeal !== id)
    );
  }

  function addMeal(day, recipe) {
    setMealPlan((prev) => ({
      ...prev,
      [day]: recipe
    }));
  }

  function removeMeal(day) {
    setMealPlan((prev) => {
      const updated = { ...prev };
      delete updated[day];
      return updated;
    });
  }

  return (
    <RecipeContext.Provider
      value={{
        favorites,
        addFavorite,
        removeFavorite,
        mealPlan,
        addMeal,
        removeMeal
      }}
    >
      {children}
    </RecipeContext.Provider>
  );
}

export function useRecipes() {
  return useContext(RecipeContext);
}