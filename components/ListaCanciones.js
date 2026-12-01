"use client";
import Link from "next/link";
import { usePlayer } from "./Reproductor";
import { useFavoritos } from "./useFavoritos";

function formato(seg) {
  if (!seg) return "-";
  return `${Math.floor(seg / 60)}:${String(seg % 60).padStart(2, "0")}`;
}

export default function ListaCanciones({ canciones }) {
  const { reproducir, agregarACola, actual, sonando, cola } = usePlayer();
  const favs = useFavoritos();

  return (
    <div className="table-container">
      <table className="table is-fullwidth is-hoverable">
        <thead>
          <tr>
            <th>#</th>
            <th>Título</th>
            <th>Artista</th>
            <th>Género</th>
            <th>Duración</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {canciones.map((c, i) => {
            const esActual = actual?.id === c.id;
            const enCola = cola.some((x) => x.id === c.id);
            return (
              <tr key={c.id} className={esActual ? "is-selected" : ""}>
                <td>{i + 1}</td>
                <td>{c.titulo}</td>
                <td>
                  <Link href={`/artistas/${c.artista_id}`}>{c.artista}</Link>
                </td>
                <td>{c.genero || "-"}</td>
                <td>{formato(c.duracion_seg)}</td>
                <td>
                  <div className="buttons are-small">
                    <button className="button is-primary" onClick={() => reproducir(c)}>
                      {esActual && sonando ? "⏸" : "▶"}
                    </button>
                    <button className="button" onClick={() => agregarACola(c)}>
                      {enCola ? "✓ En cola" : "+ Cola"}
                    </button>
                    <button
                      className={`button ${favs.esFavorito(c.id) ? "is-danger" : ""}`}
                      onClick={() => favs.alternar(c.id)}
                      title="Favorito"
                    >
                      {favs.esFavorito(c.id) ? "♥" : "♡"}
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}