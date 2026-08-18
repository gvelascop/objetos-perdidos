const swaggerJsdoc = require("swagger-jsdoc");

const options = {

    definition: {

        openapi: "3.0.0",

        info: {

            title: "API de Objetos Perdidos",

            version: "1.0.0",

            description: "Documentación de la API REST para el sistema de gestión de objetos perdidos en instituciones",

            contact: {

                name: "Soporte",

                email: "soporte@objetosperdidos.com"

            }

        },

        servers: [

            {

                url: "http://localhost:3000",

                description: "Servidor de desarrollo"

            }

        ],

        components: {

            schemas: {

                Object: {

                    type: "object",

                    required: [
                        "description",
                        "category",
                        "location",
                        "foundDate"
                    ],

                    properties: {

                        id: {

                            type: "integer",

                            description: "ID único del objeto",

                            example: 1

                        },

                        description: {

                            type: "string",

                            description: "Descripción del objeto",

                            example: "Celular Samsung Galaxy A52"

                        },

                        category: {

                            type: "string",

                            description: "Categoría del objeto",

                            enum: [
                                "Tecnología",
                                "Documentos",
                                "Ropa",
                                "Accesorios",
                                "Llaves",
                                "Objetos personales",
                                "Otros"
                            ],

                            example: "Tecnología"

                        },

                        location: {

                            type: "string",

                            description: "Lugar donde fue encontrado",

                            example: "Biblioteca - Segunda planta"

                        },

                        foundDate: {

                            type: "string",

                            format: "date",

                            description: "Fecha de hallazgo",

                            example: "2024-08-15"

                        },

                        status: {

                            type: "string",

                            description: "Estado del objeto",

                            enum: ["Disponible", "Reclamado"],

                            example: "Disponible"

                        },

                        claimantName: {

                            type: "string",

                            description: "Nombre de quien reclama el objeto",

                            nullable: true,

                            example: "Juan Pérez"

                        },

                        deliveryDate: {

                            type: "string",

                            format: "date",

                            description: "Fecha de entrega del objeto",

                            nullable: true,

                            example: "2024-08-16"

                        }

                    }

                },

                Error: {

                    type: "object",

                    properties: {

                        message: {

                            type: "string",

                            description: "Mensaje de error"

                        }

                    }

                }

            }

        }

    },

    apis: ["./routes/*.js"]

};

const specs = swaggerJsdoc(options);

module.exports = specs;
