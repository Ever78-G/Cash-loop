import { Login_Manager } from "../api/axios_Manager";
import { useState } from "react";
import { toast } from "react-toastify";
import { EMAIL, CANDADO, EyeSlashIcon, EyeIcon } from "../assets/icons";
import InputWithIcon from "../components/InputWithIcon";

const LoginPages = () => {
    const [form, setForm] = useState({
        email: '',
        password: '',
    });
    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm({
            ...form,
            [name]: value,
        });
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const data = await Login_Manager(form);
            toast.success("Guardado correctamente", {
                className: "bg-green-600 text-white font-bold",
                progressClassName: "bg-green-300",
            });

            console.log('Login successful');
            console.log(data.status);
        } catch (error) {
            const getErrorMessage = (error) => {
                if (error.response?.status === 401)
                    return "Credenciales incorrectas";

                if (error.response?.status === 500)
                    return "Error del servidor";

                return "Error inesperado";
            };
            toast.error(getErrorMessage(error), {
                className: "bg-red-600 text-white font-bold",
                progressClassName: "bg-red-300",
            });

            console.log(error.response.data);
        }
    };
    return (
        <div className="min-h-screen bg-slate-400 flex justify-center items-center">
            <form className="bg-[#34A0A4] flex flex-col gap-6 w-full max-w-md p-10 rounded-xl shadow-lg">

                <h1 className="text-5xl text-[#184E77] font-black justify-center items-center  text-center">
                    Cashloop
                </h1>
                <p className="text-[#D9ED92] justify-center items-center text-center text-sm">
                    Inicie sesión ingresando su dirección de correo electrónico y contraseña.
                </p>
                <InputWithIcon
                    classNameLabel="flex flex-col gap-2 text-[#D9ED92] font-sans"
                    label="Ingresa tu correo electrónico"
                    icon={EMAIL}
                    type="email"
                    name="email"
                    placeholder="email@address.com"
                    value={form.email}
                    onChange={handleChange}

                />

                <InputWithIcon
                    label="Ingresa tu contraseña"
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={form.password}
                    onChange={handleChange}
                    icon={CANDADO}
                    passwordIconShow={EyeIcon}
                    passwordIconHide={EyeSlashIcon}
                />

                <a
                    href="https://www.google.com/"
                    className="text-sm text-[#D9ED92] self-end  font-semibold  hover:text-white hover:underline transition"
                >
                    ¿Olvidaste tu contraseña?
                </a>

                <button
                    type="submit"
                    onClick={handleSubmit}
                    className="mt-0  p-0 bg-[#168AAD] text-white py-3 rounded-md font-bold hover:bg-[#1a5f8a] transition"
                >
                    Login
                </button>


                <div className="flex items-center gap-3 my-4">
                    <div className="flex-1 h-px bg-[#929292]" />

                    <span className="px-3 text-xs font-semibold text-[#184E77] bg-[#FFF3B0]">
                        OR
                    </span>

                    <div className="flex-1 h-px bg-[#929292]" />
                </div>

                <p className="text-sm text-[#D9ED92] text-center">
                    ¿No tienes cuenta?{" "}
                    <a
                        href=""
                        className="font-semibold text-[#12CDE6] hover:text-white hover:underline transition"
                    >
                        Regístrate aquí
                    </a>
                </p>
            </form>
        </div >


    );
}

export default LoginPages;