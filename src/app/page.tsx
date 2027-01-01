'use client';

import { useState, useEffect } from 'react';
import { Linkedin, Mail, Server, ExternalLink, Menu, X } from 'lucide-react';
import Link from 'next/link';
import { ViewCvLink } from '@/components/view-cv-link';

const productionSkills = [
  { name: 'bare-metal-kubernetes', tools: 'Kubernetes, containerd' },
  { name: 'workload-migrations', tools: 'Docker, Kubernetes' },
  { name: 'distributed-storage', tools: 'Longhorn' },
  { name: 'cluster-networking', tools: 'Traefik, MetalLB' },
  { name: 'observability', tools: 'Prometheus, Grafana' },
  { name: 'cicd-automation', tools: 'GitHub Actions, SonarQube' },
];

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('home');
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
            <Link href="/" className="text-xl font-bold text-white">Mehdi Chebbi</Link>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-1">
              {['home', 'journey', 'skills', 'contact'].map((section) => (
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
                  <span className="relative">{section}</span>
                </Link>
              ))}
              <ViewCvLink />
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
              {['home', 'journey', 'skills', 'contact'].map((section) => (
                <Link
                  key={section}
                  href={`/${section === 'home' ? '' : section}`}
                  className={`block w-full px-4 py-2 rounded-lg capitalize transition-all text-left ${
                    activeSection === section
                      ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white'
                      : 'text-gray-400 hover:text-white hover:bg-slate-800'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {section}
                </Link>
              ))}
              <ViewCvLink />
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
                <span className="text-sm text-gray-300">Available for Opportunities</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold mb-6">
                <span className="bg-gradient-to-r from-white via-blue-100 to-cyan-100 bg-clip-text text-transparent">
                  Platform &amp; DevOps Engineer
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-400 mb-8 leading-relaxed">
                I design and operate the production <span className="text-blue-400 font-semibold">Kubernetes</span> platform at the Sahara and Sahel Observatory.
              </p>
              <div className="flex flex-wrap gap-4 mb-8">
                <Link 
                  href="/journey"
                  className="group px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl transition-all transform hover:scale-105 hover:shadow-lg hover:shadow-blue-500/50 flex items-center gap-2"
                  onMouseEnter={() => setHoveredElement('button')}
                  onMouseLeave={() => setHoveredElement(null)}
                >
                  <Server className="w-5 h-5" />
                  View Production Work
                  <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link 
                  href="/contact"
                  className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-xl border border-slate-700 hover:border-blue-500/50 transition-all flex items-center gap-2"
                  onMouseEnter={() => setHoveredElement('button')}
                  onMouseLeave={() => setHoveredElement(null)}
                >
                  <Mail className="w-5 h-5" />
                  Get in Touch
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
                  <div className="text-2xl font-bold text-blue-400">8</div>
                  <div className="text-sm text-gray-400">Production nodes</div>
                </div>
                <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700 text-center">
                  <div className="text-2xl font-bold text-cyan-400">7</div>
                  <div className="text-sm text-gray-400">Production apps migrated</div>
                </div>
                <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700 text-center">
                  <div className="text-2xl font-bold text-purple-400">~22 TB</div>
                  <div className="text-sm text-gray-400">Data migrated</div>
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
      <span className="text-gray-400 text-xs ml-2 font-mono">mehdi@devops-master: ~</span>
    </div>
  </div>

  <div className="p-4 font-mono text-xs">
    <div className="mb-3">
      <span className="text-green-400">mehdi@devops-master</span>
      <span className="text-gray-400">:</span>
      <span className="text-blue-400">~</span>
      <span className="text-gray-400">$ </span>
      <span className="text-white">kubectl get skills -n devops-engineer</span>
    </div>

    <div className="overflow-x-auto">
      <table className="w-full text-left" aria-label="Production infrastructure skills">
        <thead>
          <tr className="text-gray-400 border-b border-slate-700">
            <th scope="col" className="pb-2 pr-4 font-normal">SKILL</th>
            <th scope="col" className="pb-2 pr-4 font-normal">TOOLS</th>
            <th scope="col" className="pb-2 font-normal">USED IN</th>
          </tr>
        </thead>
        <tbody>
          {productionSkills.map(({ name, tools }) => (
            <tr key={name} className="text-gray-300 hover:bg-slate-800/50 transition-colors">
              <th scope="row" className="py-1.5 pr-4 font-normal">{name}</th>
              <td className="py-1.5 pr-4 text-cyan-400">{tools}</td>
              <td className="py-1.5 text-green-400">Production</td>
            </tr>
          ))}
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
              <p className="text-gray-500">© 2025 Mehdi Chebbi Cloud Infrastructure Specialist | DevOps Engineer</p>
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
