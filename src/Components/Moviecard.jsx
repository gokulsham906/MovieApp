import React, { useContext, useState, useEffect } from 'react';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import { WatchListContext } from '../Context/WatchListContext';

const Moviecard = ({ movie }) => {
  const { watchlist, toggleWatchlist } = useContext(WatchListContext);
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    setLiked(watchlist.some((m) => m.id === movie.id));
  }, [watchlist, movie.id]);

  const posterURL = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : 'https://via.placeholder.com/500x750?text=No+Image';

  const handleToggle = () => {
    toggleWatchlist(movie);
    setLiked(!liked);
  };

  return (
    <div className="bg-gray-800 p-4 rounded-lg shadow-md text-white relative">
      <img src={posterURL} alt={movie.title} className="w-full h-80 object-contain rounded-sm" />
      <h3 className="text-lg font-bold mt-4">{movie.title}</h3>
      <p className="text-sm text-gray-400">{movie.release_date}</p>
      <button onClick={handleToggle} className="absolute top-2 right-2 text-red-500 text-xl">
        {liked ? <FaHeart /> : <FaRegHeart />}
      </button>
    </div>
  );
};

export default Moviecard;
