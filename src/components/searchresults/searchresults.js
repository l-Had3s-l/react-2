import React from 'react';
import { Link } from 'react-router-dom';
import './styles.css';

const msToMinSec = (ms) => {
  if (!ms) return '';
  const m = Math.floor(ms / 60000);
  const s = Math.floor(ms / 1000) % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
};

const SearchResults = ({ tracks, onAddToLibrary }) => (
  <section className="search-results">
    <h2>Resultados</h2>
    {tracks && tracks.length > 0 ? (
      <div className="tracks-grid">
        {tracks.map((t) => (
          <div key={t.idTrack} className="track-card">
            {t.strAlbumThumb && (
              <img
                src={t.strAlbumThumb}
                alt={t.strAlbum}
                className="album-thumb"
              />
            )}
            <h3>{t.strTrack}</h3>
            <p><strong>Artista:</strong> {t.strArtist}</p>
            <p><strong>Álbum:</strong> {t.strAlbum}</p>
            {t.intDuration && (
              <p><strong>Duración:</strong> {msToMinSec(Number(t.intDuration))}</p>
            )}
            <div className="actions">
              <Link to={`/song/${t.idTrack}`}>Ver detalles</Link>
              <button onClick={() => onAddToLibrary(t)}>Agregar a mi biblioteca</button>
            </div>
          </div>
        ))}
      </div>
    ) : (
      <p>No hay resultados</p>
    )}
  </section>
);

export default SearchResults;
