const express = require("express");

const cors = require("cors");

const db = require("../database/database");

const objectRoutes = require("../routes/objectRoutes");


const app = express();


// ========================================
// MIDDLEWARES
// ========================================

app.use(cors());

app.use(express.json());


// ========================================
// RUTA PRINCIPAL
// ========================================

app.get("/", (req, res) => {

    res.json({

        message:
            "API de Objetos Perdidos funcionando correctamente"

    });

});


// ========================================
// HEALTH CHECK
// ========================================

app.get("/api/health", (req, res) => {

    res.status(200).json({

        status: "OK",

        message:
            "Servidor funcionando correctamente"

    });

});


// ========================================
// PRUEBA DE BASE DE DATOS
// ========================================

app.get(
    "/api/database-test",
    (req, res) => {

        try {

            const result = db
                .prepare(`
                    SELECT name
                    FROM sqlite_master
                    WHERE type = 'table'
                    AND name = 'objects'
                `)
                .get();


            if (result) {

                res.json({

                    status: "OK",

                    message:
                        "La tabla objects existe correctamente"

                });

            } else {

                res.status(500).json({

                    status: "ERROR",

                    message:
                        "La tabla objects no existe"

                });

            }

        } catch (error) {

            res.status(500).json({

                status: "ERROR",

                message: error.message

            });

        }

    }
);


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

        message:
            "Ruta no encontrada"

    });

});


// ========================================
// EXPORTAR APP
// ========================================

module.exports = app;