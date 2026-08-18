const API_URL = "http://localhost:3000/api/objects";


// ========================================
// GET - OBTENER TODOS
// ========================================

export async function getObjects() {

    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error(
            "No se pudieron obtener los objetos"
        );
    }

    return await response.json();
}


// ========================================
// GET - OBTENER UNO
// ========================================

export async function getObjectById(id) {

    const response = await fetch(
        `${API_URL}/${id}`
    );

    if (!response.ok) {
        throw new Error(
            "No se pudo obtener el objeto"
        );
    }

    return await response.json();
}


// ========================================
// POST - CREAR
// ========================================

export async function createObject(objectData) {

    const response = await fetch(API_URL, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(objectData)

    });

    const data = await response.json();

    if (!response.ok) {

        throw new Error(
            data.message ||
            "No se pudo registrar el objeto"
        );

    }

    return data;
}


// ========================================
// PUT - ACTUALIZAR
// ========================================

export async function updateObject(
    id,
    objectData
) {

    const response = await fetch(
        `${API_URL}/${id}`,
        {
            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(objectData)
        }
    );

    const data = await response.json();

    if (!response.ok) {

        throw new Error(
            data.message ||
            "No se pudo actualizar el objeto"
        );

    }

    return data;
}


// ========================================
// DELETE - ELIMINAR
// ========================================

export async function deleteObject(id) {

    const response = await fetch(
        `${API_URL}/${id}`,
        {
            method: "DELETE"
        }
    );

    const data = await response.json();

    if (!response.ok) {

        throw new Error(
            data.message ||
            "No se pudo eliminar el objeto"
        );

    }

    return data;
}