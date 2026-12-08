import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero">
            <div className="container hero-content">
                <motion.p
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6 }}
                    className="hero-subtitle"
                >
                    Deliciously Fresh Seafood
                </motion.p>
                <motion.h1
                    initial={{ y: 24, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.7, delay: 0.1 }}
                    className="hero-title"
                >
                    Queensons Foods
                </motion.h1>
                <motion.p
                    initial={{ y: 24, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                    className="hero-description"
                >
                    Fresh, hygienic, and high quality seafood straight from the sea to your table.
                </motion.p>
                <motion.div
                    initial={{ y: 24, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.7, delay: 0.3 }}
                    className="hero-actions"
                >
                    <Link to="/order" className="btn-primary hero-cta">Order Yours Now</Link>
                    <Link to="/services" className="btn-secondary hero-secondary-cta">Explore Services</Link>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
