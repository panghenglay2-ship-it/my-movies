import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const IMG_BASE = "https://image.tmdb.org/t/p/w500";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

function MovieDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}`)
      .then((res) => res.json())
      .then((data) => { setMovie(data); setLoading(false); });
  }, [id]);

  if (loading) return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center">
      <div className="w-16 h-16 border-4 border-red-500 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-950 text-white">

      {/* Backdrop */}
      <div
        className="w-full h-72 bg-cover bg-center relative"
        style={{ backgroundImage: `url(https://image.tmdb.org/t/p/w1280${movie.backdrop_path})` }}
      >
        <div className="absolute inset-0 bg-black/60" />
        <button
          onClick={() => navigate(-1)}
          className="absolute top-4 left-4 bg-black/50 hover:bg-black text-white px-4 py-2 rounded-full"
        >
          ← Back
        </button>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-6 py-8 flex gap-6">
        <img
          src={`${IMG_BASE}${movie.poster_path}`}
          alt={movie.title}
          className="w-40 h-60 object-cover rounded-xl shadow-lg -mt-20 relative z-10"
        />
        <div className="flex-1 pt-4">
          <h1 className="text-2xl font-bold">{movie.title}</h1>
          <div className="flex gap-3 mt-2 text-sm text-gray-400">
            <span>⭐ {movie.vote_average?.toFixed(1)}</span>
            <span>📅 {movie.release_date?.slice(0, 4)}</span>
            <span>⏱ {movie.runtime} min</span>
          </div>

          {/* Genres */}
          <div className="flex flex-wrap gap-2 mt-3">
            {movie.genres?.map((g) => (
              <span key={g.id} className="bg-red-600/20 text-red-400 text-xs px-3 py-1 rounded-full">
                {g.name}
              </span>
            ))}
          </div>

          <p className="text-gray-300 text-sm mt-4 leading-relaxed">{movie.overview}</p>

          <button
            onClick={() => addItem(movie)}
            className="mt-6 bg-red-600 hover:bg-red-700 text-white font-bold px-6 py-3 rounded-xl transition-colors"
          >
            🛒 Add to Cart — $9.99
          </button>
        </div>
      </div>

    </div>
  );
}

export default MovieDetail;
