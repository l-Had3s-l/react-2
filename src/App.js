import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/header/header';
import SearchBar from './components/searchBar/searchbar';
import SearchResults from './components/searchresults/searchresults';
import Library from './components/library/library';
import SongDetail from './components/songDetail/songdetail';
import useFetch from './hooks/useFetch';

const App = () => {
  const [artist, setArtist] = useState('');
  const [artistId, setArtistId] = useState(null);
  const [library, setLibrary] = useState([]);

  // 1) Buscar artista por nombre
  const artistUrl = artist
    ? `/api/v1/json/2/search.php?s=${encodeURIComponent(artist)}`
    : null;
  const { data: artistData, loading: artistLoading, error: artistError } = useFetch(artistUrl);

  useEffect(() => {
    if (artistData?.artists?.[0]?.idArtist) {
      setArtistId(artistData.artists[0].idArtist);
    } else {
      setArtistId(null);
    }
  }, [artistData]);

  // 2) Traer todos los álbumes del artista
  const albumsUrl = artistId ? `/api/v1/json/2/album.php?i=${artistId}` : null;
  const { data: albumsData, loading: albumsLoading, error: albumsError } = useFetch(albumsUrl);

  // 3) Traer canciones por cada álbum y aplanar
  const [tracks, setTracks] = useState([]);
  const [tracksLoading, setTracksLoading] = useState(false);
  const [tracksError, setTracksError] = useState(null);

  useEffect(() => {
    const fetchAllTracks = async () => {
      if (!albumsData?.album) {
        setTracks([]);
        return;
      }
      setTracksLoading(true);
      setTracksError(null);

      try {
        const requests = albumsData.album.map((album) =>
          fetch(`/api/v1/json/2/track.php?m=${album.idAlbum}`)
            .then((r) => {
              if (!r.ok) throw new Error(`HTTP ${r.status}`);
              return r.json();
            })
            .then((json) => {
              // Adjunta metadata del álbum a cada track
              const albumTracks = (json.track || []).map((t) => ({
                ...t,
                strAlbum: album.strAlbum,
                idAlbum: album.idAlbum,
                strArtist: album.strArtist,
                strAlbumThumb: album.strAlbumThumb,
              }));
              return albumTracks;
            })
        );

        const results = await Promise.all(requests);
        // Aplana arrays de tracks en uno solo
        const flattened = results.flat();
        // Quitar duplicados por idTrack
        const uniqueById = Array.from(new Map(flattened.map((t) => [t.idTrack, t])).values());
        setTracks(uniqueById);
      } catch (err) {
        setTracksError(err.message);
        setTracks([]);
      } finally {
        setTracksLoading(false);
      }
    };

    fetchAllTracks();
  }, [albumsData]);

  const isLoading = artistLoading || albumsLoading || tracksLoading;
  const hasError = artistError || albumsError || tracksError;

  // 👉 Función para agregar a biblioteca
  const handleAddToLibrary = (track) => {
    if (!library.find((t) => t.idTrack === track.idTrack)) {
      setLibrary([...library, track]);
    }
  };

  const handleRemoveFromLibrary = (idTrack) => {
  setLibrary(library.filter((t) => t.idTrack !== idTrack));
};

  return (
    <div className="app-container">
      <Header />
      <SearchBar onSearch={setArtist} />

      <Routes>
        <Route
          path="/"
          element={
            <>
              {isLoading && <p>Cargando...</p>}
              {hasError && (
                <div>
                  <p>Hubo un problema al cargar los datos. Intenta nuevamente.</p>
                </div>
              )}
              {!isLoading && !hasError && tracks.length > 0 && (
                <SearchResults tracks={tracks} onAddToLibrary={handleAddToLibrary} />
              )}
              {!isLoading && !hasError && tracks.length === 0 && artist && (
                <p>No se encontraron canciones para este artista.</p>
              )}
              <Library songs={library} onRemove={handleRemoveFromLibrary} />
            </>
          }
        />
        <Route path="/song/:id" element={<SongDetail />} />
      </Routes>
    </div>
  );
};

export default App;
