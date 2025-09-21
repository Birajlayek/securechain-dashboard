import React, { useState } from 'react';
import { useToasts } from '../context/ToastContext';
import { Icons } from '../components/Icons';

const LoginScreen = ({ onLogin }) => {
    const [password, setPassword] = useState("password");
    const [isLoggingIn, setIsLoggingIn] = useState(false);
    const addToast = useToasts();

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsLoggingIn(true);
        setTimeout(() => {
            if (password === 'password') {
                onLogin({
                    name: 'Ananya Sharma',
                    email: 'seller@meesho.com',
                    storeName: 'Surat Sarees Inc.',
                    avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80'
                });
            } else {
                addToast("Invalid credentials. Please try again.", "error");
                setIsLoggingIn(false);
            }
        }, 1000);
    }

    return (
        <div className="min-h-screen login-bg flex items-center justify-center animate-fadeIn p-4">
            <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl">
                <div className="flex items-center justify-center mb-6">
                    <Icons.ShieldCheck className="text-pink-500 h-10 w-10 mr-3" />
                    <h1 className="text-3xl font-bold text-gray-800">Secure<span className="text-pink-500">Chain</span></h1>
                </div>
                <p className="text-center text-gray-500 mb-8">Seller Dashboard Login</p>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Email Address</label>
                        <input type="email" defaultValue="seller@meesho.com" required className="mt-1 w-full px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Password</label>
                        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="mt-1 w-full px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500" />
                    </div>
                    <button type="submit" disabled={isLoggingIn} className="w-full bg-pink-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-pink-700 flex items-center justify-center disabled:bg-pink-400 transition-colors">
                        {isLoggingIn ? <Icons.Loader /> : 'Login'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default LoginScreen;