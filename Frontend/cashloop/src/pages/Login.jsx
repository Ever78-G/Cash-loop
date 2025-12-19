import { Login_Manager } from "../api/axios_Manager";
import { useState } from "react";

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

            console.log('Login successful');
            console.log(data);
        } catch (error) {
            console.error('Login failed', error);
            console.log(form);
        }
    };
    return (
        <div className="p-14">

            <div className="bg-[#34A0A4] w-3/4 h-3/4 mx-auto flex flex-col justify-center items-center rounded-lg gap-8 text-[#D9ED92]">
                <h1 className="text-4xl text-[#184E77] font-spicy font-bold">Cashloop Frontend</h1>
                <form onSubmit={handleSubmit} className="flex flex-col justify-center gap-7">
                    <label  className="flex flex-col">
                        Ingresa tu correo
                        <input
                        type="text"
                        name="email"
                        placeholder="Email"
                        value={form.email}
                        onChange={handleChange}
                    />

                    </label>

                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={form.password}
                        onChange={handleChange}
                    />
                    <button className="bg-slate-50" type="submit">Login</button>
                </form>
            </div>
        </div>

    );
}

export default LoginPages;