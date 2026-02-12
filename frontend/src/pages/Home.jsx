import React, { useState, useEffect } from 'react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Palette, Film, Sparkles, Mail, Phone, MapPin, ArrowRight, Lightbulb, Video, Cpu } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Home = () => {
  const [isInitializing, setIsInitializing] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', service: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ type: '', message: '' });
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => setIsInitializing(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const stats = [
    { value: '50+', label: 'Projects Delivered' },
    { value: '3', label: 'Core Service Pillars' },
    { value: '100%', label: 'Client Satisfaction' }
  ];

  const timeline = [
    { year: '2024', title: 'Founded as Web/App Development Company' },
    { year: '2025', title: 'First Anniversary & AI Pivot' },
    { year: 'Future', title: 'Leading AI-Powered Digital Innovation' }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: '', message: '' });
    
    try {
      const response = await axios.post(`${API}/contact`, formData);
      console.log('Contact form submitted:', response.data);
      
      setSubmitStatus({ 
        type: 'success', 
        message: 'Thank you! Your message has been sent successfully. We\'ll get back to you soon!' 
      });
      
      // Clear form after successful submission
      setFormData({ name: '', email: '', service: '', message: '' });
      
      // Clear success message after 5 seconds
      setTimeout(() => {
        setSubmitStatus({ type: '', message: '' });
      }, 5000);
      
    } catch (error) {
      console.error('Error submitting contact form:', error);
      setSubmitStatus({ 
        type: 'error', 
        message: 'Oops! Something went wrong. Please try again or contact us directly.' 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#8B00FF] text-white overflow-hidden">
      {/* Initializing Animation */}
      {isInitializing && (
        <div className="fixed inset-0 bg-[#8B00FF] z-50 flex items-center justify-center border-8 border-black">
          <div className="text-center bg-black p-12 border-8 border-[#CCFF00]" style={{ boxShadow: '12px 12px 0px #CCFF00' }}>
            <h1 className="text-5xl font-black mb-4">ADDAMCO</h1>
            <p className="text-xl text-[#CCFF00] animate-pulse font-black">INITIALIZING AI SYSTEMS...</p>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="container mx-auto px-4 md:px-6 py-4 md:py-6 border-b-4 md:border-b-8 border-black">
        <div className="flex items-center justify-between">
          <h1 className="text-xl md:text-3xl font-black tracking-tight">ADDAMCO</h1>
          <nav className="hidden md:flex gap-8">
            <a href="#services" className="hover:text-[#CCFF00] transition-colors duration-150 font-black uppercase text-sm">Services</a>
            <a href="#about" className="hover:text-[#CCFF00] transition-colors duration-150 font-black uppercase text-sm">About</a>
            <a href="#contact" className="hover:text-[#CCFF00] transition-colors duration-150 font-black uppercase text-sm">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        <div className="max-w-4xl">
          <div className="inline-block bg-[#CCFF00] text-black px-4 md:px-6 py-2 md:py-3 border-2 md:border-4 border-black font-black text-xs md:text-sm mb-6 md:mb-8 uppercase" style={{ boxShadow: '4px 4px 0px black' }}>
            • CONTENT ENGINE & AI STUDIO
          </div>
          <h2 className="text-4xl md:text-6xl lg:text-8xl font-black mb-6 md:mb-8 leading-none tracking-tighter">
            WHY <span className="text-[#CCFF00] inline-block border-4 md:border-8 border-black px-2 md:px-4" style={{ boxShadow: '4px 4px 0px #CCFF00' }}>US</span>
          </h2>
          <p className="text-base md:text-xl lg:text-2xl mb-8 md:mb-12 leading-relaxed font-bold bg-black p-4 md:p-6 border-2 md:border-4 border-[#CCFF00]" style={{ boxShadow: '4px 4px 0px #CCFF00' }}>
            Anyone can run ads. Few can create content that people actually want to watch. 
            We focus on organic storytelling that makes your audience trust you, remember you, 
            and share your brand with others.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 md:gap-6">
            <Button 
              onClick={() => document.getElementById('services').scrollIntoView({ behavior: 'smooth' })}
              className="bg-[#CCFF00] text-black hover:bg-[#CCFF00] px-6 md:px-8 py-5 md:py-6 text-base md:text-lg font-black border-2 md:border-4 border-black uppercase tracking-tight transition-all duration-150 hover:translate-x-1 hover:translate-y-1 w-full sm:w-auto"
              style={{ boxShadow: '4px 4px 0px black' }}
            >
              Explore Services
            </Button>
            <Button 
              onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
              className="bg-white text-black hover:bg-white px-6 md:px-8 py-5 md:py-6 text-base md:text-lg font-black border-2 md:border-4 border-black uppercase tracking-tight transition-all duration-150 hover:translate-x-1 hover:translate-y-1 w-full sm:w-auto"
              style={{ boxShadow: '4px 4px 0px black' }}
            >
              Get In Touch
            </Button>
          </div>
        </div>
      </section>

      {/* Three Pillars Section */}
      <section id="services" className="container mx-auto px-4 md:px-6 py-12 md:py-24 border-y-4 md:border-y-8 border-black">
        <div className="text-center mb-8 md:mb-16">
          <h3 className="text-3xl md:text-5xl lg:text-7xl font-black mb-4 md:mb-6 tracking-tighter">THREE <span className="text-[#CCFF00]">PILLARS</span></h3>
          <p className="text-base md:text-xl font-bold px-4">OUR CORE SERVICES DESIGNED TO ELEVATE YOUR BRAND</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-8 md:mb-16">
          <Card className="bg-white text-black p-6 md:p-8 border-4 md:border-6 border-black transition-all duration-150 hover:translate-x-2 hover:translate-y-2" style={{ boxShadow: '6px 6px 0px black' }}>
            <div className="bg-[#CCFF00] w-12 h-12 md:w-16 md:h-16 border-3 md:border-4 border-black flex items-center justify-center mb-4 md:mb-6">
              <Palette size={24} className="text-black md:hidden" strokeWidth={3} />
              <Palette size={32} className="text-black hidden md:block" strokeWidth={3} />
            </div>
            <h4 className="text-xl md:text-2xl font-black mb-3 md:mb-4 uppercase tracking-tight">Brand Development</h4>
            <p className="text-sm md:text-lg mb-4 md:mb-6 font-bold">Complete brand ecosystem creation with AI-powered design systems</p>
            <div className="flex flex-wrap gap-2">
              <span className="bg-[#CCFF00] px-2 md:px-3 py-1 border-2 border-black text-xs md:text-sm font-black uppercase">AI Design</span>
              <span className="bg-[#CCFF00] px-2 md:px-3 py-1 border-2 border-black text-xs md:text-sm font-black uppercase">Strategy</span>
              <span className="bg-[#CCFF00] px-2 md:px-3 py-1 border-2 border-black text-xs md:text-sm font-black uppercase">Identity</span>
            </div>
          </Card>

          <Card className="bg-white text-black p-6 md:p-8 border-4 md:border-6 border-black transition-all duration-150 hover:translate-x-2 hover:translate-y-2" style={{ boxShadow: '6px 6px 0px black' }}>
            <div className="bg-[#CCFF00] w-12 h-12 md:w-16 md:h-16 border-3 md:border-4 border-black flex items-center justify-center mb-4 md:mb-6">
              <Film size={24} className="text-black md:hidden" strokeWidth={3} />
              <Film size={32} className="text-black hidden md:block" strokeWidth={3} />
            </div>
            <h4 className="text-xl md:text-2xl font-black mb-3 md:mb-4 uppercase tracking-tight">Content Engine</h4>
            <p className="text-sm md:text-lg mb-4 md:mb-6 font-bold">AI-driven content creation and multi-channel distribution</p>
            <div className="flex flex-wrap gap-2">
              <span className="bg-[#CCFF00] px-2 md:px-3 py-1 border-2 border-black text-xs md:text-sm font-black uppercase">YouTube AI</span>
              <span className="bg-[#CCFF00] px-2 md:px-3 py-1 border-2 border-black text-xs md:text-sm font-black uppercase">Automation</span>
              <span className="bg-[#CCFF00] px-2 md:px-3 py-1 border-2 border-black text-xs md:text-sm font-black uppercase">Strategy</span>
            </div>
          </Card>

          <Card className="bg-white text-black p-6 md:p-8 border-4 md:border-6 border-black transition-all duration-150 hover:translate-x-2 hover:translate-y-2" style={{ boxShadow: '6px 6px 0px black' }}>
            <div className="bg-[#CCFF00] w-12 h-12 md:w-16 md:h-16 border-3 md:border-4 border-black flex items-center justify-center mb-4 md:mb-6">
              <Sparkles size={24} className="text-black md:hidden" strokeWidth={3} />
              <Sparkles size={32} className="text-black hidden md:block" strokeWidth={3} />
            </div>
            <h4 className="text-xl md:text-2xl font-black mb-3 md:mb-4 uppercase tracking-tight">AI Studio Production</h4>
            <p className="text-sm md:text-lg mb-4 md:mb-6 font-bold">Revolutionary AI-powered movie and video production</p>
            <div className="flex flex-wrap gap-2">
              <span className="bg-[#CCFF00] px-2 md:px-3 py-1 border-2 border-black text-xs md:text-sm font-black uppercase">Virtual</span>
              <span className="bg-[#CCFF00] px-2 md:px-3 py-1 border-2 border-black text-xs md:text-sm font-black uppercase">AI Actors</span>
              <span className="bg-[#CCFF00] px-2 md:px-3 py-1 border-2 border-black text-xs md:text-sm font-black uppercase">Digital Sets</span>
            </div>
          </Card>
        </div>

        {/* Detailed Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          <Card className="bg-[#CCFF00] text-black p-6 md:p-8 border-4 md:border-6 border-black transition-all duration-150 hover:translate-x-2 hover:translate-y-2" style={{ boxShadow: '6px 6px 0px black' }}>
            <div className="flex items-center gap-3 mb-4 md:mb-6">
              <div className="bg-black w-10 h-10 md:w-12 md:h-12 border-3 md:border-4 border-black flex items-center justify-center">
                <Lightbulb size={20} className="text-[#CCFF00] md:hidden" strokeWidth={3} />
                <Lightbulb size={24} className="text-[#CCFF00] hidden md:block" strokeWidth={3} />
              </div>
              <h5 className="text-lg md:text-2xl font-black uppercase">Brand Development</h5>
            </div>
            <p className="text-sm md:text-lg mb-4 md:mb-6 font-bold">Build a memorable brand—strategy, identity, and scalable systems.</p>
            <ul className="space-y-2 mb-4 md:mb-6 font-bold text-sm md:text-base">
              <li className="flex items-center gap-2">
                <span className="text-black text-lg md:text-xl">■</span> Brand Strategy
              </li>
              <li className="flex items-center gap-2">
                <span className="text-black text-lg md:text-xl">■</span> Visual Identity
              </li>
              <li className="flex items-center gap-2">
                <span className="text-black text-lg md:text-xl">■</span> Brand Systems
              </li>
            </ul>
            <Button 
              onClick={() => navigate('/brand')}
              className="bg-black text-[#CCFF00] hover:bg-black font-black w-full border-3 md:border-4 border-black py-5 md:py-6 uppercase text-sm md:text-base transition-all duration-150 hover:translate-x-1 hover:translate-y-1"
              style={{ boxShadow: '4px 4px 0px #8B00FF' }}
            >
              Learn More <ArrowRight className="ml-2" size={16} strokeWidth={3} className="md:hidden" /><ArrowRight className="ml-2" size={20} strokeWidth={3} className="hidden md:inline" />
            </Button>
          </Card>

          <Card className="bg-[#CCFF00] text-black p-6 md:p-8 border-4 md:border-6 border-black transition-all duration-150 hover:translate-x-2 hover:translate-y-2" style={{ boxShadow: '6px 6px 0px black' }}>
            <div className="flex items-center gap-3 mb-4 md:mb-6">
              <div className="bg-black w-10 h-10 md:w-12 md:h-12 border-3 md:border-4 border-black flex items-center justify-center">
                <Video size={20} className="text-[#CCFF00] md:hidden" strokeWidth={3} />
                <Video size={24} className="text-[#CCFF00] hidden md:block" strokeWidth={3} />
              </div>
              <h5 className="text-lg md:text-2xl font-black uppercase">Content Engine</h5>
            </div>
            <p className="text-sm md:text-lg mb-4 md:mb-6 font-bold">AI-driven content and growth across the channels that matter.</p>
            <ul className="space-y-2 mb-4 md:mb-6 font-bold text-sm md:text-base">
              <li className="flex items-center gap-2">
                <span className="text-black text-lg md:text-xl">■</span> YouTube Channels
              </li>
              <li className="flex items-center gap-2">
                <span className="text-black text-lg md:text-xl">■</span> Content Strategy
              </li>
              <li className="flex items-center gap-2">
                <span className="text-black text-lg md:text-xl">■</span> Multi-Channel Distribution
              </li>
            </ul>
            <Button 
              onClick={() => navigate('/content')}
              className="bg-black text-[#CCFF00] hover:bg-black font-black w-full border-3 md:border-4 border-black py-5 md:py-6 uppercase text-sm md:text-base transition-all duration-150 hover:translate-x-1 hover:translate-y-1"
              style={{ boxShadow: '4px 4px 0px #8B00FF' }}
            >
              Learn More <ArrowRight className="ml-2" size={16} strokeWidth={3} className="md:hidden" /><ArrowRight className="ml-2" size={20} strokeWidth={3} className="hidden md:inline" />
            </Button>
          </Card>

          <Card className="bg-[#CCFF00] text-black p-6 md:p-8 border-4 md:border-6 border-black transition-all duration-150 hover:translate-x-2 hover:translate-y-2" style={{ boxShadow: '6px 6px 0px black' }}>
            <div className="flex items-center gap-3 mb-4 md:mb-6">
              <div className="bg-black w-10 h-10 md:w-12 md:h-12 border-3 md:border-4 border-black flex items-center justify-center">
                <Cpu size={20} className="text-[#CCFF00] md:hidden" strokeWidth={3} />
                <Cpu size={24} className="text-[#CCFF00] hidden md:block" strokeWidth={3} />
              </div>
              <h5 className="text-lg md:text-2xl font-black uppercase">AI Studio</h5>
            </div>
            <p className="text-sm md:text-lg mb-4 md:mb-6 font-bold">AI-first virtual production for films, series, and digital video.</p>
            <ul className="space-y-2 mb-4 md:mb-6 font-bold text-sm md:text-base">
              <li className="flex items-center gap-2">
                <span className="text-black text-lg md:text-xl">■</span> Virtual Production
              </li>
              <li className="flex items-center gap-2">
                <span className="text-black text-lg md:text-xl">■</span> AI Characters
              </li>
              <li className="flex items-center gap-2">
                <span className="text-black text-lg md:text-xl">■</span> Digital Sets
              </li>
            </ul>
            <Button 
              onClick={() => navigate('/ai-studio')}
              className="bg-black text-[#CCFF00] hover:bg-black font-black w-full border-3 md:border-4 border-black py-5 md:py-6 uppercase text-sm md:text-base transition-all duration-150 hover:translate-x-1 hover:translate-y-1"
              style={{ boxShadow: '4px 4px 0px #8B00FF' }}
            >
              Learn More <ArrowRight className="ml-2" size={16} strokeWidth={3} className="md:hidden" /><ArrowRight className="ml-2" size={20} strokeWidth={3} className="hidden md:inline" />
            </Button>
          </Card>
        </div>
      </section>

      {/* Stats Section */}
      <section id="about" className="container mx-auto px-4 md:px-6 py-12 md:py-24 bg-[#CCFF00] border-y-4 md:border-y-8 border-black">
        <h3 className="text-3xl md:text-5xl lg:text-7xl font-black mb-4 md:mb-8 text-center text-black tracking-tighter uppercase px-4">Our Journey in <span className="bg-black text-[#CCFF00] px-2 md:px-4 border-3 md:border-4 border-black">Numbers</span></h3>
        <p className="text-sm md:text-xl text-center mb-8 md:mb-12 max-w-3xl mx-auto font-bold text-black px-4">
          From brand development to AI-powered content creation, we're building a studio that delivers 
          consistent results and elevates modern storytelling.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-8 md:mb-16">
          {stats.map((stat, index) => (
            <Card key={index} className="bg-black text-white p-8 md:p-12 border-4 md:border-6 border-black text-center transition-all duration-150 hover:translate-x-2 hover:translate-y-2" style={{ boxShadow: '6px 6px 0px #8B00FF' }}>
              <div className="text-5xl md:text-7xl font-black mb-3 md:mb-4 text-[#CCFF00]">{stat.value}</div>
              <div className="text-base md:text-xl font-black uppercase">{stat.label}</div>
            </Card>
          ))}
        </div>

        {/* Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {timeline.map((item, index) => (
            <Card key={index} className="bg-white text-black p-6 md:p-8 border-4 md:border-6 border-black transition-all duration-150 hover:translate-x-2 hover:translate-y-2" style={{ boxShadow: '6px 6px 0px black' }}>
              <div className="text-3xl md:text-5xl font-black mb-3 md:mb-4 bg-[#8B00FF] text-[#CCFF00] p-3 md:p-4 border-3 md:border-4 border-black inline-block">{item.year}</div>
              <p className="text-sm md:text-lg font-black uppercase mt-4">{item.title}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl md:text-5xl lg:text-7xl font-black mb-4 md:mb-8 text-center tracking-tighter uppercase px-4">Let's Create <span className="text-[#CCFF00]">Together</span></h3>
          <p className="text-sm md:text-xl text-center mb-8 md:mb-12 font-bold px-4">READY TO TRANSFORM YOUR BRAND? GET IN TOUCH WITH US TODAY.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-8 md:mb-12">
            <Card className="bg-white text-black p-4 md:p-6 border-3 md:border-4 border-black flex items-center gap-3 md:gap-4 transition-all duration-150 hover:translate-x-1 hover:translate-y-1" style={{ boxShadow: '4px 4px 0px black' }}>
              <div className="bg-[#CCFF00] w-10 h-10 md:w-12 md:h-12 border-3 md:border-4 border-black flex items-center justify-center flex-shrink-0">
                <Mail size={20} className="text-black md:hidden" strokeWidth={3} />
                <Mail size={24} className="text-black hidden md:block" strokeWidth={3} />
              </div>
              <div>
                <div className="font-black text-xs md:text-sm uppercase">Email</div>
                <div className="text-xs md:text-sm font-bold break-all">hello@addam.in</div>
              </div>
            </Card>
            
            <Card className="bg-white text-black p-4 md:p-6 border-3 md:border-4 border-black flex items-center gap-3 md:gap-4 transition-all duration-150 hover:translate-x-1 hover:translate-y-1" style={{ boxShadow: '4px 4px 0px black' }}>
              <div className="bg-[#CCFF00] w-10 h-10 md:w-12 md:h-12 border-3 md:border-4 border-black flex items-center justify-center flex-shrink-0">
                <Phone size={20} className="text-black md:hidden" strokeWidth={3} />
                <Phone size={24} className="text-black hidden md:block" strokeWidth={3} />
              </div>
              <div>
                <div className="font-black text-xs md:text-sm uppercase">Phone</div>
                <div className="text-xs md:text-sm font-bold">+91 7383155363</div>
              </div>
            </Card>
            
            <Card className="bg-white text-black p-4 md:p-6 border-3 md:border-4 border-black flex items-center gap-3 md:gap-4 transition-all duration-150 hover:translate-x-1 hover:translate-y-1" style={{ boxShadow: '4px 4px 0px black' }}>
              <div className="bg-[#CCFF00] w-10 h-10 md:w-12 md:h-12 border-3 md:border-4 border-black flex items-center justify-center flex-shrink-0">
                <MapPin size={20} className="text-black md:hidden" strokeWidth={3} />
                <MapPin size={24} className="text-black hidden md:block" strokeWidth={3} />
              </div>
              <div>
                <div className="font-black text-xs md:text-sm uppercase">Location</div>
                <div className="text-xs md:text-sm font-bold">Bengaluru, India</div>
              </div>
            </Card>
          </div>

          <Card className="bg-white text-black p-6 md:p-8 border-4 md:border-6 border-black" style={{ boxShadow: '8px 8px 0px black' }}>
            <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
              {submitStatus.message && (
                <div className={`p-4 border-4 border-black font-bold text-sm ${
                  submitStatus.type === 'success' 
                    ? 'bg-[#CCFF00] text-black' 
                    : 'bg-red-500 text-white'
                }`} style={{ boxShadow: '4px 4px 0px black' }}>
                  {submitStatus.message}
                </div>
              )}
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                <div>
                  <label className="block text-xs md:text-sm font-black mb-2 uppercase">Name</label>
                  <Input 
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                    disabled={isSubmitting}
                    className="border-3 md:border-4 border-black focus:border-black py-5 md:py-6 font-bold text-sm md:text-base disabled:opacity-50"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-xs md:text-sm font-black mb-2 uppercase">Email</label>
                  <Input 
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    required
                    disabled={isSubmitting}
                    className="border-3 md:border-4 border-black focus:border-black py-5 md:py-6 font-bold text-sm md:text-base disabled:opacity-50"
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-xs md:text-sm font-black mb-2 uppercase">Service</label>
                <Select 
                  value={formData.service} 
                  onValueChange={(value) => setFormData({...formData, service: value})}
                  disabled={isSubmitting}
                >
                  <SelectTrigger className="border-3 md:border-4 border-black focus:border-black py-5 md:py-6 font-bold text-sm md:text-base disabled:opacity-50">
                    <SelectValue placeholder="Select a service" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="brand">Brand Development</SelectItem>
                    <SelectItem value="content">Content Engine</SelectItem>
                    <SelectItem value="aistudio">AI Studio Production</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <label className="block text-xs md:text-sm font-black mb-2 uppercase">Message</label>
                <Textarea 
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  required
                  disabled={isSubmitting}
                  className="border-3 md:border-4 border-black focus:border-black min-h-[120px] md:min-h-[150px] font-bold text-sm md:text-base disabled:opacity-50"
                  placeholder="Tell us about your project..."
                />
              </div>
              
              <Button 
                type="submit"
                disabled={isSubmitting}
                className="bg-[#8B00FF] text-white hover:bg-[#8B00FF] w-full py-5 md:py-6 text-base md:text-lg font-black border-3 md:border-4 border-black uppercase transition-all duration-150 hover:translate-x-1 hover:translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ boxShadow: '4px 4px 0px black' }}
              >
                {isSubmitting ? 'SENDING...' : 'SEND MESSAGE'}
              </Button>
            </form>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-4 md:px-6 py-8 md:py-12 border-t-4 md:border-t-8 border-black">
        <div className="text-center">
          <h4 className="text-2xl md:text-3xl font-black mb-2 tracking-tight">ADDAMCO</h4>
          <p className="font-bold uppercase text-xs md:text-sm">Content Engine & AI Studio</p>
          <p className="mt-4 font-bold text-xs md:text-sm">© 2025 ADDAMCO. ALL RIGHTS RESERVED.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;