import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, Truck, ShieldCheck, ArrowRight, Flame } from 'lucide-react';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero">
            <div className="container hero-inner">
                <div className="hero-content">
                    <motion.span
                        initial={{ y: 16, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.5 }}
                        className="hero-subtitle"
                    >
                        <Sparkles size={14} aria-hidden="true" />
                        Deliciously Fresh Seafood • Since 2020
                    </motion.span>
                    <motion.h1
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.08 }}
                        className="hero-title"
                    >
                        Queensons Foods
                    </motion.h1>
                    <motion.p
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.16 }}
                        className="hero-description"
                    >
                        Ocean-fresh Grouper, Red Snapper, Prawns, and Saturday fried seafood — hygienically preserved and delivered from the sea to your table.
                    </motion.p>
                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.24 }}
                        className="hero-actions"
                    >
                        <Link to="/order" className="btn-primary hero-cta">
                            Order Yours Now <ArrowRight size={18} style={{ marginLeft: '0.5rem' }} />
                        </Link>
                        <Link to="/services" className="btn-secondary hero-secondary-cta">
                            Explore Services
                        </Link>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ y: 24, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.35 }}
                    className="hero-trust-bar"
                >
                    <div className="trust-item">
                        <ShieldCheck size={18} className="trust-icon" aria-hidden="true" />
                        <span>100% Hygienically Preserved</span>
                    </div>
                    <div className="trust-divider" aria-hidden="true" />
                    <div className="trust-item">
                        <Truck size={18} className="trust-icon" aria-hidden="true" />
                        <span>Wholesale &amp; Retail Delivery</span>
                    </div>
                    <div className="trust-divider" aria-hidden="true" />
                    <div className="trust-item">
                        <Flame size={18} className="trust-icon" aria-hidden="true" />
                        <span>Saturday Frying Available</span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
