import React from 'react';
import { motion } from 'framer-motion';
import { Fish, ChefHat, ShoppingBag } from 'lucide-react';
import '../components/Services.css'; // Will update styles

const services = [
    {
        title: "Wholesale & Retail",
        description: "Fresh seafood of all kinds straight from the sea. We offer competitive prices for both bulk buyers and personal consumption.",
        icon: <ShoppingBag size={48} color="var(--primary)" />,
    },
    {
        title: "Hygienic Preservation",
        description: "Our seafood is hygienically preserved to ensure it remains delicious and safe for consumption.",
        icon: <Fish size={48} color="var(--secondary)" />,
    },
    {
        title: "Frying Services",
        description: "Available upon request (Saturdays). Perfect for private sittings and parties. Get your squid, octopus, and fish fried to perfection.",
        icon: <ChefHat size={48} color="var(--primary-dark)" />,
    },
];

const Services = () => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="page-container section-padding"
            style={{ paddingTop: '120px' }}
        >
            <div className="container">
                <h2 className="section-title">Our Services</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
                    {services.map((service, index) => (
                        <div key={index} className="glass-card service-card" style={{ padding: '30px', textAlign: 'center' }}>
                            <div style={{ marginBottom: '20px' }}>
                                {service.icon}
                            </div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '15px' }}>{service.title}</h3>
                            <p style={{ color: 'var(--text-body)' }}>{service.description}</p>
                        </div>
                    ))}
                </div>

                <div style={{ marginTop: '80px' }}>
                    <h2 className="section-title">Menu Highlights</h2>
                    <ul style={{ listStyle: 'none', maxWidth: '600px', margin: '0 auto', padding: '0' }} className="glass-card">
                        <li style={{ padding: '20px', borderBottom: '1px solid var(--glass-border)' }}>Fried Squid</li>
                        <li style={{ padding: '20px', borderBottom: '1px solid var(--glass-border)' }}>Octopus</li>
                        <li style={{ padding: '20px', borderBottom: '1px solid var(--glass-border)' }}>Grouper Fish</li>
                        <li style={{ padding: '20px', borderBottom: '1px solid var(--glass-border)' }}>Prawns</li>
                        <li style={{ padding: '20px' }}>Cassava Fish & More</li>
                    </ul>
                </div>
            </div>
        </motion.div>
    );
};

export default Services;
