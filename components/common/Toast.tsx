import React, { useState, useEffect } from 'react';

interface ToastProps {
    message: string;
    show: boolean;
    onClose: () => void;
    duration?: number;
}

const Toast: React.FC<ToastProps> = ({ message, show, onClose, duration = 6000 }) => {
    const [isExiting, setIsExiting] = useState(false);

    useEffect(() => {
        if (show) {
            setIsExiting(false);
            const timer = setTimeout(() => {
                handleClose();
            }, duration);
            return () => clearTimeout(timer);
        }
    }, [show, duration]);
    
    const handleClose = () => {
        setIsExiting(true);
        setTimeout(() => {
            onClose();
            setIsExiting(false);
        }, 300); // Match animation duration
    };

    if (!show) {
        return null;
    }

    return (
        <div className={`toast-container ${isExiting ? 'toast-exit' : 'toast-enter'}`}>
            <p className="toast-message">{message}</p>
            <button onClick={handleClose} className="toast-close-btn" aria-label="Dismiss">&times;</button>
        </div>
    );
};

export default Toast;