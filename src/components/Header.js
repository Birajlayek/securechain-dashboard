import React, { useState, useEffect, useRef } from 'react';
import { Icons } from './Icons';

const Header = ({ activeTab, allShipments, setActiveTab, openShipmentDetails, hasUnreadNotifications, onNotificationsRead, onMenuClick }) => {
    const [isNotificationsOpen, setNotificationsOpen] = useState(false);
    const notificationRef = useRef(null);
    const titles = { dashboard: 'Dashboard', 'new-verification': 'New Dispatch Verification', 'shipment-ledger': 'Shipment Ledger', settings: "Profile Settings" };
    const disputedShipments = allShipments.filter(s => s.status === 'Disputed');

    const handleNotificationClick = (shipment) => {
        setActiveTab('shipment-ledger');
        openShipmentDetails(shipment);
        setNotificationsOpen(false);
    }

    const toggleNotifications = () => {
        setNotificationsOpen(prev => {
            if (!prev) onNotificationsRead();
            return !prev;
        });
    };

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (notificationRef.current && !notificationRef.current.contains(event.target)) {
                setNotificationsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [notificationRef]);

    return (
        <header className="bg-white shadow-sm p-4 flex justify-between items-center z-10">
            <div className="flex items-center">
                <button onClick={onMenuClick} className="mr-4 sm:hidden text-gray-600"><Icons.Menu /></button>
                <h2 className="text-xl font-semibold text-gray-800 capitalize">{titles[activeTab]}</h2>
            </div>
            <div className="relative" ref={notificationRef}>
                <button onClick={toggleNotifications} className="relative p-2 rounded-full hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-pink-500">
                    <Icons.Bell />
                    {hasUnreadNotifications && <span className="absolute top-2 right-2 flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span><span className="relative inline-flex rounded-full h-2 w-2 bg-pink-500"></span></span>}
                </button>
                {isNotificationsOpen && (
                    <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl border animate-slideUp">
                        <div className="p-4 font-semibold border-b">Disputed Cases ({disputedShipments.length})</div>
                        <div className="p-2 max-h-64 overflow-y-auto">
                            {disputedShipments.length > 0 ? disputedShipments.map(s => (
                                <div key={s.orderId} onClick={() => handleNotificationClick(s)} className="p-2 flex items-center hover:bg-gray-50 rounded-md cursor-pointer">
                                    <img src={s.imageUrl} className="h-10 w-10 rounded-md object-cover mr-3" alt={s.itemId} />
                                    <div>
                                        <p className="text-sm font-medium">{s.itemId}</p>
                                        <p className="text-xs text-red-500">Action Required</p>
                                    </div>
                                </div>
                            )) : <p className="p-4 text-sm text-gray-500">No new disputed cases.</p>}
                        </div>
                    </div>
                )}
            </div>
        </header>
    );
};

export default Header;