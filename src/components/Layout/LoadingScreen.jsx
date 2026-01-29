import { useEffect, useState } from 'react';
import './LoadingScreen.css';

const LoadingScreen = () => {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => setIsVisible(false), 500);
          return 100;
        }
        return prev + 3.33; // Complete in 3 seconds
      });
    }, 100);

    return () => clearInterval(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="loading-screen">
      <div className="loading-content">
        {/* Replace with your company logo */}
        <div className="company-logo">
          <h1>Syncron BIM Hub</h1>
          <div className="logo-subtitle">Building Information Modeling</div>
        </div>
        
        {/* Progress Bar */}
        <div className="progress-container">
          <div 
            className="progress-bar" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        
        {/* Loading Timer */}
        <div className="loading-timer">
          <span className="timer-value">{(progress / 100 * 3).toFixed(1)}s</span>
          <span className="timer-label">Loading...</span>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;