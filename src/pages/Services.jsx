import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Fish, ChefHat, ShoppingBag, ArrowRight } from 'lucide-react';
import '../components/Services.css';

const menuHighlights = [
    { name: 'Grouper Fish', note: 'Whole or filleted, fresh daily', item: 'Grouper Fish', prep: 'Fresh (Raw)' },
    { name: 'Red Snapper', note: 'Wild-caught, firm & flavorful', item: 'Red Snapper', prep: 'Fresh (Raw)' },
    { name: 'Cassava Fish', note: 'Ideal for grilling & stews', item: 'Cassava Fish', prep: 'Fresh (Raw)' },
    { name: 'Prawns', note: 'Cleaned & deveined on request', item: 'Prawns', prep: 'Fresh (Raw)' },
    { name: 'Octopus', note: 'Fresh or tenderized for frying', item: 'Octopus', prep: 'Fresh (Raw)' },
    { name: 'Fried Squid', note: 'Crispy golden Saturday special', item: 'Squid', prep: 'Fried (Ready to Eat)' },
];

const Services = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="page-container services-section"
        >
            <div className="container">
                <h1 className="section-title">Our Services</h1>
                <p className="section-subtitle">
                    From ocean-fresh wholesale supply to crisp Saturday frying, we deliver quality at every step.
                </p>

                <div className="services-grid">
                    <div className="service-card fresh">
                        <div className="card-header">
                            <span className="card-tag">Daily Supply</span>
                            <h3>Fresh Seafood</h3>
                        </div>
                        <div className="card-body">
                            <p>
                                Fresh seafood of all kinds straight from the sea. Hygienically preserved and competitively priced for both bulk buyers and home kitchens.
                            </p>
                            <ul className="service-list">
                                <li>Grouper Fish</li>
                                <li>Red Snapper</li>
                                <li>Cassava Fish</li>
                                <li>Fresh Prawns</li>
                            </ul>
                            <div className="service-note">
                                <p><strong>Wholesale & Retail:</strong> Custom quantities available daily.</p>
                            </div>
                        </div>
                    </div>

                    <div className="service-card fried">
                        <div className="card-header">
                            <span className="card-tag">Saturdays</span>
                            <h3>Frying Services</h3>
                        </div>
                        <div className="card-body">
                            <p>
                                Deliciously seasoned and fried seafood prepared to order. Ideal for private sittings, weekend gatherings, and parties.
                            </p>
                            <ul className="service-list">
                                <li>Fried Squid</li>
                                <li>Fried Octopus</li>
                                <li>Crispy Fish</li>
                                <li>Party Platters</li>
                            </ul>
                            <div className="service-note">
                                <p><strong>Pre-order recommended:</strong> Reserve your batch for Saturday pickup or delivery.</p>
                            </div>
                        </div>
                    </div>

                    <div className="service-card wholesale">
                        <div className="card-header">
                            <span className="card-tag">Quality First</span>
                            <h3>Hygienic Preservation</h3>
                        </div>
                        <div className="card-body">
                            <p>
                                Every catch is cleaned, temperature-controlled, and packaged under strict hygiene standards so it arrives fresh and safe.
                            </p>
                            <ul className="service-list">
                                <li>Cleaned & Scaled</li>
                                <li>Cold-Chain Kept</li>
                                <li>Custom Cuts</li>
                                <li>Fast Delivery</li>
                            </ul>
                            <div className="service-note">
                                <p><strong>Gbawe & Beyond:</strong> Reliable delivery across Accra.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="menu-highlights-section">
                    <h2 className="section-title">Menu Highlights</h2>
                    <p className="section-subtitle">
                        Popular selections ready to order fresh or fried.
                    </p>
                    <div className="glass-card menu-highlights-card">
                        <ul className="menu-highlights-list">
                            {menuHighlights.map((item) => (
                                <li key={item.name} className="menu-highlight-item">
                                    <div className="menu-highlight-info">
                                        <span className="menu-highlight-name">{item.name}</span>
                                        <span className="menu-highlight-note">{item.note}</span>
                                    </div>
                                    <Link
                                        to={`/order?item=${encodeURIComponent(item.item)}&prep=${encodeURIComponent(item.prep)}`}
                                        className="menu-order-link"
                                    >
                                        Order <ArrowRight size={16} />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default Services;
