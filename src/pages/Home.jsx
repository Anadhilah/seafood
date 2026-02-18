import React from 'react';
import Hero from '../components/Hero';
import { motion } from 'framer-motion';
import { Fish, ShieldCheck, UtensilsCrossed } from 'lucide-react';

import Gallery from '../components/Gallery';

const Home = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
        >
            <Hero />

            {/* Short Intro Section on Home */}
            <section className="section-padding" style={{ background: 'var(--bg-body)' }}>
                <div className="container text-center">
                    <h2 className="section-title">Welcome to Queensons Foods</h2>
                    <p className="section-subtitle">
                        Experience the freshest seafood directly from the ocean to your plate.
                        We specialize in wholesale and retail of premium fish and seafood.
                    </p>

                    <div className="grid-3" style={{ marginTop: '4rem' }}>
                        <motion.div
                            whileHover={{ y: -10 }}
                            className="glass-card scroll-animate"
                            style={{ padding: '3rem 2rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
                        >
                            <div style={{
                                width: '80px',
                                height: '80px',
                                background: 'rgba(2, 132, 199, 0.1)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginBottom: '1.5rem',
                                color: 'var(--primary)'
                            }}>
                                <Fish size={40} strokeWidth={1.5} />
                            </div>
                            <h3 style={{ color: 'var(--secondary)', marginBottom: '1rem', fontSize: '1.5rem' }}>Fresh Catch</h3>
                            <p style={{ color: 'var(--text-muted)' }}>Daily fresh arrivals of Grouper, Snapper, and more directly from the source.</p>
                        </motion.div>

                        <motion.div
                            whileHover={{ y: -10 }}
                            className="glass-card scroll-animate"
                            style={{ padding: '3rem 2rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
                        >
                            <div style={{
                                width: '80px',
                                height: '80px',
                                background: 'rgba(2, 132, 199, 0.1)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginBottom: '1.5rem',
                                color: 'var(--primary)'
                            }}>
                                <ShieldCheck size={40} strokeWidth={1.5} />
                            </div>
                            <h3 style={{ color: 'var(--secondary)', marginBottom: '1rem', fontSize: '1.5rem' }}>Hygienic</h3>
                            <p style={{ color: 'var(--text-muted)' }}>Processed and preserved with the highest safety standards for your health.</p>
                        </motion.div>

                        <motion.div
                            whileHover={{ y: -10 }}
                            className="glass-card scroll-animate"
                            style={{ padding: '3rem 2rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
                        >
                            <div style={{
                                width: '80px',
                                height: '80px',
                                background: 'rgba(2, 132, 199, 0.1)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginBottom: '1.5rem',
                                color: 'var(--primary)'
                            }}>
                                <UtensilsCrossed size={40} strokeWidth={1.5} />
                            </div>
                            <h3 style={{ color: 'var(--secondary)', marginBottom: '1rem', fontSize: '1.5rem' }}>Fried Service</h3>
                            <p style={{ color: 'var(--text-muted)' }}>Deliciously fried seafood available on request for immediate enjoyment.</p>
                        </motion.div>
                    </div>
                </div>
            </section>

            <Gallery />
        </motion.div>
    );
};

export default Home;
