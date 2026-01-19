import React from "react";
import { useAllMovies } from "../hooks/useMovies";
import MovieCard from "../components/MovieCard";
import "../styles/Home.css";
function Home() {
  const { data, isLoading } = useAllMovies();
 if (isLoading) return <p className="loading">Loading...</p>;
return (
    <div className="home">
      <h1 className="main-title">Discover Movies</h1>
      <p className="subtitle">Explore our collection of amazing movies</p>
      <div className="grid">
        {data.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default Home;
