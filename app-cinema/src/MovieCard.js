import React from "react";

function MovieCard({ movie }) {
  return (
    <div style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
      <img src={movie.posterURL} alt={movie.title} width="150" />
      <h2>{movie.title}</h2>
      <p>{movie.description}</p>
      <p>⭐ {movie.rating}/5</p>
    </div>
  );
}

export default MovieCard;