import React from 'react';

const NavLink = ({ id, text, icon, activeTab, setActiveTab }) => (
    <a href="#" onClick={(e) => { e.preventDefault(); setActiveTab(id); }}
        className={`flex items-center px-4 py-2.5 text-gray-700 rounded-lg transition-colors duration-200 ${activeTab === id ? 'bg-pink-100 text-pink-600 font-semibold' : 'hover:bg-gray-100 hover:text-gray-900'}`}>
        <span className="mr-3">{icon}</span>
        {text}
    </a>
);

export default NavLink;