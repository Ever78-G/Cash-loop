import "./App.css";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import LoginPages from "./pages/access/Login";
import RegistroUser from "./pages/access/Registro";
import Dashboard from "./pages/Dashboard";

// Estilos globales
// Función para rutas protegidas
function ProtectedRoute({ children }) {
  const token = sessionStorage.getItem('access');
  return token ? children : <Navigate to="/" />;
}


function AppRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait"> {/* para habilitar animaciones de salida*/}
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<LoginPages />} />
        <Route path="/registro" element={<RegistroUser />} />
        <Route path="/dashboard" element={<ProtectedRoute> <Dashboard /></ProtectedRoute>} />

        {/* 
        <Route path="/contraseña" element={<RestorePassword />} />
        <Route path="/inicio" element={<ProtectedRoute><Inicio /></ProtectedRoute>} />
        <Route path="/usuarios" element={<ProtectedRoute><Usuarios /></ProtectedRoute>} />
        <Route path="/sucursales" element={<ProtectedRoute><Sucursales /></ProtectedRoute>} />
        <Route path="/configuracion" element={<ProtectedRoute><Configuracion /></ProtectedRoute>} />
        <Route path="/reset" element={<ResetPassword />} />
        <Route path="/administrar" element={<ProtectedRoute><Administrar /></ProtectedRoute>} />
        <Route path="/revisiones" element={<ProtectedRoute><Revisiones /></ProtectedRoute>} />
        <Route path="/forms" element={<ProtectedRoute><FormView /></ProtectedRoute>} /> */}

      </Routes>
    </AnimatePresence>
  );
}
// <Route path="/reset" element={<ProtectedRoute><ResetPassword /></ProtectedRoute>} /> esta ruta toca sacarla 
// de el protected route ya que si cuenta con proteccion de tokens (si no tiene tokens no lo deja ingresar)
// pero los tokens son distintos a los de acces y refresh hacer otro ProtectedRoute pero especial para los tokens de la ruta reset password 
function App() {
  return (
    <>
      <AppRoutes />
      <ToastContainer
        position="top-right"
        autoClose={4000}
        hideProgressBar={false}
        closeOnClick
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </>
  );
}

export default App;