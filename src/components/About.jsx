import React from 'react';
import { Anchor, ShieldCheck, Heart } from 'lucide-react';
import './About.css';

const About = () => {
    return (
        <section id="about" className="section-padding about-section">
            <div className="container">
                <div className="about-header text-center">
                    <h2 className="section-title">Who We Are</h2>
                    <div className="divider mx-auto"></div>
                </div>

                <div className="about-content grid">
                    <div className="about-text-container">
                        <h3 className="about-subtitle">Pioneering Freshness Since 2020</h3>
                        <p className="about-text">
                            Queensons Foods has been proudly serving customers with premium seafood since 2020.
                            With deep-rooted expertise in the fish market industry, we are steadfast in our commitment
                            to delivering fresh, hygienic, and high-quality seafood directly from the ocean to your table.
                        </p>
                        <p className="about-text">
                            Our rigorous preservation process ensures peak freshness and safety, preserving the natural taste of the sea.
                            Beyond sales, our frying services are celebrated for their meticulous preparation and delightful flavor,
                            crafted to exceed customer expectations.
                        </p>
                        <p className="about-text">
                            We operate on the pillars of <strong>Quality, Affordability, and Excellence</strong>.
                            Our goal is simple: to provide deliciously fresh seafood that creates lasting memories
                            and keeps our valued customers coming back for more.
                        </p>

                        <div className="features-grid">
                            <div className="feature-item">
                                <Anchor className="feature-icon" />
                                <span>Ocean Fresh</span>
                            </div>
                            <div className="feature-item">
                                <ShieldCheck className="feature-icon" />
                                <span>Hygienically Preserved</span>
                            </div>
                            <div className="feature-item">
                                <Heart className="feature-icon" />
                                <span>Customer Loved</span>
                            </div>
                        </div>
                    </div>

                    <div className="about-visual">
                        <div className="image-card">
                            <img
                                src="https://images.unsplash.com/photo-1549488344-c7373f248cbf?q=80&w=2070&auto=format&fit=crop"
                                alt="Fresh Seafood Market"
                                className="about-img"
                            />
                            <div className="experience-badge">
                                <span className="years">4+</span>
                                <span className="label">Years of<br />Service</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
