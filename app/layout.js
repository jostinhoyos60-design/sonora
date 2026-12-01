import { Suspense } from "react";
import "bulma/css/bulma.min.css";
import Reproductor from "../components/Reproductor";
import Navbar from "../components/Navbar";

export const metadata = { title: "Sonora", description: "Tu música, tus hits" };

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <Reproductor>
          <Suspense fallback={<nav className="navbar is-dark" style={{ minHeight: 52 }} />}>
            <Navbar />
          </Suspense>
          {children}
        </Reproductor>
      </body>
    </html>
  );
}
