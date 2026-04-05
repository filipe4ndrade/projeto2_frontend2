import { createContext, useState } from "react";

const MovieContext = createContext();

export const MovieProvider = ({ children }) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const API_KEY = process.env.REACT_APP_TMDB_API_KEY;
  const BASE_URL = "https://api.themoviedb.org/3";

  // Buscar filmes por query
  async function searchMovies(query) {
    setLoading(true);
    setError(null);
    
    try {
      const url = `${BASE_URL}/search/movie?api_key=${API_KEY}&language=pt-BR&query=${query}`;
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error("Erro ao buscar filmes");
      }
      
      const data = await response.json();
      setMovies(data.results || []);
    } catch (error) {
      console.log(error);
      setError("Erro ao buscar filmes. Tente novamente.");
      setMovies([]);
    } finally {
      setLoading(false);
    }
  }

  // Buscar filmes populares
  async function getPopularMovies() {
    setLoading(true);
    setError(null);
    
    try {
      const url = `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=pt-BR&page=1`;
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error("Erro ao buscar filmes populares");
      }
      
      const data = await response.json();
      setMovies(data.results || []);
    } catch (error) {
      console.log(error);
      setError("Erro ao buscar filmes populares.");
      setMovies([]);
    } finally {
      setLoading(false);
    }
  }

  // Buscar detalhes de um filme específico
  async function getMovieDetails(id) {
    try {
      const url = `${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=pt-BR`;
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error("Erro ao buscar detalhes do filme");
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.log(error);
      return null;
    }
  }

  return (
    <MovieContext.Provider 
      value={{ 
        movies, 
        loading, 
        error,
        searchMovies, 
        getPopularMovies,
        getMovieDetails
      }}
    >
      {children}
    </MovieContext.Provider>
  );
};

export default MovieContext;
