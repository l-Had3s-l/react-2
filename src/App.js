import React, { useState, useEffect } from 'react';
import Header from './components/header/header';
import SearchResults from './components/searchresults/searchresults';
import Library from './components/library/library';

const App = () => {
  const [searchResults] = useState([
    { title: 'Caminos de Fuego', artist: 'Luz Interna', duration: '3:45' },
    { title: 'Ecos del Silencio', artist: 'Aurora Boreal', duration: '4:12' },
    { title: 'Ritmo Lunar', artist: 'Sonido Cósmico', duration: '2:58' }
  ]);

  const [library, setLibrary] = useState([]);

  const handleAddToLibrary = (song) => {
    if (!library.some(s => s.title === song.title && s.artist === song.artist)) {
      setLibrary(prev => [...prev, song]);
    }
  };

  const handleRemoveFromLibrary = (songToRemove) => {
    setLibrary(prev => prev.filter(
      song => !(song.title === songToRemove.title && song.artist === songToRemove.artist)
    ));
  };

  useEffect(() => {
    console.log('📢 Biblioteca actualizada:', library);
  }, [library]);

  return (
    <div className="app-container">
      <Header />
      <SearchResults songs={searchResults} onAdd={handleAddToLibrary} />
      <Library songs={library} onRemove={handleRemoveFromLibrary} />
    </div>
  );
};

export default App;
