import "bulma/css/bulma.min.css";

export const metadata = { title: "Sonora", description: "Tu música, tus hits" };

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <nav className="navbar is-dark">
          <div className="navbar-brand">
            <span className="navbar-item has-text-weight-bold is-size-4">🎧 Sonora</span>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
