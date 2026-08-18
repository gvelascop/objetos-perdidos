const db = require("../database/database");


// ========================================
// GET - LISTAR TODOS LOS OBJETOS
// ========================================

function getObjects(req, res) {

    db.all(`
        SELECT *
        FROM objects
        ORDER BY id DESC
    `, (err, rows) => {

        if (err) {

            console.error(err);

            return res.status(500).json({
                message: "Error al obtener los objetos"
            });

        }

        res.status(200).json(rows || []);

    });

}


// ========================================
// GET - OBTENER UN OBJETO POR ID
// ========================================

function getObjectById(req, res) {

    const { id } = req.params;

    db.get(`
        SELECT *
        FROM objects
        WHERE id = ?
    `, [id], (err, row) => {

        if (err) {

            console.error(err);

            return res.status(500).json({
                message: "Error al obtener el objeto"
            });

        }

        if (!row) {

            return res.status(404).json({
                message: "Objeto no encontrado"
            });

        }

        res.status(200).json(row);

    });

}


// ========================================
// POST - REGISTRAR OBJETO
// ========================================

function createObject(req, res) {

    const {
        description,
        category,
        location,
        foundDate
    } = req.body;


    // ==================================
    // VALIDAR CAMPOS
    // ==================================

    if (
        !description ||
        !category ||
        !location ||
        !foundDate
    ) {

        return res.status(400).json({
            message:
                "Descripción, categoría, lugar y fecha de hallazgo son obligatorios"
        });

    }


    // ==================================
    // INSERTAR OBJETO
    // ==================================

    db.run(`
        INSERT INTO objects (
            description,
            category,
            location,
            foundDate,
            status,
            claimantName,
            deliveryDate
        )
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `, [
        description.trim(),
        category.trim(),
        location.trim(),
        foundDate,
        "Disponible",
        null,
        null
    ], function(err) {

        if (err) {

            console.error(err);

            return res.status(500).json({
                message: "Error al registrar el objeto"
            });

        }


        // ==================================
        // OBTENER OBJETO CREADO
        // ==================================

        db.get(`
            SELECT *
            FROM objects
            WHERE id = ?
        `, [this.lastID], (err, row) => {

            if (err) {

                console.error(err);

                return res.status(500).json({
                    message: "Error al obtener el objeto creado"
                });

            }

            res.status(201).json(row);

        });

    });

}


// ========================================
// PUT - ACTUALIZAR OBJETO
// ========================================

function updateObject(req, res) {

    const { id } = req.params;

    const {
        description,
        category,
        location,
        foundDate,
        status,
        claimantName,
        deliveryDate
    } = req.body;


    // ==================================
    // BUSCAR OBJETO
    // ==================================

    db.get(`
        SELECT *
        FROM objects
        WHERE id = ?
    `, [id], (err, existingObject) => {

        if (err) {

            console.error(err);

            return res.status(500).json({
                message: "Error al buscar el objeto"
            });

        }

        if (!existingObject) {

            return res.status(404).json({
                message: "Objeto no encontrado"
            });

        }


        // ==================================
        // VALIDAR ESTADO
        // ==================================

        if (
            status &&
            status !== "Disponible" &&
            status !== "Reclamado"
        ) {

            return res.status(400).json({
                message:
                    "El estado debe ser Disponible o Reclamado"
            });

        }


        // ==================================
        // ACTUALIZAR
        // ==================================

        db.run(`
            UPDATE objects

            SET
                description = ?,
                category = ?,
                location = ?,
                foundDate = ?,
                status = ?,
                claimantName = ?,
                deliveryDate = ?

            WHERE id = ?
        `, [

            description ?? existingObject.description,

            category ?? existingObject.category,

            location ?? existingObject.location,

            foundDate ?? existingObject.foundDate,

            status ?? existingObject.status,

            claimantName ?? existingObject.claimantName,

            deliveryDate ?? existingObject.deliveryDate,

            id

        ], (err) => {

            if (err) {

                console.error(err);

                return res.status(500).json({
                    message: "Error al actualizar el objeto"
                });

            }


            // ==================================
            // OBTENER OBJETO ACTUALIZADO
            // ==================================

            db.get(`
                SELECT *
                FROM objects
                WHERE id = ?
            `, [id], (err, updatedObject) => {

                if (err) {

                    console.error(err);

                    return res.status(500).json({
                        message: "Error al obtener objeto actualizado"
                    });

                }

                res.status(200).json(updatedObject);

            });

        });

    });

}


// ========================================
// DELETE - ELIMINAR OBJETO
// ========================================

function deleteObject(req, res) {

    const { id } = req.params;


    // ==================================
    // COMPROBAR EXISTENCIA
    // ==================================

    db.get(`
        SELECT *
        FROM objects
        WHERE id = ?
    `, [id], (err, existingObject) => {

        if (err) {

            console.error(err);

            return res.status(500).json({
                message: "Error al buscar el objeto"
            });

        }

        if (!existingObject) {

            return res.status(404).json({
                message: "Objeto no encontrado"
            });

        }


        // ==================================
        // ELIMINAR
        // ==================================

        db.run(`
            DELETE FROM objects
            WHERE id = ?
        `, [id], (err) => {

            if (err) {

                console.error(err);

                return res.status(500).json({
                    message: "Error al eliminar el objeto"
                });

            }

            res.status(200).json({
                message: "Objeto eliminado correctamente"
            });

        });

    });

}


// ========================================
// EXPORTAR CONTROLADORES
// ========================================

module.exports = {
    getObjects,
    getObjectById,
    createObject,
    updateObject,
    deleteObject
};