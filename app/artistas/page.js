import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { pool } from "../../lib/db";

async function ListaArtistas() {
  await connection();
  const [artistas] = await pool.query(
    `SELECT a.id, a.nombre, a.imagen, COUNT(c.id) AS total
     FROM artistas a
     LEFT JOIN canciones c ON c.artista_id = a.id
     GROUP BY a.id
     ORDER BY a.nombre`
  );

  return (
    <div className="columns is-multiline">
      {artistas.map((a) => (
        <div className="column is-3" key={a.id}>
          <Link href={`/artistas/${a.id}`}>
            <div className="card">
              <div className="card-image">
                {a.imagen ? (
                  <img src={a.imagen} alt={a.nombre} style={{ width: "100%", aspectRatio: "1/1", objectFit: "cover" }} />
                ) : (
                  <div
                    className="has-background-primary-light is-flex is-justify-content-center is-align-items-center"
                    style={{ aspectRatio: "1/1", fontSize: 64 }}
                  >
                    {a.nombre[0]}
                  </div>
                )}
              </div>
              <div className="card-content">
                <p className="title is-5">{a.nombre}</p>
                <p className="subtitle is-6">{a.total} canciones</p>
              </div>
            </div>
          </Link>
        </div>
      ))}
    </div>
  );
}

export default function ArtistasPage() {
  return (
    <section className="section">
      <div className="container">
        <h1 className="title">Artistas</h1>
        <Suspense fallback={<p>Cargando artistas...</p>}>
          <ListaArtistas />
        </Suspense>
      </div>
    </section>
  );
}