# 🎧 Sonora

Página musical para escuchar a tus artistas y hits favoritos del momento.
Proyecto final de Desarrollo Web (Grupo 2).

**Sitio en línea:** https://sonora-one-drab.vercel.app/
**Video de sustentación:** https://youtu.be/QcNRTzd3hfQ?si=fB43jsOPTbjHaMna

## Tecnologías

| Parte | Herramienta |
|---|---|
| Frontend (JavaScript) | Next.js (React) |
| Framework CSS | Bulma |
| Backend | Next.js (API Routes) |
| Base de datos | MySQL / MariaDB |
| Autenticación | Cookies con JWT (`jose`) y contraseñas cifradas (`bcryptjs`) |
| Control de versiones | Git y GitHub |
| Entorno de pruebas | XAMPP (servidor local) |

## Integrantes y módulos

| Integrante | Módulo |
|---|---|
| **Justin** | Usuarios y biblioteca personal: registro, login, perfil, playlists y favoritos |
| **Samuel** | Catálogo y reproductor: artistas, canciones, reproductor de audio con cola |
| **Mateo** | Descubrimiento y hits: página de inicio con ranking, buscador, filtro por género, contador de reproducciones |

## Requisitos

- [Node.js](https://nodejs.org) (versión LTS)
- [XAMPP](https://www.apachefriends.org) con **Apache** y **MySQL** encendidos (o cualquier MySQL 8 / MariaDB 10.2 o superior)

## Instalación paso a paso

### 1. Base de datos

En `http://localhost/phpmyadmin`, pestaña **Importar**, sube estos archivos de la carpeta `db/` **en este orden y una sola vez cada uno**:

1. `schema.sql` (crea la base `sonora` y las tablas)
2. `mateo.sql` (índices y vistas de ranking)
3. `datos_demo.sql` (datos temporales de prueba)
4. `samuel.sql` (columnas extra de artistas)
5. `samuel_datos.sql` (artistas y canciones reales)
6. `samuel_audio.sql` (asigna los mp3 a las canciones)
7. `limpiar_demo.sql` (borra los datos falsos y simula reproducciones para el ranking)

> `limpiar_demo.sql` sí se puede ejecutar varias veces. Los demás, solo una.

### 2. Variables de entorno

Copia `.env.example` y renómbralo a **`.env.local`**:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=sonora
JWT_SECRET=cambia_esto
```

Con XAMPP normalmente no hay que cambiar nada, salvo el `JWT_SECRET`, que debe ser un texto largo y propio.

### 3. Instalar y ejecutar

```
npm install
npm run dev
```

Abre `http://localhost:3000`.

## Estructura

```
app/
  page.js                  Inicio: hits del momento
  artistas/                Lista y detalle de artistas
  canciones/               Catálogo de canciones
  biblioteca/              Playlists y favoritos (requiere sesión)
  login/  registro/        Autenticación
  api/                     API (ver tabla abajo)
components/
  Navbar.js                Menú de navegación
  Reproductor.js           Reproductor global con cola
  HitsExplorer.js          Ranking, buscador y filtro por género
  ListaCanciones.js        Tabla de canciones
  useFavoritos.js          Lógica de favoritos
lib/
  db.js                    Conexión a MySQL
  auth.js                  Sesión con JWT
db/                        Scripts SQL
public/audio/              Archivos mp3
```

## API

| Ruta | Métodos | Descripción |
|---|---|---|
| `/api/auth/register` | POST | Crear cuenta |
| `/api/auth/login` | POST | Iniciar sesión |
| `/api/auth/logout` | POST | Cerrar sesión |
| `/api/auth/me` | GET | Usuario con sesión activa |
| `/api/artistas`, `/api/artistas/[id]` | GET | Artistas y su detalle |
| `/api/canciones` | GET | Catálogo de canciones |
| `/api/generos` | GET | Géneros musicales |
| `/api/hits` | GET | Ranking por reproducciones. Acepta `?q=` (búsqueda), `?genero=` y `?limit=` |
| `/api/reproducciones` | POST | Registra una reproducción (guarda el usuario si hay sesión) |
| `/api/favoritos` | GET, POST, DELETE | Favoritos del usuario |
| `/api/playlist` | GET, POST | Playlists del usuario |
| `/api/playlist/[id]` | DELETE | Eliminar playlist |
| `/api/playlist/[id]/canciones` | POST, DELETE | Agregar o quitar canciones de una playlist |

## Notas

- Las reproducciones del ranking que vienen de `limpiar_demo.sql` son **simuladas**, solo para la demo.
- Los mp3 de `public/audio/` son de uso académico para la presentación en clase. No deben publicarse en un sitio abierto sin los derechos correspondientes.
