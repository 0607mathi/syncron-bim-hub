import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoadingScreen from './components/Layout/LoadingScreen';
import Navbar from './components/Layout/Navbar';
import Home from './components/Pages/Home';
import Training from './components/Pages/Training';
import BIMConsulting from './components/Pages/BIMConsulting';
import ResourceDeployment from './components/Pages/ResourceDeployment';
import './App.css';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate initial load
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);

    // Also hide loading when all resources are loaded
    window.addEventListener('load', () => {
      setLoading(false);
    });

    return () => {
      clearTimeout(timer);
      window.removeEventListener('load', () => setLoading(false));
    };
  }, []);

  return (
    <Router>
      {loading && <LoadingScreen />}
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/training" element={<Training />} />
        <Route path="/bim-consulting" element={<BIMConsulting />} />
        <Route path="/resource-deployment" element={<ResourceDeployment />} />
      </Routes>
    </Router>
  );
}

export default App;