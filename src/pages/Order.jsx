import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, ShoppingBag } from 'lucide-react';
import '../components/Booking.css';

const validSeafoods = ['Grouper Fish', 'Red Snapper', 'Cassava Fish', 'Prawns', 'Octopus', 'Squid', 'Other'];
const validPreps = ['Fresh (Raw)', 'Fried (Ready to Eat)'];

const Order = () => {
    const today = new Date().toISOString().split('T')[0];
    const [searchParams] = useSearchParams();

    const initialItem = searchParams.get('item');
    const initialPrep = searchParams.get('prep');

    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        location: '',
        seafood: validSeafoods.includes(initialItem) ? initialItem : 'Grouper Fish',
        quantity: '',
        type: validPreps.includes(initialPrep) ? initialPrep : 'Fresh (Raw)',
        notes: '',
        date: ''
    });
    const [confirmed, setConfirmed] = useState(false);

    useEffect(() => {
        if (initialItem && validSeafoods.includes(initialItem)) {
            setFormData((prev) => ({
                ...prev,
                seafood: initialItem,
                type: validPreps.includes(initialPrep) ? initialPrep : prev.type,
            }));
        }
    }, [initialItem, initialPrep]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const rawMessage = [
            '*Order from Website*',
            '---------------------',
            `*Name:* ${formData.name}`,
            `*Phone:* ${formData.phone}`,
            `*Location:* ${formData.location}`,
            `*Seafood:* ${formData.seafood}`,
            `*Quantity:* ${formData.quantity}`,
            `*Type:* ${formData.type}`,
            `*Date:* ${formData.date}`,
            '---------------------',
            `*Notes:* ${formData.notes || 'None'}`
        ].join('\n');

        const url = `https://wa.me/233248848770?text=${encodeURIComponent(rawMessage)}`;
        window.open(url, '_blank', 'noopener,noreferrer');

        setConfirmed(true);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="booking-section page-container"
        >
            <div className="container booking-container">
                <div className="booking-card">
                    {confirmed ? (
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="success-state"
                        >
                            <div className="success-icon-wrapper">
                                <Check size={40} />
                            </div>
                            <h1 style={{ fontSize: '1.75rem', marginBottom: '0.5rem', color: '#16a34a' }}>Order Sent!</h1>
                            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
                                Thank you for choosing Queensons Foods. We will confirm your details on WhatsApp shortly.
                            </p>
                            <button
                                type="button"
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
                                <h1>Place Your Order</h1>
                                <p>Fill out the form below and we'll process your order instantly via WhatsApp.</p>
                            </div>

                            <form onSubmit={handleSubmit} className="booking-form">
                                <div className="form-group">
                                    <label htmlFor="order-name">Full Name</label>
                                    <input
                                        id="order-name"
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
                                    <label htmlFor="order-phone">Phone Number</label>
                                    <input
                                        id="order-phone"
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
                                    <label htmlFor="order-location">Delivery Location</label>
                                    <input
                                        id="order-location"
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
                                        <label htmlFor="order-seafood">Seafood Selection</label>
                                        <select
                                            id="order-seafood"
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
                                        <label htmlFor="order-quantity">Quantity</label>
                                        <input
                                            id="order-quantity"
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
                                        <label htmlFor="order-type">Preparation</label>
                                        <select
                                            id="order-type"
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
                                        <label htmlFor="order-date">Preferred Date</label>
                                        <input
                                            id="order-date"
                                            type="date"
                                            name="date"
                                            min={today}
                                            required
                                            value={formData.date}
                                            onChange={handleChange}
                                            className="form-input"
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="order-notes">Special Instructions</label>
                                    <textarea
                                        id="order-notes"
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
