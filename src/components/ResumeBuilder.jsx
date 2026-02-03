import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { FaSave, FaDownload, FaEye, FaPalette, FaUndo, FaCheck, FaTimes, FaMagic, FaPlus, FaTrash, FaSpinner } from 'react-icons/fa';
import { gsap } from 'gsap';

// Template configurations
const TEMPLATES = {
  'tech-savvy': {
    name: 'Tech Savvy',
    colors: {
      primary: '#00ff41',
      secondary: '#003b20',
      background: '#0a0a0a',
      text: '#ffffff'
    },
    theme: 'hacker',
    icon: '💻'
  },
  'executive-pro': {
    name: 'Executive Pro',
    colors: {
      primary: '#3b82f6',
      secondary: '#1e3a8a',
      background: '#111827',
      text: '#f3f4f6'
    },
    theme: 'dark',
    icon: '👔'
  },
  'creative-minimal': {
    name: 'Creative Minimal',
    colors: {
      primary: '#8b5cf6',
      secondary: '#5b21b6',
      background: '#ffffff',
      text: '#1f2937'
    },
    theme: 'light',
    icon: '🎨'
  },
  'academic-expert': {
    name: 'Academic Expert',
    colors: {
      primary: '#06b6d4',
      secondary: '#0e7490',
      background: '#f8fafc',
      text: '#334155'
    },
    theme: 'blue',
    icon: '📚'
  }
};

