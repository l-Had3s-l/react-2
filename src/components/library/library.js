import React from 'react';
import Song from '../song/song';
import './styles.css';

const Library = ({ songs, onRemove }) => (
  <section className="library">
    <h2>Mi Biblioteca</h2>
    {songs.length === 0 ? (
      <p>No has agregado canciones aún.</p>
    ) : (
      songs.map((song, index) => (
        <Song
          key={index}
          title={song.title}
          artist={song.artist}
          duration={song.duration}
          onRemove={() => onRemove(song)}
        />
      ))
    )}
  </section>
);

export default Library;
