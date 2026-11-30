"use client";
import { useState } from "react";

export default function Registro() {
  const [form, setForm] = useState({ nombre: "", email: "", password: "" });
  const [error, setError] = useState("");

  async function enviar(e) {
    e.preventDefault();
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (res.ok) window.location.href = "/biblioteca";
    else setError(data.error);
  }

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 420 }}>
        <h1 className="title is-3">Crear cuenta</h1>
        <form onSubmit={enviar}>
          <div className="field">
            <input className="input" placeholder="Nombre" required
              onChange={(e) => setForm({ ...form, nombre: e.target.value })} />
          </div>
          <div className="field">
            <input className="input" type="email" placeholder="Correo" required
              onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
          <div className="field">
            <input className="input" type="password" placeholder="Contraseña (mín. 6)" required
              onChange={(e) => setForm({ ...form, password: e.target.value })} />
          </div>
          {error && <p className="has-text-danger">{error}</p>}
          <button className="button is-primary is-fullwidth">Registrarme</button>
        </form>
      </div>
    </section>
  );
}