import axios from 'axios';
import { toast } from "react-toastify";

const URL_BASE = import.meta.env.VITE_API_URL;


const Login_Manager = async (credentials) => {
  try {
    const response = await axios.post(
      `${URL_BASE}/acceso/login_usuario/`,  
      credentials
    );
    return response;
  } catch (error) {

    throw error;
  }
};



export {Login_Manager};