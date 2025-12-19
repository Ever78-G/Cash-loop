import axios from 'axios';

const URL_BASE = import.meta.env.VITE_API_URL;


const Login_Manager = async (credentials) => {
  const response = await axios.post(
    `${URL_BASE}/acceso/login_usuario/`,
    credentials
  );
  return response.data;
};



export {Login_Manager};