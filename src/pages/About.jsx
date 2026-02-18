import React from 'react';
import { motion } from 'framer-motion';
import { Anchor } from 'lucide-react';

const About = () => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5 }}
            className="page-container section-padding"
            style={{
                paddingTop: '160px', /* Account for larger navbar */
                minHeight: '80vh',
                display: 'flex',
                alignItems: 'center',
                background: 'var(--bg-body)'
            }}
        >
            <div className="container">
                <div className="glass-card" style={{ maxWidth: '800px', margin: '0 auto', padding: '3rem', position: 'relative', overflow: 'hidden' }}>
                    {/* Decorative Background Icon */}
                    <div style={{ position: 'absolute', top: '-20px', right: '-20px', opacity: 0.05, transform: 'rotate(15deg)' }}>
                        <Anchor size={200} />
                    </div>

                    <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                        <h2 className="section-title">Our Story</h2>
                        <div style={{ width: '60px', height: '4px', background: 'var(--primary)', margin: '0 auto', borderRadius: '2px' }}></div>
                    </div>

                    <div style={{ position: 'relative', zIndex: 1 }}>
                        <p style={{ marginBottom: '1.5rem', fontSize: '1.125rem', lineHeight: '1.8', color: 'var(--text-main)' }}>
                            <strong style={{ color: 'var(--primary-dark)', fontSize: '1.2rem' }}>Queensons Foods</strong> has been proudly serving customers since 2020.
                            With years of experience in the fish market industry, we are committed to delivering fresh, hygienic, and high-quality seafood directly from the sea to your table.
                        </p>
                        <p style={{ marginBottom: '2rem', fontSize: '1.125rem', lineHeight: '1.8', color: 'var(--text-main)' }}>
                            Our preservation process ensures freshness and safety, while our frying services are carefully prepared to meet customer satisfaction. We believe in quality, affordability, and excellent customer service.
                        </p>

                        <div style={{ margin: '2rem 0', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
                            <img
                                src="/src/Images/about.jpg"
                                alt="Queensons Foods Team"
                                style={{ width: '100%', height: 'auto', maxHeight: '500px', objectFit: 'cover', borderRadius: 'var(--radius-md)' }}
                            />
                        </div>

                        <div style={{
                            background: 'var(--primary-light)',
                            padding: '1.5rem',
                            borderRadius: 'var(--radius-md)',
                            textAlign: 'center',
                            color: '#fff'
                        }}>
                            <p style={{ fontSize: '1.5rem', fontWeight: '700', fontStyle: 'italic', margin: 0 }}>
                                "Deliciously Fresh Seafood."
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default About;
