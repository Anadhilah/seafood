import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Link } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import ScrollToTop from './components/ScrollToTop';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Order from './pages/Order';
import Contact from './pages/Contact';

function NotFound() {
    return (
        <section className="page-container" style={{ textAlign: 'center' }}>
            <div className="container" style={{ maxWidth: '540px' }}>
                <span className="section-eyebrow">404</span>
                <h1 className="section-title">Page Not Found</h1>
                <p className="section-subtitle" style={{ marginBottom: '2rem' }}>
                    Sorry, the page you are looking for does not exist or has been moved.
                </p>
                <Link to="/" className="btn-primary">Back to Home</Link>
            </div>
        </section>
    );
}

function AnimatedRoutes() {
    const location = useLocation();

    return (
        <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services />} />
                <Route path="/order" element={<Order />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
        </AnimatePresence>
    );
}

function App() {
    return (
        <Router>
            <ScrollToTop />
            <a href="#main-content" className="skip-link">Skip to main content</a>
            <Navbar />
            <main id="main-content" className="main-content" style={{ minHeight: 'calc(100vh - 300px)' }}>
                <AnimatedRoutes />
            </main>
            <FloatingWhatsApp />
            <Footer />
        </Router>
    );
}

export default App;
