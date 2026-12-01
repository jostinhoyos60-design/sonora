"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

// Maneja los favoritos del usuario: carga la lista una vez y permite agregar/quitar.
// Si no hay sesión iniciada, al pulsar el corazón lleva a /login.
export function useFavoritos() {
  const router = useRouter();
  const [ids, setIds] = useState(new Set());
  const [logueado, setLogueado] = useState(false);

  useEffect(() => {
    fetch("/api/favoritos")
      .then(async (r) => {
        if (r.status === 401) return;
        const datos = await r.json();
        setLogueado(true);
        setIds(new Set(datos.map((f) => f.id)));
      })
      .catch(() => {});
  }, []);

  function cambiar(id, agregar) {
    setIds((prev) => {
      const nuevo = new Set(prev);
      if (agregar) nuevo.add(id);
      else nuevo.delete(id);
      return nuevo;
    });
  }

  async function alternar(id) {
    if (!logueado) {
      router.push("/login");
      return;
    }
    const eraFavorito = ids.has(id);
    cambiar(id, !eraFavorito); // se actualiza al instante
    const res = await fetch("/api/favoritos", {
      method: eraFavorito ? "DELETE" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cancion_id: id }),
    });
    if (!res.ok) cambiar(id, eraFavorito); // si falla, se deshace
  }

  return { esFavorito: (id) => ids.has(id), alternar };
}
