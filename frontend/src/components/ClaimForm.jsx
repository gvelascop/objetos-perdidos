import { useState } from "react";

import { useObjects } from "../context/ObjectContext";


export default function ClaimForm({
    object,
    onClose
}) {

    const { editObject } = useObjects();


    const [claimantName, setClaimantName] =
        useState("");

    const [deliveryDate, setDeliveryDate] =
        useState("");

    const [loading, setLoading] =
        useState(false);

    const [error, setError] =
        useState("");


    // ========================================
    // ENVIAR RECLAMACIÓN
    // ========================================

    async function handleSubmit(event) {

        event.preventDefault();

        setError("");


        // ====================================
        // VALIDAR
        // ====================================

        if (!claimantName.trim()) {

            setError(
                "Debes ingresar el nombre de la persona que reclama."
            );

            return;

        }


        if (!deliveryDate) {

            setError(
                "Debes seleccionar la fecha de entrega."
            );

            return;

        }


        try {

            setLoading(true);


            await editObject(
                object.id,
                {
                    status: "Reclamado",

                    claimantName:
                        claimantName.trim(),

                    deliveryDate:
                        deliveryDate
                }
            );


            onClose();


        } catch (error) {

            setError(
                error.message ||
                "No se pudo registrar la reclamación."
            );

        } finally {

            setLoading(false);

        }

    }


    return (

        <div className="claim-overlay">

            <div className="claim-modal">


                {/* ==================================
                    ENCABEZADO
                ================================== */}

                <div className="claim-header">

                    <div>

                        <span className="claim-icon">
                            ✓
                        </span>

                        <div>

                            <h2>
                                Reclamar objeto
                            </h2>

                            <p>
                                {object.description}
                            </p>

                        </div>

                    </div>


                    <button
                        type="button"
                        className="close-button"
                        onClick={onClose}
                    >
                        ×
                    </button>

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
                    FORMULARIO
                ================================== */}

                <form
                    onSubmit={handleSubmit}
                    className="claim-form"
                >


                    <div className="form-group">

                        <label htmlFor="claimantName">

                            Nombre de quien reclama

                        </label>

                        <input
                            id="claimantName"
                            type="text"
                            placeholder="Ej. Juan Pérez"
                            value={claimantName}
                            onChange={(event) =>
                                setClaimantName(
                                    event.target.value
                                )
                            }
                        />

                    </div>


                    <div className="form-group">

                        <label htmlFor="deliveryDate">

                            Fecha de entrega

                        </label>

                        <input
                            id="deliveryDate"
                            type="date"
                            value={deliveryDate}
                            onChange={(event) =>
                                setDeliveryDate(
                                    event.target.value
                                )
                            }
                        />

                    </div>


                    <div className="claim-actions">

                        <button
                            type="button"
                            className="btn-secondary"
                            onClick={onClose}
                            disabled={loading}
                        >
                            Cancelar
                        </button>


                        <button
                            type="submit"
                            className="btn-primary"
                            disabled={loading}
                        >

                            {loading
                                ? "Procesando..."
                                : "Confirmar reclamación"
                            }

                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

}