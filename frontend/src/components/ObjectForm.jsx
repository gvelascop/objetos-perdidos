import { useState } from "react";

import { useObjects } from "../context/ObjectContext";


export default function ObjectForm() {

    const { addObject } = useObjects();


    const [formData, setFormData] = useState({
        description: "",
        category: "",
        location: "",
        foundDate: ""
    });


    const [loading, setLoading] = useState(false);

    const [message, setMessage] = useState("");

    const [error, setError] = useState("");


    // ========================================
    // CAMBIAR CAMPOS
    // ========================================

    function handleChange(event) {

        const { name, value } = event.target;

        setFormData((current) => ({
            ...current,
            [name]: value
        }));

    }


    // ========================================
    // ENVIAR FORMULARIO
    // ========================================

    async function handleSubmit(event) {

        event.preventDefault();

        setMessage("");
        setError("");


        // ====================================
        // VALIDAR CAMPOS
        // ====================================

        if (
            !formData.description.trim() ||
            !formData.category ||
            !formData.location.trim() ||
            !formData.foundDate
        ) {

            setError(
                "Todos los campos son obligatorios."
            );

            return;

        }


        try {

            setLoading(true);


            await addObject({
                description:
                    formData.description.trim(),

                category:
                    formData.category,

                location:
                    formData.location.trim(),

                foundDate:
                    formData.foundDate
            });


            // ================================
            // LIMPIAR FORMULARIO
            // ================================

            setFormData({
                description: "",
                category: "",
                location: "",
                foundDate: ""
            });


            setMessage(
                "Objeto registrado correctamente."
            );


        } catch (error) {

            setError(
                error.message ||
                "No se pudo registrar el objeto."
            );

        } finally {

            setLoading(false);

        }

    }


    return (

        <section className="form-section">

            <div className="form-header">

                <div>

                    <span className="form-icon">
                        +
                    </span>

                    <div>

                        <h2>
                            Registrar objeto
                        </h2>

                        <p>
                            Registra un objeto encontrado
                            para que pueda ser reclamado.
                        </p>

                    </div>

                </div>

            </div>


            {/* ==================================
                MENSAJE DE ÉXITO
            ================================== */}

            {message && (

                <div className="success-message">

                    ✓ {message}

                </div>

            )}


            {/* ==================================
                MENSAJE DE ERROR
            ================================== */}

            {error && (

                <div className="error-message">

                    ⚠ {error}

                </div>

            )}


            <form onSubmit={handleSubmit}>

                <div className="form-grid">


                    {/* DESCRIPCIÓN */}

                    <div className="form-group full">

                        <label htmlFor="description">

                            Descripción del objeto

                        </label>

                        <input
                            id="description"
                            name="description"
                            type="text"
                            placeholder="Ej. Celular Samsung negro"
                            value={formData.description}
                            onChange={handleChange}
                        />

                    </div>


                    {/* CATEGORÍA */}

                    <div className="form-group">

                        <label htmlFor="category">

                            Categoría

                        </label>

                        <select
                            id="category"
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                        >

                            <option value="">

                                Selecciona una categoría

                            </option>

                            <option value="Tecnología">
                                Tecnología
                            </option>

                            <option value="Documentos">
                                Documentos
                            </option>

                            <option value="Ropa">
                                Ropa
                            </option>

                            <option value="Accesorios">
                                Accesorios
                            </option>

                            <option value="Llaves">
                                Llaves
                            </option>

                            <option value="Objetos personales">
                                Objetos personales
                            </option>

                            <option value="Otros">
                                Otros
                            </option>

                        </select>

                    </div>


                    {/* LUGAR */}

                    <div className="form-group">

                        <label htmlFor="location">

                            Lugar donde fue encontrado

                        </label>

                        <input
                            id="location"
                            name="location"
                            type="text"
                            placeholder="Ej. Biblioteca"
                            value={formData.location}
                            onChange={handleChange}
                        />

                    </div>


                    {/* FECHA */}

                    <div className="form-group">

                        <label htmlFor="foundDate">

                            Fecha de hallazgo

                        </label>

                        <input
                            id="foundDate"
                            name="foundDate"
                            type="date"
                            value={formData.foundDate}
                            onChange={handleChange}
                        />

                    </div>

                </div>


                <button
                    type="submit"
                    className="btn-primary"
                    disabled={loading}
                >

                    {loading
                        ? "Registrando..."
                        : "Registrar objeto"
                    }

                </button>

            </form>

        </section>

    );

}