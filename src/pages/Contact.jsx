import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Instagram, Facebook, Video } from 'lucide-react';

const Contact = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="page-container"
        >
            <div className="container">
                <h1 className="section-title">Get In Touch</h1>
                <p className="section-subtitle">
                    Visit our shop in Gbawe, call us directly, or reach out on social media.
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '2rem', alignItems: 'start' }}>
                    <div className="glass-card" style={{ padding: '2.25rem' }}>
                        <h2 style={{ marginBottom: '1.75rem', color: 'var(--primary-dark)', fontSize: '1.5rem', borderBottom: '2px solid var(--primary-light)', paddingBottom: '0.6rem' }}>Contact Info</h2>

                        <div style={{ display: 'flex', gap: '1.25rem', marginBottom: '1.5rem', alignItems: 'flex-start' }}>
                            <MapPin size={24} color="var(--primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
                            <div>
                                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>Visit Us</h3>
                                <p style={{ color: 'var(--text-body)' }}>Top Base Rd, Gbawe, Ghana</p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '1.25rem', marginBottom: '1.5rem', alignItems: 'flex-start' }}>
                            <Phone size={24} color="var(--primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
                            <div>
                                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>Call & WhatsApp</h3>
                                <p style={{ color: 'var(--text-body)' }}><a href="tel:+233248848770">024 884 8770</a></p>
                                <p style={{ color: 'var(--text-body)' }}><a href="tel:+233248990319">024 899 0319</a></p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '1.25rem', marginBottom: '1.75rem', alignItems: 'flex-start' }}>
                            <Mail size={24} color="var(--primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
                            <div>
                                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>Email Us</h3>
                                <p style={{ color: 'var(--text-body)' }}><a href="mailto:fiifiqueenson@gmail.com">fiifiqueenson@gmail.com</a></p>
                            </div>
                        </div>

                        <h3 style={{ fontSize: '1.05rem', marginBottom: '0.85rem' }}>Follow Us</h3>
                        <div style={{ display: 'flex', gap: '0.9rem' }}>
                            <a
                                href="https://www.instagram.com/queensonsfoods"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Queensons Foods on Instagram"
                                style={{ width: '42px', height: '42px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}
                            >
                                <Instagram size={20} />
                            </a>
                            <a
                                href="https://www.facebook.com/share/17roUtjmyC"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Queensons Foods on Facebook"
                                style={{ width: '42px', height: '42px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}
                            >
                                <Facebook size={20} />
                            </a>
                            <a
                                href="https://www.tiktok.com/@queensonsfood"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Queensons Foods on TikTok"
                                style={{ width: '42px', height: '42px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}
                            >
                                <Video size={20} />
                            </a>
                        </div>
                    </div>

                    <div className="glass-card" style={{ padding: '0.65rem', height: '420px', overflow: 'hidden' }}>
                        <iframe
                            title="Queensons Foods Location"
                            src="https://maps.google.com/maps?q=Top+Base+Rd,+Gbawe,+Ghana&t=&z=15&ie=UTF8&iwloc=&output=embed"
                            width="100%"
                            height="100%"
                            style={{ border: 0, borderRadius: 'var(--radius-md)' }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default Contact;
