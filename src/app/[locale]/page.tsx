'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Github, Linkedin, Mail, Server, Code, Database, Shield, AlertCircle, GitBranch, Cloud, Lock, Bell, ChevronDown, ExternalLink, Briefcase, GraduationCap, Award, Calendar, Zap, Activity, TrendingUp, Cpu, HardDrive, Network, Eye, Globe, Menu, X, MapPin, Terminal, Users, Figma, Layers, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import LanguageSwitcher from '@/components/LanguageSwitcher';

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [hoveredElement, setHoveredElement] = useState(null);
  const t = useTranslations();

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
            <div className="hidden md:flex items-center space-x-1">
              {['home', 'journey', 'projects', 'skills', 'contact'].map((section) => (
                <Link
                  key={section}
                  href={`/${section === 'home' ? '' : section}`}
                  className={`px-4 py-2 rounded-lg capitalize transition-all relative overflow-hidden ${
                    activeSection === section
                      ? 'text-white'
                      : 'text-gray-400 hover:text-white'
                  }`}
                  onMouseEnter={() => setHoveredElement('nav')}
                  onMouseLeave={() => setHoveredElement(null)}
                >
                  {activeSection === section && (
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 shadow-lg shadow-blue-500/50"></div>
                  )}
                  <span className="relative">{t(`navigation.${section}`)}</span>
                </Link>
              ))}
              <div className="ml-4">
                <LanguageSwitcher />
              </div>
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
                    activeSection === section
                      ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white'
                      : 'text-gray-400 hover:text-white hover:bg-slate-800'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t(`navigation.${section}`)}
                </Link>
              ))}
              <div className="px-4 py-2">
                <LanguageSwitcher />
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Home Section */}
      <section className="relative pt-32 pb-20 px-4 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/20 rounded-full">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm text-gray-300">{t('home.availableForOpportunities')}</span>
              </div>
              <h1 className="text-6xl md:text-7xl font-bold mb-6">
                <span className="bg-gradient-to-r from-white via-blue-100 to-cyan-100 bg-clip-text text-transparent">
                  {t('home.title')}
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-400 mb-8 leading-relaxed">
                {t('home.subtitle')}
              </p>
              <div className="flex flex-wrap gap-4 mb-8">
                <Link 
                  href="/projects"
                  className="group px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl transition-all transform hover:scale-105 hover:shadow-lg hover:shadow-blue-500/50 flex items-center gap-2"
                  onMouseEnter={() => setHoveredElement('button')}
                  onMouseLeave={() => setHoveredElement(null)}
                >
                  <Server className="w-5 h-5" />
                  {t('home.viewProjects')}
                  <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link 
                  href="/contact"
                  className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-xl border border-slate-700 hover:border-blue-500/50 transition-all flex items-center gap-2"
                  onMouseEnter={() => setHoveredElement('button')}
                  onMouseLeave={() => setHoveredElement(null)}
                >
                  <Mail className="w-5 h-5" />
                  {t('home.getInTouch')}
                </Link>
              </div>
              <div className="flex gap-4">
                
                <a href="https://www.linkedin.com/in/mehdi-chebbi22/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-slate-800 hover:bg-slate-700 rounded-lg flex items-center justify-center border border-slate-700 hover:border-blue-500/50 transition-all"
                  onMouseEnter={() => setHoveredElement('link')}
                  onMouseLeave={() => setHoveredElement(null)}
                >
                  <Linkedin className="w-5 h-5 text-gray-400" />
                </a>
                <a href="mailto:mehdichebbi111@gmail.com" className="w-12 h-12 bg-slate-800 hover:bg-slate-700 rounded-lg flex items-center justify-center border border-slate-700 hover:border-blue-500/50 transition-all"
                  onMouseEnter={() => setHoveredElement('link')}
                  onMouseLeave={() => setHoveredElement(null)}
                >
                  <Mail className="w-5 h-5 text-gray-400" />
                </a>
              </div>
            </div>
            <div className="relative">
              {/* Profile Photo */}
              <div className="mb-8 flex justify-center">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl blur-xl opacity-50 animate-pulse"></div>
                  <img 
                    src="https://i.ibb.co/SX14KQjj/qqqs.jpg" 
                    alt="Mehdi Chebbi"
                    className="relative w-64 h-64 object-cover rounded-2xl border-4 border-slate-800 shadow-2xl"
                  />
                </div>
              </div>

              {/* Stats Section */}
              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700 text-center">
                  <div className="text-2xl font-bold text-blue-400">1+</div>
                  <div className="text-sm text-gray-400">{t('home.yearsExperience')}</div>
                </div>
                <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700 text-center">
                  <div className="text-2xl font-bold text-cyan-400">10+</div>
                  <div className="text-sm text-gray-400">{t('home.projects')}</div>
                </div>
                <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700 text-center">
                  <div className="text-2xl font-bold text-purple-400">15+</div>
                  <div className="text-sm text-gray-400">{t('home.technologies')}</div>
                </div>
              </div>

              {/* Terminal Section */}
              <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border border-slate-700 shadow-2xl overflow-hidden">
  <div className="bg-slate-800/80 px-4 py-3 border-b border-slate-700 flex items-center justify-between">
    <div className="flex items-center gap-2">
      <div className="flex gap-2">
        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
        <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
      </div>
      <span className="text-gray-400 text-xs ml-2 font-mono">{t('home.terminalTitle')}</span>
    </div>
  </div>

  <div className="p-4 font-mono text-xs">
    <div className="mb-3">
      <span className="text-green-400">mehdi@devops-master</span>
      <span className="text-gray-400">:</span>
      <span className="text-blue-400">~</span>
      <span className="text-gray-400">$ </span>
      <span className="text-white">{t('home.terminalCommand')}</span>
    </div>

    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="text-gray-400 border-b border-slate-700">
            <th className="pb-2 pr-4 font-normal">{t('home.terminalTable.name')}</th>
            <th className="pb-2 pr-4 font-normal">{t('home.terminalTable.ready')}</th>
            <th className="pb-2 pr-4 font-normal">{t('home.terminalTable.status')}</th>
            <th className="pb-2 pr-4 font-normal">{t('home.terminalTable.restarts')}</th>
            <th className="pb-2 font-normal">{t('home.terminalTable.age')}</th>
          </tr>
        </thead>
        <tbody>
          <tr className="text-gray-300 hover:bg-slate-800/50 transition-colors">
            <td className="py-1.5 pr-4">{t('home.terminalSkills.cloudInfrastructure')}</td>
            <td className="py-1.5 pr-4 text-cyan-400">5/5</td>
            <td className="py-1.5 pr-4 text-green-400">{t('home.terminalStatus.running')}</td>
            <td className="py-1.5 pr-4 text-gray-400">0</td>
            <td className="py-1.5 text-gray-400">{t('home.terminalStatus.age2y')}</td>
          </tr>
          <tr className="text-gray-300 hover:bg-slate-800/50 transition-colors">
            <td className="py-1.5 pr-4">{t('home.terminalSkills.kubernetesDocker')}</td>
            <td className="py-1.5 pr-4 text-cyan-400">5/5</td>
            <td className="py-1.5 pr-4 text-green-400">{t('home.terminalStatus.running')}</td>
            <td className="py-1.5 pr-4 text-gray-400">0</td>
            <td className="py-1.5 text-gray-400">{t('home.terminalStatus.age2y')}</td>
          </tr>
          <tr className="text-gray-300 hover:bg-slate-800/50 transition-colors">
            <td className="py-1.5 pr-4">{t('home.terminalSkills.cicdAutomation')}</td>
            <td className="py-1.5 pr-4 text-cyan-400">4/4</td>
            <td className="py-1.5 pr-4 text-green-400">{t('home.terminalStatus.running')}</td>
            <td className="py-1.5 pr-4 text-gray-400">1</td>
            <td className="py-1.5 text-gray-400">{t('home.terminalStatus.age1y')}</td>
          </tr>
          <tr className="text-gray-300 hover:bg-slate-800/50 transition-colors">
            <td className="py-1.5 pr-4">{t('home.terminalSkills.monitoringSecurity')}</td>
            <td className="py-1.5 pr-4 text-cyan-400">4/4</td>
            <td className="py-1.5 pr-4 text-green-400">{t('home.terminalStatus.running')}</td>
            <td className="py-1.5 pr-4 text-gray-400">0</td>
            <td className="py-1.5 text-gray-400">{t('home.terminalStatus.age1y')}</td>
          </tr>
          <tr className="text-gray-300 hover:bg-slate-800/50 transition-colors">
            <td className="py-1.5 pr-4">{t('home.terminalSkills.elkStackLogging')}</td>
            <td className="py-1.5 pr-4 text-cyan-400">3/3</td>
            <td className="py-1.5 pr-4 text-green-400">{t('home.terminalStatus.running')}</td>
            <td className="py-1.5 pr-4 text-gray-400">2</td>
            <td className="py-1.5 text-gray-400">{t('home.terminalStatus.age1y')}</td>
          </tr>
          <tr className="text-gray-300 hover:bg-slate-800/50 transition-colors">
            <td className="py-1.5 pr-4">{t('home.terminalSkills.hashicorpVault')}</td>
            <td className="py-1.5 pr-4 text-cyan-400">3/3</td>
            <td className="py-1.5 pr-4 text-green-400">{t('home.terminalStatus.running')}</td>
            <td className="py-1.5 pr-4 text-gray-400">0</td>
            <td className="py-1.5 text-gray-400">{t('home.terminalStatus.age200d')}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div className="mt-3 flex items-center">
      <span className="text-green-400">mehdi@devops-master</span>
      <span className="text-gray-400">:</span>
      <span className="text-blue-400">~</span>
      <span className="text-gray-400">$ </span>
      <span className="inline-block w-2 h-3.5 bg-gray-400 animate-pulse ml-1"></span>
    </div>
  </div>
</div>
            </div>
          </div>
        </div>
      </section>



      {/* Footer */}
      <footer className="relative py-8 px-4 border-t border-slate-800 bg-slate-950/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-center md:text-left mb-4 md:mb-0">
              <p className="text-gray-500">{t('footer.copyright')}</p>
            </div>
            <div className="flex gap-4">
           
              <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-slate-800 hover:bg-slate-700 rounded-lg flex items-center justify-center border border-slate-700 hover:border-blue-500/50 transition-all">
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