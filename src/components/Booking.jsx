import React, { useState } from 'react';
import './Booking.css';

const Booking = () => {
    const [formData, setFormData] = useState({
        fullName: '',
        phone: '',
        location: '',
        seafoodType: 'Fresh Fish',
        quantity: '',
        preparation: 'Fresh',
        specialInstructions: '',
        deliveryDate: ''
    });

    const [showConfirmation, setShowConfirmation] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Format the message with newlines
        const message = `*New Order from Website*\n
---------------------------\n
*Name:* ${formData.fullName}\n
*Phone:* ${formData.phone}\n
*Location:* ${formData.location}\n
*Seafood Type:* ${formData.seafoodType}\n
*Quantity:* ${formData.quantity}\n
*Preparation:* ${formData.preparation}\n
*Date:* ${formData.deliveryDate}\n
*Instructions:* ${formData.specialInstructions || 'None'}\n
---------------------------\n
Please confirm my order.`;

        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/233248848770?text=${encodedMessage}`;

        // Show confirmation popup
        setShowConfirmation(true);

        // Attempt redirect after delay
        setTimeout(() => {
            window.open(whatsappUrl, '_blank');
        }, 1500);
    };

    return (
        <section id="booking" className="booking-section section-padding">
            <div className="container">
                <h2 className="section-title text-center">Place Your Order</h2>
                <p className="section-subtitle text-center">Fill the form below to order your fresh seafood.</p>

                <div className="booking-container">
                    <form className="booking-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Full Name</label>
                            <input
                                type="text"
                                name="fullName"
                                required
                                placeholder="Enter your name"
                                value={formData.fullName}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-group">
                            <label>Phone Number</label>
                            <input
                                type="tel"
                                name="phone"
                                required
                                placeholder="024 XXX XXXX"
                                value={formData.phone}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-group">
                            <label>Location</label>
                            <input
                                type="text"
                                name="location"
                                required
                                placeholder="Where should we deliver?"
                                value={formData.location}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label>Seafood Type</label>
                                <select name="seafoodType" value={formData.seafoodType} onChange={handleChange}>
                                    <option value="Grouper">Grouper</option>
                                    <option value="Red Snapper">Red Snapper</option>
                                    <option value="Cassava Fish">Cassava Fish</option>
                                    <option value="Prawns">Prawns</option>
                                    <option value="Octopus">Octopus</option>
                                    <option value="Squid">Squid</option>
                                    <option value="Other">Other (Specify in instructions)</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label>Quantity</label>
                                <input
                                    type="text"
                                    name="quantity"
                                    required
                                    placeholder="e.g., 5kg or 10 pieces"
                                    value={formData.quantity}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label>Preparation</label>
                                <select name="preparation" value={formData.preparation} onChange={handleChange}>
                                    <option value="Fresh">Fresh (Raw)</option>
                                    <option value="Fried">Fried (Ready to Eat)</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label>Preferred Date</label>
                                <input
                                    type="date"
                                    name="deliveryDate"
                                    required
                                    value={formData.deliveryDate}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Special Instructions</label>
                            <textarea
                                name="specialInstructions"
                                placeholder="Any allergies, specific cuts, or other requests?"
                                value={formData.specialInstructions}
                                onChange={handleChange}
                            ></textarea>
                        </div>

                        <button type="submit" className="submit-btn">Place Order via WhatsApp</button>
                    </form>
                </div>
            </div>

            {showConfirmation && (
                <div className="modal-overlay">
                    <div className="modal-content animate-fade-in">
                        <div className="success-icon">✓</div>
                        <h3>Order Initiated!</h3>
                        <p>Thank you for placing your order with Queensons Foods.</p>
                        <p>We are redirecting you to WhatsApp to confirm your request.</p>
                        <button className="close-btn" onClick={() => setShowConfirmation(false)}>Close</button>
                    </div>
                </div>
            )}
        </section>
    );
};

export default Booking;
