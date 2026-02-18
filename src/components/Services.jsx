import React from 'react';
import './Services.css';

const Services = () => {
    return (
        <section id="services" className="services-section section-padding">
            <div className="container">
                <h2 className="section-title text-center">Our Services</h2>
                <p className="section-subtitle text-center">Fresh and delicious options for every need.</p>

                <div className="services-grid">
                    {/* Fresh Seafood Card */}
                    <div className="service-card fresh scroll-animate">
                        <div className="card-header">
                            <h3>Fresh Seafood Sales</h3>
                            <p className="card-tag">Wholesale & Retail</p>
                        </div>
                        <div className="card-body">
                            <p>We offer a wide variety of fresh seafood, hygienically preserved to maintain the highest quality straight from the sea.</p>
                            <ul className="service-list">
                                <li>Grouper Fish</li>
                                <li>Cassava Fish</li>
                                <li>Red Snapper</li>
                                <li>Octopus & Squid</li>
                                <li>King Prawns</li>
                            </ul>
                        </div>
                    </div>

                    {/* Fried Seafood Card */}
                    <div className="service-card fried scroll-animate">
                        <div className="card-header">
                            <h3>Fried Seafood Services</h3>
                            <p className="card-tag">Upon Request</p>
                        </div>
                        <div className="card-body">
                            <p>Looking for a ready-to-eat treat? We provide frying services for your convenience, perfect for private sittings and parties.</p>
                            <ul className="service-list">
                                <li>Fried Squid</li>
                                <li>Fried Octopus</li>
                                <li>Fried Grouper</li>
                                <li>Seasoned Prawns</li>
                            </ul>
                            <div className="service-note">
                                <p><strong>Note:</strong> Frying is done on Saturdays.</p>
                                <p>Orders must be placed during weekdays.</p>
                                <p>Delivery available same day.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Services;
