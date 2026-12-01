import { useState } from 'react';
import RecipeCard from '../components/RecipeCard';
import { searchRecipes } from '../services/RecipeApi';

function SearchPage() {
  const [search, setSearch] = useState('');
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSearch() {
    if (!search.trim()) return;

    setLoading(true);
    setError('');

    try {
      const results = await searchRecipes(search.trim());
      setRecipes(results);
    } catch (error) {
      setRecipes([]);
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="search-page">
      <h2>Search Recipes</h2>

      <input
        type="text"
        placeholder="Search for a recipe..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button onClick={handleSearch} disabled={loading}>
        Search
      </button>

      {loading && <p>Loading recipes...</p>}
      {error && <p>{error}</p>}

      <div className="recipes-container">
        {recipes.map((recipe) => (
          <RecipeCard
            key={recipe.idMeal}
            recipe={recipe}
          />
        ))}
      </div>
    </div>
  );
}

export default SearchPage;