import React, { useEffect, useRef, useState } from "react";
import "./TitleCards.css";
import Details from "../../Pages/Details/Details.jsx";

const TitleCards = ({ category }) => {
  const cardsRef = useRef(null);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  // Scroll horizontal avec la molette
  const handleWheel = (e) => {
    e.preventDefault();
    cardsRef.current.scrollLeft += e.deltaY;
  };

  useEffect(() => {
    const ref = cardsRef.current;
    ref.addEventListener("wheel", handleWheel);
    return () => ref.removeEventListener("wheel", handleWheel);
  }, []);

  // Fetch movies par catégorie
  useEffect(() => {
    setLoading(true);

    fetch(`/api/movies?category=${category}`)
      .then((res) => res.json())
      .then((data) => {
        setMovies(data);
        // console.log("data front", data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [category]);

  return (
    <div className="titleCards" id="popular">
      <h1>{category}</h1>

      <div className="list_popular" ref={cardsRef}>
        {loading && <p>Loading...</p>}

        {!loading &&
          movies.map((movie) => (
            <img
              src={`http://localhost:3000${movie.image_path}`}
              alt={movie.title}
              onClick={() => setSelectedMovie(movie)}
            />
          ))}
      </div>

      {selectedMovie && (
        <Details film={selectedMovie} onClose={() => setSelectedMovie(null)} />
      )}
    </div>
  );
};

export default TitleCards;
