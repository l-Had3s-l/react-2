import React from 'react';
import './styles.css';

const Library = ({ songs, onRemove }) => (
  <section className="library">
    <h2>📚 Mi Biblioteca</h2>
    {songs.length === 0 ? (
      <p>No has agregado canciones aún.</p>
    ) : (
      <div className="library-list">
        {songs.map((song) => (
          <div key={song.idTrack} className="song-card">
            {song.strAlbumThumb && (
              <img
                src={song.strAlbumThumb}
                alt={song.strAlbum}
                className="album-thumb"
              />
            )}
            <div className="song-info">
              <h4>{song.strTrack}</h4>
              <p>{song.strArtist} — {song.strAlbum}</p>
            </div>
            <button
              className="remove-btn"
              onClick={() => onRemove(song.idTrack)}
            >
              Quitar
            </button>
          </div>
        ))}
      </div>
    )}
  </section>
);

export default Library;
