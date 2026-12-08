import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Anchor, ShieldCheck, Award, HeartHandshake, ArrowRight } from 'lucide-react';
import aboutImg from '../Images/about.jpg';
import './About.css';

const values = [
    { icon: Award, label: 'Ocean-Fresh Quality' },
    { icon: ShieldCheck, label: 'Strict Hygiene' },
    { icon: HeartHandshake, label: 'Fair Pricing' },
];

const About = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="page-container about-page"
        >
            <div className="container">
                <div className="section-header-center">
                    <span className="section-eyebrow">Since 2020</span>
                    <h1 className="section-title">Our Story</h1>
                    <p className="section-subtitle" style={{ marginBottom: 0 }}>
                        Delivering fresh, hygienic, and high-quality seafood straight from the sea to your table.
                    </p>
                </div>

                <div className="glass-card about-card-custom about-card-layout">
                    <div className="about-bg-anchor" aria-hidden="true">
                        <Anchor size={300} />
                    </div>

                    <div className="grid-2 about-grid">
                        <div className="about-image-frame">
                            <img src={aboutImg} alt="Fresh seafood at Queensons Foods" />
                        </div>

                        <div>
                            <p className="about-lead">
                                <strong>Queensons Foods</strong> has been proudly serving customers since 2020. With years of experience in the fish market industry, we are committed to delivering fresh, hygienic, and high-quality seafood directly from the sea to your table.
                            </p>

                            <p className="about-body">
                                Our preservation process ensures freshness and safety, while our Saturday frying services are carefully prepared to meet customer satisfaction. We believe in quality, affordability, and excellent customer service.
                            </p>

                            <div className="about-values-list">
                                {values.map((val) => {
                                    const Icon = val.icon;
                                    return (
                                        <span key={val.label} className="about-value-pill">
                                            <Icon size={16} aria-hidden="true" />
                                            {val.label}
                                        </span>
                                    );
                                })}
                            </div>

                            <Link to="/order" className="btn-primary">
                                Order Fresh Seafood <ArrowRight size={18} style={{ marginLeft: '0.5rem' }} />
                            </Link>
                        </div>
                    </div>

                    <div className="about-quote-container about-quote-spacing">
                        <p className="about-quote-text">
                            &ldquo;Deliciously Fresh Seafood.&rdquo;
                        </p>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default About;
