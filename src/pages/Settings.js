import React, { useState, useRef } from 'react';
import { useToasts } from '../context/ToastContext';

const Settings = ({ user, setUser }) => {
    const [formState, setFormState] = useState(user);
    const avatarInputRef = useRef(null);
    const addToast = useToasts();

    const handleChange = (e) => {
        setFormState({ ...formState, [e.target.name]: e.target.value });
    }

    const handleAvatarChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormState({ ...formState, avatarUrl: reader.result });
            };
            reader.readAsDataURL(file);
        }
    }

    const handleSave = (e) => {
        e.preventDefault();
        setUser(formState);
        addToast("Profile updated successfully!", "success");
    }

    return (
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-lg animate-fadeIn">
            <form onSubmit={handleSave}>
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Profile Settings</h2>
                <div className="flex items-center mb-6">
                    <img src={formState.avatarUrl} className="h-20 w-20 rounded-full object-cover ring-4 ring-pink-200" alt="Avatar"/>
                    <input type="file" ref={avatarInputRef} onChange={handleAvatarChange} className="hidden" accept="image/*" />
                    <button type="button" onClick={() => avatarInputRef.current.click()} className="ml-6 bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50">Change Picture</button>
                </div>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Seller Name</label>
                        <input type="text" name="name" value={formState.name} onChange={handleChange} className="mt-1 w-full px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Store Name</label>
                        <input type="text" name="storeName" value={formState.storeName} onChange={handleChange} className="mt-1 w-full px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Email Address</label>
                        <input type="email" name="email" value={formState.email} readOnly className="mt-1 w-full px-4 py-2 bg-gray-200 border border-gray-300 rounded-lg cursor-not-allowed" />
                    </div>
                    <div className="pt-4 flex justify-end">
                        <button type="submit" className="bg-pink-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-pink-700">Save Changes</button>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default Settings;