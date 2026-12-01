const BASE_URL = import.meta.env.VITE_MEALDB_API_URL;

// Search for recipes
export async function searchRecipes(search) {
  const response = await fetch(
    `${BASE_URL}/search.php?s=${encodeURIComponent(search)}`
  );

  if (!response.ok) {
    throw new Error('Failed to fetch recipes');
  }

  const data = await response.json();

  return data.meals || [];
}