import React, { useContext, useState } from 'react';
import Moviecard from '../Components/Moviecard';
import Genres from '../Components/Genres';
import { WatchListContext } from '../Context/WatchListContext';

const Watchlist = () => {
  const { watchlist, genreList } = useContext(WatchListContext);
  const [search, setSearch] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('');

  // Filter movies based on search input and selected genre
  const filteredMovies = watchlist.filter((movie) => {
    const matchesSearch = movie.title.toLowerCase().includes(search.toLowerCase());
    const matchesGenre =
      !selectedGenre || (movie.genre_ids && movie.genre_ids.includes(Number(selectedGenre)));
    return matchesSearch && matchesGenre;
  });

  return (
    <div className="p-4 pt-16">
      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search movies ..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="p-2 w-3/4 md:w-1/2 border rounded border-gray-700 bg-gray-900 bg-opacity-60 backdrop-blur-md text-white fixed top-16 left-1/2 transform -translate-x-1/2 z-10"
      />

      {/* Genres Dropdown */}
      <div className="mt-16 flex justify-center">
        <Genres genreList={genreList} setSelectedGenre={setSelectedGenre} />
      </div>

      {/* Watchlist Movies */}
      <div className="movies-container mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
        {filteredMovies.length > 0 ? (
          filteredMovies.map((movie) => <Moviecard key={movie.id} movie={movie} />)
        ) : (
          <p className="text-white col-span-full text-center">
            No movies in your watchlist
          </p>
        )}
      </div>
    </div>
  );
};

export default Watchlist;
