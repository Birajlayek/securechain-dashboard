import React from 'react';
import { Icons } from './Icons';
import NavLink from './NavLink';

const Sidebar = ({ user, activeTab, setActiveTab, onLogout }) => (
    <div className="w-64 bg-white shadow-lg flex-col hidden sm:flex h-screen">
        <div className="p-6 flex items-center justify-center border-b">
            <Icons.ShieldCheck className="text-pink-500 h-8 w-8 mr-2" />
            <h1 className="text-2xl font-bold text-gray-800">Secure<span className="text-pink-500">Chain</span></h1>
        </div>
        <nav className="flex-1 px-4 py-6 space-y-2">
            <NavLink id="dashboard" text="Dashboard" icon={<Icons.Home />} activeTab={activeTab} setActiveTab={setActiveTab} />
            <NavLink id="new-verification" text="New Verification" icon={<Icons.PlusCircle />} activeTab={activeTab} setActiveTab={setActiveTab} />
            <NavLink id="shipment-ledger" text="Shipment Ledger" icon={<Icons.Archive />} activeTab={activeTab} setActiveTab={setActiveTab} />
            <NavLink id="settings" text="Settings" icon={<Icons.Settings />} activeTab={activeTab} setActiveTab={setActiveTab} />
        </nav>
        <div className="p-4 border-t space-y-4">
            <div className="flex items-center">
                <img className="h-10 w-10 rounded-full object-cover ring-2 ring-pink-200" src={user.avatarUrl} alt="Seller Avatar" />
                <div className="ml-3">
                    <p className="text-sm font-medium text-gray-800">{user.name}</p>
                    <p className="text-xs text-gray-500">{user.storeName}</p>
                </div>
            </div>
            <button onClick={onLogout} className="w-full flex items-center justify-center px-4 py-2.5 text-gray-700 rounded-lg hover:bg-red-50 hover:text-red-600 transition-colors duration-200">
                <Icons.LogOut />
                <span className="ml-3">Logout</span>
            </button>
        </div>
    </div>
);

export default Sidebar;