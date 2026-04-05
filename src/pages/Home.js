import { useEffect, useContext } from "react";
import MovieContext from "../context/MovieContext";
import MovieCard from "../components/MovieCard";
import "./Home.css";

const Home = () => {
  const { movies, loading, error, getPopularMovies } = useContext(MovieContext);

  useEffect(() => {
    getPopularMovies();
  }, []);

  return (
    <div className="page">
      <div className="page-container">
        <h1 className="page-title">🔥 Filmes Populares</h1>
        
        {loading && (
          <div className="loading">
            <div className="spinner"></div>
            <p>Carregando filmes...</p>
          </div>
        )}

        {error && (
          <div className="error">
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && movies.length === 0 && (
          <p className="no-results">Nenhum filme encontrado.</p>
        )}

        {!loading && !error && movies.length > 0 && (
          <ul className="movies-grid">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Home;
