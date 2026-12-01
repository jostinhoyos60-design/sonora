"use client";
import { useEffect, useState } from "react";
import { usePlayer } from "./Reproductor";
import { useFavoritos } from "./useFavoritos";

export default function HitsExplorer() {
  const player = usePlayer();
  const favs = useFavoritos();
  // La tarjeta activa y el botón dependen del reproductor global (se limpian solos)
  const sonandoId = player.actual?.id ?? null;
  const estaSonando = (id) => sonandoId === id && player.sonando;
  const [hits, setHits] = useState([]);
  const [generos, setGeneros] = useState([]);
  const [q, setQ] = useState("");
  const [genero, setGenero] = useState("");
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    fetch("/api/generos").then((r) => r.json()).then(setGeneros).catch(() => {});
  }, []);

  useEffect(() => {
    const t = setTimeout(() => {
      setCargando(true);
      const p = new URLSearchParams();
      if (q) p.set("q", q);
      if (genero) p.set("genero", genero);
      fetch(`/api/hits?${p}`)
        .then((r) => r.json())
        .then((d) => setHits(Array.isArray(d) ? d : []))
        .finally(() => setCargando(false));
    }, 300); // espera 300ms al escribir
    return () => clearTimeout(t);
  }, [q, genero]);

  async function reproducir(c) {
    // Si es la misma canción, solo pausa o reanuda (sin contar otra reproducción)
    if (player.actual?.id === c.id) {
      player.reproducir(c);
      return;
    }

    const res = await fetch("/api/reproducciones", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cancion_id: c.id }),
    });
    const data = await res.json();
    if (data.ok) {
      setHits((prev) =>
        prev.map((h) => (h.id === c.id ? { ...h, reproducciones: data.total } : h))
      );
    }
    if (c.url_audio) {
      player.reproducir({
        id: c.id,
        titulo: c.titulo,
        artista: c.artista || c.artista_nombre || "",
        url_audio: c.url_audio,
      });
    }
  }

  return (
    <section className="section">
      <div className="container">
        <h1 className="title is-2">🎵 Hits del momento</h1>
        <p className="subtitle">Lo más escuchado en Sonora</p>

        <div className="columns">
          <div className="column is-two-thirds">
            <input
              className="input is-medium"
              placeholder="Buscar canción o artista..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </div>
          <div className="column">
            <div className="select is-medium is-fullwidth">
              <select value={genero} onChange={(e) => setGenero(e.target.value)}>
                <option value="">Todos los géneros</option>
                {generos.map((g) => (
                  <option key={g.id} value={g.id}>{g.nombre}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {cargando && <progress className="progress is-small is-primary" max="100" />}
        {!cargando && hits.length === 0 && (
          <div className="notification is-warning">No se encontraron canciones.</div>
        )}

        <div className="columns is-multiline">
          {hits.map((c, i) => (
            <div key={c.id} className="column is-one-third">
              <div
                className="card"
                style={sonandoId === c.id ? { border: "2px solid #00d1b2" } : undefined}
              >
                {c.portada && (
                  <div className="card-image">
                    <figure className="image is-square">
                      <img src={c.portada} alt={c.titulo} />
                    </figure>
                  </div>
                )}
                <div className="card-content">
                  <p className="title is-5">#{i + 1} {c.titulo}</p>
                  <p className="subtitle is-6">{c.artista}</p>
                  <div className="tags">
                    {c.genero && <span className="tag is-info">{c.genero}</span>}
                    <span className="tag is-light">▶ {c.reproducciones}</span>
                  </div>
                </div>
                <footer className="card-footer">
                  <a className="card-footer-item" onClick={() => reproducir(c)}>
                    {estaSonando(c.id) ? "⏸ Pausar" : "▶ Reproducir"}
                  </a>
                  <a className="card-footer-item" onClick={() => favs.alternar(c.id)}>
                    {favs.esFavorito(c.id) ? "♥ Favorita" : "♡ Favorito"}
                  </a>
                </footer>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}