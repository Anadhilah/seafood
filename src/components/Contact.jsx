import React from 'react';
import { MapPin, Phone, Mail, Facebook, Instagram, Video } from 'lucide-react';
import './Contact.css';

const Contact = () => {
    return (
        <section id="contact" className="contact-section section-padding">
            <div className="container">
                <h2 className="section-title text-center">Get In Touch</h2>
                <div className="contact-grid">
                    <div className="contact-info">
                        <div className="info-card">
                            <h3 className="info-title">Visit Us</h3>
                            <div className="info-item">
                                <MapPin className="info-icon" />
                                <p>Top Base Rd, Gbawe, Ghana</p>
                            </div>
                            <div className="info-item">
                                <Phone className="info-icon" />
                                <p>024 884 8770 / 024 899 0319</p>
                            </div>
                            <div className="info-item">
                                <Mail className="info-icon" />
                                <p>fiifiqueenson@gmail.com</p>
                            </div>
                        </div>

                        <div className="social-card">
                            <h3 className="info-title">Follow Us</h3>
                            <div className="social-links">
                                <a href="https://www.tiktok.com/@queensonsfood?_r=1&_t=ZS-93ug5HCQhYT" target="_blank" rel="noopener noreferrer" className="social-link tiktok">
                                    <Video size={24} />
                                </a>
                                <a href="https://www.instagram.com/queensonsfoods?igsh=eHp1ZTZyZGN3MDgw" target="_blank" rel="noopener noreferrer" className="social-link instagram">
                                    <Instagram size={24} />
                                </a>
                                <a href="https://www.facebook.com/share/17roUtjmyC/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="social-link facebook">
                                    <Facebook size={24} />
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="map-container">
                        <iframe
                            title="Queensons Foods Location"
                            src="https://maps.google.com/maps?q=Top+Base+Rd,+Gbawe,+Ghana&t=&z=15&ie=UTF8&iwloc=&output=embed"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade">
                        </iframe>
                    </div>
                </div>
            </div>

            <footer className="footer">
                <div className="container footer-content">
                    <div className="footer-logo">
                        <span className="logo-text">Queensons Foods</span>
                        <span className="motto">Deliciously Fresh Seafood</span>
                    </div>
                    <div className="copyright">
                        &copy; {new Date().getFullYear()} Queensons Foods. All rights reserved.
                    </div>
                </div>
            </footer>
        </section>
    );
};

export default Contact;