const ResumeBuilder = () => {
  const [searchParams] = useSearchParams();
  const resumeRef = useRef(null);
  const [activeTab, setActiveTab] = useState('personal');
  const [selectedTemplate, setSelectedTemplate] = useState('tech-savvy');
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [resumeData, setResumeData] = useState({
    personal: {
      name: '',
      email: '',
      phone: '',
      address: '',
      summary: '',
      title: 'Software Developer',
      linkedin: '',
      github: '',
      website: ''
    },
    education: [
      { id: Date.now(), school: '', degree: '', year: '', gpa: '', location: '', achievements: '' }
    ],
    experience: [
      { id: Date.now() + 1, company: '', position: '', duration: '', description: '', location: '', achievements: '' }
    ],
    skills: ['JavaScript', 'React', 'Node.js', 'Python'],
    projects: [
      { id: Date.now() + 2, name: '', description: '', tech: '', link: '', role: '' }
    ],
    certifications: [
      { id: Date.now() + 3, name: '', issuer: '', date: '', credential: '' }
    ]
  });

  const tabs = [
    { id: 'personal', label: 'Personal Info' },
    { id: 'education', label: 'Education' },
    { id: 'experience', label: 'Experience' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'certifications', label: 'Certifications' }
  ];

  useEffect(() => {
    const templateParam = searchParams.get('template');
    if (templateParam && TEMPLATES[templateParam]) {
      setSelectedTemplate(templateParam);
    }

    const editId = searchParams.get('edit');
    if (editId) {
      const savedData = localStorage.getItem(`resume_${editId}`);
      if (savedData) {
        setResumeData(JSON.parse(savedData));
      }
    } else {
      const savedData = localStorage.getItem(`resumeData_${selectedTemplate}`);
      if (savedData) {
        setResumeData(JSON.parse(savedData));
      }
    }

    gsap.from('.builder-header', {
      duration: 1,
      y: -30,
      ease: "power3.out"
    });

    gsap.from('.form-section', {
      duration: 0.8,
      x: -20,
      stagger: 0.1,
      delay: 0.3
    });
  }, [searchParams, selectedTemplate]);

  const handleInputChange = (section, field, value, index = null) => {
    setResumeData(prev => {
      const newData = { ...prev };
      if (index !== null && Array.isArray(newData[section])) {
        const itemIndex = newData[section].findIndex(item => item.id === index);
        if (itemIndex !== -1) {
          newData[section][itemIndex][field] = value;
        }
      } else {
        newData[section][field] = value;
      }
      localStorage.setItem(`resumeData_${selectedTemplate}`, JSON.stringify(newData));
      return newData;
    });
  };

  const handleTemplateChange = (templateId) => {
    setSelectedTemplate(templateId);
    const savedData = localStorage.getItem(`resumeData_${templateId}`);
    if (savedData) {
      setResumeData(JSON.parse(savedData));
    }
  };

  const addItem = (section) => {
    const template = {
      education: { id: Date.now(), school: '', degree: '', year: '', gpa: '', location: '', achievements: '' },
      experience: { id: Date.now(), company: '', position: '', duration: '', description: '', location: '', achievements: '' },
      projects: { id: Date.now(), name: '', description: '', tech: '', link: '', role: '' },
      certifications: { id: Date.now(), name: '', issuer: '', date: '', credential: '' }
    }[section];

    setResumeData(prev => ({
      ...prev,
      [section]: [...prev[section], template]
    }));
  };

  const removeItem = (section, id) => {
    setResumeData(prev => ({
      ...prev,
      [section]: prev[section].filter(item => item.id !== id)
    }));
  };

  const addSkill = () => {
    const newSkill = prompt('Enter new skill:');
    if (newSkill) {
      setResumeData(prev => ({
        ...prev,
        skills: [...prev.skills, newSkill]
      }));
    }
  };

  const removeSkill = (index) => {
    setResumeData(prev => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index)
    }));
  };

  const autoFillData = () => {
    const sampleData = {
      personal: {
        name: 'Alex Johnson',
        email: 'alex.johnson@example.com',
        phone: '+1 (555) 123-4567',
        address: 'San Francisco, CA',
        summary: 'Passionate full-stack developer with 5+ years of experience building scalable web applications. Specialized in React, Node.js, and cloud technologies.',
        title: 'Senior Full Stack Developer',
        linkedin: 'linkedin.com/in/alexjohnson',
        github: 'github.com/alexjohnson',
        website: 'alexjohnson.dev'
      },
      education: [
        {
          id: Date.now(),
          school: 'Stanford University',
          degree: 'M.S. Computer Science',
          year: '2016-2018',
          gpa: '3.8/4.0',
          location: 'Stanford, CA',
          achievements: 'Graduated with honors, Published research in AI'
        }
      ],
      experience: [
        {
          id: Date.now() + 1,
          company: 'Tech Solutions Inc.',
          position: 'Lead Developer',
          duration: '2020-Present',
          description: 'Led a team of 8 developers in building enterprise applications.',
          location: 'San Francisco, CA',
          achievements: 'Increased system performance by 40%'
        }
      ],
      skills: ['JavaScript', 'React', 'Node.js', 'Python', 'AWS', 'Docker', 'MongoDB', 'GraphQL'],
      projects: [
        {
          id: Date.now() + 2,
          name: 'E-commerce Platform',
          description: 'Built a full-stack e-commerce platform with React and Node.js',
          tech: 'React, Node.js, MongoDB, Stripe',
          link: 'github.com/alexjohnson/ecommerce',
          role: 'Full Stack Developer'
        }
      ],
      certifications: [
        {
          id: Date.now() + 3,
          name: 'AWS Certified Solutions Architect',
          issuer: 'Amazon Web Services',
          date: '2022',
          credential: 'ASC-001'
        }
      ]
    };

    setResumeData(sampleData);
    
    gsap.from('.form-group', {
      duration: 0.5,
      y: 20,
      stagger: 0.05
    });
  };

  const downloadPDF = async () => {
    if (!resumeRef.current || isGeneratingPDF) return;
    
    setIsGeneratingPDF(true);
    
    try {
      const template = TEMPLATES[selectedTemplate];
      const element = resumeRef.current;
      
      // Temporarily adjust element for PDF
      const originalStyles = {
        minHeight: element.style.minHeight,
        height: element.style.height,
        overflow: element.style.overflow,
        border: element.style.border
      };
      
      // Apply PDF-friendly styles
      element.style.minHeight = 'auto';
      element.style.height = 'auto';
      element.style.overflow = 'visible';
      element.style.border = '1px solid #ccc';
      
      const options = {
        scale: 2,
        useCORS: true,
        backgroundColor: template.colors.background,
        logging: false,
        windowWidth: element.scrollWidth,
        windowHeight: element.scrollHeight
      };
      
      const canvas = await html2canvas(element, options);
      
      // Restore original styles
      Object.keys(originalStyles).forEach(key => {
        element.style[key] = originalStyles[key];
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });
      
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      
      const imgWidth = pageWidth - 20; // 10mm margins
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      
      let heightLeft = imgHeight;
      let position = 0;
      
      // Add first page
      pdf.addImage(imgData, 'PNG', 10, 10, imgWidth, imgHeight);
      heightLeft -= pageHeight - 20;
      
      // Add additional pages if content is long
      let pageNumber = 1;
      while (heightLeft > 0 && pageNumber < 5) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
        heightLeft -= pageHeight - 20;
        pageNumber++;
      }
      
      const fileName = `${resumeData.personal.name || 'resume'}_${template.name.replace(/\s+/g, '_')}.pdf`;
      pdf.save(fileName);
      
      // Success animation
      gsap.fromTo('.download-btn',
        { scale: 1 },
        { 
          scale: 1.3,
          duration: 0.3,
          yoyo: true,
          repeat: 1,
          ease: "elastic.out(1, 0.5)",
          onComplete: () => {
            setIsGeneratingPDF(false);
          }
        }
      );
      
    } catch (error) {
      console.error('PDF generation error:', error);
      alert('Error generating PDF. Please try again.');
      setIsGeneratingPDF(false);
    }
  };

  const resetForm = () => {
    if (window.confirm('Are you sure you want to reset all data?')) {
      localStorage.removeItem(`resumeData_${selectedTemplate}`);
      setResumeData({
        personal: {
          name: '',
          email: '',
          phone: '',
          address: '',
          summary: '',
          title: 'Software Developer',
          linkedin: '',
          github: '',
          website: ''
        },
        education: [
          { id: Date.now(), school: '', degree: '', year: '', gpa: '', location: '', achievements: '' }
        ],
        experience: [
          { id: Date.now() + 1, company: '', position: '', duration: '', description: '', location: '', achievements: '' }
        ],
        skills: ['JavaScript', 'React', 'Node.js', 'Python'],
        projects: [
          { id: Date.now() + 2, name: '', description: '', tech: '', link: '', role: '' }
        ],
        certifications: [
          { id: Date.now() + 3, name: '', issuer: '', date: '', credential: '' }
        ]
      });
    }
  };

  const glitchEffect = (e) => {
    gsap.to(e.currentTarget, {
      duration: 0.1,
      x: () => gsap.utils.random(-2, 2),
      y: () => gsap.utils.random(-1, 1),
      repeat: 1,
      yoyo: true
    });
  };

  return (
    <div className="min-h-screen bg-black p-4">
      <div className="container mx-auto">
        {/* Header */}
        <div className="builder-header mb-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
            <div>
              <h1 className="text-4xl font-bold text-green-400 font-mono mb-2">
                RESUME BUILDER
              </h1>
              <p className="text-gray-400 font-mono">Create your professional resume</p>
            </div>

            <div className="flex space-x-3 mt-4 md:mt-0">
              <button
                onClick={resetForm}
                className="px-4 py-2 bg-red-500/20 text-red-400 border border-red-500/30 
                         rounded hover:bg-red-500/30 flex items-center space-x-2 font-mono"
                onMouseEnter={glitchEffect}
              >
                <FaUndo />
                <span>Reset</span>
              </button>
              <button
                onClick={autoFillData}
                className="px-4 py-2 bg-purple-500/20 text-purple-400 border border-purple-500/30 
                         rounded hover:bg-purple-500/30 flex items-center space-x-2 font-mono"
                onMouseEnter={glitchEffect}
              >
                <FaMagic />
                <span>Auto Fill</span>
              </button>
              <button
                onClick={downloadPDF}
                disabled={isGeneratingPDF}
                className={`download-btn px-4 py-2 bg-green-500 text-white rounded 
                         hover:bg-green-600 flex items-center space-x-2 font-mono 
                         ${isGeneratingPDF ? 'opacity-50 cursor-not-allowed' : ''}`}
                onMouseEnter={glitchEffect}
              >
                {isGeneratingPDF ? (
                  <>
                    <FaSpinner className="animate-spin" />
                    <span>Generating...</span>
                  </>
                ) : (
                  <>
                    <FaDownload />
                    <span>Download PDF</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Template Selection */}
          <div className="mb-8">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center font-mono">
              <FaPalette className="mr-2 text-green-400" />
              SELECT TEMPLATE
            </h3>
            <div className="flex flex-wrap gap-4">
              {Object.entries(TEMPLATES).map(([id, template]) => (
                <button
                  key={id}
                  onClick={() => handleTemplateChange(id)}
                  className={`px-4 py-3 rounded-lg border-2 flex items-center space-x-3 transition-all ${
                    selectedTemplate === id 
                      ? 'border-green-400 bg-green-900/20' 
                      : 'border-gray-700 hover:border-gray-500'
                  }`}
                  onMouseEnter={glitchEffect}
                >
                  <span className="text-2xl">{template.icon}</span>
                  <div className="text-left">
                    <div className="font-bold text-white">{template.name}</div>
                    <div className="text-xs text-gray-400">{template.theme.toUpperCase()}</div>
                  </div>
                  {selectedTemplate === id && (
                    <FaCheck className="text-green-400" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Panel - Form */}
          <div className="lg:col-span-2">
            {/* Tabs */}
            <div className="flex flex-wrap gap-2 mb-6 border-b border-gray-700 pb-4">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded font-mono transition-all ${
                    activeTab === tab.id
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                  }`}
                  onMouseEnter={glitchEffect}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Form Sections */}
            <div className="space-y-6">
              {/* Personal Info */}
              {activeTab === 'personal' && (
                <div className="form-section space-y-4">
                  <h3 className="text-2xl font-bold text-green-400 font-mono">Personal Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {['name', 'email', 'phone', 'address', 'title', 'linkedin', 'github', 'website'].map((field) => (
                      <div key={field} className="form-group">
                        <label className="block text-gray-300 mb-2 capitalize font-mono">{field.replace(/([A-Z])/g, ' $1')}</label>
                        <input
                          type="text"
                          value={resumeData.personal[field] || ''}
                          onChange={(e) => handleInputChange('personal', field, e.target.value)}
                          className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded 
                                   focus:border-green-500 focus:ring-1 focus:ring-green-500 
                                   text-white outline-none transition-all font-mono"
                          placeholder={`Enter your ${field}`}
                        />
                      </div>
                    ))}
                  </div>
                  <div className="form-group">
                    <label className="block text-gray-300 mb-2 font-mono">Professional Summary</label>
                    <textarea
                      value={resumeData.personal.summary || ''}
                      onChange={(e) => handleInputChange('personal', 'summary', e.target.value)}
                      className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded 
                               focus:border-green-500 focus:ring-1 focus:ring-green-500 
                               text-white outline-none transition-all h-32 font-mono"
                      placeholder="Write a brief summary about yourself..."
                    />
                  </div>
                </div>
              )}

              {/* Education */}
              {activeTab === 'education' && (
                <div className="form-section">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-2xl font-bold text-green-400 font-mono">Education</h3>
                    <button
                      onClick={() => addItem('education')}
                      className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 flex items-center space-x-2"
                    >
                      <FaPlus />
                      <span>Add Education</span>
                    </button>
                  </div>
                  {resumeData.education.map((edu) => (
                    <div key={edu.id} className="mb-6 p-4 border border-gray-700 rounded bg-gray-900/50">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        {['school', 'degree', 'year', 'gpa', 'location'].map((field) => (
                          <div key={field}>
                            <label className="block text-gray-300 mb-2 capitalize font-mono">{field}</label>
                            <input
                              type="text"
                              value={edu[field] || ''}
                              onChange={(e) => handleInputChange('education', field, e.target.value, edu.id)}
                              className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded text-white font-mono"
                              placeholder={`Enter ${field}`}
                            />
                          </div>
                        ))}
                      </div>
                      <div className="mb-4">
                        <label className="block text-gray-300 mb-2 font-mono">Achievements</label>
                        <textarea
                          value={edu.achievements || ''}
                          onChange={(e) => handleInputChange('education', 'achievements', e.target.value, edu.id)}
                          className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded text-white font-mono h-24"
                          placeholder="Enter achievements..."
                        />
                      </div>
                      <button
                        onClick={() => removeItem('education', edu.id)}
                        className="px-3 py-1 bg-red-500/20 text-red-400 rounded text-sm hover:bg-red-500/30 flex items-center space-x-2"
                      >
                        <FaTrash />
                        <span>Remove</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Experience */}
              {activeTab === 'experience' && (
                <div className="form-section">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-2xl font-bold text-green-400 font-mono">Work Experience</h3>
                    <button
                      onClick={() => addItem('experience')}
                      className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 flex items-center space-x-2"
                    >
                      <FaPlus />
                      <span>Add Experience</span>
                    </button>
                  </div>
                  {resumeData.experience.map((exp) => (
                    <div key={exp.id} className="mb-6 p-4 border border-gray-700 rounded bg-gray-900/50">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        {['company', 'position', 'duration', 'location'].map((field) => (
                          <div key={field}>
                            <label className="block text-gray-300 mb-2 capitalize font-mono">{field}</label>
                            <input
                              type="text"
                              value={exp[field] || ''}
                              onChange={(e) => handleInputChange('experience', field, e.target.value, exp.id)}
                              className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded text-white font-mono"
                              placeholder={`Enter ${field}`}
                            />
                          </div>
                        ))}
                      </div>
                      <div className="mb-4">
                        <label className="block text-gray-300 mb-2 font-mono">Description</label>
                        <textarea
                          value={exp.description || ''}
                          onChange={(e) => handleInputChange('experience', 'description', e.target.value, exp.id)}
                          className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded text-white font-mono h-24"
                          placeholder="Describe your responsibilities..."
                        />
                      </div>
                      <div className="mb-4">
                        <label className="block text-gray-300 mb-2 font-mono">Achievements</label>
                        <textarea
                          value={exp.achievements || ''}
                          onChange={(e) => handleInputChange('experience', 'achievements', e.target.value, exp.id)}
                          className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded text-white font-mono h-20"
                          placeholder="Enter achievements..."
                        />
                      </div>
                      <button
                        onClick={() => removeItem('experience', exp.id)}
                        className="px-3 py-1 bg-red-500/20 text-red-400 rounded text-sm hover:bg-red-500/30 flex items-center space-x-2"
                      >
                        <FaTrash />
                        <span>Remove</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Skills */}
              {activeTab === 'skills' && (
                <div className="form-section">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-2xl font-bold text-green-400 font-mono">Skills</h3>
                    <button
                      onClick={addSkill}
                      className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 flex items-center space-x-2"
                    >
                      <FaPlus />
                      <span>Add Skill</span>
                    </button>
                  </div>
                  <div className="mb-6">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {resumeData.skills.map((skill, index) => (
                        <div
                          key={index}
                          className="flex items-center bg-gray-800 px-3 py-2 rounded"
                        >
                          <span className="text-white font-mono">{skill}</span>
                          <button
                            onClick={() => removeSkill(index)}
                            className="ml-2 text-red-400 hover:text-red-300"
                          >
                            <FaTimes />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Projects */}
              {activeTab === 'projects' && (
                <div className="form-section">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-2xl font-bold text-green-400 font-mono">Projects</h3>
                    <button
                      onClick={() => addItem('projects')}
                      className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 flex items-center space-x-2"
                    >
                      <FaPlus />
                      <span>Add Project</span>
                    </button>
                  </div>
                  {resumeData.projects.map((project) => (
                    <div key={project.id} className="mb-6 p-4 border border-gray-700 rounded bg-gray-900/50">
                      {['name', 'role', 'tech', 'link'].map((field) => (
                        <div key={field} className="mb-4">
                          <label className="block text-gray-300 mb-2 capitalize font-mono">
                            {field === 'tech' ? 'Technologies' : field}
                          </label>
                          <input
                            type="text"
                            value={project[field] || ''}
                            onChange={(e) => handleInputChange('projects', field, e.target.value, project.id)}
                            className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded text-white font-mono"
                            placeholder={`Enter project ${field}`}
                          />
                        </div>
                      ))}
                      <div className="mb-4">
                        <label className="block text-gray-300 mb-2 font-mono">Description</label>
                        <textarea
                          value={project.description || ''}
                          onChange={(e) => handleInputChange('projects', 'description', e.target.value, project.id)}
                          className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded text-white font-mono h-24"
                          placeholder={`Enter project description`}
                        />
                      </div>
                      <button
                        onClick={() => removeItem('projects', project.id)}
                        className="px-3 py-1 bg-red-500/20 text-red-400 rounded text-sm hover:bg-red-500/30 flex items-center space-x-2"
                      >
                        <FaTrash />
                        <span>Remove</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Certifications */}
              {activeTab === 'certifications' && (
                <div className="form-section">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-2xl font-bold text-green-400 font-mono">Certifications</h3>
                    <button
                      onClick={() => addItem('certifications')}
                      className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 flex items-center space-x-2"
                    >
                      <FaPlus />
                      <span>Add Certification</span>
                    </button>
                  </div>
                  {resumeData.certifications.map((cert) => (
                    <div key={cert.id} className="mb-6 p-4 border border-gray-700 rounded bg-gray-900/50">
                      {['name', 'issuer', 'date', 'credential'].map((field) => (
                        <div key={field} className="mb-4">
                          <label className="block text-gray-300 mb-2 capitalize font-mono">{field}</label>
                          <input
                            type="text"
                            value={cert[field] || ''}
                            onChange={(e) => handleInputChange('certifications', field, e.target.value, cert.id)}
                            className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded text-white font-mono"
                            placeholder={`Enter ${field}`}
                          />
                        </div>
                      ))}
                      <button
                        onClick={() => removeItem('certifications', cert.id)}
                        className="px-3 py-1 bg-red-500/20 text-red-400 rounded text-sm hover:bg-red-500/30 flex items-center space-x-2"
                      >
                        <FaTrash />
                        <span>Remove</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Panel - Preview */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <h3 className="text-2xl font-bold text-green-400 mb-4 font-mono">Live Preview</h3>
              <div
                ref={resumeRef}
                className={`resume-preview p-6 rounded-lg border-2 overflow-auto min-h-[800px] ${
                  selectedTemplate === 'tech-savvy' ? 'bg-black border-green-500 text-green-400' :
                  selectedTemplate === 'executive-pro' ? 'bg-gray-900 border-gray-700 text-white' :
                  selectedTemplate === 'creative-minimal' ? 'bg-white border-gray-300 text-gray-800' :
                  'bg-blue-50 border-blue-500 text-blue-900'
                }`}
              >
                {/* Resume Content */}
                <div className="resume-content">
                  <div className="mb-8">
                    <h1 className="text-3xl font-bold mb-2">
                      {resumeData.personal.name || 'Your Name'}
                    </h1>
                    <h2 className="text-xl opacity-75 mb-4">
                      {resumeData.personal.title || 'Professional Title'}
                    </h2>
                    <div className="flex flex-wrap gap-4 text-sm">
                      {resumeData.personal.email && (
                        <div>{resumeData.personal.email}</div>
                      )}
                      {resumeData.personal.phone && (
                        <div>{resumeData.personal.phone}</div>
                      )}
                      {resumeData.personal.address && (
                        <div>{resumeData.personal.address}</div>
                      )}
                      {resumeData.personal.linkedin && (
                        <div>LinkedIn: {resumeData.personal.linkedin}</div>
                      )}
                      {resumeData.personal.github && (
                        <div>GitHub: {resumeData.personal.github}</div>
                      )}
                    </div>
                  </div>

                  {resumeData.personal.summary && (
                    <div className="mb-8">
                      <h3 className="text-xl font-bold mb-2 border-b pb-1">SUMMARY</h3>
                      <p className="text-sm">{resumeData.personal.summary}</p>
                    </div>
                  )}

                  {resumeData.education.some(edu => edu.school) && (
                    <div className="mb-8">
                      <h3 className="text-xl font-bold mb-2 border-b pb-1">EDUCATION</h3>
                      {resumeData.education.map((edu) => (
                        edu.school && (
                          <div key={edu.id} className="mb-4">
                            <div className="flex justify-between">
                              <h4 className="font-bold">{edu.school}</h4>
                              <span className="text-sm">{edu.year}</span>
                            </div>
                            <p className="text-sm">{edu.degree} | {edu.location}</p>
                            {edu.gpa && <p className="text-sm">GPA: {edu.gpa}</p>}
                            {edu.achievements && (
                              <p className="text-sm mt-1">{edu.achievements}</p>
                            )}
                          </div>
                        )
                      ))}
                    </div>
                  )}

                  {resumeData.experience.some(exp => exp.company) && (
                    <div className="mb-8">
                      <h3 className="text-xl font-bold mb-2 border-b pb-1">EXPERIENCE</h3>
                      {resumeData.experience.map((exp) => (
                        exp.company && (
                          <div key={exp.id} className="mb-4">
                            <div className="flex justify-between">
                              <h4 className="font-bold">{exp.company}</h4>
                              <span className="text-sm">{exp.duration}</span>
                            </div>
                            <p className="font-medium">{exp.position} | {exp.location}</p>
                            <p className="text-sm mt-1">{exp.description}</p>
                            {exp.achievements && (
                              <p className="text-sm mt-1">Achievements: {exp.achievements}</p>
                            )}
                          </div>
                        )
                      ))}
                    </div>
                  )}

                  {resumeData.skills.length > 0 && (
                    <div className="mb-8">
                      <h3 className="text-xl font-bold mb-2 border-b pb-1">SKILLS</h3>
                      <div className="flex flex-wrap gap-2">
                        {resumeData.skills.map((skill, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 rounded bg-gray-700 text-sm"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {resumeData.projects.some(proj => proj.name) && (
                    <div className="mb-8">
                      <h3 className="text-xl font-bold mb-2 border-b pb-1">PROJECTS</h3>
                      {resumeData.projects.map((proj) => (
                        proj.name && (
                          <div key={proj.id} className="mb-4">
                            <div className="flex justify-between">
                              <h4 className="font-bold">{proj.name}</h4>
                              {proj.role && <span className="text-sm">{proj.role}</span>}
                            </div>
                            <p className="text-sm mt-1">{proj.description}</p>
                            {proj.tech && <p className="text-sm">Tech: {proj.tech}</p>}
                            {proj.link && <p className="text-sm">Link: {proj.link}</p>}
                          </div>
                        )
                      ))}
                    </div>
                  )}

                  {resumeData.certifications.some(cert => cert.name) && (
                    <div className="mb-8">
                      <h3 className="text-xl font-bold mb-2 border-b pb-1">CERTIFICATIONS</h3>
                      {resumeData.certifications.map((cert) => (
                        cert.name && (
                          <div key={cert.id} className="mb-2">
                            <div className="flex justify-between">
                              <h4 className="font-bold">{cert.name}</h4>
                              <span className="text-sm">{cert.date}</span>
                            </div>
                            <p className="text-sm">{cert.issuer}</p>
                            {cert.credential && <p className="text-sm">Credential: {cert.credential}</p>}
                          </div>
                        )
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Preview Actions */}
              <div className="mt-6 space-y-4">
                <button
                  onClick={downloadPDF}
                  disabled={isGeneratingPDF}
                  className={`w-full py-3 bg-green-500 text-white rounded font-bold font-mono
                           hover:bg-green-600 transition-all flex items-center justify-center space-x-2
                           ${isGeneratingPDF ? 'opacity-50 cursor-not-allowed' : ''}`}
                  onMouseEnter={glitchEffect}
                >
                  {isGeneratingPDF ? (
                    <>
                      <FaSpinner className="animate-spin" />
                      <span>GENERATING PDF...</span>
                    </>
                  ) : (
                    <>
                      <FaDownload />
                      <span>DOWNLOAD RESUME PDF</span>
                    </>
                  )}
                </button>
                <div className="text-sm text-gray-400 text-center font-mono">
                  <p>Your data is automatically saved locally</p>
                  <p className="text-xs mt-1">No data is sent to any server</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ResumeBuilder;