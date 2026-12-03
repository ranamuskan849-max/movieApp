import React from "react";
import { useState } from "react";
import "./App.css";

function App() {
  const [movie, setmovie] = useState("");
  const [movies, setmovies] = useState([]);
  const [error, seterror] = useState("");
  const [loading, setloading] = useState(false);

  async function searchMovie(e) {
    e.preventDefault();

    if (movie.trim() === "") {
      seterror("Please enter a movie name");
      setmovies([]);
      return;
    }

    setloading(true);
    seterror("");
    setmovies([]);

    try {
      const url = `https://www.omdbapi.com/?s=${encodeURIComponent(movie.trim())}&apikey=47e773e6`;

      const res = await fetch(url);
      const data = await res.json();

      if (data.Response === "False") {
        throw new Error("Movie not found");
      }

      setmovies(data.Search);
    } catch (err) {
      seterror(err.message);
    } finally {
      setloading(false);
    }

  }

  return (
    <>
      <h1>Movie Search</h1>

      <form onSubmit={searchMovie}>
        <input
          type="search"
          placeholder="Enter movie name"
          value={movie}
          onChange={(e) => setmovie(e.target.value)}
        />

        <button type="submit">Search</button>
      </form>

      {loading && <p>Loading...</p>}

      {error && <p>{error}</p>}

      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {movies.map((item) => (
          <div key={item.imdbID}>
            <h2>{item.Title}</h2>

            <img
              src={item.Poster !== "N/A" ? item.Poster : ""}
              alt={item.Title}
              width="200px"
            />

            <p>Year: {item.Year}</p>
            <p>Type: {item.Type}</p>
            <a
              href={`https://www.imdb.com/title/${item.imdbID}/`}
              target="_blank"
              rel="noreferrer"
            >
              View on IMDb
            </a>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;