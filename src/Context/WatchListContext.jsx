import React, { createContext, useState, useEffect } from "react";

export const WatchListContext = createContext();

export const WatchListProvider = ({ children }) => {
  const [watchlist, setWatchlist] = useState([]);
  const [genreList, setGenreList] = useState([]);

  const API_KEY = 'd743aea103d2f0fb1cdbff58a20bf414'; // Direct API key

  // Fetch genres from TMDB
  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/genre/movie/list?api_key=${API_KEY}&language=en-US`)
      .then(res => res.json())
      .then(data => setGenreList(data.genres || []))
      .catch(console.error);
  }, []);

  const toggleWatchlist = (movie) => {
    const index = watchlist.findIndex((m) => m.id === movie.id);
    if (index === -1) {
      setWatchlist([...watchlist, movie]);
    } else {
      setWatchlist(watchlist.filter((m) => m.id !== movie.id));
    }
  };

  return (
    <WatchListContext.Provider value={{ watchlist, genreList, toggleWatchlist }}>
      {children}
    </WatchListContext.Provider>
  );
};
