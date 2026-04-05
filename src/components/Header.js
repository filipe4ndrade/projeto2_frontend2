import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import MovieContext from "../context/MovieContext";
import "./Header.css";

const Header = () => {
  const [query, setQuery] = useState("");
  const { searchMovies } = useContext(MovieContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (query.trim() === "") {
      return;
    }

    // Buscar filmes
    searchMovies(query);
    
    // Navegar para a página de busca
    const searchQuery = query.trim().toLowerCase().replace(/\s+/g, "-");
    navigate(`/search/${searchQuery}`);
    
    // Limpar o campo de busca
    setQuery("");
  };

  const handleHome = () => {
    navigate("/");
  };

  return (
    <header className="header">
      <div className="header-container">
        <h1 className="logo" onClick={handleHome}>
          🎬 Movie Finder
        </h1>
        
        <form className="search-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Buscar filmes..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="search-input"
          />
          <button type="submit" className="search-button">
            🔍 Pesquisar
          </button>
        </form>
      </div>
    </header>
  );
};

export default Header;
