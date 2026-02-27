'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './HeroSlider.module.css';

interface HeroSliderProps {
  slides: string[];
  heading: string;
  subheading: string;
}

export default function HeroSlider({ slides, heading, subheading }: HeroSliderProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || slides.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4500); // Auto-rotate every 4.5 seconds
    return () => clearInterval(interval);
  }, [isPaused, slides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  const goToSlide = (index: number) => setCurrentSlide(index);

  return (
    <section 
      className={styles.hero}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Slider Backgrounds */}
      {slides.map((slide, idx) => (
        <div 
          key={idx} 
          className={`${styles.slide} ${idx === currentSlide ? styles.active : ''}`}
        >
          <Image 
            src={slide} 
            alt={`Hero Background ${idx + 1}`} 
            fill 
            className={styles.slideImage} 
            priority={idx === 0}
           />
          <div className={styles.heroOverlay} />
        </div>
      ))}

      {/* Navigation Arrows */}
      {slides.length > 1 && (
        <>
          <button className={`${styles.navArrow} ${styles.leftArrow}`} onClick={prevSlide} aria-label="Previous Slide">
            &#10094;
          </button>
          <button className={`${styles.navArrow} ${styles.rightArrow}`} onClick={nextSlide} aria-label="Next Slide">
            &#10095;
          </button>
        </>
      )}

      {/* Content Overlay */}
      <div className={`container ${styles.heroContent}`}>
        <h1 className={styles.heroTitle}>{heading}</h1>
        <p className={styles.heroDesc}>{subheading}</p>
        <div className={styles.heroActions}>
          <Link href="/services" className="btn-primary">Our Services</Link>
          <Link href="/contact" className="btn-outline" style={{ borderColor: 'white', color: 'white' }}>Contact Us</Link>
        </div>
      </div>

      {/* Indicator Dots */}
      {slides.length > 1 && (
        <div className={styles.dotsContainer}>
          {slides.map((_, idx) => (
            <button
              key={idx}
              className={`${styles.dot} ${idx === currentSlide ? styles.activeDot : ''}`}
              onClick={() => goToSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      )}
    </section>
  );
}
