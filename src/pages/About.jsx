import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Anchor, ShieldCheck, Award, HeartHandshake, ArrowRight } from 'lucide-react';
import aboutImg from '../Images/about.jpg';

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
            transition={{ duration: 0.4 }}
            className="page-container"
            style={{ background: 'var(--bg-body)' }}
        >
            <div className="container">
                <div className="section-header-center">
                    <span className="section-eyebrow">Since 2020</span>
                    <h1 className="section-title">Our Story</h1>
                    <p className="section-subtitle" style={{ marginBottom: 0 }}>
                        Delivering fresh, hygienic, and high-quality seafood straight from the sea to your table.
                    </p>
                </div>

                <div className="glass-card about-card-custom" style={{ textAlign: 'left', maxWidth: '1040px', padding: 'clamp(1.75rem, 4vw, 3.5rem)' }}>
                    <div style={{ position: 'absolute', top: '-40px', right: '-40px', opacity: 0.03, transform: 'rotate(15deg)' }} aria-hidden="true">
                        <Anchor size={300} />
                    </div>

                    <div className="grid-2" style={{ gap: '3rem', position: 'relative', zIndex: 1 }}>
                        <div style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-md)', aspectRatio: '4 / 3' }}>
                            <img src={aboutImg} alt="Fresh seafood at Queensons Foods" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>

                        <div>
                            <p className="about-text" style={{ fontSize: '1.1rem', marginBottom: '1.25rem' }}>
                                <strong style={{ color: 'var(--primary-dark)' }}>Queensons Foods</strong> has been proudly serving customers since 2020. With years of experience in the fish market industry, we are committed to delivering fresh, hygienic, and high-quality seafood directly from the sea to your table.
                            </p>

                            <p className="about-text" style={{ fontSize: '1.05rem', color: 'var(--text-body)', marginBottom: '1.75rem' }}>
                                Our preservation process ensures freshness and safety, while our Saturday frying services are carefully prepared to meet customer satisfaction. We believe in quality, affordability, and excellent customer service.
                            </p>

                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '2rem' }}>
                                {values.map((val) => {
                                    const Icon = val.icon;
                                    return (
                                        <span
                                            key={val.label}
                                            style={{
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                gap: '0.45rem',
                                                padding: '0.5rem 0.95rem',
                                                borderRadius: 'var(--radius-full)',
                                                background: 'var(--bg-tint)',
                                                color: 'var(--primary-dark)',
                                                fontWeight: 600,
                                                fontSize: '0.88rem',
                                            }}
                                        >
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

                    <div className="about-quote-container" style={{ marginTop: '3rem', padding: '2.25rem' }}>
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
