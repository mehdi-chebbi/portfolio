'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Github, Linkedin, Mail, Server, Code, Database, Shield, AlertCircle, GitBranch, Cloud, Lock, Bell, FileText, ChevronDown, ExternalLink, Briefcase, GraduationCap, Award, Calendar, Zap, Activity, TrendingUp, Cpu, HardDrive, Network, Eye, Globe, Menu, X, Star, MapPin, Terminal, Users, Figma, Layers, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function Skills() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [hoveredElement, setHoveredElement] = useState(null);

  // Mouse cursor effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      setCursorPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const skills = {
    "Container Orchestration": ["Kubernetes", "Docker", "Containerd", "Podman", "Helm", "Kustomize"],
    "CI/CD & GitOps": ["Jenkins", "ArgoCD", "GitHub Actions", "GitLab CI", "Tekton"],
    "Monitoring & Logging": ["Prometheus", "Grafana", "ELK Stack", "Jaeger", "Fluentd", "Loki"],
    "Service Mesh & Networking": ["Istio", "Calico", "Cilium", "MetalLB", "Nginx Ingress", "Envoy"],
    "Security & Compliance": ["Falco", "HashiCorp Vault", "Cert-Manager", "Trivy", "Snyk", "OPA", "RBAC"],
    "Storage Solutions": ["Longhorn", "GlusterFS", "Rook-Ceph", "MinIO", "Persistent Volumes"],
    "Infrastructure as Code": ["Terraform", "Ansible", "Pulumi", "Crossplane"],
    "Programming & Scripting": ["Python", "Bash", "Go", "JavaScript", "YAML"],
    "Code Quality & Testing": ["SonarQube", "ESLint", "Jest", "Black", "MyPy", "Bandit"]
  };

  const certifications = [
    {
      name: "Certified Kubernetes Administrator (CKA)",
      issuer: "Cloud Native Computing Foundation",
      date: "2024",
      icon: Shield
    },
    {
      name: "Terraform Associate",
      issuer: "HashiCorp",
      date: "2023",
      icon: Layers
    },
    {
      name: "AWS Certified DevOps Engineer",
      issuer: "Amazon Web Services",
      date: "2023",
      icon: Cloud
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-x-hidden">
      {/* Custom Cursor */}
      <div 
        className="fixed w-8 h-8 rounded-full border-2 border-blue-500 pointer-events-none z-50 transition-transform duration-100 ease-linear mix-blend-difference"
        style={{
          left: cursorPosition.x - 16,
          top: cursorPosition.y - 16,
          transform: hoveredElement ? 'scale(1.5)' : 'scale(1)',
          opacity: hoveredElement ? 0.8 : 0.5
        }}
      />
      
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full bg-slate-950/90 backdrop-blur-xl z-50 border-b border-slate-800 transition-all duration-300 ${scrolled ? 'py-2' : 'py-4'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/50">
                <span className="text-white font-bold text-xl">MC</span>
              </div>
              <div className="text-xl font-bold text-white">Mehdi Chebbi</div>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-1">
              {['home', 'journey', 'projects', 'skills', 'contact'].map((section) => (
                <Link
                  key={section}
                  href={`/${section === 'home' ? '' : section}`}
                  className={`px-4 py-2 rounded-lg capitalize transition-all relative overflow-hidden ${
                    section === 'skills'
                      ? 'text-white'
                      : 'text-gray-400 hover:text-white'
                  }`}
                  onMouseEnter={() => setHoveredElement('nav')}
                  onMouseLeave={() => setHoveredElement(null)}
                >
                  {section === 'skills' && (
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 shadow-lg shadow-blue-500/50"></div>
                  )}
                  <span className="relative">{section}</span>
                </Link>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-gray-400 hover:text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              onMouseEnter={() => setHoveredElement('button')}
              onMouseLeave={() => setHoveredElement(null)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 space-y-2">
              {['home', 'journey', 'projects', 'skills', 'contact'].map((section) => (
                <Link
                  key={section}
                  href={`/${section === 'home' ? '' : section}`}
                  className={`w-full px-4 py-2 rounded-lg capitalize transition-all text-left ${
                    section === 'skills'
                      ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white'
                      : 'text-gray-400 hover:text-white hover:bg-slate-800'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {section}
                </Link>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Skills Section */}
      <section className="relative pt-32 pb-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">Technical Expertise</h2>
            <p className="text-gray-400 text-lg">Comprehensive skill set across cloud infrastructure, DevOps, and security</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700 hover:border-blue-500/50 transition-all hover:shadow-lg hover:shadow-blue-500/20">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                  {category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill, i) => (
                    <span key={i} className="px-3 py-1.5 bg-slate-900/50 border border-slate-700 hover:border-blue-500/50 rounded-lg text-gray-300 text-sm transition-all">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="relative py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">Certifications</h2>
            <p className="text-gray-400 text-lg">Professional certifications validating expertise</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {certifications.map((cert, idx) => (
              <div key={idx} className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700 hover:border-blue-500/50 transition-all hover:shadow-lg hover:shadow-blue-500/20">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center mb-4">
                  <cert.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{cert.name}</h3>
                <p className="text-gray-400 text-sm mb-2">{cert.issuer}</p>
                <div className="flex items-center gap-2 text-gray-500 text-xs">
                  <Calendar className="w-3 h-3" />
                  <span>{cert.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Level Section */}
      <section className="relative py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">Experience Levels</h2>
            <p className="text-gray-400 text-lg">Self-assessed proficiency across key technologies</p>
          </div>

          <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700">
            <div className="space-y-6">
              {[
                { skill: "Kubernetes", level: "Expert", percentage: 95, color: "from-blue-500 to-blue-600" },
                { skill: "Docker & Containerization", level: "Advanced", percentage: 90, color: "from-cyan-500 to-cyan-600" },
                { skill: "CI/CD Pipelines", level: "Advanced", percentage: 88, color: "from-purple-500 to-purple-600" },
                { skill: "Monitoring & Observability", level: "Advanced", percentage: 85, color: "from-green-500 to-green-600" },
                { skill: "Infrastructure as Code", level: "Proficient", percentage: 80, color: "from-yellow-500 to-yellow-600" },
                { skill: "Cloud Security", level: "Proficient", percentage: 78, color: "from-orange-500 to-orange-600" },
                { skill: "Scripting & Automation", level: "Proficient", percentage: 75, color: "from-red-500 to-red-600" }
              ].map((item, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-white font-semibold">{item.skill}</span>
                    <span className="text-gray-400 text-sm">{item.level}</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div 
                      className={`bg-gradient-to-r ${item.color} h-2 rounded-full transition-all duration-1000 ease-out`}
                      style={{ width: `${item.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-8 px-4 border-t border-slate-800 bg-slate-950/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-center md:text-left mb-4 md:mb-0">
              <p className="text-gray-500">© 2025 Mehdi Chebbi. DevOps Engineer | Cloud Infrastructure Specialist</p>
              <p className="text-gray-600 text-sm mt-1">Built with React & Tailwind CSS • Deployed on Vercel</p>
            </div>
            <div className="flex gap-4">
              
              <a href="https://www.linkedin.com/in/mehdi-chebbi22/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-slate-800 hover:bg-slate-700 rounded-lg flex items-center justify-center border border-slate-700 hover:border-blue-500/50 transition-all">
                <Linkedin className="w-5 h-5 text-gray-400" />
              </a>
              <a href="mailto:mehdichebbi111@gmail.com" className="w-10 h-10 bg-slate-800 hover:bg-slate-700 rounded-lg flex items-center justify-center border border-slate-700 hover:border-blue-500/50 transition-all">
                <Mail className="w-5 h-5 text-gray-400" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}