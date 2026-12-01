import "bulma/css/bulma.min.css";
import Reproductor from "../components/Reproductor";
export const metadata = { title: "Sonora", description: "Tu música, tus hits" };

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <Reproductor>
          <nav className="navbar is-dark">
            <div className="navbar-brand">
              <span className="navbar-item has-text-weight-bold is-size-4">🎧 Sonora</span>
            </div>
            <div className="navbar-menu is-active">
              <div className="navbar-start">
                <a className="navbar-item" href="/artistas">Artistas</a>
                <a className="navbar-item" href="/canciones">Canciones</a>
              </div>
            </div>
          </nav>
          {children}
        </Reproductor>
      </body>
    </html>
  );
}