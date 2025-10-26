import React, { useState } from "react";
import '../styles/movie.css'; 


export default function Movie() {
  const [title, setTitle] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!title.trim()) {
      setError("Please enter a movie title");
      return;
    }

    setLoading(true);
    setError("");
    setMovies([]);

    try {
      const res = await fetch(`/movies?title=${encodeURIComponent(title)}`);
      const data = await res.json();

      if (data.error) {
        setError(data.error);
        setMovies([]);
      } else {
        setMovies(data.movies || []);
        setError("");
      }
    } catch (err) {
      setError("Failed to fetch movies. Please try again later.");
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="moviepg">
      <h1>Similar Movies</h1>
      <p>
        Do you want to find movies that are similar? Then please look no further
        and search ahead.
      </p>

      <div id="container" className="search-container">
        <input
          id="movieTitle"
          placeholder="Enter a movie title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        />
        <button id="button" onClick={handleSearch} disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button>
      </div>

      <div id="results" className="results">
        {error && <p className="error">Error: {error}</p>}

        {!loading && movies.length === 0 && !error && (
          <p>No results yet — try searching for a movie!</p>
        )}

        {movies.length > 0 &&
          movies.map((movie, index) => (
            <div key={index} className="movie">
              <h3 className="title">{movie.Title}</h3>
              {movie.Poster ? (
                <img
                  className="poster"
                  src={`https://image.tmdb.org/t/p/w200${movie.Poster}`}
                  alt={`${movie.Title} poster`}
                />
              ) : (
                <p>No poster available</p>
              )}
              <p className="summary">{movie.Overview}</p>
              <hr />
            </div>
          ))}
      </div>
    </div>
  );
}
