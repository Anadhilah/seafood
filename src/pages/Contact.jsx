import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Instagram, Facebook, Video, Clock, Navigation } from 'lucide-react';
import './Contact.css';

const Contact = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="page-container"
        >
            <div className="container">
                <div className="section-header-center">
                    <span className="section-eyebrow">Reach Out</span>
                    <h1 className="section-title">Get In Touch</h1>
                    <p className="section-subtitle" style={{ marginBottom: 0 }}>
                        Visit our shop in Gbawe, call us directly, or connect with us on social media.
                    </p>
                </div>

                <div className="contact-grid">
                    <div className="glass-card contact-card">
                        <h2 className="contact-card-title">Contact Information</h2>

                        <div className="contact-item">
                            <div className="contact-icon-badge">
                                <MapPin size={22} aria-hidden="true" />
                            </div>
                            <div>
                                <h3>Visit Us</h3>
                                <p>Top Base Rd, Gbawe, Ghana</p>
                            </div>
                        </div>

                        <div className="contact-item">
                            <div className="contact-icon-badge">
                                <Clock size={22} aria-hidden="true" />
                            </div>
                            <div>
                                <h3>Opening Hours</h3>
                                <p>Mon – Fri: 8:00 AM – 6:00 PM</p>
                                <p>Saturday: 8:00 AM – 8:00 PM (Frying Available)</p>
                            </div>
                        </div>

                        <div className="contact-item">
                            <div className="contact-icon-badge">
                                <Phone size={22} aria-hidden="true" />
                            </div>
                            <div>
                                <h3>Call &amp; WhatsApp</h3>
                                <p><a href="tel:+233248848770">024 884 8770</a></p>
                                <p><a href="tel:+233248990319">024 899 0319</a></p>
                            </div>
                        </div>

                        <div className="contact-item">
                            <div className="contact-icon-badge">
                                <Mail size={22} aria-hidden="true" />
                            </div>
                            <div>
                                <h3>Email Us</h3>
                                <p><a href="mailto:fiifiqueenson@gmail.com">fiifiqueenson@gmail.com</a></p>
                            </div>
                        </div>

                        <div className="contact-social-section">
                            <h3>Follow Us</h3>
                            <div className="contact-social-links">
                                <a
                                    href="https://www.instagram.com/queensonsfoods"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Queensons Foods on Instagram"
                                    className="contact-social-btn"
                                >
                                    <Instagram size={20} />
                                </a>
                                <a
                                    href="https://www.facebook.com/share/17roUtjmyC"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Queensons Foods on Facebook"
                                    className="contact-social-btn"
                                >
                                    <Facebook size={20} />
                                </a>
                                <a
                                    href="https://www.tiktok.com/@queensonsfood"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Queensons Foods on TikTok"
                                    className="contact-social-btn"
                                >
                                    <Video size={20} />
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="glass-card contact-map-card">
                        <iframe
                            title="Queensons Foods Location"
                            src="https://maps.google.com/maps?q=Top+Base+Rd,+Gbawe,+Ghana&t=&z=15&ie=UTF8&iwloc=&output=embed"
                            width="100%"
                            height="100%"
                            style={{ border: 0, borderRadius: 'var(--radius-md)', minHeight: '360px' }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
                        <a
                            href="https://maps.google.com/?q=Top+Base+Rd,+Gbawe,+Ghana"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary contact-directions-btn"
                        >
                            <Navigation size={17} style={{ marginRight: '0.5rem' }} />
                            Get Directions in Google Maps
                        </a>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default Contact;
