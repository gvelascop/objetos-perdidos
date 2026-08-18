import { useState } from "react";

import ObjectForm from "../components/ObjectForm";

import ClaimForm from "../components/ClaimForm";

import { useObjects } from "../context/ObjectContext";


export default function Objects() {

    const {
        objects,
        loading,
        error,
        removeObject
    } = useObjects();


    const [selectedObject, setSelectedObject] =
        useState(null);


    // ========================================
    // ELIMINAR OBJETO
    // ========================================

    async function handleDelete(id) {

        if (!window.confirm(
            "¿Estás seguro de que deseas eliminar este objeto?"
        )) {

            return;

        }

        try {

            await removeObject(id);

        } catch (error) {

            alert("Error al eliminar el objeto.");

        }

    }


    return (

        <main className="page">


            {/* ==================================
                ENCABEZADO
            ================================== */}

            <header className="page-header">

                <div>

                    <span className="badge">
                        SISTEMA INSTITUCIONAL
                    </span>

                    <h1>
                        Objetos Perdidos
                    </h1>

                    <p>
                        Registra, consulta y gestiona
                        objetos encontrados dentro
                        de la institución.
                    </p>

                </div>


                <div className="header-icon">
                    🔎
                </div>

            </header>


            {/* ==================================
                FORMULARIO DE REGISTRO
            ================================== */}

            <ObjectForm />


            {/* ==================================
                LISTADO
            ================================== */}

            <section className="objects-section">

                <div className="section-header">

                    <div>

                        <h2>
                            Objetos encontrados
                        </h2>

                        <p>
                            Consulta los objetos
                            disponibles para reclamación.
                        </p>

                    </div>


                    <span className="counter">

                        {objects.length}

                        {" "}

                        {objects.length === 1
                            ? "objeto"
                            : "objetos"
                        }

                    </span>

                </div>


                {/* ==================================
                    ERROR
                ================================== */}

                {error && (

                    <div className="error-message">

                        ⚠ {error}

                    </div>

                )}


                {/* ==================================
                    CARGANDO
                ================================== */}

                {loading && (

                    <div className="loading">

                        <div className="spinner"></div>

                        <p>
                            Cargando objetos...
                        </p>

                    </div>

                )}


                {/* ==================================
                    LISTA VACÍA
                ================================== */}

                {!loading &&
                    objects.length === 0 && (

                    <div className="empty">

                        <div className="empty-icon">
                            📦
                        </div>

                        <h3>
                            No hay objetos registrados
                        </h3>

                        <p>
                            Utiliza el formulario de
                            arriba para registrar el
                            primer objeto encontrado.
                        </p>

                    </div>

                )}


                {/* ==================================
                    OBJETOS
                ================================== */}

                {!loading &&
                    objects.length > 0 && (

                    <div className="objects-grid">

                        {objects.map((object) => (

                            <article
                                className="object-card"
                                key={object.id}
                            >

                                <div className="card-top">

                                    <span
                                        className={
                                            object.status ===
                                            "Disponible"
                                                ? "status available"
                                                : "status claimed"
                                        }
                                    >

                                        {object.status}

                                    </span>


                                    <span className="object-id">

                                        #{object.id}

                                    </span>

                                </div>


                                <h3>
                                    {object.description}
                                </h3>


                                <div className="object-info">

                                    <p>

                                        <span>
                                            Categoría
                                        </span>

                                        {object.category}

                                    </p>


                                    <p>

                                        <span>
                                            Lugar
                                        </span>

                                        {object.location}

                                    </p>


                                    <p>

                                        <span>
                                            Fecha de hallazgo
                                        </span>

                                        {object.foundDate}

                                    </p>

                                </div>


                                {/* ==================================
                                    INFORMACIÓN DE RECLAMACIÓN
                                ================================== */}

                                {object.status ===
                                    "Reclamado" && (

                                    <div className="claim-info">

                                        <p>

                                            <span>
                                                Reclamado por
                                            </span>

                                            <strong>
                                                {object.claimantName}
                                            </strong>

                                        </p>


                                        <p>

                                            <span>
                                                Fecha de entrega
                                            </span>

                                            <strong>
                                                {object.deliveryDate}
                                            </strong>

                                        </p>

                                    </div>

                                )}


                                {/* ==================================
                                    BOTÓN RECLAMAR
                                ================================== */}

                                {object.status ===
                                    "Disponible" && (

                                    <button
                                        type="button"
                                        className="claim-button"
                                        onClick={() =>
                                            setSelectedObject(
                                                object
                                            )
                                        }
                                    >

                                        ✓ Reclamar objeto

                                    </button>

                                )}


                                {/* ==================================
                                    OBJETO YA RECLAMADO
                                ================================== */}

                                {object.status ===
                                    "Reclamado" && (

                                    <div className="claimed-label">

                                        ✓ Objeto entregado

                                    </div>

                                )}


                                {/* ==================================
                                    BOTÓN ELIMINAR
                                ================================== */}

                                <button
                                    type="button"
                                    className="delete-button"
                                    onClick={() =>
                                        handleDelete(
                                            object.id
                                        )
                                    }
                                >

                                    🗑 Eliminar

                                </button>

                            </article>

                        ))}

                    </div>

                )}

            </section>


            {/* ==================================
                MODAL DE RECLAMACIÓN
            ================================== */}

            {selectedObject && (

                <ClaimForm
                    object={selectedObject}
                    onClose={() =>
                        setSelectedObject(null)
                    }
                />

            )}

        </main>

    );

}