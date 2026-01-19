import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useMovieDetails, useToggleFavorite } from "../hooks/useMovies";
import "../styles/Details.css";
function Details() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data, isLoading } = useMovieDetails(id);
  const toggleFav = useToggleFavorite();
if (isLoading) return <p className="loading">Loading...</p>;
return (
    <div className="details">
      <img src={data.posterUrl} alt={data.title} />
      <div className="info">
        <h2>{data.title}</h2>
        <p><b>Rating:</b> {data.rating}</p>
        <p><b>Year:</b> {data.releaseYear}</p>
        <p><b>Genre:</b> {data.genre}</p>
        <p><b>Director:</b> {data.director}</p>
        <p>{data.description}</p>

        <button
          className={`fav-btn ${data.isFavorite ? "active" : ""}`}
          onClick={() => toggleFav.mutate({ id: data.id, isFavorite: !data.isFavorite })}
        >
          {data.isFavorite ? "Remove from Favorites" : "Add to Favorites"}
        </button>

        <button className="back-btn" onClick={() => navigate("/")}>
          Back to Home
        </button>
      </div>
    </div>
  );
}

export default Details;
