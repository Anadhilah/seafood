import React from 'react';
import { MessageCircle } from 'lucide-react';
import './FloatingWhatsApp.css';

const FloatingWhatsApp = () => {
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
