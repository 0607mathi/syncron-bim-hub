import { useState, useEffect } from 'react';
import './Activities.css';

// Sample images - replace with your actual images
const activityImages = [
  'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=400&h=250&fit=crop',
  'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&h=250&fit=crop',
  'https://images.unsplash.com/photo-1503387769-00a112127ca0?w-400&h=250&fit=crop',
  'https://images.unsplash.com/photo-1513584684374-8bab748fbf90?w=400&h=250&fit=crop',
  'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&h=250&fit=crop',
  'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=400&h=250&fit=crop',
  'https://images.unsplash.com/photo-1487956382158-bb926046304a?w=400&h=250&fit=crop',
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop',
];

const Activities = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % activityImages.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + activityImages.length) % activityImages.length);
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="activities" className="activities">
      <div className="container">
        <h2>Activities</h2>
        <div className="slider-container">
          <button className="arrow left" onClick={prevSlide}>&#10094;</button>
          
          <div className="slider-window">
            <div 
              className="slider-track" 
              style={{ transform: `translateX(-${currentIndex * (280 + 30)}px)` }}
            >
              {activityImages.map((img, index) => (
                <img 
                  key={index}
                  src={img}
                  alt={`Activity ${index + 1}`}
                  loading="lazy"
                />
              ))}
            </div>
          </div>
          
          <button className="arrow right" onClick={nextSlide}>&#10095;</button>
        </div>
      </div>
    </section>
  );
};

export default Activities;