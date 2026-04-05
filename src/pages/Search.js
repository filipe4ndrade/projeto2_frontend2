import { useContext, useEffect } from "react";
import { useParams } from "react-router-dom";
import MovieContext from "../context/MovieContext";
import MovieCard from "../components/MovieCard";
import "./Search.css";

const Search = () => {
  const { query } = useParams();
  const { movies, loading, error } = useContext(MovieContext);

  // Formatar a query para exibição
  const formattedQuery = query ? query.replace(/-/g, " ") : "";

  return (
    <div className="page">
      <div className="page-container">
        <h1 className="page-title">
          Resultados para: <span className="search-query">"{formattedQuery}"</span>
        </h1>

        {loading && (
          <div className="loading">
            <div className="spinner"></div>
            <p>Buscando filmes...</p>
          </div>
        )}

        {error && (
          <div className="error">
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && movies.length === 0 && (
          <div className="no-results-container">
            <p className="no-results">
              Nenhum filme encontrado para "{formattedQuery}".
            </p>
            <p className="no-results-hint">
              Tente buscar com outros termos ou verifique a ortografia.
            </p>
          </div>
        )}

        {!loading && !error && movies.length > 0 && (
          <>
            <p className="results-count">
              {movies.length} {movies.length === 1 ? "filme encontrado" : "filmes encontrados"}
            </p>
            <ul className="movies-grid">
              {movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
};

export default Search;
