import { useState } from "react";
import MovieModal from "./MovieModal";
import "./MovieCard.css";

const MovieCard = ({ movie }) => {
  const [showModal, setShowModal] = useState(false);

  const { title, poster_path, vote_average } = movie;
  
  const imageUrl = poster_path
    ? `https://image.tmdb.org/t/p/w500${poster_path}`
    : "https://via.placeholder.com/500x750?text=Sem+Imagem";

  const handleClick = () => {
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  return (
    <>
      <li className="movie-card" onClick={handleClick}>
        <div className="movie-card-image-container">
          <img src={imageUrl} alt={title} className="movie-card-image" />
          
          {vote_average > 0 && (
            <div className="movie-card-rating">
              ⭐ {vote_average.toFixed(1)}
            </div>
          )}
        </div>
        
        <p className="movie-card-title">{title}</p>
      </li>

      {showModal && (
        <MovieModal 
          movie={movie} 
          onClose={handleCloseModal} 
        />
      )}
    </>
  );
};

export default MovieCard;
