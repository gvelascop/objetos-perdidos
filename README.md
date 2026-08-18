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

### ⚠️ TODO: Migración a MongoDB

Actualmente el proyecto usa SQLite. Está pendiente:
- [ ] Agregar soporte para MongoDB
- [ ] Crear conexión a base de datos MongoDB
- [ ] Reemplazar SQLite con MongoDB
- [ ] Actualizar modelos y controladores para Mongoose
- [ ] Migraciones de datos de SQLite a MongoDB
- [ ] Documentación de variables de entorno (.env)

**Cambios necesarios:**
- Instalar: `mongoose`, `dotenv`
- Crear archivo `.env` con `MONGODB_URI`
- Crear modelos Mongoose
- Actualizar controladores para usar async/await con Mongoose
- Agregar validación con schemas de Mongoose

## 💡 Notas

- El archivo `backend/src/app.js` es duplicado y no se utiliza. El punto de entrada es `backend/server.js`
- Asegúrate de que `http://localhost:3000` (backend) esté accesible desde el frontend para las llamadas API
