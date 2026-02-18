import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Instagram, Facebook, Video } from 'lucide-react';

const Contact = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="page-container section-padding"
            style={{ paddingTop: '120px' }}
        >
            <div className="container">
                <h2 className="section-title">Get In Touch</h2>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px', alignItems: 'start' }}>
                    <div className="glass-card" style={{ padding: '40px' }}>
                        <h3 style={{ marginBottom: '30px', color: 'var(--primary-dark)', fontSize: '1.5rem', borderBottom: '2px solid var(--primary-light)', paddingBottom: '10px' }}>Contact Info</h3>

                        <div style={{ display: 'flex', gap: '20px', marginBottom: '25px', alignItems: 'flex-start' }}>
                            <MapPin size={24} color="var(--primary)" />
                            <div>
                                <h4 style={{ fontSize: '1.1rem', marginBottom: '5px' }}>Visit Us</h4>
                                <p style={{ color: 'var(--text-body)' }}>Top Base Rd, Gbawe, Ghana</p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '20px', marginBottom: '25px', alignItems: 'flex-start' }}>
                            <Phone size={24} color="var(--primary)" />
                            <div>
                                <h4 style={{ fontSize: '1.1rem', marginBottom: '5px' }}>Call & WhatsApp</h4>
                                <p style={{ color: 'var(--text-body)' }}>024 884 8770</p>
                                <p style={{ color: 'var(--text-body)' }}>024 899 0319</p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '20px', marginBottom: '30px', alignItems: 'flex-start' }}>
                            <Mail size={24} color="var(--primary)" />
                            <div>
                                <h4 style={{ fontSize: '1.1rem', marginBottom: '5px' }}>Email Us</h4>
                                <p style={{ color: 'var(--text-body)' }}>fiifiqueenson@gmail.com</p>
                            </div>
                        </div>

                        <h4 style={{ marginBottom: '15px' }}>Follow Us</h4>
                        <div style={{ display: 'flex', gap: '15px' }}>
                            <a href="#" className="social-btn" style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}><Instagram size={20} /></a>
                            <a href="#" className="social-btn" style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}><Facebook size={20} /></a>
                            <a href="#" className="social-btn" style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}><Video size={20} /></a>
                        </div>
                    </div>

                    <div className="glass-card" style={{ padding: '10px', height: '400px', overflow: 'hidden' }}>
                        <iframe
                            title="Queensons Foods Location"
                            src="https://maps.google.com/maps?q=Top+Base+Rd,+Gbawe,+Ghana&t=&z=15&ie=UTF8&iwloc=&output=embed"
                            width="100%"
                            height="100%"
                            style={{ border: 0, borderRadius: 'var(--radius-lg)' }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade">
                        </iframe>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default Contact;
