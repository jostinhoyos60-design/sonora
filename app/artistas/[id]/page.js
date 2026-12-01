import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { pool } from "../../../lib/db";
import ListaCanciones from "../../../components/ListaCanciones";

async function DetalleArtista({ params }) {
  await connection();
  const { id } = await params;

  const [artistas] = await pool.query("SELECT * FROM artistas WHERE id = ?", [id]);
  if (artistas.length === 0) notFound();
  const artista = artistas[0];

  const [canciones] = await pool.query(
    `SELECT c.id, c.titulo, c.url_audio, c.duracion_seg,
            a.id AS artista_id, a.nombre AS artista, g.nombre AS genero
     FROM canciones c
     JOIN artistas a ON a.id = c.artista_id
     LEFT JOIN generos g ON g.id = c.genero_id
     WHERE c.artista_id = ?
     ORDER BY c.titulo`,
    [id]
  );

  return (
    <>
      <h1 className="title mt-4">{artista.nombre}</h1>
      {artista.descripcion && <p className="subtitle">{artista.descripcion}</p>}
      <ListaCanciones canciones={JSON.parse(JSON.stringify(canciones))} />
    </>
  );
}

export default function ArtistaPage({ params }) {
  return (
    <section className="section">
      <div className="container">
        <Link href="/artistas">← Volver a artistas</Link>
        <Suspense fallback={<p>Cargando...</p>}>
          <DetalleArtista params={params} />
        </Suspense>
      </div>
    </section>
  );
}