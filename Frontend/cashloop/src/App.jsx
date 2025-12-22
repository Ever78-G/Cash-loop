import './App.css'
import LoginPages from './pages/Login';
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from 'react-toastify';

function App() {



  return (
    <div>
      <ToastContainer
        position="top-right"
        autoClose={4000}          // ⏱️ tiempo por defecto
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"             // "dark" | "colored"
      />
      <LoginPages />
    </div>
  );
}

export default App






