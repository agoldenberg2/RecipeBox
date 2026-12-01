import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Header() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <header>
      <h1>RecipeBox</h1>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/search">Search Recipes</Link>
        <Link to="/favorites">Favorites</Link>
        <Link to="/planner">Meal Planner</Link>

        {isAuthenticated ? (
          <>
            <span>Welcome, {user.username}</span>
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </nav>
    </header>
  );
}

export default Header;