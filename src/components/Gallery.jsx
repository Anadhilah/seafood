import React from 'react';
import './Gallery.css';
import { ZoomIn, Play } from 'lucide-react';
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

// New images moved from home
import imgFeatured1 from '../Images/photo_1_2026-02-17_16-39-00.jpg';
import imgFeatured2 from '../Images/photo_2_2026-02-17_16-39-00.jpg';

const Gallery = () => {
    const items = [
        { type: 'video', src: video1 },
        { type: 'video', src: video2 },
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

    return (
        <section className="gallery-section section-padding" style={{ background: 'var(--bg-body)' }}>
            <div className="container">
                <h2 className="section-title text-center">Our Gallery</h2>
                <p className="section-subtitle text-center">
                    A glimpse into our freshness and quality.
                </p>

                <div className="gallery-grid">
                    {items.map((item, index) => (
                        <div key={index} className="gallery-item scroll-animate">
                            {item.type === 'video' ? (
                                <video
                                    src={item.src}
                                    className="gallery-video"
                                    autoPlay
                                    loop
                                    muted
                                    playsInline
                                    preload="metadata"
                                    style={{ pointerEvents: 'none' }}
                                >
                                    Your browser does not support the video tag.
                                </video>
                            ) : (
                                <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                                    <img
                                        src={item.src}
                                        alt={item.alt}
                                        className="gallery-image"
                                        loading="lazy"
                                    />
                                    <div className="gallery-overlay">
                                        <div className="gallery-icon">
                                            <ZoomIn size={24} />
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Gallery;
