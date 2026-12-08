import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import Gallery from '../components/Gallery';
import { motion } from 'framer-motion';
import { Fish, ShieldCheck, UtensilsCrossed, CheckCircle2, ArrowRight, PhoneCall } from 'lucide-react';
import featuredImg from '../Images/about.jpg';
import friedImg from '../Images/photo_11_2026-02-17_15-06-33.jpg';
import './Home.css';

const features = [
    {
        title: 'Fresh Catch Daily',
        description: 'Daily fresh arrivals of Grouper, Red Snapper, Cassava Fish, and Prawns directly from trusted fishermen.',
        icon: Fish,
        accent: 'blue',
    },
    {
        title: 'Hygienic Preservation',
        description: 'Cleaned, scaled, and cold-chain preserved under strict safety standards for maximum freshness.',
        icon: ShieldCheck,
        accent: 'teal',
    },
    {
        title: 'Saturday Fry Service',
        description: 'Golden, seasoned fried squid, octopus, and fish prepared to order for weekend gatherings and parties.',
        icon: UtensilsCrossed,
        accent: 'amber',
    },
];

const Home = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
        >
            <Hero />

            {/* Why Queensons Section */}
            <section className="section-padding home-features-section">
                <div className="container">
                    <div className="section-header-center">
                        <span className="section-eyebrow">Why Choose Us</span>
                        <h2 className="section-title">Welcome to Queensons Foods</h2>
                        <p className="section-subtitle" style={{ marginBottom: 0 }}>
                            Experience the freshest seafood directly from the ocean to your plate. We specialize in wholesale and retail of premium fish and seafood.
                        </p>
                    </div>

                    <div className="grid-3">
                        {features.map((item) => {
                            const Icon = item.icon;
                            return (
                                <motion.div
                                    key={item.title}
                                    whileHover={{ y: -6 }}
                                    className={`glass-card feature-card feature-card--${item.accent}`}
                                >
                                    <div className="feature-icon-wrap">
                                        <Icon size={30} strokeWidth={1.75} />
                                    </div>
                                    <h3>{item.title}</h3>
                                    <p>{item.description}</p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Editorial Split Showcase */}
            <section className="section-padding home-showcase-section">
                <div className="container home-showcase-grid">
                    <div className="showcase-media">
                        <div className="showcase-main-img-wrap">
                            <img src={featuredImg} alt="Fresh seafood selection at Queensons Foods" className="showcase-main-img" />
                        </div>
                        <div className="showcase-inset-img-wrap">
                            <img src={friedImg} alt="Golden fried seafood platter" className="showcase-inset-img" />
                        </div>
                        <div className="showcase-badge">
                            <span className="showcase-badge-num">2020</span>
                            <span className="showcase-badge-label">Serving Gbawe &amp; Accra</span>
                        </div>
                    </div>

                    <div className="showcase-content">
                        <span className="section-eyebrow">Ocean to Table</span>
                        <h2 className="showcase-title">Quality You Can Taste in Every Bite</h2>
                        <p className="showcase-desc">
                            Whether you are stocking up for your home kitchen, sourcing bulk seafood for a restaurant, or ordering crispy fried platters for a Saturday celebration, we handle every order with care.
                        </p>
                        <ul className="showcase-list">
                            <li>
                                <CheckCircle2 size={19} className="showcase-check" aria-hidden="true" />
                                <span>Wholesale &amp; retail quantities tailored to your budget</span>
                            </li>
                            <li>
                                <CheckCircle2 size={19} className="showcase-check" aria-hidden="true" />
                                <span>Custom cleaning, scaling, and portion cuts on request</span>
                            </li>
                            <li>
                                <CheckCircle2 size={19} className="showcase-check" aria-hidden="true" />
                                <span>Fast WhatsApp ordering with prompt local delivery</span>
                            </li>
                        </ul>
                        <div className="showcase-actions">
                            <Link to="/order" className="btn-primary">
                                Place an Order <ArrowRight size={18} style={{ marginLeft: '0.5rem' }} />
                            </Link>
                            <Link to="/about" className="btn-secondary">
                                Read Our Story
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <Gallery />

            {/* Bottom Conversion CTA */}
            <section className="home-cta-section">
                <div className="container">
                    <div className="home-cta-banner">
                        <div className="home-cta-text">
                            <span className="home-cta-eyebrow">Ready in Minutes</span>
                            <h2>Craving Fresh or Fried Seafood Today?</h2>
                            <p>Send your order straight to our WhatsApp desk and we’ll confirm availability and delivery right away.</p>
                        </div>
                        <div className="home-cta-buttons">
                            <Link to="/order" className="btn-primary home-cta-primary">
                                Order Online <ArrowRight size={18} style={{ marginLeft: '0.5rem' }} />
                            </Link>
                            <a href="tel:+233248848770" className="home-cta-phone">
                                <PhoneCall size={18} />
                                <span>024 884 8770</span>
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </motion.div>
    );
};

export default Home;
