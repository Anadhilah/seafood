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
                justifyContent: 'center',
                background: 'var(--bg-body)'
            }}
        >
            <div className="container">
                <div className="glass-card about-card-custom">
                    {/* Decorative Background Icon */}
                    <div style={{ position: 'absolute', top: '-40px', right: '-40px', opacity: 0.03, transform: 'rotate(15deg)' }}>
                        <Anchor size={300} />
                    </div>

                    <div className="about-content-width" style={{ position: 'relative', zIndex: 1 }}>
                        <div style={{ marginBottom: '3rem' }}>
                            <h2 className="section-title">Our Story</h2>
                            <div style={{ width: '80px', height: '4px', background: 'var(--primary)', margin: '0 auto', borderRadius: '2px' }}></div>
                        </div>

                        <p className="about-text">
                            <strong style={{ color: 'var(--primary-dark)', fontSize: '1.3rem' }}>Queensons Foods</strong> has been proudly serving customers since 2020.
                            With years of experience in the fish market industry, we are committed to delivering fresh, hygienic, and high-quality seafood directly from the sea to your table.
                        </p>

                        <p className="about-text">
                            Our preservation process ensures freshness and safety, while our frying services are carefully prepared to meet customer satisfaction. We believe in quality, affordability, and excellent customer service.
                        </p>

                        <div className="about-quote-container">
                            <p className="about-quote-text">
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
