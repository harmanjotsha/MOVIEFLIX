import React from "react";
import { useNavigate } from "react-router-dom";
import { useToggleFavorite } from "../hooks/useMovies";
import "../styles/MovieCard.css";
function MovieCard({ movie }) {
  const navigate = useNavigate();
  const toggleFav = useToggleFavorite();
const handleFav = () => {
    toggleFav.mutate({ id: movie.id, isFavorite: !movie.isFavorite });
  };
return (
    <div className="card">
      <div className="poster" onClick={() => navigate(`/movie/${movie.id}`)}>
        <img src={movie.posterUrl} alt={movie.title} />
      </div>

      <div className="card-info">
        <h3 className="title">{movie.title}</h3>

        <div className="meta">
          <span className="rating">⭐ {movie.rating.toFixed(1)}</span>
          <span className="year">{movie.releaseYear}</span>
        </div>

        <p className="genre">{movie.genre}</p>

        <button
          className={`fav-btn ${movie.isFavorite ? "active" : ""}`}
          onClick={handleFav}
        >
          {movie.isFavorite ? "Remove from Favorites" : "Add to Favorites"}
        </button>
      </div>
    </div>
  );
}

export default MovieCard;
