'use client';

import { useState, useEffect } from 'react';
import { Activity, Boxes, Database, GitPullRequest, HardDrive, Linkedin, Mail, Menu, Network, ScrollText, Shield, Terminal, X } from 'lucide-react';
import Link from 'next/link';
import { ViewCvLink } from '@/components/view-cv-link';

const productionSkills = [
  {
    category: 'Kubernetes & Containers',
    icon: Boxes,
    description: 'Operate the cluster and migrate Docker workloads to Kubernetes.',
    tools: ['Kubernetes', 'Docker', 'containerd'],
  },
  {
    category: 'CI/CD & Code Quality',
    icon: GitPullRequest,
    description: 'Automate releases with in-cluster runners and quality gates.',
    tools: ['GitHub Actions', 'SonarQube'],
  },
  {
    category: 'Monitoring & SRE',
    icon: Activity,
    description: 'Track availability, response time, SLOs, and error budgets.',
    tools: ['Prometheus', 'Grafana', 'Blackbox Exporter'],
  },
  {
    category: 'Centralized Logging',
    icon: ScrollText,
    description: 'Collect and investigate logs across namespaces, pods, and nodes.',
    tools: ['Elasticsearch', 'Kibana', 'Fluent Bit'],
  },
  {
    category: 'Networking & Routing',
    icon: Network,
    description: 'Route traffic to cluster workloads and manage DNS and TLS.',
    tools: ['Traefik', 'Gateway API', 'MetalLB', 'cert-manager', 'DNS'],
  },
  {
    category: 'Runtime Security',
    icon: Shield,
    description: 'Monitor runtime activity and manage access and secrets.',
    tools: ['Falco', 'Falcosidekick', 'Kubernetes RBAC', 'Vault'],
  },
  {
    category: 'Distributed Storage',
    icon: HardDrive,
    description: 'Provision persistent volumes and manage replicas on dedicated NVMe disks.',
    tools: ['Longhorn', 'Kubernetes StorageClasses', 'RWX / RWO'],
  },
  {
    category: 'Backup & Recovery',
    icon: Database,
    description: 'Automate versioned workstation backups and maintain an independent cloud backup destination.',
    tools: ['Go', 'QNAP NAS'],
  },
  {
    category: 'Linux & Troubleshooting',
    icon: Terminal,
    description: 'Diagnose incidents across Linux, the network, and application workloads.',
    tools: ['Linux', 'Bash', 'kubectl'],
  },
];


const toolLogos: Record<string, { src: string; monochrome?: boolean }> = {
  Kubernetes: { src: '/skills-logos/kubernetes-original.svg' },
  Docker: { src: '/skills-logos/docker-original.svg' },
  containerd: { src: '/skills-logos/containerd.svg', monochrome: true },
  'GitHub Actions': { src: '/skills-logos/githubactions-original.svg' },
  SonarQube: { src: '/skills-logos/sonarqube.svg', monochrome: true },
  Prometheus: { src: '/skills-logos/prometheus-original.svg' },
  Grafana: { src: '/skills-logos/grafana-original.svg' },
  'Blackbox Exporter': { src: '/skills-logos/prometheus-original.svg' },
  Elasticsearch: { src: '/skills-logos/elasticsearch.svg', monochrome: true },
  Kibana: { src: '/skills-logos/kibana.svg', monochrome: true },
  'Fluent Bit': { src: '/skills-logos/fluentbit.svg', monochrome: true },
  Traefik: { src: '/skills-logos/traefikproxy.svg', monochrome: true },
  'Gateway API': { src: '/skills-logos/kubernetes-original.svg' },
  MetalLB: { src: '/skills-logos/metallb-white.png' },
  'cert-manager': { src: '/skills-logos/cert-manager-logo-icon.svg' },
  Falco: { src: '/skills-logos/falco.svg', monochrome: true },
  Falcosidekick: { src: '/skills-logos/falco.svg', monochrome: true },
  'Kubernetes RBAC': { src: '/skills-logos/kubernetes-original.svg' },
  Vault: { src: '/skills-logos/vault.svg', monochrome: true },
  Longhorn: { src: '/skills-logos/longhorn-icon-color.svg' },
  'Kubernetes StorageClasses': { src: '/skills-logos/kubernetes-original.svg' },
  Go: { src: '/skills-logos/go.svg', monochrome: true },
  'QNAP NAS': { src: '/skills-logos/qnap.svg', monochrome: true },
  Linux: { src: '/skills-logos/linux.svg', monochrome: true },
  Bash: { src: '/skills-logos/gnubash.svg', monochrome: true },
  kubectl: { src: '/skills-logos/kubernetes-original.svg' },
};

const conceptIcons: Record<string, typeof Network> = {
  DNS: Network,
  'RWX / RWO': HardDrive,
};

function ToolIcon({ tool }: { tool: string }) {
  const logo = toolLogos[tool];
  if (logo) {
    return (
      <img
        src={logo.src}
        alt=""
        width={16}
        height={16}
        className={`size-4 shrink-0 object-contain ${logo.monochrome ? 'invert' : ''}`}
      />
    );
  }

  const Icon = conceptIcons[tool];
  return Icon ? <Icon aria-hidden="true" className="size-4 shrink-0 text-blue-300" /> : null;
}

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
                    section === 'skills'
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

      {/* Skills Section */}
      <section className="relative pt-32 pb-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">Technical Expertise</h1>
            <p className="text-gray-400 text-lg">Tools I use to build and operate production infrastructure at OSS.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {productionSkills.map(({ category, icon: Icon, description, tools }) => (
              <div key={category} className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700 hover:border-blue-500/50 transition-all hover:shadow-lg hover:shadow-blue-500/20">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <Icon aria-hidden="true" className="size-5 shrink-0 text-blue-400" />
                  {category}
                </h3>
                <p className="mb-4 text-sm leading-relaxed text-gray-400">{description}</p>
                <ul className="flex flex-wrap gap-2">
                  {tools.map((tool) => (
                    <li key={tool} className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/50 px-3 py-1.5 text-sm text-gray-300">
                      <ToolIcon tool={tool} />
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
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