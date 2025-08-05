import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import ClienteService from '../services/ClienteService';

export const AddClientComponent = () => {
    const { id } = useParams();
    const [nombre, setNombre] = useState('');
    const [apellido, setApellido] = useState('');
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(!!id); // Only load if editing
    const [error, setError] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        if (id) {
            setLoading(true);
            ClienteService.getClienteById(id)
                .then(response => {
                    setNombre(response.data.nombre);
                    setApellido(response.data.apellido);
                    setEmail(response.data.email);
                    setLoading(false);
                })
                .catch(error => {
                    console.error("Error fetching client:", error);
                    setError("No se pudo cargar la información del cliente.");
                    setLoading(false);
                });
        }
    }, [id]);

    const title = id ? "Actualizar Cliente" : "Agregar Nuevo Cliente";
    const actionText = id ? "Actualizar" : "Agregar";

    const saveOrUpdateCliente = async (e) => {
        e.preventDefault();
        if (!nombre || !apellido || !email) {
            setError("Todos los campos son obligatorios.");
            return;
        }
        
        setIsSubmitting(true);
        setError(null);
        
        const cliente = { nombre, apellido, email };

        try {
            if (id) {
                await ClienteService.updateCliente(id, cliente);
            } else {
                await ClienteService.createCliente(cliente);
            }
            navigate('/clientes');
        } catch (error) {
            console.error("Error saving client:", error);
            setError("Ocurrió un error al guardar el cliente.");
            setIsSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-screen bg-gray-50">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-indigo-600"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-tr from-purple-50 via-white to-blue-50 flex items-center justify-center p-4">
            <div className="w-full max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden md:flex">
                {/* Visual Section */}
                <div className="hidden md:block md:w-1/2 bg-gradient-to-br from-indigo-600 to-purple-700 p-8 flex flex-col justify-between">
                    <div>
                        <h2 className="text-3xl font-bold text-white mb-4">{title}</h2>
                        <p className="text-purple-200 leading-relaxed">
                            {id 
                                ? "Actualiza los detalles de tu cliente para mantener la información al día."
                                : "Completa el formulario para registrar un nuevo cliente en tu sistema."
                            }
                        </p>
                    </div>
                    <div className="mt-8 text-center">
                        <svg className="w-48 h-48 text-white opacity-20 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                    </div>
                </div>

                {/* Form Section */}
                <div className="w-full md:w-1/2 p-8 md:p-12">
                     <h2 className="text-3xl font-bold text-gray-800 text-center mb-8 md:hidden">{title}</h2>
                    <form onSubmit={saveOrUpdateCliente}>
                        {error && (
                            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-sm">
                                {error}
                            </div>
                        )}
                        <div className="mb-6">
                            <label htmlFor="nombre" className="block text-sm font-medium text-gray-700 mb-2">Nombre</label>
                            <input 
                                type="text" 
                                id="nombre" 
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200" 
                                placeholder="Ej: Juan" 
                                value={nombre} 
                                onChange={(e) => setNombre(e.target.value)}
                            />
                        </div>
                        <div className="mb-6">
                            <label htmlFor="apellido" className="block text-sm font-medium text-gray-700 mb-2">Apellido</label>
                            <input 
                                type="text" 
                                id="apellido" 
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200" 
                                placeholder="Ej: Pérez" 
                                value={apellido} 
                                onChange={(e) => setApellido(e.target.value)}
                            />
                        </div>
                        <div className="mb-8">
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                            <input 
                                type="email" 
                                id="email" 
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200" 
                                placeholder="Ej: juan.perez@email.com" 
                                value={email} 
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                        
                        <div className="flex items-center space-x-4">
                            <button 
                                type="submit" 
                                className="w-full flex justify-center items-center px-6 py-4 border border-transparent text-base font-medium rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-400 disabled:cursor-not-allowed transition-all duration-300"
                                disabled={isSubmitting}
                            >
                                {isSubmitting && (
                                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                )}
                                {isSubmitting ? 'Guardando...' : actionText}
                            </button>
                            <Link 
                                to="/clientes" 
                                className="w-full text-center px-6 py-4 border border-gray-300 text-base font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-300 transition-colors duration-300"
                            >
                                Cancelar
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AddClientComponent