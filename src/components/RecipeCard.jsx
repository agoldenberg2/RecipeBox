import PropTypes from 'prop-types';
import { useRecipes } from '../context/RecipeContext';

const recipePropTypes = {
  recipe: PropTypes.shape({
    idMeal: PropTypes.string.isRequired,
    strMeal: PropTypes.string.isRequired,
    strMealThumb: PropTypes.string.isRequired,
    strCategory: PropTypes.string
  }).isRequired
};

function RecipeCard({ recipe }) {
  // Validate recipe props during development
  if (import.meta.env.DEV) {
    PropTypes.checkPropTypes(
      recipePropTypes,
      { recipe },
      'prop',
      'RecipeCard'
    );
  }

  const { favorites, addFavorite, removeFavorite } = useRecipes();

  const isFavorite = favorites.some(
    (item) => item.idMeal === recipe.idMeal
  );

  return (
    <div className="recipe-card">
      <img
        src={recipe.strMealThumb}
        alt={recipe.strMeal}
      />

      <h3>{recipe.strMeal}</h3>
      <p>{recipe.strCategory}</p>

      {isFavorite ? (
        <button onClick={() => removeFavorite(recipe.idMeal)}>
          Remove Favorite
        </button>
      ) : (
        <button onClick={() => addFavorite(recipe)}>
          Save to Favorites ❤️
        </button>
      )}
    </div>
  );
}

export default RecipeCard;