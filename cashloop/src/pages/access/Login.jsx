import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { useNavigate, Link } from "react-router-dom";
import { Login_Manager } from "../../api/axios_Manager";
import { EMAIL, CANDADO, EyeSlashIcon, EyeIcon } from "../../assets/icons";
import InputWithIcon from "../../components/InputWithIcon";
import { validateEmail } from "../../utils/validations";

// Estado inicial del formulario
const INITIAL_LOGIN_STATE = {
    email: '',
    password: '',
};

const LoginPages = () => {
    const [login, setLogin] = useState(INITIAL_LOGIN_STATE);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();

    // Cargar credenciales guardadas al montar el componente
    useEffect(() => {
        const savedEmail = localStorage.getItem("rememberedEmail");
        if (savedEmail) {
            setLogin(prev => ({ ...prev, email: savedEmail }));
            setRememberMe(true);
        }
    }, []);

    // Manejo de cambios en el formulario
    const handleChange = (e) => {
        const { name, value } = e.target;
        setLogin({
            ...login,
            [name]: value.trim(),
        });
    };

    // Validación del formulario
    const validateLoginForm = () => {
        const { email, password } = login;

        // Validar email
        if (!email.trim()) {
            toast.error("El correo electrónico es obligatorio", {
                className: "bg-red-600 text-white font-bold",
                progressClassName: "bg-red-300",
                autoClose: 3000,
            });
            return false;
        }

        if (!validateEmail(email)) {
            toast.error("Por favor, ingrese un correo electrónico válido", {
                className: "bg-red-600 text-white font-bold",
                progressClassName: "bg-red-300",
                autoClose: 3000,
            });
            return false;
        }

        // Validar contraseña
        if (!password.trim()) {
            toast.error("La contraseña es obligatoria", {
                className: "bg-red-600 text-white font-bold",
                progressClassName: "bg-red-300",
                autoClose: 3000,
            });
            return false;
        }

        if (password.length < 6) {
            toast.error("La contraseña debe tener al menos 6 caracteres", {
                className: "bg-red-600 text-white font-bold",
                progressClassName: "bg-red-300",
                autoClose: 3000,
            });
            return false;
        }

        return true;
    };

    // Manejo del envío del formulario
    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validar formulario
        if (!validateLoginForm()) {
            return;
        }

        setIsSubmitting(true);

        try {
            // Intentar login
            const data = await Login_Manager(login);

            // Guardar email si "Recuérdame" está activado
            if (rememberMe) {
                localStorage.setItem("rememberedEmail", login.email);
            } else {
                localStorage.removeItem("rememberedEmail");
            }

            // Guardar token de autenticación (ajusta según tu API)
            if (data.token) {
                localStorage.setItem("authToken", data.token);
                sessionStorage.setItem("userData", JSON.stringify(data.user));
            }

            // Mostrar éxito
            toast.success(`¡Bienvenido ${data.user?.name || "a Cashloop"}!`, {
                className: "bg-green-600 text-white font-bold",
                progressClassName: "bg-green-300",
                autoClose: 2000,
            });

            // Redireccionar
            setTimeout(() => {
                navigate("/dashboard", {
                    replace: true,
                    state: { from: "login" }
                });
            }, 1500);

        } catch (error) {
            // Manejo de errores específicos
            const status = error?.response?.status;
            const errorMessage = error?.response?.data?.message || error.message;

            switch (status) {
                case 401:
                    toast.error("Credenciales incorrectas. Verifique su email y contraseña.", {
                        className: "bg-red-600 text-white font-bold",
                        progressClassName: "bg-red-300",
                        autoClose: 5000,
                    });
                    break;

                case 403:
                    toast.error("Cuenta inactiva o bloqueada. Contacte al administrador.", {
                        className: "bg-yellow-600 text-white font-bold",
                        progressClassName: "bg-yellow-300",
                        autoClose: 5000,
                    });
                    break;

                case 404:
                    toast.error("Usuario no encontrado. Verifique sus credenciales.", {
                        className: "bg-red-600 text-white font-bold",
                        progressClassName: "bg-red-300",
                        autoClose: 5000,
                    });
                    break;

                case 429:
                    toast.error("Demasiados intentos. Espere unos minutos.", {
                        className: "bg-orange-600 text-white font-bold",
                        progressClassName: "bg-orange-300",
                        autoClose: 5000,
                    });
                    break;

                case 500:
                    toast.error("Error del servidor. Intente más tarde.", {
                        className: "bg-red-700 text-white font-bold",
                        progressClassName: "bg-red-400",
                        autoClose: 5000,
                    });
                    break;

                default:
                    toast.error(errorMessage || "Error al iniciar sesión", {
                        className: "bg-red-800 text-white font-bold",
                        progressClassName: "bg-red-500",
                        autoClose: 5000,
                    });
            }

            // Log para desarrollo
            if (process.env.NODE_ENV === 'development') {
                console.error("Login error:", {
                    status,
                    message: errorMessage,
                    originalError: error
                });
            }

        } finally {
            setIsSubmitting(false);
        }
    };

    // Manejo de tecla Enter
    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !isSubmitting) {
            handleSubmit(e);
        }
    };

    // Login rápido de demo (opcional - solo para desarrollo)
    const handleDemoLogin = () => {
        setLogin({
            email: "demo@cashloop.com",
            password: "demo123",
        });
        toast.info("Credenciales de demo cargadas. Haga click en Login.", {
            autoClose: 3000,
        });
    };

    return (
        <div
            className="min-h-screen bg-gradient-to-br from-slate-400 to-slate-600 flex justify-center items-center p-4" 
            onKeyPress={handleKeyPress}
        >
            <div className="w-full max-w-md">
                {/* Logo y Título */}
                <div className="text-center mb-8">

                    <h1 className="text-4xl font-black text-white mb-2">
                        Cashloop
                    </h1>
                    <p className="text-slate-200 text-lg">
                        Gestiona tus finanzas inteligentemente
                    </p>
                </div>

                {/* Formulario de Login */}
                <form
                    onSubmit={handleSubmit}
                    className="bg-[#34A0A4] backdrop-blur-sm rounded-2xl shadow-xl p-8"
                >
                    <h2 className="text-2xl font-bold text-[#184E77] mb-6 text-center">
                        Iniciar Sesión
                    </h2>

                    {/* Campo Email */}
                    <div className="mb-6">
                        <InputWithIcon
                            label="Correo electrónico"
                            icon={EMAIL}
                            type="email"
                            name="email"
                            placeholder="ejemplo@correo.com"
                            value={login.email}
                            onChange={handleChange}
                            disabled={isSubmitting}
                            required={true}
                            autoComplete="email"
                            className="bg-white/50 border-gray-200 focus:border-[#34A0A4]"
                        />
                    </div>

                    {/* Campo Contraseña */}
                    <div className="mb-4">
                        <InputWithIcon
                            label="Contraseña"
                            type={showPassword ? "text" : "password"}
                            name="password"
                            placeholder="••••••••"
                            value={login.password}
                            onChange={handleChange}
                            icon={CANDADO}
                            passwordIconShow={EyeIcon}
                            passwordIconHide={EyeSlashIcon}
                            onTogglePassword={() => setShowPassword(!showPassword)}
                            showPassword={showPassword}
                            disabled={isSubmitting}
                            required={true}
                            autoComplete="current-password"
                            className="bg-white/50 border-gray-200 focus:border-[#34A0A4]"
                        />
                    </div>

                    {/* Opciones adicionales */}
                    <div className="flex flex-col sm:flex-row justify-between items-center mb-6 space-y-3 sm:space-y-0">
                        {/* Recuérdame */}
                        <div className="flex items-center">
                            <input
                                type="checkbox"
                                id="rememberMe"
                                checked={rememberMe}
                                onChange={(e) => setRememberMe(e.target.checked)}
                                className="h-4 w-4 text-[#34A0A4] focus:ring-[#34A0A4] border-gray-300 rounded"
                                disabled={isSubmitting}
                            />
                            <label
                                htmlFor="rememberMe"
                                className="ml-2 text-sm text-gray-600"
                            >
                                Recordarme
                            </label>
                        </div>

                        {/* Olvidé mi contraseña */}
                        <Link
                            to="/forgot-password"
                            className="text-sm font-medium text-[#12CDE6] hover:text-[#1a5f8a] transition-colors"
                        >
                            ¿Olvidaste tu contraseña?
                        </Link>
                    </div>

                    {/* Botón de Login */}
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className={`
                            w-full py-3 px-4 rounded-xl font-bold text-white
                            transition-all duration-300 transform
                            focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#34A0A4]
                            disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
                            ${isSubmitting
                                ? 'bg-gradient-to-r from-gray-400 to-gray-500'
                                : 'bg-gradient-to-r from-[#168AAD] to-[#1a5f8a] hover:from-[#1a5f8a] hover:to-[#184E77] hover:scale-[1.02] active:scale-[0.98]'
                            }
                        `}
                    >
                        {isSubmitting ? (
                            <span className="flex items-center justify-center">
                                <svg className="animate-spin h-5 w-5 mr-3 text-white" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Iniciando sesión...
                            </span>
                        ) : (
                            "Iniciar Sesión"
                        )}
                    </button>

                    {/* Enlace a registro */}
                    <div className="text-center mt-8 pt-6 border-t ">
                        <p className="text-[#D9ED92]">
                            ¿No tienes una cuenta?{" "}
                            <Link
                                to="/registro"
                                className="font-bold text-[#12CDE6] hover:text-[#1a5f8a] transition-colors"
                            >
                                Regístrate aquí
                            </Link>
                        </p>
                    </div>
                </form>

                {/* Footer */}
                <div className="mt-6 text-center">
                    <p className="text-sm text-white/80">
                        © {new Date().getFullYear()} Cashloop. Todos los derechos reservados.
                    </p>
                    <p className="text-xs text-white/60 mt-1">
                        <Link to="/terms" className="hover:text-white transition">Términos</Link> •
                        <Link to="/privacy" className="hover:text-white transition ml-2">Privacidad</Link> •
                        <Link to="/security" className="hover:text-white transition ml-2">Seguridad</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default LoginPages;