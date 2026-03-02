import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../axios";
import { setCredentials } from "../../slices/adminSlice";
import { toast, ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { FaShieldAlt } from "react-icons/fa";

const AdminLogin = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { adminInfo, isAdmin } = useSelector((state) => state.admin);

    useEffect(() => {
        if (adminInfo && isAdmin) {
            navigate("/adminHome");
        }
    }, [navigate, adminInfo, isAdmin]);


    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axiosInstance.post("admin/login", { email, password });
            dispatch(setCredentials(res.data));
            navigate("/adminHome");
            toast.success("Admin Logged in Successfully");
        } catch (err) {
            if (err.response) {
                toast.error(err.response.data.error || err.response.data.message || "Login failed");
            }
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-slate-900 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-800 via-slate-900 to-black font-sans px-4">
            <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} />
            <div className="max-w-md w-full bg-slate-800/80 backdrop-blur-xl p-10 rounded-3xl border border-slate-700/50 shadow-2xl shadow-black/50">
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-teal-500/20 text-teal-400 mb-4 ring-1 ring-teal-500/30">
                        <FaShieldAlt className="text-3xl" />
                    </div>
                    <h2 className="text-3xl font-bold tracking-tight text-white">
                        Admin Portal
                    </h2>
                    <p className="text-slate-400 mt-2 text-sm">Sign in with administrator credentials</p>
                </div>

                <form className="space-y-6" onSubmit={handleSubmit}>
                    <div>
                        <label className="block text-slate-300 font-medium mb-2 text-sm">
                            Administrator Email
                        </label>
                        <input
                            type="email"
                            required
                            className="w-full px-4 py-3 bg-slate-900/50 text-white placeholder-slate-500 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                            onChange={(e) => setEmail(e.target.value)}
                            value={email}
                            placeholder="admin@example.com"
                        />
                    </div>

                    <div>
                        <label className="block text-slate-300 font-medium mb-2 text-sm">
                            Password
                        </label>
                        <input
                            type="password"
                            required
                            className="w-full px-4 py-3 bg-slate-900/50 text-white placeholder-slate-500 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                            onChange={(e) => setPassword(e.target.value)}
                            value={password}
                            placeholder="••••••••"
                            autoComplete="current-password"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full py-3.5 px-4 bg-teal-600 text-white font-bold rounded-xl hover:bg-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 focus:ring-offset-slate-900 shadow-lg shadow-teal-600/20 transition-all duration-200 mt-8 active:scale-[0.98]"
                    >
                        Secure Login
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AdminLogin;