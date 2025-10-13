'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Github, Linkedin, Mail, Server, Code, Database, Shield, AlertCircle, GitBranch, Cloud, Lock, Bell, FileText, ChevronDown, ExternalLink, Briefcase, GraduationCap, Award, Calendar, Zap, Activity, TrendingUp, Cpu, HardDrive, Network, Eye, Globe, Menu, X, Star, MapPin, Terminal, Users, Figma, Layers, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { toast } from 'sonner';
import { useTranslations } from 'next-intl';
import LanguageSwitcher from '@/components/LanguageSwitcher';

export default function Contact() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [hoveredElement, setHoveredElement] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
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

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        toast.success('Message sent successfully! I\'ll get back to you soon.');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        toast.error('Failed to send message. Please try again later.');
      }
    } catch (error) {
      console.error('Error sending email:', error);
      toast.error('An error occurred while sending your message.');
    } finally {
      setIsSubmitting(false);
    }
  };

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
                    section === 'contact'
                      ? 'text-white'
                      : 'text-gray-400 hover:text-white'
                  }`}
                  onMouseEnter={() => setHoveredElement('nav')}
                  onMouseLeave={() => setHoveredElement(null)}
                >
                  {section === 'contact' && (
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
                    section === 'contact'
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

      {/* Contact Section */}
      <section className="relative pt-32 pb-20 px-4 min-h-screen flex items-center">
        <div className="max-w-4xl mx-auto w-full text-center">
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">{t('contact.title')}</h2>
          <p className="text-gray-400 text-xl mb-12 leading-relaxed max-w-2xl mx-auto">
            {t('contact.subtitle')}
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <a href="mailto:mehdipfe437@gmail.com" className="group flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl transition-all transform hover:scale-105 hover:shadow-lg hover:shadow-blue-500/50">
              <Mail className="w-5 h-5" />
              <span className="font-semibold">{t('contact.sendEmail')}</span>
              <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
           
            <a href="https://www.linkedin.com/in/mehdi-chebbi22/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-xl border border-slate-700 hover:border-blue-500/50 transition-all">
              <Linkedin className="w-5 h-5" />
              <span className="font-semibold">{t('contact.linkedin')}</span>
            </a>
          </div>
          
          {/* Contact Form */}
          <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700 max-w-2xl mx-auto mb-12">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-2 text-left">{t('contact.form.name')}</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder={t('contact.form.namePlaceholder')}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2 text-left">{t('contact.form.email')}</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder={t('contact.form.emailPlaceholder')}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-400 mb-2 text-left">{t('contact.form.subject')}</label>
                <input 
                  type="text" 
                  id="subject" 
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder={t('contact.form.subjectPlaceholder')}
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-2 text-left">{t('contact.form.message')}</label>
                <textarea 
                  id="message" 
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={4} 
                  className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder={t('contact.form.messagePlaceholder')}
                ></textarea>
              </div>
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl transition-all transform hover:scale-[1.02] hover:shadow-lg hover:shadow-blue-500/50 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Mail className="w-5 h-5" />
                <span className="font-semibold">
                  {isSubmitting ? t('contact.form.sending') : t('contact.form.sendMessage')}
                </span>
              </button>
            </form>
          </div>
          
          <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700 max-w-2xl mx-auto">
            <p className="text-gray-300 text-lg leading-relaxed">
              "Building reliable, scalable, and secure infrastructure is not just about the tools—it's about creating systems that empower teams to ship faster while maintaining operational excellence."
            </p>
            <p className="text-blue-400 font-semibold mt-4">- Mehdi Chebbi</p>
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
              <a href="mailto:mehdipfe437@gmail.com" className="w-10 h-10 bg-slate-800 hover:bg-slate-700 rounded-lg flex items-center justify-center border border-slate-700 hover:border-blue-500/50 transition-all">
                <Mail className="w-5 h-5 text-gray-400" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}