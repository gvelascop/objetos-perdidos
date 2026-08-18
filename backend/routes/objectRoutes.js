const express = require("express");

const {
    getObjects,
    getObjectById,
    createObject,
    updateObject,
    deleteObject
} = require("../controllers/objectController");


const router = express.Router();


/**
 * @swagger
 * /api/objects:
 *   get:
 *     summary: Obtener todos los objetos
 *     description: Retrieves a list of all lost objects sorted by most recent first
 *     tags:
 *       - Objects
 *     responses:
 *       200:
 *         description: Lista de objetos obtenida exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Object'
 *       500:
 *         description: Error al obtener los objetos
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */

router.get(
    "/",
    getObjects
);


/**
 * @swagger
 * /api/objects/{id}:
 *   get:
 *     summary: Obtener un objeto por ID
 *     description: Retrieves a specific lost object by its ID
 *     tags:
 *       - Objects
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID del objeto
 *     responses:
 *       200:
 *         description: Objeto obtenido exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Object'
 *       404:
 *         description: Objeto no encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Error al obtener el objeto
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */

router.get(
    "/:id",
    getObjectById
);


/**
 * @swagger
 * /api/objects:
 *   post:
 *     summary: Registrar un nuevo objeto
 *     description: Creates a new lost object record in the system
 *     tags:
 *       - Objects
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - description
 *               - category
 *               - location
 *               - foundDate
 *             properties:
 *               description:
 *                 type: string
 *                 description: Descripción del objeto
 *                 example: "Celular Samsung Galaxy A52"
 *               category:
 *                 type: string
 *                 enum: ["Tecnología", "Documentos", "Ropa", "Accesorios", "Llaves", "Objetos personales", "Otros"]
 *                 description: Categoría del objeto
 *               location:
 *                 type: string
 *                 description: Lugar donde fue encontrado
 *                 example: "Biblioteca - Segunda planta"
 *               foundDate:
 *                 type: string
 *                 format: date
 *                 description: Fecha de hallazgo
 *                 example: "2024-08-15"
 *     responses:
 *       201:
 *         description: Objeto registrado exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Object'
 *       400:
 *         description: Campos requeridos faltantes o inválidos
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Error al registrar el objeto
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */

router.post(
    "/",
    createObject
);


/**
 * @swagger
 * /api/objects/{id}:
 *   put:
 *     summary: Actualizar un objeto
 *     description: Updates an existing lost object record (e.g., mark as claimed)
 *     tags:
 *       - Objects
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID del objeto
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               description:
 *                 type: string
 *               category:
 *                 type: string
 *               location:
 *                 type: string
 *               foundDate:
 *                 type: string
 *                 format: date
 *               status:
 *                 type: string
 *                 enum: ["Disponible", "Reclamado"]
 *               claimantName:
 *                 type: string
 *               deliveryDate:
 *                 type: string
 *                 format: date
 *     responses:
 *       200:
 *         description: Objeto actualizado exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Object'
 *       404:
 *         description: Objeto no encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       400:
 *         description: Estado inválido
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Error al actualizar el objeto
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */

router.put(
    "/:id",
    updateObject
);


/**
 * @swagger
 * /api/objects/{id}:
 *   delete:
 *     summary: Eliminar un objeto
 *     description: Deletes a lost object record from the system
 *     tags:
 *       - Objects
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID del objeto
 *     responses:
 *       200:
 *         description: Objeto eliminado exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Objeto eliminado correctamente"
 *       404:
 *         description: Objeto no encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Error al eliminar el objeto
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */

router.delete(
    "/:id",
    deleteObject
);


module.exports = router;