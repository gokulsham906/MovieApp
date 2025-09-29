import React, { useEffect, useState } from "react";
import Moviecard from "../Components/Moviecard";
import Genres from "../Components/Genres";

const API_KEY = "d743aea103d2f0fb1cdbff58a20bf414";

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [genreList, setGenreList] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("");
  const [page, setPage] = useState(1);

  // Fetch genres
  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/genre/movie/list?api_key=${API_KEY}&language=en-US`)
      .then((res) => res.json())
      .then((data) => setGenreList(data.genres || []))
      .catch(console.error);
  }, []);

  // Fetch movies for current page
  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&page=${page}`)
      .then((res) => res.json())
      .then((data) => setMovies(data.results || []))
      .catch(console.error);
  }, [page]);

  // Filter movies by search and genre
  const filteredMovies = movies.filter((movie) => {
    const matchesSearch = movie.title.toLowerCase().includes(search.toLowerCase());
    const matchesGenre = selectedGenre
      ? movie.genre_ids.includes(Number(selectedGenre))
      : true;
    return matchesSearch && matchesGenre;
  });

  return (
    <div className="p-4 pt-16">
      <input
        type="text"
        placeholder="Search movies..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="p-2 w-3/4 md:w-1/2 border rounded border-gray-700 bg-gray-900 bg-opacity-60 backdrop-blur-md text-white fixed top-16 left-1/2 transform -translate-x-1/2 z-10"
      />

      <div className="mt-16 flex justify-center">
        <Genres genreList={genreList} setSelectedGenre={setSelectedGenre} />
      </div>

      <div className="movies-container mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
        {filteredMovies.length > 0 ? (
          filteredMovies.map((movie) => <Moviecard key={movie.id} movie={movie} />)
        ) : (
          <p className="text-white col-span-full text-center">No movies found</p>
        )}
      </div>

      <div className="pagination-container flex justify-between mt-5">
        <button
          className="bg-gray-700 text-white px-4 py-2 rounded"
          onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
        >
          Previous
        </button>
        <span className="text-white px-4 py-2">Page {page}</span>
        <button
          className="bg-gray-700 text-white px-4 py-2 rounded"
          onClick={() => setPage((prev) => prev + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Home;
