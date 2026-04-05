import { useEffect, useState } from "react";
import "./MovieModal.css";

const MovieModal = ({ movie, onClose }) => {
  const [movieDetails, setMovieDetails] = useState(movie);

  const {
    title,
    poster_path,
    backdrop_path,
    overview,
    vote_average,
    release_date,
    genres,
    runtime,
  } = movieDetails;

  const imageUrl = backdrop_path
    ? `https://image.tmdb.org/t/p/original${backdrop_path}`
    : poster_path
    ? `https://image.tmdb.org/t/p/original${poster_path}`
    : "https://via.placeholder.com/1280x720?text=Sem+Imagem";

  const formatDate = (date) => {
    if (!date) return "Data não disponível";
    
    const [year, month, day] = date.split("-");
    return `${day}/${month}/${year}`;
  };

  const formatRuntime = (minutes) => {
    if (!minutes) return "";
    
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}min`;
  };

  // Fechar modal ao pressionar ESC
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "auto";
    };
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          ✕
        </button>

        <div className="modal-image-container">
          <img src={imageUrl} alt={title} className="modal-image" />
          <div className="modal-image-gradient"></div>
        </div>

        <div className="modal-info">
          <h2 className="modal-title">{title}</h2>

          <div className="modal-meta">
            {vote_average > 0 && (
              <div className="modal-rating">
                ⭐ {vote_average.toFixed(1)}
              </div>
            )}
            
            {release_date && (
              <div className="modal-date">
                📅 {formatDate(release_date)}
              </div>
            )}

            {runtime > 0 && (
              <div className="modal-runtime">
                ⏱️ {formatRuntime(runtime)}
              </div>
            )}
          </div>

          {genres && genres.length > 0 && (
            <div className="modal-genres">
              {genres.map((genre) => (
                <span key={genre.id} className="genre-tag">
                  {genre.name}
                </span>
              ))}
            </div>
          )}

          {overview ? (
            <p className="modal-overview">{overview}</p>
          ) : (
            <p className="modal-overview modal-no-overview">
              Descrição não disponível.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default MovieModal;
