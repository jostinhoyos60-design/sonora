import { Suspense } from "react";
import { connection } from "next/server";
import { pool } from "../../lib/db";
import ListaCanciones from "../../components/ListaCanciones";

async function Catalogo() {
  await connection();
  const [canciones] = await pool.query(
    `SELECT c.id, c.titulo, c.url_audio, c.duracion_seg,
            a.id AS artista_id, a.nombre AS artista, g.nombre AS genero
     FROM canciones c
     JOIN artistas a ON a.id = c.artista_id
     LEFT JOIN generos g ON g.id = c.genero_id
     ORDER BY c.titulo`
  );
  return <ListaCanciones canciones={JSON.parse(JSON.stringify(canciones))} />;
}

export default function CancionesPage() {
  return (
    <section className="section">
      <div className="container">
        <h1 className="title">Canciones</h1>
        <Suspense fallback={<p>Cargando canciones...</p>}>
          <Catalogo />
        </Suspense>
      </div>
    </section>
  );
}