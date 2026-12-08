import React, { useState, useEffect } from 'react';
import './Gallery.css';
import { ZoomIn, X, ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';
import video1 from '../Images/IMG_4152.MP4';
import video2 from '../Images/IMG_4154.MP4';
import img10 from '../Images/photo_10_2026-02-17_15-06-33.jpg';
import img11 from '../Images/photo_11_2026-02-17_15-06-33.jpg';
import img12 from '../Images/photo_12_2026-02-17_15-06-33.jpg';
import img13 from '../Images/photo_13_2026-02-17_15-06-33.jpg';
import img14 from '../Images/photo_14_2026-02-17_15-06-33.jpg';
import img15 from '../Images/photo_15_2026-02-17_15-06-33.jpg';
import img16 from '../Images/photo_16_2026-02-17_15-06-33.jpg';
import img17 from '../Images/photo_17_2026-02-17_15-06-33.jpg';
import img18 from '../Images/photo_18_2026-02-17_15-06-33.jpg';
import img19 from '../Images/photo_19_2026-02-17_15-06-33.jpg';
import img20 from '../Images/photo_20_2026-02-17_15-06-33.jpg';
import img21 from '../Images/photo_21_2026-02-17_15-06-33.jpg';

import img1 from '../Images/photo_1_2026-02-17_15-06-33.jpg';
import img2 from '../Images/photo_2_2026-02-17_15-06-33.jpg';
import img3 from '../Images/photo_3_2026-02-17_15-06-33.jpg';
import img4 from '../Images/photo_4_2026-02-17_15-06-33.jpg';
import img5 from '../Images/photo_5_2026-02-17_15-06-33.jpg';
import img6 from '../Images/photo_6_2026-02-17_15-06-33.jpg';
import img7 from '../Images/photo_7_2026-02-17_15-06-33.jpg';
import img9 from '../Images/photo_9_2026-02-17_15-06-33.jpg';

import imgFeatured1 from '../Images/photo_1_2026-02-17_16-39-00.jpg';
import imgFeatured2 from '../Images/photo_2_2026-02-17_16-39-00.jpg';

const items = [
    { type: 'video', src: video1, alt: 'Fresh seafood showcase video 1' },
    { type: 'video', src: video2, alt: 'Fresh seafood showcase video 2' },
    { type: 'image', src: img1, alt: 'Fresh Catch' },
    { type: 'image', src: img2, alt: 'Seafood Display' },
    { type: 'image', src: img3, alt: 'Quality Sourcing' },
    { type: 'image', src: img4, alt: 'Premium Fish' },
    { type: 'image', src: img5, alt: 'Fried Delights' },
    { type: 'image', src: img6, alt: 'Ocean Fresh' },
    { type: 'image', src: img7, alt: 'Hygienic Preparation' },
    { type: 'image', src: img9, alt: 'Customer Favorites' },
    { type: 'image', src: img10, alt: 'Fresh Seafood' },
    { type: 'image', src: img11, alt: 'Prepared Dish' },
    { type: 'image', src: img12, alt: 'Seafood Selection' },
    { type: 'image', src: img13, alt: 'Quality Fish' },
    { type: 'image', src: img14, alt: 'Market Fresh' },
    { type: 'image', src: img15, alt: 'Ocean Catch' },
    { type: 'image', src: img16, alt: 'Hygienic Process' },
    { type: 'image', src: img17, alt: 'Premium Quality' },
    { type: 'image', src: img18, alt: 'Seafood Variety' },
    { type: 'image', src: img19, alt: 'Ready to Cook' },
    { type: 'image', src: img20, alt: 'Delicious Seafood' },
    { type: 'image', src: img21, alt: 'Customer Favorites' },
    { type: 'image', src: imgFeatured1, alt: 'Seafood Display 1' },
    { type: 'image', src: imgFeatured2, alt: 'Seafood Display 2' },
];

const INITIAL_VISIBLE = 8;

const VideoCard = ({ src, alt }) => {
    const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const [playing, setPlaying] = useState(!prefersReducedMotion);
    const videoRef = React.useRef(null);

    const togglePlay = () => {
        if (!videoRef.current) return;
        if (videoRef.current.paused) {
            videoRef.current.play();
            setPlaying(true);
        } else {
            videoRef.current.pause();
            setPlaying(false);
        }
    };

    return (
        <div className="gallery-video-wrapper">
            <video
                ref={videoRef}
                src={src}
                className="gallery-video"
                autoPlay={!prefersReducedMotion}
                loop
                muted
                playsInline
                preload="metadata"
                aria-label={alt}
            >
                Your browser does not support the video tag.
            </video>
            <button
                type="button"
                className="video-toggle-btn"
                onClick={togglePlay}
                aria-label={playing ? `Pause ${alt}` : `Play ${alt}`}
            >
                {playing ? <Pause size={18} /> : <Play size={18} />}
            </button>
        </div>
    );
};

const Gallery = () => {
    const [filter, setFilter] = useState('all');
    const [showAll, setShowAll] = useState(false);
    const [lightboxIndex, setLightboxIndex] = useState(null);

    const filteredItems =
        filter === 'all'
            ? items
            : items.filter((item) => item.type === filter);

    const visibleItems = showAll ? filteredItems : filteredItems.slice(0, INITIAL_VISIBLE);
    const imageItems = items.filter((item) => item.type === 'image');

    const openLightbox = (src) => {
        const idx = imageItems.findIndex((img) => img.src === src);
        if (idx !== -1) setLightboxIndex(idx);
    };

    const closeLightbox = () => setLightboxIndex(null);

    const showPrev = (e) => {
        e.stopPropagation();
        setLightboxIndex((prev) => (prev === 0 ? imageItems.length - 1 : prev - 1));
    };

    const showNext = (e) => {
        e.stopPropagation();
        setLightboxIndex((prev) => (prev === imageItems.length - 1 ? 0 : prev + 1));
    };

    useEffect(() => {
        if (lightboxIndex === null) return;
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') setLightboxIndex((prev) => (prev === 0 ? imageItems.length - 1 : prev - 1));
            if (e.key === 'ArrowRight') setLightboxIndex((prev) => (prev === imageItems.length - 1 ? 0 : prev + 1));
        };
        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', handleKeyDown);
        return () => {
            document.body.style.overflow = '';
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [lightboxIndex, imageItems.length]);

    return (
        <section className="gallery-section section-padding" style={{ background: 'var(--bg-body)' }}>
            <div className="container">
                <div className="section-header-center">
                    <span className="section-eyebrow">Visual Showcase</span>
                    <h2 className="section-title text-center">Our Gallery</h2>
                    <p className="section-subtitle text-center" style={{ marginBottom: 0 }}>
                        A glimpse into our daily fresh catches, hygienic prep, and crispy Saturday fries.
                    </p>
                </div>

                <div className="gallery-filters" role="tablist" aria-label="Filter gallery items">
                    {[
                        { id: 'all', label: `All (${items.length})` },
                        { id: 'image', label: `Photos (${imageItems.length})` },
                        { id: 'video', label: `Videos (${items.length - imageItems.length})` },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            role="tab"
                            aria-selected={filter === tab.id}
                            className={`gallery-filter-btn ${filter === tab.id ? 'active' : ''}`}
                            onClick={() => {
                                setFilter(tab.id);
                                setShowAll(false);
                            }}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                <div className="gallery-grid">
                    {visibleItems.map((item, index) => (
                        <div key={index} className="gallery-item scroll-animate">
                            {item.type === 'video' ? (
                                <VideoCard src={item.src} alt={item.alt} />
                            ) : (
                                <button
                                    type="button"
                                    className="gallery-image-btn"
                                    onClick={() => openLightbox(item.src)}
                                    aria-label={`View ${item.alt}`}
                                >
                                    <img
                                        src={item.src}
                                        alt={item.alt}
                                        className="gallery-image"
                                        loading="lazy"
                                    />
                                    <div className="gallery-overlay" aria-hidden="true">
                                        <div className="gallery-icon">
                                            <ZoomIn size={22} />
                                        </div>
                                    </div>
                                </button>
                            )}
                        </div>
                    ))}
                </div>

                {filteredItems.length > INITIAL_VISIBLE && (
                    <div className="gallery-actions">
                        <button
                            type="button"
                            className="btn-secondary"
                            onClick={() => setShowAll((prev) => !prev)}
                        >
                            {showAll ? 'Show Less' : `View All (${filteredItems.length})`}
                        </button>
                    </div>
                )}
            </div>

            {lightboxIndex !== null && (
                <div
                    className="lightbox-backdrop"
                    onClick={closeLightbox}
                    role="dialog"
                    aria-modal="true"
                    aria-label={imageItems[lightboxIndex].alt}
                >
                    <button
                        type="button"
                        className="lightbox-close"
                        onClick={closeLightbox}
                        aria-label="Close image preview"
                    >
                        <X size={26} />
                    </button>

                    <button
                        type="button"
                        className="lightbox-nav lightbox-prev"
                        onClick={showPrev}
                        aria-label="Previous image"
                    >
                        <ChevronLeft size={28} />
                    </button>

                    <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
                        <img
                            src={imageItems[lightboxIndex].src}
                            alt={imageItems[lightboxIndex].alt}
                            className="lightbox-img"
                        />
                        <p className="lightbox-caption">
                            {imageItems[lightboxIndex].alt} ({lightboxIndex + 1} / {imageItems.length})
                        </p>
                    </div>

                    <button
                        type="button"
                        className="lightbox-nav lightbox-next"
                        onClick={showNext}
                        aria-label="Next image"
                    >
                        <ChevronRight size={28} />
                    </button>
                </div>
            )}
        </section>
    );
};

export default Gallery;
