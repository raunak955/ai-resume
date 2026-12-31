import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

const Login = () => {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await api.post("/auth/login", form);
            navigate("/");
        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Login failed"
            );
        }
    };

    const inputStyle =
        "w-full px-4 py-3 border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500";

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg space-y-5"
            >
                <h2 className="text-3xl font-bold text-center text-slate-800">
                    Welcome Back
                </h2>

                <p className="text-center text-slate-500">
                    Login to your account
                </p>

                <input
                    type="email"
                    name="email"
                    placeholder="Enter email"
                    value={form.email}
                    onChange={handleChange}
                    className={inputStyle}
                    required
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Enter password"
                    value={form.password}
                    onChange={handleChange}
                    className={inputStyle}
                    required
                />

                <button
                    type="submit"
                    className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 transition"
                >
                    Login
                </button>

                <p className="text-center text-slate-500">
                    New user?{" "}
                    <Link
                        to="/register"
                        className="text-indigo-600 font-semibold"
                    >
                        Register
                    </Link>
                </p>
            </form>
        </div>
    );
};

export default Login;