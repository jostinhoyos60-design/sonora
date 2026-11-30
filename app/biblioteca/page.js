"use client";
import { useEffect, useState } from "react";

export default function Biblioteca() {
  const [playlists, setPlaylists] = useState([]);
  const [favoritos, setFavoritos] = useState([]);
  const [nombre, setNombre] = useState("");
  const [cargando, setCargando] = useState(true);

  async function cargar() {
    const [resP, resF] = await Promise.all([
      fetch("/api/playlists"),
      fetch("/api/favoritos"),
    ]);
    if (resP.status === 401) {
      window.location.href = "/login";
      return;
    }
    setPlaylists(await resP.json());
    setFavoritos(await resF.json());
    setCargando(false);
  }

  useEffect(() => {
    cargar();
  }, []);

  async function crearPlaylist(e) {
    e.preventDefault();
    if (!nombre.trim()) return;
    await fetch("/api/playlists", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre }),
    });
    setNombre("");
    cargar();
  }

  async function eliminarPlaylist(id) {
    await fetch(`/api/playlists/${id}`, { method: "DELETE" });
    cargar();
  }

  async function quitarFavorito(cancion_id) {
    await fetch("/api/favoritos", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cancion_id }),
    });
    cargar();
  }

  if (cargando) {
    return <section className="section"><progress className="progress is-small is-primary" max="100" /></section>;
  }

  return (
    <section className="section">
      <div className="container">
        <h1 className="title is-2">Mi biblioteca</h1>

        <div className="box">
          <h2 className="title is-4">Mis playlists</h2>
          <form onSubmit={crearPlaylist} className="field has-addons">
            <div className="control is-expanded">
              <input className="input" placeholder="Nombre de la playlist" value={nombre}
                onChange={(e) => setNombre(e.target.value)} />
            </div>
            <div className="control">
              <button className="button is-primary">Crear</button>
            </div>
          </form>

          {playlists.length === 0 && <p>Aún no tienes playlists.</p>}
          <ul>
            {playlists.map((p) => (
              <li key={p.id} className="mb-2">
                <strong>{p.nombre}</strong>
                {p.descripcion && <span> — {p.descripcion}</span>}
                <button className="button is-small is-danger is-light ml-3"
                  onClick={() => eliminarPlaylist(p.id)}>
                  Eliminar
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="box">
          <h2 className="title is-4">Mis favoritos</h2>
          {favoritos.length === 0 && <p>Todavía no marcas canciones como favoritas.</p>}
          <ul>
            {favoritos.map((c) => (
              <li key={c.id} className="mb-2">
                {c.titulo} <span className="has-text-grey">· {c.artista}</span>
                <button className="button is-small is-light ml-3"
                  onClick={() => quitarFavorito(c.id)}>
                  Quitar
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}