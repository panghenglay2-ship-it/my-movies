import MovieCard from './MovieCard';

const MovieGrid = ({ movies, loading, error, onAddToCart }) => {
  if (loading)
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 px-6">
        {Array(10)
          .fill(0)
          .map((_, i) => (
            <div
              key={i}
              className="bg-gray-800 rounded-xl h-80 animate-pulse"
            />
          ))}
      </div>
    );

  if (error)
    return <p className="text-center text-red-400 mt-10">⚠️ {error}</p>;

  if (movies.length === 0)
    return <p className="text-center text-gray-400 mt-10">No movies found.</p>;
  
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 px-6">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} onAddToCart={onAddToCart} />
      ))}
    </div>
  );
};

export default MovieGrid;
