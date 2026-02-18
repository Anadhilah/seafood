import React from 'react';
import { Star, Quote } from 'lucide-react';
import './Testimonials.css';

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

const Testimonials = () => {
    return (
        <section id="reviews" className="testimonials-section section-padding">
            <div className="container">
                <h2 className="section-title text-center">What People Say</h2>
                <div className="testimonials-grid">
                    {testimonials.map((review) => (
                        <div key={review.id} className="testimonial-card">
                            <Quote className="quote-icon" size={24} />
                            <div className="stars">
                                {[...Array(review.rating)].map((_, i) => (
                                    <Star key={i} size={16} fill="#FFD700" color="#FFD700" />
                                ))}
                            </div>
                            <p className="review-text">"{review.text}"</p>
                            <div className="reviewer-info">
                                <div className="avatar-placeholder">
                                    {review.name.charAt(0)}
                                </div>
                                <div>
                                    <h4 className="reviewer-name">{review.name}</h4>
                                    <p className="reviewer-role">{review.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
