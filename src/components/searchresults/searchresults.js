import React from 'react';
import Song from '../song/song';
import './styles.css';

const SearchResults = ({ songs, onAdd }) => (
  <section className="search-results">
    <h2>Resultados de búsqueda</h2>
    {songs.map((song, index) => (
      <Song
        key={index}
        title={song.title}
        artist={song.artist}
        duration={song.duration}
        onAdd={() => onAdd(song)}
      />
    ))}
  </section>
);

export default SearchResults;