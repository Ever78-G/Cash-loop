import InputWithIcon from "../../components/InputWithIcon";
import { EMAIL, CANDADO, EyeIcon, EyeSlashIcon, PERSON, CARD } from "../../assets/icons";
import { useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { Create_User } from "../../api/axios_Manager";

// Estado inicial del formulario
const INITIAL_FORM_STATE = {
    names: '',
    surnames: '',
    username: '',
    password: '',
};

const RegistroUser = () => {
    const [usercreate, setUserCreate] = useState(INITIAL_FORM_STATE);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const navigate = useNavigate();

    // Manejo de cambios en el formulario
    const handleChange = (e) => {
        const { name, value } = e.target;
        setUserCreate({
            ...usercreate,
            [name]: value.trim(),
        });
    };

    // Validación del formulario
    const validateForm = () => {
        const { names, surnames, username, password } = usercreate;

        // Validar campos vacíos
        if (!names.trim() || !surnames.trim() || !username.trim() || !password.trim()) {
            toast.error("Todos los campos son obligatorios", {
                className: "bg-red-600 text-white font-bold",
                progressClassName: "bg-red-300",
                autoClose: 3000,
            });
            return false;
        }

        // Validar formato de email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(username)) {
            toast.error("Por favor, ingrese un correo electrónico válido", {
                className: "bg-red-600 text-white font-bold",
                progressClassName: "bg-red-300",
                autoClose: 3000,
            });
            return false;
        }

        // Validar longitud de contraseña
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
        if (!validateForm()) {
            return;
        }

        setIsSubmitting(true);

        try {
            // Crear usuario
            const data = await Create_User(usercreate);

            // Éxito
            toast.success("Usuario creado correctamente", {
                className: "bg-green-600 text-white font-bold",
                progressClassName: "bg-green-300",
                autoClose: 3000,
            });
            console.log("Usuario creado",data)

            // Resetear formulario
            setUserCreate(INITIAL_FORM_STATE);

            // Redireccionar después de 1.5 segundos
            setTimeout(() => {
                navigate("/");
            }, 1000);

        } catch (error) {
            // Manejo de errores específicos
            const status = error?.response?.status;
            const errorData = error?.response?.data;

            switch (status) {
                case 400:
                    const errorMessage = errorData?.message ||
                        "Datos incorrectos. Por favor, valide la información ingresada.";
                    toast.error(errorMessage, {
                        className: "bg-red-600 text-white font-bold whitespace-pre-line",
                        progressClassName: "bg-red-300",
                        autoClose: 5000,
                    });
                    break;

                case 409:
                    toast.error("El usuario ya existe. Por favor, use un correo diferente.", {
                        className: "bg-yellow-600 text-white font-bold",
                        progressClassName: "bg-yellow-300",
                        autoClose: 5000,
                    });
                    break;

                case 500:
                    toast.error("Error del servidor. Por favor, intente más tarde.", {
                        className: "bg-red-700 text-white font-bold",
                        progressClassName: "bg-red-400",
                        autoClose: 5000,
                    });
                    break;

                default:
                    toast.error("Error desconocido. Por favor, contacte al soporte.", {
                        className: "bg-red-800 text-white font-bold",
                        progressClassName: "bg-red-500",
                        autoClose: 5000,
                    });
                    // Solo resetear en caso de error desconocido
                    setUserCreate(INITIAL_FORM_STATE);
            }

            // Log para desarrollo (eliminar en producción)
            if (process.env.NODE_ENV === 'development') {
                console.error("Error al crear usuario:", {
                    status,
                    data: errorData,
                    originalError: error
                });
            }

        } finally {
            setIsSubmitting(false);
        }
    };

    // Manejo de envío con Enter
    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !isSubmitting) {
            handleSubmit(e);
        }
    };

    return (
        <div
            className="min-h-screen bg-gradient-to-br from-slate-400 to-slate-600 flex justify-center items-center p-4"
            onKeyPress={handleKeyPress}
        >
            <div className="bg-[#34A0A4] w-full max-w-5xl p-8 md:p-12 rounded-xl shadow-2xl">

                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-4xl md:text-5xl text-[#184E77] font-black mb-4">
                        Create Your Account Cashloop
                    </h1>
                    <p className="text-[#D9ED92] text-lg">
                        Join our community and start managing your finances
                    </p>
                </div>

                {/* Formulario */}
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Nombre */}
                    <InputWithIcon
                        label="Nombres"
                        icon={PERSON}
                        value={usercreate.names}
                        name="names"
                        onChange={handleChange}
                        placeholder="Ingresa tus nombres completos"
                        required={true}
                        disabled={isSubmitting}
                    />

                    {/* Apellidos */}
                    <InputWithIcon
                        label="Apellidos"
                        icon={CARD}
                        value={usercreate.surnames}
                        name="surnames"
                        onChange={handleChange}
                        placeholder="Ingresa tus apellidos completos"
                        required={true}
                        disabled={isSubmitting}
                    />

                    {/* Email */}
                    <InputWithIcon
                        label="Correo electrónico"
                        type="email"
                        icon={EMAIL}
                        value={usercreate.username}
                        name="username"
                        onChange={handleChange}
                        placeholder="email@ejemplo.com"
                        required={true}
                        disabled={isSubmitting}
                        autoComplete="email"
                    />

                    {/* Contraseña */}
                    <InputWithIcon
                        label="Contraseña"
                        type="password"
                        icon={CANDADO}
                        value={usercreate.password}
                        name="password"
                        onChange={handleChange}
                        passwordIconShow={EyeIcon}
                        passwordIconHide={EyeSlashIcon}
                        placeholder="Mínimo 6 caracteres"
                        required={true}
                        disabled={isSubmitting}
                        autoComplete="new-password"
                    />

                    {/* Botón de submit */}
                    <div className="md:col-span-2 flex justify-center mt-6">
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className={`
                                w-full md:w-1/2 
                                ${isSubmitting
                                    ? 'bg-gray-400 cursor-not-allowed'
                                    : 'bg-[#168AAD] hover:bg-[#1a5f8a]'
                                } 
                                text-white py-3 px-6 rounded-md 
                                font-bold transition-all duration-300 
                                transform hover:scale-105
                                focus:outline-none focus:ring-2 focus:ring-[#184E77] focus:ring-offset-2
                                disabled:transform-none
                            `}
                            aria-label={isSubmitting ? "Creando cuenta..." : "Crear cuenta"}
                        >
                            {isSubmitting ? (
                                <span className="flex items-center justify-center">
                                    <svg className="animate-spin h-5 w-5 mr-3 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Procesando...
                                </span>
                            ) : (
                                "Crear cuenta"
                            )}
                        </button>
                    </div>
                </form>

                {/* Términos y condiciones */}
                <div className="mt-10 pt-6 border-t border-[#52B69A]">
                    <p className="text-sm text-[#D9ED92] text-center">
                        Al crear una cuenta, aceptas nuestros{" "}
                        <a href="/terms" className="font-semibold text-[#12CDE6] hover:text-white hover:underline transition">
                            Términos de Servicio
                        </a>{" "}
                        y{" "}
                        <a
                            href="/privacy"
                            className="font-semibold text-[#12CDE6] hover:text-white hover:underline transition"
                        >
                            Política de Privacidad
                        </a>.
                    </p>
                </div>

                {/* Enlace para iniciar sesión */}
                <div className="mt-6">
                    <p className="text-sm text-[#D9ED92] text-center">
                        ¿Ya tienes una cuenta?{" "}
                        <button
                            onClick={() => navigate("/")}
                            className="font-semibold text-[#12CDE6] hover:text-white hover:underline transition focus:outline-none focus:ring-2 focus:ring-[#12CDE6] rounded"
                        >
                            Inicia sesión aquí
                        </button>
                    </p>
                </div>

            </div>
        </div>
    );
};

export default RegistroUser;