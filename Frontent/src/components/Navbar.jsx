import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

const Navbar = () => {
    const navigate = useNavigate();

    const logout = async () => {
        try {
            await api.post("/auth/logout");
            navigate("/login");
        } catch (error) {
            alert("Logout failed");
        }
    };

    return (
        <nav className="bg-white border-b border-slate-200">
            <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
                <Link
                    to="/"
                    className="text-xl font-bold text-indigo-600"
                >
                    ResumeAI
                </Link>

                <div className="flex items-center gap-5">
                    <Link
                        to="/"
                        className="text-slate-600 hover:text-indigo-600"
                    >
                        Dashboard
                    </Link>

                    <Link
                        to="/history"
                        className="text-slate-600 hover:text-indigo-600"
                    >
                        History
                    </Link>

                    <button
                        onClick={logout}
                        className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
                    >
                        Logout
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;