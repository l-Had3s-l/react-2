import React from 'react';
import './styles.css';

const Song = ({ title, artist, duration, onAdd, onRemove }) => (
  <div className="song-card">
    <h3>{title}</h3>
    <p><strong>Artista:</strong> {artist}</p>
    <p><strong>Duración:</strong> {duration}</p>
    {onAdd && <button onClick={onAdd}>Agregar a mi biblioteca</button>}
    {onRemove && <button onClick={onRemove} className="remove-btn">Quitar de mi biblioteca</button>}
  </div>
);

export default Song;