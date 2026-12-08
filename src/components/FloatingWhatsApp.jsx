import React from 'react';
import { useLocation } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import './FloatingWhatsApp.css';

const FloatingWhatsApp = () => {
    const { pathname } = useLocation();

    // Hide on /order so it doesn't compete with the primary WhatsApp order form button
    if (pathname === '/order') {
        return null;
    }

    return (
        <a
            href="https://wa.me/233248848770?text=Hi%2C%20I%20would%20like%20to%20inquire%20about%20Queensons%20Foods"
            className="floating-whatsapp"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
        >
            <div className="whatsapp-icon-bg">
                <MessageCircle size={32} color="white" />
            </div>
            <span className="tooltip">Chat with us</span>
        </a>
    );
};

export default FloatingWhatsApp;
