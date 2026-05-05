import { useNavigate } from "react-router-dom";

const IMG_BASE = "https://image.tmdb.org/t/p/w500";

function MovieCard({ movie, onAddToCart }) {
  const navigate = useNavigate();

  return (
    <div className="bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300">

      {/* Clickable Poster */}
      <img
        src={`${IMG_BASE}${movie.poster_path}`}
        alt={movie.title}
        onClick={() => navigate(`/movie/${movie.id}`)}
        className="w-full h-72 object-cover cursor-pointer"
      />

      <div className="p-4">
        <h3 className="text-white font-bold text-sm truncate">{movie.title}</h3>
        <p className="text-yellow-400 text-sm mt-1">⭐ {movie.vote_average.toFixed(1)}</p>
        <p className="text-gray-400 text-xs mt-1">{movie.release_date?.slice(0, 4)}</p>

        <button
          onClick={() => onAddToCart(movie)}
          className="mt-3 w-full bg-red-600 hover:bg-red-700 text-white text-sm font-semibold py-2 rounded-lg transition-colors duration-200"
        >
          + Add to Cart
        </button>
      </div>

    </div>
  );
}

export default MovieCard;
