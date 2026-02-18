import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import '../components/Testimonials.css'; // Will update styles

const testimonials = [
    {
        id: 1,
        name: "Ama Kasaa",
        rating: 5,
        text: "Very fresh seafood and fast delivery. Highly recommended.",
        role: "Regular Customer"
    },
    {
        id: 2,
        name: "Joan Musa",
        rating: 5,
        text: "The fried prawns were delicious and perfectly seasoned.",
        role: "Foodie"
    },
    {
        id: 3,
        name: "Felicity Arthur",
        rating: 5,
        text: "Clean packaging and excellent customer service.",
        role: "Verified Buyer"
    },
    {
        id: 4,
        name: "Enock",
        rating: 5,
        text: "Best seafood supplier for my parties. Always reliable.",
        role: "Event Planner"
    }
];

const Reviews = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="page-container section-padding"
            style={{ paddingTop: '120px' }}
        >
            <div className="container">
                <h2 className="section-title">Customer Reviews</h2>
                <p className="section-subtitle">See what our customers are saying about Queensons.</p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
                    {testimonials.map((review) => (
                        <div key={review.id} className="glass-card" style={{ padding: '30px', position: 'relative' }}>
                            <Quote size={40} color="var(--primary-light)" style={{ position: 'absolute', top: '20px', right: '20px', opacity: 0.3 }} />
                            <div style={{ display: 'flex', gap: '4px', marginBottom: '15px' }}>
                                {[...Array(review.rating)].map((_, i) => (
                                    <Star key={i} size={18} fill="#f59e0b" color="#f59e0b" />
                                ))}
                            </div>
                            <p style={{ fontStyle: 'italic', marginBottom: '20px', color: 'var(--text-body)' }}>"{review.text}"</p>
                            <div>
                                <h4 style={{ fontSize: '1.1rem', marginBottom: '4px' }}>{review.name}</h4>
                                <span style={{ fontSize: '0.9rem', color: 'var(--text-light)' }}>{review.role}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </motion.div>
    );
};

export default Reviews;
