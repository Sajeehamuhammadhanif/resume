import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { auth } from '../firebase';
import { FaPlus, FaTrash, FaEdit, FaDownload, FaUser, FaStar, FaCalendar, FaFilePdf, FaPalette } from 'react-icons/fa';
import { gsap } from 'gsap';

// Template data
const resumeTemplates = [
  {
    id: 'tech-savvy',
    name: 'Tech Savvy',
    category: 'Technology',
    description: 'Modern tech-focused design with clean layout',
    theme: 'hacker',
    color: '#00ff41',
    icon: '💻'
  },
  {
    id: 'executive-pro',
    name: 'Executive Pro',
    category: 'Corporate',
    description: 'Professional corporate layout for executives',
    theme: 'dark',
    color: '#3b82f6',
    icon: '👔'
  },
  {
    id: 'creative-minimal',
    name: 'Creative Minimal',
    category: 'Creative',
    description: 'Minimalist design for creative professionals',
    theme: 'light',
    color: '#8b5cf6',
    icon: '🎨'
  },
  {
    id: 'academic-expert',
    name: 'Academic Expert',
    category: 'Academic',
    description: 'Structured layout for academic profiles',
    theme: 'blue',
    color: '#06b6d4',
    icon: '📚'
  }
];

// Mock resumes data
const mockResumes = [
  {
    id: 1,
    name: 'Software Engineer',
    date: '2024-01-15',
    theme: 'hacker',
    template: 'tech-savvy',
    preview: 'John Doe - Full Stack Developer',
    lastModified: '2024-01-15'
  },
  {
    id: 2,
    name: 'Cybersecurity Analyst',
    date: '2024-01-10',
    theme: 'dark',
    template: 'executive-pro',
    preview: 'Jane Smith - Security Specialist',
    lastModified: '2024-01-10'
  },
  {
    id: 3,
    name: 'Web Developer',
    date: '2023-12-20',
    theme: 'light',
    template: 'creative-minimal',
    preview: 'Alex Johnson - Frontend Expert',
    lastModified: '2023-12-20'
  }
];

