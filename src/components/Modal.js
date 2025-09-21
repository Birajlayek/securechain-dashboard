import React, { useEffect } from 'react';
import { Icons } from './Icons';
import HistoryItem from './HistoryItem';

const Modal = ({ isOpen, onClose, children, title = "Product Passport" }) => {
    useEffect(() => {
        const handleEsc = (event) => {
            if (event.keyCode === 27) onClose();
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [onClose]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60" onClick={onClose}>
            <div className="bg-white rounded-lg shadow-2xl w-full max-w-2xl m-4 animate-slideUp" onClick={(e) => e.stopPropagation()}>
                <div className="p-6 border-b flex justify-between items-center bg-gray-50 rounded-t-lg">
                    <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-full hover:bg-gray-200">
                        <Icons.X />
                    </button>
                </div>
                <div className="p-6 max-h-[70vh] overflow-y-auto">{children}</div>
            </div>
        </div>
    );
};

// A specialized version of the Modal for showing shipment details.
export const ShipmentDetailModal = ({ isOpen, onClose, shipment }) => {
    if (!shipment) return null;

    return (
        <Modal isOpen={isOpen} onClose={onClose}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 text-sm border-b pb-6">
                <div className="flex items-start">
                    <Icons.ShoppingCart className="h-4 w-4 mr-2 mt-0.5 text-gray-400" />
                    <p><span className="text-gray-500">Order ID:</span><br /><span className="font-mono">{shipment.orderId}</span></p>
                </div>
                <div className="flex items-start">
                    <Icons.Key className="h-4 w-4 mr-2 mt-0.5 text-gray-400" />
                    <p><span className="text-gray-500">Item ID:</span><br /><span className="font-mono">{shipment.itemId}</span></p>
                </div>
            </div>
            <div>
                {shipment.history.map((entry, i) => (
                    <HistoryItem key={i} entry={entry} isLastItem={i === shipment.history.length - 1} />
                ))}
            </div>
        </Modal>
    );
};

export default Modal;