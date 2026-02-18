import React from 'react';
import { Clock, Calendar, Truck } from 'lucide-react';
import './OpeningHours.css';

const OpeningHours = () => {
    return (
        <section className="hours-section section-padding">
            <div className="container">
                <div className="hours-grid">

                    <div className="hours-card main-hours">
                        <div className="icon-wrapper">
                            <Clock size={32} />
                        </div>
                        <h3>Business Hours</h3>
                        <div className="hours-content">
                            <div className="schedule-row">
                                <span className="days">Sunday - Thursday</span>
                                <span className="time">Open 24 Hours</span>
                            </div>
                            <div className="schedule-row">
                                <span className="days">Friday - Saturday</span>
                                <span className="time">Open 24 Hours</span>
                            </div>
                            <p className="status-badge">Always Open</p>
                        </div>
                    </div>

                    <div className="hours-card frying-schedule">
                        <div className="icon-wrapper secondary">
                            <Calendar size={32} />
                        </div>
                        <h3>Frying Schedule</h3>
                        <div className="hours-content">
                            <p className="highlight-text">Orders accepted Weekdays</p>
                            <p className="highlight-text">Frying done on Saturdays</p>
                            <div className="schedule-row">
                                <span className="days">Saturday Delivery</span>
                                <span className="time">Same Day</span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default OpeningHours;
