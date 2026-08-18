const express = require("express");
const cors = require("cors");
const swaggerUi = require("swagger-ui-express");

const db = require("./database/database");

const swaggerSpecs = require("./swagger");

const objectRoutes = require("./routes/objectRoutes");


const app = express();

const PORT = 3000;


// ========================================
// MIDDLEWARES
// ========================================

app.use(cors());

app.use(express.json());


// ========================================
// SWAGGER
// ========================================

app.use(
    "/api-docs",
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpecs, {
        customCss: ".swagger-ui .topbar { display: none }"
    })
);


// ========================================
// RUTA PRINCIPAL
// ========================================

/**
 * @swagger
 * /:
 *   get:
 *     summary: Verificar estado de la API
 *     description: Returns a simple message indicating the API is running
 *     tags:
 *       - Health
 *     responses:
 *       200:
 *         description: API funcionando
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 */

app.get("/", (req, res) => {

    res.json({
        message: "API de Objetos Perdidos funcionando"
    });

});


// ========================================
// HEALTH CHECK
// ========================================

/**
 * @swagger
 * /api/health:
 *   get:
 *     summary: Health check del servidor
 *     description: Verifies that the server is running correctly
 *     tags:
 *       - Health
 *     responses:
 *       200:
 *         description: Servidor funcionando
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                 message:
 *                   type: string
 */

app.get("/api/health", (req, res) => {

    res.status(200).json({
        status: "OK",
        message: "Servidor funcionando correctamente"
    });

});


// ========================================
// PRUEBA DE BASE DE DATOS
// ========================================

/**
 * @swagger
 * /api/database-test:
 *   get:
 *     summary: Verificar conexión a la base de datos
 *     description: Tests the database connection and checks if the objects table exists
 *     tags:
 *       - Health
 *     responses:
 *       200:
 *         description: Base de datos conectada
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                 message:
 *                   type: string
 *                 table:
 *                   type: string
 *       500:
 *         description: Error en la base de datos
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                 message:
 *                   type: string
 */

app.get("/api/database-test", (req, res) => {

    db.get(`
        SELECT name
        FROM sqlite_master
        WHERE type = 'table'
        AND name = 'objects'
    `, (err, row) => {

        if (err) {

            console.error(err);

            return res.status(500).json({
                status: "ERROR",
                message: "Error al comprobar la base de datos"
            });

        }

        if (!row) {

            return res.status(500).json({
                status: "ERROR",
                message: "La tabla objects no existe"
            });

        }

        res.status(200).json({
            status: "OK",
            message: "La base de datos funciona correctamente",
            table: row.name
        });

    });

});


// ========================================
// RUTAS DE OBJETOS
// ========================================

app.use(
    "/api/objects",
    objectRoutes
);


// ========================================
// RUTA NO ENCONTRADA
// ========================================

app.use((req, res) => {

    res.status(404).json({
        message: "Ruta no encontrada"
    });

});


// ========================================
// INICIAR SERVIDOR
// ========================================

app.listen(PORT, () => {

    console.log(
        `Servidor ejecutándose en http://localhost:${PORT}`
    );
    
    console.log(
        `Documentación disponible en http://localhost:${PORT}/api-docs`
    );

});