# Sistema de Objetos Perdidos

Aplicación full-stack para gestionar objetos perdidos con frontend en React y backend en Node.js/Express.

## 📁 Estructura del Proyecto

```
objetos-perdidos/
├── backend/              # API REST con Express
│   ├── controllers/      # Lógica de negocio
│   ├── database/         # Configuración de SQLite
│   ├── routes/           # Rutas API
│   ├── package.json
│   └── server.js         # Punto de entrada
├── frontend/             # Aplicación React + Vite
│   ├── src/
│   │   ├── pages/        # Componentes de páginas
│   │   ├── context/      # React Context para estado
│   │   ├── services/     # Llamadas API
│   │   ├── app.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
└── .gitignore
```

## 🚀 Instalación y Ejecución

### Backend

```bash
cd backend
npm install
npm run dev        # Desarrollo con nodemon
# o
npm start          # Producción
```

El servidor se ejecutará en `http://localhost:3000`

### Frontend

```bash
cd frontend
npm install
npm run dev        # Desarrollo con Vite
```

El cliente se abrirá en `http://localhost:5173`

## 📚 Documentación de API (Swagger)

Una vez que el servidor backend está ejecutándose, puedes acceder a la documentación interactiva de la API en:

```
http://localhost:3000/api-docs
```

Esta documentación incluye:
- Todos los endpoints disponibles
- Parámetros requeridos y opcionales
- Esquemas de respuesta
- Ejemplos de uso
- Posibilidad de probar los endpoints directamente desde la interfaz

## 🐛 Problemas Corregidos

✅ **Frontend package.json actualizado** con dependencias faltantes (react, react-dom, vite)
✅ **Corrección de import** en app.jsx (Object.jsx en lugar de Objects.jsx)
✅ **Creado index.html** para Vite
✅ **Creado vite.config.js** con configuración de React
✅ **Backend package.json completado** con todas las dependencias (express, cors, better-sqlite3)
✅ **Creado .gitignore** para ambos entornos

## 📝 API Endpoints

- `GET /` - Estado de la API
- `GET /api/health` - Health check
- `GET /api/database-test` - Prueba de conexión BD
- `GET /api/objects` - Listar todos los objetos
- `GET /api/objects/:id` - Obtener objeto por ID
- `POST /api/objects` - Crear nuevo objeto
- `PUT /api/objects/:id` - Actualizar objeto
- `DELETE /api/objects/:id` - Eliminar objeto

## 🗄️ Base de Datos

SQLite con tabla `objects` que contiene:
- id
- description
- category
- location
- foundDate
- status
- claimantName
- deliveryDate

## 💡 Notas

- El archivo `backend/src/app.js` es duplicado y no se utiliza. El punto de entrada es `backend/server.js`
- Asegúrate de que `http://localhost:3000` (backend) esté accesible desde el frontend para las llamadas API
