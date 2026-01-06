import axios from 'axios';
import { toast } from "react-toastify";

const URL_BASE = import.meta.env.VITE_API_URL;



const Login_Manager = async (credenciales) => {
    try {
        //se realiza solicitud post al endpoind
        const response = await axios.post(`${URL_BASE}/acceso/login_usuario/`, credenciales);
        const { access, refresh } = response.data;

        //Guardamos ambos tokens en sessionstorage
        sessionStorage.setItem('access', access);
        sessionStorage.setItem('refresh', refresh);

        return response.data;
    } catch (error) {
        if (error.response) {
            const { status, data } = error.response;
            //Lista para los errores
            const errorMessages = {
                400: "Usuario y contraseña son requeridos.",
                401: "Contraseña incorrecta.",
                403: "Usuario inactivo o no encontrado. Contacta al administrador.",
                500: "Error interno del servidor. Inténtalo más tarde."
            };

            //Crea el nuevo mensaje y valida el status correspodiente 
            throw new Error(errorMessages[status] || data.error || "Error desconocido.");

        } else if (error.request) {

            throw new Error("No se pudo conectar con el servidor. Verifica tu conexión.");

        } else {

            throw new Error('Error de conexión');
        }
    }
};

const Create_User = async (data) => {
    try {
        const response = await axios.post(`${URL_BASE}/acceso/create_usuario/`, data);
        return response;
    } catch (error) {
        console.error("Eror al crear usuario : ", error);
        throw error;
    }
};

export { Login_Manager,Create_User };