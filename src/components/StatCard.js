import React from 'react';

const StatCard = ({ title, value, icon, color, onClick }) => (
    <div className={`bg-white p-6 rounded-xl shadow-lg flex items-center transform hover:-translate-y-1 transition-transform duration-300 ${onClick ? 'cursor-pointer' : ''}`} onClick={onClick}>
        <div className={`p-3 rounded-full mr-4 ${color.bg}`}>
            {React.cloneElement(icon, { className: `h-6 w-6 ${color.text}` })}
        </div>
        <div>
            <p className="text-sm text-gray-500">{title}</p>
            <p className="text-2xl font-bold text-gray-800">{value}</p>
        </div>
    </div>
);

export default StatCard;