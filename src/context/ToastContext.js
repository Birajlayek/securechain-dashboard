import React, { createContext, useContext, useState } from 'react';
import Toast from '../components/Toast';

const ToastContext = createContext();

export const ToastProvider = ({ children }) => {
    const [toasts, setToasts] = useState([]);

    const addToast = (message, type) => {
        const id = Date.now();
        // Add new toast to the top, limit to 5 toasts
        setToasts(prev => [{ id, message, type }, ...prev].slice(0, 5));
    };

    const dismissToast = (id) => {
        setToasts(prev => prev.filter(t => t.id !== id));
    };

    return (
        <ToastContext.Provider value={addToast}>
            {children}
            <div className="fixed top-5 right-5 z-[100] space-y-3">
                {toasts.map(toast => (
                    <Toast key={toast.id} {...toast} onDismiss={() => dismissToast(toast.id)} />
                ))}
            </div>
        </ToastContext.Provider>
    );
};

export const useToasts = () => useContext(ToastContext);