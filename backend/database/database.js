const sqlite3 = require("sqlite3").verbose();
const path = require("path");

// ========================================
// UBICACIÓN DE LA BASE DE DATOS
// ========================================

const dbPath = path.join(
    __dirname,
    "../database.sqlite"
);


// ========================================
// CREAR / ABRIR BASE DE DATOS
// ========================================

const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error("Error al conectar la base de datos:", err);
    } else {
        console.log("Base de datos SQLite conectada.");
    }
});

// Habilitar foreign keys
db.run("PRAGMA foreign_keys = ON");


// ========================================
// CREAR TABLA DE OBJETOS PERDIDOS
// ========================================

db.serialize(() => {
    db.run(`
        CREATE TABLE IF NOT EXISTS objects (

            id INTEGER PRIMARY KEY AUTOINCREMENT,

            description TEXT NOT NULL,

            category TEXT NOT NULL,

            location TEXT NOT NULL,

            foundDate TEXT NOT NULL,

            status TEXT NOT NULL DEFAULT 'Disponible',

            claimantName TEXT,

            deliveryDate TEXT

        )
    `, (err) => {
        if (err) {
            console.error("Error al crear tabla:", err);
        } else {
            console.log("Tabla objects lista.");
        }
    });
});


// ========================================
// EXPORTAR BASE DE DATOS
// ========================================

module.exports = db;