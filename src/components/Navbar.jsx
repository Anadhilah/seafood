import React, { useState, useEffect, useRef } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { Menu, X, Anchor } from "lucide-react";
import logo from "../Images/logo.png";
import "./Navbar.css";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [markerStyle, setMarkerStyle] = useState({ left: 0, width: 0, opacity: 0 });
    const navListRef = useRef(null);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 20) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Function to move the marker to the target element
    const moveMarker = (element) => {
        if (!element || !navListRef.current) return;

        // We need to calculate position relative to the nav-list container
        const parentRect = navListRef.current.getBoundingClientRect();
        const elementRect = element.getBoundingClientRect();

        setMarkerStyle({
            left: elementRect.left - parentRect.left,
            width: elementRect.width,
            opacity: 1
        });
    };

    // Reset marker to active link when mouse leaves the nav list
    const resetMarker = () => {
        const activeLink = navListRef.current?.querySelector('.active');
        if (activeLink) {
            moveMarker(activeLink);
        } else {
            setMarkerStyle(prev => ({ ...prev, opacity: 0 }));
        }
    };

    // Update marker on route change (initial load and navigation)
    useEffect(() => {
        // Small timeout to ensure DOM is updated and classes are applied
        const timer = setTimeout(() => {
            resetMarker();
        }, 50);
        return () => clearTimeout(timer);
    }, [location.pathname, scrolled]); // Also update on scroll since layout might shift slightly

    const toggleMenu = () => setIsOpen(!isOpen);

    const navLinks = [
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
        { name: "Services", path: "/services" },
        { name: "Order", path: "/order" },
        { name: "Contact", path: "/contact" },
    ];

    return (
        <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
            <div className="container nav-container">
                <Link to="/" className="nav-logo">
                    <img src={logo} alt="Queensons Foods Logo" className="logo-img" />
                </Link>

                <div className={`nav-menu ${isOpen ? "active" : ""}`}>
                    <div
                        className="nav-list"
                        ref={navListRef}
                        onMouseLeave={resetMarker}
                    >
                        <div
                            className="nav-marker"
                            style={{
                                left: `${markerStyle.left}px`,
                                width: `${markerStyle.width}px`,
                                opacity: markerStyle.opacity
                            }}
                        ></div>
                        {navLinks.map((link) => (
                            <NavLink
                                key={link.name}
                                to={link.path}
                                className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
                                onClick={() => setIsOpen(false)}
                                onMouseEnter={(e) => moveMarker(e.currentTarget)}
                            >
                                {link.name}
                            </NavLink>
                        ))}
                    </div>
                    {/* Removed duplicate mobile-cta button */}
                    <button className="menu-close" onClick={toggleMenu}>
                        <X size={28} />
                    </button>
                </div>

                <div className="desktop-cta">
                    <Link to="/order" className="btn-primary">Order Now</Link>
                </div>

                <button className="menu-toggle" onClick={toggleMenu}>
                    <Menu size={28} />
                </button>
            </div>

            {/* Overlay for mobile menu */}
            <div className={`nav-overlay ${isOpen ? "active" : ""}`} onClick={() => setIsOpen(false)}></div>
        </nav>
    );
};

export default Navbar;
