

const SearchBar = ({ query, onSearch }) => {
  return (
    <div className="flex justify-center my-6 px-4">
      <input
        type="text"
        value={query}
        onChange={(e) => onSearch(e.target.value)}
        placeholder="Search movies..."
        className="w-full max-w-xl bg-gray-800 text-white placeholder-gray-400 border border-gray-600 rounded-full px-6 py-3 focus:outline-none focus:border-red-500 transition-colors"
      />
    </div>
  );
};

export default SearchBar;
