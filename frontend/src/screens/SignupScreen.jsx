import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import FormContainer from '../components/FormContainer';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { setCredentials } from '../slices/userSlice';
import axiosInstance from '../axios';

const SignupScreen = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { userInfo } = useSelector((state) => state.user);

    useEffect(() => {
        if (userInfo) {
            navigate('/');
        }
    }, [navigate, userInfo]);

    const submit_Handle = async (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            toast.error('Passwords do not match!');
        } else {
            const formData = new FormData();
            formData.append('name', name);
            formData.append('email', email);
            formData.append('password', password);
            try {
                const { data } = await axiosInstance.post('/users/', formData, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });

                dispatch(setCredentials(data));
                navigate('/');
                toast.success('Account created successfully!');
            } catch (err) {
                toast.error(err?.response?.data?.message || err.message);
            }
        }
    };

    return (
        <FormContainer>
            <div className="text-center mb-8">
                <h1 className="text-3xl font-extrabold text-gray-900">Sign Up</h1>
                <p className="text-sm text-gray-500 mt-2 flex justify-center items-center gap-2">
                    <span className="w-8 h-px bg-gray-300"></span>
                    Create your new account
                    <span className="w-8 h-px bg-gray-300"></span>
                </p>
            </div>

            <form onSubmit={submit_Handle} className="space-y-5">
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5" htmlFor="name">Full Name</label>
                    <input
                        id="name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-4 focus:ring-blue-600/20 focus:border-blue-500 outline-none transition-all shadow-sm bg-gray-50/50"
                    />
                </div>

                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5" htmlFor="email">Email Address</label>
                    <input
                        id="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-4 focus:ring-blue-600/20 focus:border-blue-500 outline-none transition-all shadow-sm bg-gray-50/50"
                    />
                </div>

                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5" htmlFor="password">Password</label>
                    <input
                        id="password"
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-4 focus:ring-blue-600/20 focus:border-blue-500 outline-none transition-all shadow-sm bg-gray-50/50"
                    />
                </div>

                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5" htmlFor="confirmPassword">Confirm Password</label>
                    <input
                        id="confirmPassword"
                        type="password"
                        required
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-4 focus:ring-blue-600/20 focus:border-blue-500 outline-none transition-all shadow-sm bg-gray-50/50"
                    />
                </div>

                <button
                    type="submit"
                    className="w-full flex justify-center py-3.5 px-4 border border-transparent rounded-xl shadow-lg shadow-blue-600/30 text-base font-bold text-white  bg-gradient-to-r from-[#636B2F] to-[#3D4721] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all active:scale-[0.98] mt-8"
                >
                    Create Account
                </button>
            </form>

            <div className="mt-8 pt-6 border-t border-gray-100 text-center text-sm text-gray-600">
                Already have an account?{' '}
                <Link to="/login" className="font-bold text-blue-600 hover:text-blue-700 transition-colors ml-1 hover:underline">
                    Sign In
                </Link>
            </div>
        </FormContainer>
    );
};

export default SignupScreen;
