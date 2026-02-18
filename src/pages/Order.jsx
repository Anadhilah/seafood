import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, X, Phone, ShoppingBag } from 'lucide-react';
import '../components/Booking.css';

const Order = () => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        location: '',
        seafood: 'Fish',
        quantity: '',
        type: 'Fresh',
        notes: '',
        date: ''
    });
    const [confirmed, setConfirmed] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // WhatsApp Logic
        const message = `*Order from Website*%0A
---------------------%0A
*Name:* ${formData.name}%0A
*Phone:* ${formData.phone}%0A
*Location:* ${formData.location}%0A
*Seafood:* ${formData.seafood}%0A
*Quantity:* ${formData.quantity}%0A
*Type:* ${formData.type}%0A
*Date:* ${formData.date}%0A
---------------------%0A
*Notes:* ${formData.notes || 'None'}`;

        const url = `https://wa.me/233248848770?text=${message}`;
        window.open(url, '_blank');

        setConfirmed(true);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="booking-section section-padding"
            style={{ paddingTop: '140px' }} // Account for navbar
        >
            <div className="booking-container">
                <div className="booking-card">
                    {confirmed ? (
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="success-state"
                        >
                            <div className="success-icon-wrapper">
                                <Check size={40} />
                            </div>
                            <h3 style={{ fontSize: '1.75rem', marginBottom: '0.5rem', color: '#16a34a' }}>Order Sent!</h3>
                            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
                                Thank you for choosing Queensons Foods. We will confirm your details on WhatsApp shortly.
                            </p>
                            <button
                                className="btn-primary"
                                onClick={() => setConfirmed(false)}
                                style={{ width: '100%', padding: '1rem' }}
                            >
                                Place Another Order
                            </button>
                        </motion.div>
                    ) : (
                        <>
                            <div className="booking-header">
                                <h2>Place Your Order</h2>
                                <p>Fill out the form below and we'll process your order instantly via WhatsApp.</p>
                            </div>

                            <form onSubmit={handleSubmit} className="booking-form">
                                <div className="form-group">
                                    <label>Full Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        required
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="form-input"
                                        placeholder="Enter your full name"
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Phone Number</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        required
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="form-input"
                                        placeholder="024 XXX XXXX"
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Delivery Location</label>
                                    <input
                                        type="text"
                                        name="location"
                                        required
                                        value={formData.location}
                                        onChange={handleChange}
                                        className="form-input"
                                        placeholder="Top Base Rd, Gbawe..."
                                    />
                                </div>

                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Seafood Selection</label>
                                        <select
                                            name="seafood"
                                            value={formData.seafood}
                                            onChange={handleChange}
                                            className="form-input"
                                        >
                                            <option value="Grouper Fish">Grouper Fish</option>
                                            <option value="Red Snapper">Red Snapper</option>
                                            <option value="Cassava Fish">Cassava Fish</option>
                                            <option value="Prawns">Prawns</option>
                                            <option value="Octopus">Octopus</option>
                                            <option value="Squid">Squid</option>
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label>Quantity</label>
                                        <input
                                            type="text"
                                            name="quantity"
                                            required
                                            value={formData.quantity}
                                            onChange={handleChange}
                                            className="form-input"
                                            placeholder="e.g. 5kg"
                                        />
                                    </div>
                                </div>

                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Preparation</label>
                                        <select
                                            name="type"
                                            value={formData.type}
                                            onChange={handleChange}
                                            className="form-input"
                                        >
                                            <option value="Fresh (Raw)">Fresh (Raw)</option>
                                            <option value="Fried (Ready to Eat)">Fried (Ready to Eat)</option>
                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label>Preferred Date</label>
                                        <input
                                            type="date"
                                            name="date"
                                            required
                                            value={formData.date}
                                            onChange={handleChange}
                                            className="form-input"
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label>Special Instructions</label>
                                    <textarea
                                        name="notes"
                                        value={formData.notes}
                                        onChange={handleChange}
                                        className="form-input"
                                        rows="4"
                                        placeholder="Any allergies or specific cuts?"
                                    ></textarea>
                                </div>

                                <button type="submit" className="whatsapp-btn">
                                    <ShoppingBag size={20} />
                                    Place Order via WhatsApp
                                </button>
                            </form>
                        </>
                    )}
                </div>
            </div>
        </motion.div>
    );
};

export default Order;