const Dashboard = () => {
  const [resumes, setResumes] = useState(mockResumes);
  const [userEmail, setUserEmail] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState(null);

  useEffect(() => {
    const user = auth.currentUser;
    if (user) {
      setUserEmail(user.email);
    }

    // GSAP animations (REMOVED opacity: 0 from templates)
    gsap.from('.dashboard-title', {
      duration: 1,
      y: -50,
      ease: "power3.out"
    });

    // Template cards animation WITHOUT opacity change
    gsap.from('.template-card', {
      duration: 0.8,
      y: 30,
      stagger: 0.15,
      ease: "back.out(1.8)",
      delay: 0.3
    });

    gsap.from('.resume-card', {
      duration: 0.8,
      y: 50,
      stagger: 0.2,
      ease: "back.out(1.7)",
      delay: 0.5
    });
  }, []);

  const deleteResume = (id) => {
    gsap.to(`#resume-${id}`, {
      duration: 0.3,
      x: 100,
      onComplete: () => {
        setResumes(resumes.filter(resume => resume.id !== id));
      }
    });
  };

  const glitchEffect = (e) => {
    gsap.to(e.currentTarget, {
      duration: 0.1,
      x: () => gsap.utils.random(-3, 3),
      y: () => gsap.utils.random(-2, 2),
      repeat: 2,
      yoyo: true
    });
  };

  const selectTemplate = (template) => {
    setSelectedTemplate(template);
    // Animate selection
    gsap.fromTo(`#template-${template.id}`,
      { scale: 1 },
      {
        scale: 1.05,
        duration: 0.3,
        yoyo: true,
        repeat: 1,
        ease: "power2.inOut",
        onComplete: () => {
          // Navigate to builder with template
          window.location.href = `/builder?template=${template.id}`;
        }
      }
    );
  };

  return (
    <div className="min-h-screen bg-black p-4">
      <div className="container mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="dashboard-title text-4xl font-bold text-green-400 font-mono mb-2">
            <span className="border-2 border-green-400 px-4 py-1 inline-block">USER DASHBOARD</span>
          </h1>
          <div className="flex items-center space-x-2 text-gray-400">
            <FaUser className="text-green-400" />
            <span className="font-mono">Logged in as: <span className="text-green-300">{userEmail}</span></span>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="stats-card p-4 rounded-lg border border-green-400/30 bg-gray-900/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Total Resumes</p>
                <h3 className="text-2xl font-bold text-white">{resumes.length}</h3>
              </div>
              <FaFilePdf className="text-green-400 text-xl" />
            </div>
          </div>
          <div className="stats-card p-4 rounded-lg border border-blue-400/30 bg-gray-900/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Templates</p>
                <h3 className="text-2xl font-bold text-white">{resumeTemplates.length}</h3>
              </div>
              <FaStar className="text-blue-400 text-xl" />
            </div>
          </div>
          <div className="stats-card p-4 rounded-lg border border-purple-400/30 bg-gray-900/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Last Updated</p>
                <h3 className="text-2xl font-bold text-white">
                  {resumes[0]?.lastModified?.split('-')[2] || '15'}
                </h3>
              </div>
              <FaCalendar className="text-purple-400 text-xl" />
            </div>
          </div>
          <div className="stats-card p-4 rounded-lg border border-red-400/30 bg-gray-900/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Storage</p>
                <h3 className="text-2xl font-bold text-white">100%</h3>
              </div>
              <div className="w-8 h-8 rounded-full border-2 border-red-400 flex items-center justify-center">
                <span className="text-xs text-red-400">∞</span>
              </div>
            </div>
          </div>
        </div>

        {/* Create New Section with Templates */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-white font-mono">
              <FaPalette className="inline mr-2 text-green-400" />
              CHOOSE TEMPLATE
            </h2>
            <Link
              to="/builder"
              className="inline-flex items-center space-x-2 px-4 py-2 bg-green-500 
                       text-white rounded font-mono hover:bg-green-600 transition-all"
              onMouseEnter={glitchEffect}
            >
              <FaPlus />
              <span>CREATE BLANK</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {resumeTemplates.map((template) => (
              <div
                key={template.id}
                id={`template-${template.id}`}
                className={`template-card p-4 rounded-lg border-2 cursor-pointer transition-all duration-300 ${
                  selectedTemplate?.id === template.id 
                    ? 'border-green-400 bg-green-900/20' 
                    : 'border-gray-700 hover:border-green-400 hover:bg-gray-800/50'
                }`}
                onClick={() => selectTemplate(template)}
                onMouseEnter={glitchEffect}
              >
                <div className="flex items-center mb-3">
                  <div 
                    className="w-10 h-10 rounded-lg flex items-center justify-center text-xl mr-3"
                    style={{ backgroundColor: `${template.color}20` }}
                  >
                    {template.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-white">{template.name}</h3>
                    <p className="text-xs text-gray-400">{template.category}</p>
                  </div>
                </div>
                <p className="text-gray-300 text-sm mb-3">{template.description}</p>
                <div className="flex items-center justify-between">
                  <span className={`px-2 py-1 rounded text-xs ${
                    template.theme === 'hacker' ? 'bg-green-900/50 text-green-400' :
                    template.theme === 'dark' ? 'bg-gray-800 text-gray-300' :
                    template.theme === 'light' ? 'bg-yellow-900/50 text-yellow-400' :
                    'bg-blue-900/50 text-blue-400'
                  }`}>
                    {template.theme.toUpperCase()}
                  </span>
                  <button className="text-green-400 hover:text-green-300">
                    Select →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Your Resumes Section */}
        <div className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-white font-mono">
              YOUR RESUMES
            </h2>
            <span className="text-gray-400 text-sm font-mono">
              {resumes.length} RESUMES
            </span>
          </div>

          {resumes.length === 0 ? (
            <div className="text-center py-16 border-2 border-dashed border-green-400/30 rounded-xl bg-gray-900/30">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full border-2 border-green-400/50 flex items-center justify-center">
                <FaPlus className="text-green-400 text-2xl" />
              </div>
              <p className="text-gray-400 text-xl mb-4 font-mono">NO RESUMES FOUND</p>
              <button
                onClick={() => selectTemplate(resumeTemplates[0])}
                className="px-6 py-3 bg-green-500/20 text-green-400 border border-green-400 
                         rounded hover:bg-green-500/30 font-mono transition-all"
              >
                CREATE FIRST RESUME
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {resumes.map((resume) => (
                <div
                  key={resume.id}
                  id={`resume-${resume.id}`}
                  className="resume-card p-6 rounded-lg border border-green-400/30 
                           bg-gradient-to-br from-gray-900/30 to-black/30
                           hover:border-green-400 hover:shadow-lg hover:shadow-green-500/20 
                           transition-all duration-300"
                  onMouseEnter={glitchEffect}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-white mb-1">{resume.name}</h3>
                      <p className="text-gray-400 text-sm">{resume.date}</p>
                    </div>
                    <span className={`px-2 py-1 rounded text-xs ${
                      resume.theme === 'hacker' ? 'bg-green-900/50 text-green-400' :
                      resume.theme === 'dark' ? 'bg-gray-800 text-gray-300' :
                      'bg-yellow-900/50 text-yellow-400'
                    }`}>
                      {resume.template?.toUpperCase() || 'TEMPLATE'}
                    </span>
                  </div>
                  
                  <p className="text-gray-300 mb-6">{resume.preview}</p>
                  
                  <div className="flex justify-between pt-4 border-t border-gray-700">
                    <button
                      onClick={() => deleteResume(resume.id)}
                      className="p-2 text-red-400 hover:text-red-300 hover:bg-red-900/30 rounded"
                      title="Delete"
                    >
                      <FaTrash />
                    </button>
                    <Link
                      to={`/builder?edit=${resume.id}&template=${resume.template}`}
                      className="p-2 text-blue-400 hover:text-blue-300 hover:bg-blue-900/30 rounded"
                      title="Edit"
                    >
                      <FaEdit />
                    </Link>
                    <button
                      onClick={() => alert(`Downloading ${resume.name}`)}
                      className="p-2 text-green-400 hover:text-green-300 hover:bg-green-900/30 rounded"
                      title="Download PDF"
                    >
                      <FaDownload />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Tips */}
        <div className="mt-12 p-6 border border-blue-400/30 rounded-lg bg-gradient-to-r from-blue-900/20 to-transparent">
          <h3 className="text-xl font-bold text-blue-400 mb-2 font-mono">QUICK TIPS</h3>
          <ul className="text-gray-300 space-y-2">
            <li className="flex items-start">
              <span className="text-green-400 mr-2">▶</span>
              Click on any template to start creating your resume
            </li>
            <li className="flex items-start">
              <span className="text-green-400 mr-2">▶</span>
              Your data is automatically saved as you type
            </li>
            <li className="flex items-start">
              <span className="text-green-400 mr-2">▶</span>
              Download PDF for offline use
            </li>
            <li className="flex items-start">
              <span className="text-green-400 mr-2">▶</span>
              All data is stored locally on your device
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;