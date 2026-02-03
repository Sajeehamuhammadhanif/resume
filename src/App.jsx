import React, { useState, useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Login from './components/Login';
import Signup from './components/Signup';
import Dashboard from './components/Dashboard';
import ResumeBuilder from './components/ResumeBuilder';
import Footer from './components/Footer';
import './App.css';
import { gsap } from 'gsap';

function App() {
  const [user, setUser] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved ? saved === 'dark' : true;
  });
  const [loading, setLoading] = useState(true);
  const appContainerRef = useRef(null);

  // Check auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  // Initialize GSAP animations
  useEffect(() => {
    const timer = setTimeout(() => {
      if (appContainerRef.current) {
        gsap.from(appContainerRef.current, {
          duration: 1,
          y: 20,
          ease: "power3.out"
        });
      }

      // Force all forms to be visible
      document.querySelectorAll('.cyber-form').forEach(form => {
        gsap.set(form, { opacity: 1, visibility: 'visible' });
      });

      // Create matrix rain if dark mode
      if (isDarkMode) {
        createMatrixRain();
      }
    }, 100);

    return () => clearTimeout(timer);
  }, [isDarkMode]);

  const createMatrixRain = () => {
    // Remove existing canvas if any
    const existingCanvas = document.querySelector('.matrix-canvas');
    if (existingCanvas) existingCanvas.remove();

    const canvas = document.createElement('canvas');
    canvas.className = 'matrix-canvas';
    // Append to main container instead of body
    const mainContainer = document.querySelector('.app-main-container');
    if (mainContainer) {
      mainContainer.appendChild(canvas);
    } else {
      document.body.appendChild(canvas);
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = document.documentElement.scrollHeight;
    };
    
    resizeCanvas();

    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$+-*/=%\"'#&_(),.;:?!\\|{}<>[]^~";
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    const drops = Array(Math.floor(columns)).fill(1);

    const draw = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      ctx.fillStyle = '#00ff41';
      ctx.font = `${fontSize}px 'Courier New'`;

      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    let animationId;
    const animate = () => {
      draw();
      animationId = requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      resizeCanvas();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      if (canvas.parentNode) {
        canvas.parentNode.removeChild(canvas);
      }
    };
  };

  const toggleTheme = () => {
    const newTheme = !isDarkMode;
    setIsDarkMode(newTheme);
    localStorage.setItem('theme', newTheme ? 'dark' : 'light');
    
    if (newTheme) {
      createMatrixRain();
    } else {
      const canvas = document.querySelector('.matrix-canvas');
      if (canvas && canvas.parentNode) {
        canvas.parentNode.removeChild(canvas);
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-green-400 text-2xl font-mono">
          <span className="animate-pulse">LOADING SYSTEM...</span>
          <div className="loading-dots mt-4">
            <div></div>
            <div></div>
            <div></div>
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <Router>
      <div 
        ref={appContainerRef}
        className="min-h-screen flex flex-col relative bg-black"
      >
        {isDarkMode && <div className="scanline"></div>}
        
        {/* Navbar */}
        <Navbar user={user} isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
        
        {/* Main Content Container */}
        <div className="app-main-container flex flex-col flex-grow relative">
          {/* Main Content */}
          <main className="flex-grow pt-16">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={!user ? <Login /> : <Navigate to="/dashboard" />} />
              <Route path="/signup" element={!user ? <Signup /> : <Navigate to="/dashboard" />} />
              <Route path="/dashboard" element={user ? <Dashboard /> : <Navigate to="/login" />} />
              <Route path="/builder" element={user ? <ResumeBuilder /> : <Navigate to="/login" />} />
            </Routes>
          </main>
          
          {/* Footer - Always at bottom */}
          <Footer />
        </div>
      </div>
    </Router>
  );
}

export default App;