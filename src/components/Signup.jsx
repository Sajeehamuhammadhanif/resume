import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { auth, googleProvider } from '../firebase';
import { createUserWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import { FaGoogle, FaEnvelope, FaLock, FaUserPlus } from 'react-icons/fa';
import { gsap } from 'gsap';

const Signup = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const formRef = useRef(null);
  const titleRef = useRef(null);

  useEffect(() => {
    // GSAP animation for form
    if (formRef.current) {
      gsap.fromTo(formRef.current,
        { y: 50, opacity: 0, scale: 0.9 },
        { 
          duration: 1, 
          y: 0, 
          opacity: 1, 
          scale: 1, 
          ease: "power3.out" 
        }
      );
    }

    // Hacking text animation for title
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()';
    const originalText = "USER REGISTRATION";
    let iteration = 0;
    
    if (titleRef.current) {
      const interval = setInterval(() => {
        titleRef.current.innerText = originalText
          .split("")
          .map((letter, index) => {
            if (index < iteration) {
              return originalText[index];
            }
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("");
        
        if (iteration >= originalText.length) { 
          clearInterval(interval);
        }
        iteration += 1/3;
      }, 30);
      return () => clearInterval(interval);
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      if (formRef.current) {
        gsap.fromTo(formRef.current,
          { x: 0 },
          {
            duration: 0.2,
            x: [10, -10, 10, -10, 0],
            ease: "power1.inOut"
          }
        );
      }
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await createUserWithEmailAndPassword(auth, email, password);
      // Navigate without hiding the form
      setTimeout(() => navigate('/dashboard'), 300);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      navigate('/dashboard');
    } catch (error) {
      setError(error.message);
    }
  };

  const glitchEffect = (e) => {
    gsap.to(e.currentTarget, {
      duration: 0.1,
      x: () => gsap.utils.random(-3, 3),
      y: () => gsap.utils.random(-2, 2),
      repeat: 2,
      yoyo: true,
      onComplete: () => {
        gsap.set(e.currentTarget, { x: 0, y: 0 });
      }
    });
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div 
          ref={formRef}
          className="cyber-form"
        >
          <div className="text-center mb-8">
            <h2 ref={titleRef} className="cyber-text text-3xl font-bold text-cyber mb-2">
              USER REGISTRATION
            </h2>
            <p className="terminal-text text-sm">Create your hacking resume account</p>
          </div>

          {error && (
            <div className="error-message mb-4">
              <span className="error-icon">⚠</span>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="form-input-container">
              <label className="form-label">EMAIL ADDRESS</label>
              <div className="relative">
                <FaEnvelope className="input-icon" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="form-input"
                  placeholder="hacker@email.com"
                  required
                />
              </div>
            </div>

            <div className="form-input-container">
              <label className="form-label">PASSWORD</label>
              <div className="relative">
                <FaLock className="input-icon" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="form-input"
                  placeholder="Minimum 6 characters"
                  minLength="6"
                  required
                />
              </div>
            </div>

            <div className="form-input-container">
              <label className="form-label">CONFIRM PASSWORD</label>
              <div className="relative">
                <FaLock className="input-icon" />
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="form-input"
                  placeholder="Re-enter password"
                  minLength="6"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`btn-hack w-full ${loading ? 'opacity-70' : ''}`}
              onMouseEnter={glitchEffect}
            >
              <FaUserPlus className="inline mr-2" />
              {loading ? 'CREATING ACCOUNT...' : 'REGISTER USER'}
            </button>
          </form>

          <div className="mt-6">
            <button
              onClick={handleGoogleSignup}
              className="btn-hack-secondary w-full"
              onMouseEnter={glitchEffect}
            >
              <FaGoogle className="inline mr-2" />
              REGISTER WITH GOOGLE
            </button>
          </div>

          <div className="mt-8 text-center">
            <p className="text-gray-400 text-sm">
              Already have an account?{' '}
              <Link to="/login" className="cyber-link" onMouseEnter={glitchEffect}>
                LOGIN HERE
              </Link>
            </p>
            <Link to="/" className="cyber-link inline-block mt-4 text-sm" onMouseEnter={glitchEffect}>
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Signup;