import React from "react";
import { useFavorites } from "../hooks/useMovies";
import MovieCard from "../components/MovieCard";
import "../styles/Favourites.css";

function Favourites() {
  const { data, isLoading } = useFavorites();

  if (isLoading) return <p className="loading">Loading...</p>;

  return (
    <div className="fav-page">
      <h2>{data.length} movies in your favorites</h2>

      {data.length === 0 ? (
        <p>No favorites yet. Add some from Home page.</p>
      ) : (
        <div className="grid">
          {data.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Favourites;
