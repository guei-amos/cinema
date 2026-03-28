import React, { useState } from "react";
import MovieList from "./MovieList";
import MovieFilter from "./MovieFilter";

function App() {
  // État des films
  const [movies, setMovies] = useState([
    {
      title: "Inception",
      description: "Un voleur qui vole les rêves",
      posterURL: "https://via.placeholder.com/150",
      rating: 5
    },
    {
      title: "Avengers",
      description: "Les super-héros sauvent le monde",
      posterURL: "https://via.placeholder.com/150",
      rating: 4
    }
  ]);

  // État du filtre
  const [filter, setFilter] = useState({ title: "", rating: 0 });

  // Ajouter un film
  const addMovie = (newMovie) => {
    setMovies([...movies, newMovie]);
  };

  // Filtrer les films
  const filteredMovies = movies.filter(
    (m) =>
      m.title.toLowerCase().includes(filter.title.toLowerCase()) &&
      m.rating >= filter.rating
  );

  return (
    <div>
      <h1>Mes films préférés 🎬</h1>
      <MovieFilter setFilter={setFilter} addMovie={addMovie} />
      <MovieList movies={filteredMovies} />
    </div>
  );
}

export default App;
