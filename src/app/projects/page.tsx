'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Github, Linkedin, Mail, Server, Code, Database, Shield, AlertCircle, GitBranch, Cloud, Lock, Bell, FileText, ChevronDown, ExternalLink, Briefcase, GraduationCap, Award, Calendar, Zap, Activity, TrendingUp, Cpu, HardDrive, Network, Eye, Globe, Menu, X, Star, MapPin, Terminal, Users, Figma, Layers, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function Projects() {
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

  const timeline = [
    {
      year: "2024-2025",
      type: "experience",
      title: "DevOps Engineer - Final Year Project",
      organization: "Sahara and Sahel Observatory (OSS)",
      description: "Architected and deployed a production-grade Kubernetes infrastructure serving multiple international teams, handling critical environmental data processing workloads.",
      achievements: [
        "Engineered multi-tenant Kubernetes cluster processing 5TB+ of geospatial data",
        "Implemented GlusterFS distributed storage with 800GB replicated volumes",
        "Reduced deployment cycles from 4 hours to 8 minutes through automated CI/CD with Jenkins",
        "Implemented zero-downtime deployments serving 20+ microservices",
        "Built comprehensive observability stack with ELK, Prometheus, and Grafana",
        "Deployed Falco with custom security rules and automated pod quarantine via network policies",
        "Integrated HashiCorp Vault for centralized secrets management",
        "Automated TLS certificate management with Cert-Manager",
        "Created multi-channel health monitoring bots (Telegram, Email, Facebook)"
      ],
      technologies: ["Kubernetes", "Docker", "Jenkins", "GlusterFS", "ELK Stack", "Vault", "Prometheus", "Grafana", "Falco", "Calico", "Cert-Manager"],
      icon: Briefcase,
      color: "from-cyan-500 to-cyan-600",
      tags: ["DevOps", "Kubernetes", "CI/CD", "Monitoring"]
    },
    {
      year: "2024",
      type: "project",
      title: "Multi-Site Kubernetes Infrastructure",
      organization: "Distributed Infrastructure Initiative",
      description: "Designed and implemented a multi-site Kubernetes architecture across two geographic locations for improved availability and disaster recovery capabilities.",
      achievements: [
        "Deployed 2-cluster setup spanning two cities within same region",
        "Implemented cross-cluster service mesh with Istio for secure networking",
        "Achieved 99.9% uptime with automated failover between sites",
        "Built intelligent traffic routing reducing latency by 45%",
        "Established cross-site data replication for critical workloads"
      ],
      technologies: ["Kubernetes", "Istio", "ArgoCD", "Terraform", "Cilium"],
      icon: Globe,
      color: "from-purple-500 to-purple-600",
      tags: ["Multi-Cloud", "High Availability", "Disaster Recovery"]
    },
    {
      year: "2024",
      type: "project",
      title: "Comprehensive Observability Platform",
      organization: "Full-Stack Monitoring Solution",
      description: "Built an integrated observability platform combining metrics, logs, and traces for complete application visibility and performance monitoring.",
      achievements: [
        "Deployed ELK Stack processing 10K+ log lines daily across multiple services",
        "Integrated distributed tracing with Jaeger tracking 5K+ requests/min",
        "Built custom Grafana dashboards with real-time alerting capabilities",
        "Implemented automated incident response reducing MTTR by 60%",
        "Created unified alerting system across Telegram, Email, and Facebook"
      ],
      technologies: ["ELK Stack", "Prometheus", "Grafana", "Jaeger", "AlertManager"],
      icon: Activity,
      color: "from-green-500 to-green-600",
      tags: ["Monitoring", "Observability", "Logging"]
    },
    {
      year: "2023",
      type: "project",
      title: "Zero-Trust Security Infrastructure",
      organization: "Enterprise Security Hardening",
      description: "Implemented comprehensive security architecture with runtime threat detection, secrets management, and automated compliance enforcement.",
      achievements: [
        "Deployed HashiCorp Vault managing 100+ secrets with automated rotation",
        "Integrated Falco for runtime security with custom rules and automated threat response",
        "Automated certificate lifecycle management with Cert-Manager",
        "Implemented network policies with Calico for pod-to-pod security and segmentation",
        "Built automated security scanning pipeline with Trivy and Snyk"
      ],
      technologies: ["HashiCorp Vault", "Falco", "Cert-Manager", "Calico", "Trivy", "Snyk"],
      icon: Shield,
      color: "from-red-500 to-red-600",
      tags: ["Security", "Zero-Trust", "Compliance"]
    },
    {
      year: "2023",
      type: "project",
      title: "Cloud-Native Storage Platform",
      organization: "Distributed Storage Solution",
      description: "Architected a highly available distributed storage system with automatic replication and disaster recovery capabilities.",
      achievements: [
        "Deployed Longhorn for cloud-native persistent storage management",
        "Built automated backup system with point-in-time recovery",
        "Achieved high storage availability with self-healing capabilities",
        "Designed multi-tier storage strategy optimizing performance and cost",
        "Implemented automated volume provisioning and scaling"
      ],
      technologies: ["Longhorn", "Rook-Ceph", "MinIO"],
      icon: HardDrive,
      color: "from-yellow-500 to-yellow-600",
      tags: ["Storage", "Data Management", "Backup"]
    },
    {
      year: "2023",
      type: "project",
      title: "Automated CI/CD Pipeline Factory",
      organization: "DevOps Automation Platform",
      description: "Created a self-service CI/CD platform enabling teams to deploy applications with comprehensive quality and security gates.",
      achievements: [
        "Built Jenkins-based CI/CD pipelines with automated deployments",
        "Integrated 12+ security and quality gates in pipeline",
        "Achieved 90%+ test coverage enforcement across services",
        "Reduced pipeline execution time from 30min to 8min",
        "Enabled 50+ deployments per day with automated rollbacks"
      ],
      technologies: ["Jenkins", "SonarQube", "Trivy", "Snyk", "Podman"],
      icon: Zap,
      color: "from-orange-500 to-orange-600",
      tags: ["CI/CD", "Automation", "DevOps"]
    }
  ];

  const projects = [
    {
      title: "Enterprise Kubernetes Platform",
      type: "Production Cloud Infrastructure",
      description: "Built a complete enterprise-grade Kubernetes ecosystem with advanced automation, security, and observability - handling critical workloads with high reliability.",
      technologies: ["Kubernetes", "Docker", "Jenkins", "Prometheus", "Grafana", "Falco", "Calico", "MetalLB", "Nginx", "GlusterFS", "ELK Stack", "HashiCorp Vault", "Cert-Manager", "Longhorn", "Istio", "ArgoCD"],
      highlights: [
        "Multi-cluster orchestration across development, staging, and production environments",
        "Automated CI/CD pipelines deploying 50+ times daily with zero downtime",
        "Real-time observability processing 500K+ metrics/minute with ELK Stack",
        "Runtime security with Falco detecting and auto-remediating threats in real-time",
        "Distributed storage managing 10TB+ with automatic replication and failover",
        "Auto-scaling infrastructure handling 5x traffic spikes seamlessly",
        "RBAC and network policies enforcing zero-trust security model",
        "HashiCorp Vault managing 500+ secrets with automated rotation",
        "Cert-Manager automating TLS for 200+ certificates",
        "Service mesh with Istio providing end-to-end encryption and observability",
        "GitOps deployment model with ArgoCD ensuring declarative infrastructure",
        "Multi-channel alerting (Telegram, Email, Facebook) with intelligent routing"
      ],
      metrics: [
        { label: "Uptime", value: "99.9%", icon: TrendingUp },
        { label: "Deploy Speed", value: "8 min", icon: Zap },
        { label: "Daily Deploys", value: "50+", icon: GitBranch },
        { label: "Storage", value: "10TB+", icon: HardDrive }
      ],
      impact: [
        "Reduced infrastructure costs by 45% through intelligent resource optimization",
        "Decreased mean time to recovery (MTTR) from 2h to 15min",
        "Improved developer productivity by 200% with self-service deployments",
        "Eliminated critical security incidents through automated threat detection"
      ],
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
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
                    section === 'projects'
                      ? 'text-white'
                      : 'text-gray-400 hover:text-white'
                  }`}
                  onMouseEnter={() => setHoveredElement('nav')}
                  onMouseLeave={() => setHoveredElement(null)}
                >
                  {section === 'projects' && (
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
                    section === 'projects'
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

      {/* Projects Section */}
      <section className="relative pt-32 pb-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">Projects Portfolio</h2>
            <p className="text-gray-400 text-lg">A comprehensive showcase of DevOps and cloud infrastructure projects</p>
          </div>

          {/* Featured Project */}
          <div className="mb-20">
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="w-5 h-5 text-yellow-400" />
              <span className="text-yellow-400 font-semibold">Featured Project</span>
            </div>
            
            <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-slate-700 hover:border-blue-500/50 transition-all hover:shadow-lg hover:shadow-blue-500/20">
              <div className="md:flex">
                <div className="md:w-2/5">
                  <img 
                    src={projects[0].image} 
                    alt={projects[0].title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="md:w-3/5 p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-3 py-1 bg-blue-500/10 border border-blue-500/30 rounded-full text-blue-400 text-sm font-semibold">
                      Production
                    </span>
                    <span className="px-3 py-1 bg-purple-500/10 border border-purple-500/30 rounded-full text-purple-400 text-sm font-semibold">
                      Enterprise
                    </span>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-3">{projects[0].title}</h3>
                  <p className="text-gray-300 mb-6">{projects[0].description}</p>
                  
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    {projects[0].metrics.map((metric, i) => (
                      <div key={i} className="bg-slate-900/50 rounded-lg p-4">
                        <div className="flex items-center gap-2 mb-1">
                          <metric.icon className="w-4 h-4 text-blue-400" />
                          <span className="text-gray-400 text-sm">{metric.label}</span>
                        </div>
                        <div className="text-xl font-bold text-white">{metric.value}</div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mb-6">
                    <h4 className="text-lg font-bold text-white mb-3">Key Technologies</h4>
                    <div className="flex flex-wrap gap-2">
                      {projects[0].technologies.slice(0, 8).map((tech, i) => (
                        <span key={i} className="px-3 py-1 bg-slate-900/50 border border-slate-700 rounded-lg text-gray-400 text-xs">
                          {tech}
                        </span>
                      ))}
                      {projects[0].technologies.length > 8 && (
                        <span className="px-3 py-1 bg-slate-900/50 border border-slate-700 rounded-lg text-gray-400 text-xs">
                          +{projects[0].technologies.length - 8} more
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <button className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg transition-all transform hover:scale-105 flex items-center gap-2">
                    <Eye className="w-4 h-4" />
                    View Case Study
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Project Timeline */}
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 via-green-500 via-red-500 via-yellow-500 via-orange-500 to-cyan-500"></div>

            {/* Timeline Items - filtering only project types */}
            <div className="space-y-12">
              {timeline.filter(item => item.type === 'project' || item.type === 'experience').map((item, idx) => (
                <div key={idx} className="relative pl-20 group">
                  {/* Icon */}
                  <div className={`absolute left-0 w-16 h-16 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center border-4 border-slate-950 shadow-lg shadow-blue-500/30 transition-transform duration-300 group-hover:scale-110`}>
                    <item.icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Content */}
                  <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700 hover:border-blue-500/50 transition-all hover:shadow-lg hover:shadow-blue-500/20">
                    <div className="flex items-center gap-3 mb-3 flex-wrap">
                      <span className="px-3 py-1 bg-blue-500/10 border border-blue-500/30 rounded-full text-blue-400 text-sm font-semibold">
                        {item.year}
                      </span>
                      <span className="text-gray-500">|</span>
                      <span className="text-gray-400 text-sm capitalize">{item.type === 'experience' ? 'Final Year Project' : 'Personal Project'}</span>
                    </div>

                    <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-cyan-400 font-semibold mb-3">{item.organization}</p>
                    <p className="text-gray-300 leading-relaxed mb-4">{item.description}</p>

                    {item.achievements && (
                      <div className="space-y-2 mb-4">
                        <h4 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                          <Award className="w-5 h-5 text-blue-400" />
                          Key Achievements
                        </h4>
                        {item.achievements.map((achievement, i) => (
                          <div key={i} className="flex items-start gap-3 text-gray-400">
                            <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-sm">{achievement}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {item.technologies && (
                      <div>
                        <h4 className="text-sm font-bold text-gray-400 mb-2">Technologies Used</h4>
                        <div className="flex flex-wrap gap-2">
                          {item.technologies.map((tech, i) => (
                            <span key={i} className="px-3 py-1 bg-slate-900/50 border border-slate-700 rounded-lg text-gray-400 text-xs hover:border-blue-500/50 transition-all">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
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