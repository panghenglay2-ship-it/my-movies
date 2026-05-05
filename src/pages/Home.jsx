import SearchBar from '../components/SearchBar';
import MovieGrid from '../components/MovieGrid';
import CartPage from './CartPage';
import { useState } from 'react';
import { useMovies } from '../hooks/useMovies';
import { useCart } from '../context/CartContext';

const Home = () => {
  const [query, setQuery] = useState('');
  const [cartOpen, setCartOpen] = useState(false);
  const { addItem, totalItems } = useCart();
  const { movies, loading, error } = useMovies(query);
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <nav className="bg-gray-900 px-6 py-4 flex justify-between items-center shadow-md sticky top-0 z-40">
        <h1 className="text-red-500 text-2xl font-bold">🎬 MovieStore</h1>
        <button
          onClick={() => setCartOpen(true)}
          className="relative bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-full transition-colors"
        >
          🛒 Cart
          {totalItems > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
              {totalItems}
            </span>
          )}
        </button>
      </nav>

      <SearchBar query={query} onSearch={setQuery} />
      <h2 className="text-center text-gray-400 text-sm mb-4">
        {query ? `Results for "${query}"` : '🔥 Popular Movies'}
      </h2>

      <MovieGrid
        movies={movies}
        loading={loading}
        error={error}
        onAddToCart={addItem}
      />
      {cartOpen && <CartPage onClose={() => setCartOpen(false)} />}
    </div>
  );
};

export default Home;
