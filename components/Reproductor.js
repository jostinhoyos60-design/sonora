"use client";
import { createContext, useContext, useEffect, useRef, useState } from "react";

const PlayerContext = createContext(null);

export function usePlayer() {
  return useContext(PlayerContext);
}

function formato(seg) {
  if (!seg || isNaN(seg)) return "0:00";
  const m = Math.floor(seg / 60);
  const s = Math.floor(seg % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

export default function Reproductor({ children }) {
  const audioRef = useRef(null);
  const [cola, setCola] = useState([]);
  const [indice, setIndice] = useState(-1);
  const [sonando, setSonando] = useState(false);
  const [tiempo, setTiempo] = useState(0);
  const [total, setTotal] = useState(0);
  const [verCola, setVerCola] = useState(false);

  const actual = indice >= 0 ? cola[indice] : null;

  // Cada vez que cambia la canción actual, carga su audio y reproduce
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !actual) return;
    audio.src = actual.url_audio;
    audio.play().catch(() => {});
  }, [actual?.id]);

  function alternar() {
    const audio = audioRef.current;
    if (!audio || !actual) return;
    if (audio.paused) audio.play().catch(() => {});
    else audio.pause();
  }

  function reproducir(cancion) {
    if (actual?.id === cancion.id) return alternar();
    setCola([cancion]);
    setIndice(0);
  }

  function agregarACola(cancion) {
    if (!actual) return reproducir(cancion);
    setCola((c) => (c.some((x) => x.id === cancion.id) ? c : [...c, cancion]));
  }

  function siguiente() {
    if (indice < cola.length - 1) setIndice(indice + 1);
  }

  function anterior() {
    const audio = audioRef.current;
    if (audio && audio.currentTime > 3) {
      audio.currentTime = 0;
      return;
    }
    if (indice > 0) setIndice(indice - 1);
  }

  return (
        <PlayerContext.Provider value={{ actual, sonando, cola, reproducir, agregarACola }}>
      {children}

      <audio
        ref={audioRef}
        onPlay={() => setSonando(true)}
        onPause={() => setSonando(false)}
        onTimeUpdate={(e) => setTiempo(e.target.currentTime)}
        onLoadedMetadata={(e) => setTotal(e.target.duration)}
        onEnded={siguiente}
      />

      {actual && (
        <>
          <div style={{ height: 130 }} />
          <div
            className="box"
            style={{ position: "fixed", bottom: 0, left: 0, right: 0, margin: 0, borderRadius: 0, zIndex: 50 }}
          >
            {verCola && (
              <div
                className="box"
                style={{ position: "absolute", bottom: "100%", right: 16, width: 320, maxHeight: 260, overflowY: "auto" }}
              >
                <p className="has-text-weight-bold mb-2">Cola de reproducción</p>
                {cola.map((c, i) => (
                  <p
                    key={c.id}
                    className={i === indice ? "has-text-weight-bold" : ""}
                    style={{ cursor: "pointer" }}
                    onClick={() => setIndice(i)}
                  >
                    {i === indice ? "▶ " : `${i + 1}. `}
                    {c.titulo}
                  </p>
                ))}
              </div>
            )}

            <div className="columns is-vcentered is-mobile">
              <div className="column is-4">
                <p className="has-text-weight-bold">{actual.titulo}</p>
                <p className="is-size-7">{actual.artista}</p>
              </div>
              <div className="column is-5">
                <div className="buttons is-centered mb-1">
                  <button className="button is-small" onClick={anterior}>⏮</button>
                  <button className="button is-small is-primary" onClick={alternar}>
                    {sonando ? "⏸" : "▶"}
                  </button>
                  <button className="button is-small" onClick={siguiente}>⏭</button>
                </div>
                <div className="is-flex is-align-items-center" style={{ gap: 8 }}>
                  <span className="is-size-7">{formato(tiempo)}</span>
                  <input
                    type="range"
                    min="0"
                    max={total || 0}
                    value={tiempo}
                    onChange={(e) => (audioRef.current.currentTime = Number(e.target.value))}
                    style={{ flex: 1 }}
                  />
                  <span className="is-size-7">{formato(total)}</span>
                </div>
              </div>
              <div className="column is-3 has-text-right">
                <button className="button is-small" onClick={() => setVerCola(!verCola)}>
                  Cola ({cola.length})
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </PlayerContext.Provider>
  );
}