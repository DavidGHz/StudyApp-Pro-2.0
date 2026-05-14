# StudyApp - PWA

App de estudio offline-first con 5 modos: Tarjetas, Formulario, Quiz, V/F y Relación.

## 📁 Estructura

```
StudyApp/
├── index.html          ← App completa (single file)
├── manifest.json       ← Configuración PWA
├── sw.js               ← Service Worker (cache offline)
└── icons/
    ├── icon-192.png
    └── icon-512.png
```

## 🚀 Despliegue

### Requisitos
- **HTTPS obligatorio** (excepto localhost para pruebas)
- Servir todos los archivos respetando la estructura de carpetas

### Opciones rápidas
- **GitHub Pages**: subir a un repo y activar Pages en Settings
- **Netlify Drop**: arrastrar la carpeta a https://app.netlify.com/drop
- **Vercel / Cloudflare Pages**: deploy directo desde el folder
- **Servidor propio**: subir vía FTP a cualquier hosting con HTTPS

### Prueba local
```bash
# Python 3
python -m http.server 8000

# Node
npx serve .
```
Abrir http://localhost:8000 (PWA funciona en localhost sin HTTPS).

## 📊 Formato del Excel

Cada hoja debe tener 4 columnas a partir de la fila 2 (la fila 1 son headers):

| Col A    | Col B       | Col C     | Col D       |
|----------|-------------|-----------|-------------|
| Topic    | Sub-Topic   | Pregunta  | Respuesta   |
| Historia | Edad Media  | ¿...?     | ...         |

## 🔄 Actualización

Para forzar actualización en dispositivos que ya tengan la app instalada:
1. Cambiar `const C='sa-v2'` en `sw.js` a `'sa-v3'`, `'sa-v4'`, etc.
2. El service worker invalidará el cache anterior automáticamente

## ✨ Features

- Offline-first con cache automático
- Tema claro/oscuro (persistente)
- Español/Inglés (toggle)
- Historial de sesiones con export CSV/Excel
- Persistencia de Quiz/V-F (continúa donde dejaste)
- Indicador de modo offline
- Selección granular por topic con contador independiente
