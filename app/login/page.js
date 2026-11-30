"use client";
import { useState } from "react";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  async function enviar(e) {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/auth/login", {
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
        <h1 className="title is-3">Iniciar sesión</h1>
        <form onSubmit={enviar}>
          <div className="field">
            <input className="input" type="email" placeholder="Correo" required
              onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
          <div className="field">
            <input className="input" type="password" placeholder="Contraseña" required
              onChange={(e) => setForm({ ...form, password: e.target.value })} />
          </div>
          {error && <p className="has-text-danger">{error}</p>}
          <button className="button is-primary is-fullwidth">Entrar</button>
        </form>
        <p className="mt-4">
          ¿No tienes cuenta? <a href="/registro">Regístrate</a>
        </p>
      </div>
    </section>
  );
}