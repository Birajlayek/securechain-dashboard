import React, { useEffect } from 'react';
import { Icons } from './Icons';

const Toast = ({ message, type = 'success', onDismiss }) => {
    const colors = {
        success: { bg: 'bg-green-100', text: 'text-green-800', border: 'border-green-400' },
        error: { bg: 'bg-red-100', text: 'text-red-800', border: 'border-red-400' }
    };
    const selectedColor = colors[type];

    useEffect(() => {
        const timer = setTimeout(onDismiss, 3000); // Increased duration
        return () => clearTimeout(timer);
    }, [onDismiss]);

    return (
        <div className={`p-4 rounded-lg border shadow-lg animate-slideInRight ${selectedColor.bg} ${selectedColor.text} ${selectedColor.border}`}>
            <div className="flex items-center">
                {type === 'success' ? <Icons.CheckCircle className="h-5 w-5 mr-2" /> : <Icons.AlertCircle className="h-5 w-5 mr-2" />}
                <p className="font-medium">{message}</p>
                <button onClick={onDismiss} className="ml-4 -mr-2 -my-2 p-2 text-lg font-semibold hover:bg-black/10 rounded-full">&times;</button>
            </div>
        </div>
    );
};

export default Toast;