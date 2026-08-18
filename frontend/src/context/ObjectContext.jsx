import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";

import {
    getObjects,
    createObject,
    updateObject,
    deleteObject
} from "../services/objectService";


const ObjectContext = createContext();


export function ObjectProvider({ children }) {

    const [objects, setObjects] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");


    // ========================================
    // CARGAR OBJETOS
    // ========================================

    async function loadObjects() {

        try {

            setLoading(true);
            setError("");

            const data = await getObjects();

            setObjects(data);

        } catch (error) {

            setError(error.message);

        } finally {

            setLoading(false);

        }

    }


    // ========================================
    // CARGAR AL INICIAR
    // ========================================

    useEffect(() => {

        loadObjects();

    }, []);


    // ========================================
    // CREAR OBJETO
    // ========================================

    async function addObject(objectData) {

        const newObject =
            await createObject(objectData);

        setObjects((current) => [
            newObject,
            ...current
        ]);

        return newObject;

    }


    // ========================================
    // ACTUALIZAR
    // ========================================

    async function editObject(
        id,
        objectData
    ) {

        const updatedObject =
            await updateObject(
                id,
                objectData
            );

        setObjects((current) =>

            current.map((object) =>

                object.id === id
                    ? updatedObject
                    : object

            )

        );

        return updatedObject;

    }


    // ========================================
    // ELIMINAR
    // ========================================

    async function removeObject(id) {

        await deleteObject(id);

        setObjects((current) =>

            current.filter(
                (object) =>
                    object.id !== id
            )

        );

    }


    return (

        <ObjectContext.Provider
            value={{
                objects,
                loading,
                error,
                loadObjects,
                addObject,
                editObject,
                removeObject
            }}
        >

            {children}

        </ObjectContext.Provider>

    );

}


// ========================================
// HOOK
// ========================================

export function useObjects() {

    const context =
        useContext(ObjectContext);

    if (!context) {

        throw new Error(
            "useObjects debe utilizarse dentro de ObjectProvider"
        );

    }

    return context;

}