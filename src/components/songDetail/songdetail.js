import React from 'react';
import { useParams } from 'react-router-dom';
import useFetch from '../../hooks/useFetch';
import './styles.css';

const msToMinSec = (ms) => {
  if (!ms) return '';
  const m = Math.floor(ms / 60000);
  const s = Math.floor(ms / 1000) % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
};

const SongDetail = () => {
  const { id } = useParams();

  // Detalles de la canción por idTrack
  const { data, loading, error } = useFetch(`/api/v1/json/2/track.php?h=${id}`);

  if (loading) return <p>Cargando detalles...</p>;
  if (error) return <p>Error al cargar datos</p>;
  if (!data?.track?.[0]) return <p>No se encontraron detalles</p>;

  const t = data.track[0];

  return (
    <div className="song-detail">
      <h2>{t.strTrack}</h2>
      <p><strong>Artista:</strong> {t.strArtist}</p>
      <p><strong>Álbum:</strong> {t.strAlbum}</p>
      {t.intDuration && <p><strong>Duración:</strong> {msToMinSec(Number(t.intDuration))}</p>}
      {t.intYearReleased && <p><strong>Año:</strong> {t.intYearReleased}</p>}
      {t.strGenre && <p><strong>Género:</strong> {t.strGenre}</p>}

      {t.strTrackThumb && (
        <img src={t.strTrackThumb} alt={t.strTrack} />
      )}

      {t.strDescriptionEN && (
        <div className="desc">
          <h3>Descripción</h3>
          <p>{t.strDescriptionEN}</p>
        </div>
      )}
    </div>
  );
};

export default SongDetail;