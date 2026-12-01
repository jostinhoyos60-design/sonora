"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Biblioteca() {
  const router = useRouter();
  const [playlists, setPlaylists] = useState([]);
  const [favoritos, setFavoritos] = useState([]);
  const [nombre, setNombre] = useState("");
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [version, setVersion] = useState(0); // al cambiar, se vuelve a cargar todo

  const recargar = () => setVersion((v) => v + 1);

  useEffect(() => {
    let activo = true;
    (async () => {
      try {
        const [resP, resF] = await Promise.all([
          fetch("/api/playlist"),
          fetch("/api/favoritos"),
        ]);
        if (resP.status === 401 || resF.status === 401) {
          router.push("/login"); // sin sesión: ir a iniciar sesión
          return;
        }
        if (!resP.ok || !resF.ok) throw new Error("el servidor respondió con un error");
        const [p, f] = await Promise.all([resP.json(), resF.json()]);
        if (!activo) return;
        setPlaylists(p);
        setFavoritos(f);
        setError("");
      } catch (e) {
        if (activo) setError("No se pudo cargar la biblioteca: " + e.message);
      } finally {
        if (activo) setCargando(false);
      }
    })();
    return () => { activo = false; };
  }, [version, router]);

  async function crearPlaylist(e) {
    e.preventDefault();
    if (!nombre.trim()) return;
    const res = await fetch("/api/playlist", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre: nombre.trim() }),
    });
    if (res.status === 401) return router.push("/login");
    if (!res.ok) return setError("No se pudo crear la playlist");
    setNombre("");
    setError("");
    recargar();
  }

  async function eliminarPlaylist(id) {
    const res = await fetch(`/api/playlist/${id}`, { method: "DELETE" });
    if (!res.ok) return setError("No se pudo eliminar la playlist");
    recargar();
  }

  async function quitarFavorito(cancion_id) {
    const res = await fetch("/api/favoritos", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cancion_id }),
    });
    if (!res.ok) return setError("No se pudo quitar el favorito");
    recargar();
  }

  if (cargando) {
    return (
      <section className="section">
        <progress className="progress is-small is-primary" max="100" />
      </section>
    );
  }

  return (
    <section className="section">
      <div className="container">
        <h1 className="title is-2">Mi biblioteca</h1>

        {error && (
          <div className="notification is-danger is-light">
            {error}
            <button className="delete" onClick={() => setError("")}></button>
          </div>
        )}

        <div className="box">
          <h2 className="title is-4">Mis playlists</h2>
          <form onSubmit={crearPlaylist} className="field has-addons">
            <div className="control is-expanded">
              <input
                className="input"
                placeholder="Nombre de la playlist"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
              />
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
                <button
                  className="button is-small is-danger is-light ml-3"
                  onClick={() => eliminarPlaylist(p.id)}
                >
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
                <button
                  className="button is-small is-light ml-3"
                  onClick={() => quitarFavorito(c.id)}
                >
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
