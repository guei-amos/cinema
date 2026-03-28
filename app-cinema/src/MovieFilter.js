import React, { useState } from "react";

function MovieFilter({ setFilter, addMovie }) {
  const [titleFilter, setTitleFilter] = useState("");
  const [ratingFilter, setRatingFilter] = useState(0);

  const [newMovie, setNewMovie] = useState({
    title: "",
    description: "",
    posterURL: "",
    rating: 0
  });

  const handleAddMovie = () => {
    addMovie(newMovie);
    setNewMovie({ title: "", description: "", posterURL: "", rating: 0 });
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <h3>Filtrer les films</h3>
      <input
        type="text"
        placeholder="Titre"
        value={titleFilter}
        onChange={(e) => {
          setTitleFilter(e.target.value);
          setFilter({ title: e.target.value, rating: ratingFilter });
        }}
      />
      <input
        type="number"
        placeholder="Note min"
        min="0"
        max="5"
        value={ratingFilter}
        onChange={(e) => {
          const r = Number(e.target.value);
          setRatingFilter(r);
          setFilter({ title: titleFilter, rating: r });
        }}
      />

      <h3>Ajouter un nouveau film</h3>
      <input
        type="text"
        placeholder="Titre"
        value={newMovie.title}
        onChange={(e) => setNewMovie({ ...newMovie, title: e.target.value })}
      />
      <input
        type="text"
        placeholder="Description"
        value={newMovie.description}
        onChange={(e) =>
          setNewMovie({ ...newMovie, description: e.target.value })
        }
      />
      <input
        type="text"
        placeholder="URL Affiche"
        value={newMovie.posterURL}
        onChange={(e) =>
          setNewMovie({ ...newMovie, posterURL: e.target.value })
        }
      />
      <input
        type="number"
        placeholder="Note"
        min="0"
        max="5"
        value={newMovie.rating}
        onChange={(e) =>
          setNewMovie({ ...newMovie, rating: Number(e.target.value) })
        }
      />
      <button onClick={handleAddMovie}>Ajouter</button>
    </div>
  );
}

export default MovieFilter;