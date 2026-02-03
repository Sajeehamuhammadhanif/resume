import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { FaCode, FaDownload, FaShieldAlt, FaRocket, FaArrowRight, FaUserPlus, FaSignInAlt } from 'react-icons/fa';

const Home = () => {
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const buttonRef = useRef(null);
  const featuresSectionRef = useRef(null);
  const matrixContainerRef = useRef(null);

  useEffect(() => {
    // Hacking text animation
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()';
    const originalText = "CYBER RESUME BUILDER";
    let iteration = 0;
    
    const interval = setInterval(() => {
      if (titleRef.current) {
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
      }
    }, 30);

    // Matrix Effect
    const createMatrixEffect = () => {
      const container = matrixContainerRef.current;
      if (!container) return;

      container.innerHTML = '';
      const cols = Math.floor(window.innerWidth / 20);
      const rows = Math.floor(window.innerHeight / 20);

      for (let i = 0; i < cols * rows; i++) {
        const span = document.createElement('span');
        span.textContent = Math.random() > 0.5 ? '0' : '1';
        span.style.left = `${(i % cols) * 20}px`;
        span.style.top = `${Math.floor(i / cols) * 20}px`;
        span.style.animationDelay = `${Math.random() * 5}s`;
        container.appendChild(span);
      }
    };

    // GSAP animations
    const timer = setTimeout(() => {
      if (titleRef.current) {
        gsap.from(titleRef.current, {
          duration: 1.5,
          y: 100,
          ease: "power4.out",
          delay: 1
        });
      }

      if (subtitleRef.current) {
        gsap.from(subtitleRef.current, {
          duration: 1.5,
          y: 50,
          ease: "power3.out",
          delay: 1.2
        });
      }

      if (buttonRef.current) {
        const buttons = buttonRef.current.children;
        gsap.from(buttons, {
          duration: 1,
          y: 30,
          stagger: 0.3,
          ease: "back.out(2)",
          delay: 1.5
        });
      }

      // Feature cards animation
      if (featuresSectionRef.current) {
        const featureCards = featuresSectionRef.current.querySelectorAll('.feature-card');
        gsap.from(featureCards, {
          duration: 1.2,
          y: 80,
          stagger: 0.3,
          ease: "power4.out",
          delay: 1.8,
          scale: 0.8
        });
      }

      createMatrixEffect();
    }, 100);

    // Handle resize
    const handleResize = () => {
      createMatrixEffect();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const features = [
    {
      icon: <FaCode />,
      title: "Hacking Theme",
      desc: "Cyberpunk style with matrix effects",
      color: "from-green-500 to-emerald-600"
    },
    {
      icon: <FaDownload />,
      title: "PDF Export",
      desc: "Download resume as professional PDF",
      color: "from-blue-500 to-cyan-600"
    },
    {
      icon: <FaShieldAlt />,
      title: "Secure Login",
      desc: "Firebase authentication with Google",
      color: "from-purple-500 to-violet-600"
    },
    {
      icon: <FaRocket />,
      title: "Fast & Responsive",
      desc: "Works on all devices smoothly",
      color: "from-red-500 to-pink-600"
    }
  ];

  return (
    <div className="min-h-screen relative overflow-hidden bg-black">
      {/* Matrix Background */}
      <div ref={matrixContainerRef} className="matrix-bg absolute inset-0 z-0"></div>
      
      {/* Scan Lines */}
      <div className="absolute inset-0 z-1 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-transparent"></div>
        <div className="scanline absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-green-400 to-transparent animate-scan"></div>
      </div>
      
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-20 text-center relative z-10">
        <h1 
          ref={titleRef} 
          className="cyber-text text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-emerald-300 to-green-400"
          style={{ 
            textShadow: '0 0 10px #00ff41, 0 0 20px #00ff41, 0 0 30px #00ff41',
            animation: 'glitch 3s infinite'
          }}
        >
          CYBER RESUME BUILDER
        </h1>
        
        <p 
          ref={subtitleRef}
          className="terminal-text text-lg md:text-xl lg:text-2xl mb-12 max-w-3xl mx-auto text-gray-300 leading-relaxed"
        >
          Create <span className="text-green-400 font-bold relative inline-block">
            <span className="absolute -inset-1 bg-green-400/20 blur-lg"></span>
            <span className="relative">professional resumes</span>
          </span> with <span className="text-cyan-400 font-bold glitch-text">hacker style</span>. 
          No database needed. Your data stays with you.
        </p>
        
        {/* Buttons with Advanced Animations */}
        <div ref={buttonRef} className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-20">
          {/* Primary Button */}
          <Link 
            to="/signup" 
            className="group relative px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-black font-bold rounded-xl hover:shadow-2xl hover:shadow-green-500/40 transition-all duration-500 transform hover:-translate-y-2 text-lg min-w-[240px] overflow-hidden"
          >
            {/* Shine Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
            
            {/* Border Glow */}
            <div className="absolute -inset-[2px] bg-gradient-to-r from-green-400 to-emerald-500 rounded-xl blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
            
            {/* Content */}
            <div className="relative flex items-center justify-center gap-3">
              <FaUserPlus className="text-xl group-hover:rotate-12 transition-transform duration-300" />
              <span className="relative">
                GET STARTED FREE
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-black group-hover:w-full transition-all duration-300"></span>
              </span>
              <FaArrowRight className="text-xl opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
            </div>
            
            {/* Particle Effect on Hover */}
            <div className="absolute inset-0 overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              {[...Array(6)].map((_, i) => (
                <div 
                  key={i}
                  className="absolute w-1 h-1 bg-white rounded-full"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animation: `particleFloat ${0.5 + Math.random() * 1}s linear forwards`
                  }}
                ></div>
              ))}
            </div>
          </Link>
          
          {/* Secondary Button */}
          <Link 
            to="/login" 
            className="group relative px-8 py-4 border-2 border-green-500/50 text-green-400 font-bold rounded-xl hover:bg-green-500/10 transition-all duration-500 transform hover:-translate-y-2 text-lg min-w-[240px] overflow-hidden"
          >
            {/* Glowing Border */}
            <div className="absolute -inset-[1px] bg-gradient-to-r from-green-400/0 via-green-400/50 to-green-400/0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm"></div>
            
            {/* Animated Border */}
            <div className="absolute inset-0 rounded-xl overflow-hidden">
              <div className="absolute inset-0 border-[1px] border-green-500 rounded-xl animate-border-spin"></div>
            </div>
            
            {/* Content */}
            <div className="relative flex items-center justify-center gap-3">
              <FaSignInAlt className="text-xl group-hover:scale-110 transition-transform duration-300" />
              <span className="relative">
                EXISTING USER LOGIN
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-green-400 group-hover:w-full transition-all duration-300"></span>
              </span>
              <FaArrowRight className="text-xl opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
            </div>
            
            {/* Hover Glow */}
            <div className="absolute inset-0 bg-green-500/0 group-hover:bg-green-500/5 rounded-xl transition-colors duration-300"></div>
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20 max-w-4xl mx-auto">
          {[
            { label: "Templates", value: "12+", color: "text-green-400" },
            { label: "Users", value: "500+", color: "text-cyan-400" },
            { label: "Resumes", value: "1K+", color: "text-purple-400" },
            { label: "Rating", value: "4.9★", color: "text-yellow-400" }
          ].map((stat, index) => (
            <div 
              key={index}
              className="p-4 bg-black/40 backdrop-blur-sm border border-green-500/20 rounded-lg hover:border-green-500/50 hover:scale-105 transition-all duration-300"
            >
              <div className={`text-3xl font-bold mb-1 ${stat.color}`}>{stat.value}</div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Features Grid */}
      <div ref={featuresSectionRef} className="container mx-auto px-4 pb-32 relative z-10">
        <h2 className="cyber-text text-4xl font-bold text-center mb-4 text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-cyan-400">
          SYSTEM FEATURES
        </h2>
        <p className="terminal-text text-gray-400 text-center mb-12 max-w-2xl mx-auto">
          Advanced features designed for the modern hacker
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="feature-card group relative bg-gradient-to-br from-gray-900/50 to-black/50 backdrop-blur-sm border border-green-500/20 rounded-2xl p-6 hover:border-green-500/50 transition-all duration-500 hover:-translate-y-4"
            >
              {/* Animated Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-500`}></div>
              
              {/* Corner Accents */}
              <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-green-500/50 rounded-tl-xl"></div>
              <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-green-500/50 rounded-tr-xl"></div>
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-green-500/50 rounded-bl-xl"></div>
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-green-500/50 rounded-br-xl"></div>
              
              {/* Icon Container */}
              <div className="relative mb-6">
                <div className={`w-20 h-20 mx-auto rounded-full bg-gradient-to-br ${feature.color} p-[2px] group-hover:scale-110 transition-transform duration-500`}>
                  <div className="w-full h-full rounded-full bg-gray-900 flex items-center justify-center">
                    <div className="text-3xl text-white group-hover:scale-125 transition-transform duration-500">
                      {feature.icon}
                    </div>
                  </div>
                </div>
                {/* Pulsing Ring */}
                <div className={`absolute inset-0 rounded-full border-2 ${feature.color.split(' ')[0]}/30 animate-ping`}></div>
              </div>
              
              {/* Content */}
              <h3 className="cyber-text text-xl font-bold text-white mb-4 text-center group-hover:text-green-400 transition-colors duration-300">
                {feature.title}
              </h3>
              <p className="text-gray-300 text-center leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
                {feature.desc}
              </p>
              
              {/* Hover Indicator */}
              <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-12 h-1 bg-gradient-to-r from-transparent via-green-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              {/* Hover Effect Lines */}
              <div className="absolute inset-0 overflow-hidden rounded-2xl">
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-green-400 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-green-400 to-transparent translate-x-[100%] group-hover:translate-x-[-100%] transition-transform duration-700"></div>
              </div>
            </div>
          ))}
        </div>
        
        {/* CTA Section */}
        <div className="mt-20 text-center">
          <div className="inline-block relative group">
            <Link 
              to="/signup" 
              className="px-10 py-5 bg-gradient-to-r from-green-500/20 to-cyan-500/20 border border-green-500/30 text-green-400 font-bold rounded-xl hover:border-green-500 hover:bg-green-500/10 transition-all duration-300 text-lg flex items-center gap-3"
            >
              <span>Start Building Your Resume Now</span>
              <FaArrowRight className="group-hover:translate-x-2 transition-transform duration-300" />
            </Link>
            {/* Glowing Orb */}
            <div className="absolute -top-2 -right-2 w-4 h-4 bg-green-400 rounded-full blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;