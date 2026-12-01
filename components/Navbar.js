"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [usuario, setUsuario] = useState(null);
  const [abierto, setAbierto] = useState(false);

  // Cada vez que cambia la página, revisa si hay sesión iniciada
  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => setUsuario(d.usuario))
      .catch(() => setUsuario(null));
  }, [pathname]);

  async function cerrarSesion() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUsuario(null);
    setAbierto(false);
    router.push("/");
  }

  const link = (href, texto) => (
    <Link
      className={`navbar-item ${pathname === href ? "is-active" : ""}`}
      href={href}
      onClick={() => setAbierto(false)}
    >
      {texto}
    </Link>
  );

  return (
    <nav className="navbar is-dark">
      <div className="navbar-brand">
        <Link className="navbar-item has-text-weight-bold is-size-4" href="/">
          🎧 Sonora
        </Link>
        <a
          role="button"
          className={`navbar-burger ${abierto ? "is-active" : ""}`}
          aria-label="menu"
          onClick={() => setAbierto(!abierto)}
        >
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
        </a>
      </div>

      <div className={`navbar-menu ${abierto ? "is-active" : ""}`}>
        <div className="navbar-start">
          {link("/", "Inicio")}
          {link("/artistas", "Artistas")}
          {link("/canciones", "Canciones")}
          {link("/biblioteca", "Mi biblioteca")}
        </div>

        <div className="navbar-end">
          {usuario ? (
            <>
              <span className="navbar-item">Hola, {usuario.nombre}</span>
              <div className="navbar-item">
                <button className="button is-light is-small" onClick={cerrarSesion}>
                  Cerrar sesión
                </button>
              </div>
            </>
          ) : (
            <div className="navbar-item">
              <div className="buttons">
                <Link className="button is-primary is-small" href="/registro" onClick={() => setAbierto(false)}>
                  Registrarse
                </Link>
                <Link className="button is-light is-small" href="/login" onClick={() => setAbierto(false)}>
                  Iniciar sesión
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
