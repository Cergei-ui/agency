'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Menu, X, ArrowRight, Palette, PenTool, Camera, Video, 
  Megaphone, Search, Lightbulb, Rocket, ChevronRight,
  Mail, Phone, MapPin, Instagram, Twitter, Linkedin,
  Quote, Send, ExternalLink
} from 'lucide-react'

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
}

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } }
}

const slideIn = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: 'easeOut' } }
}

export default function AgencyPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const services = [
    { 
      icon: Palette, 
      title: 'Branding', 
      description: 'We craft memorable brand identities that resonate with your audience and stand out in the market.',
      color: 'from-pink-500 to-rose-500'
    },
    { 
      icon: PenTool, 
      title: 'Web Design', 
      description: 'Beautiful, functional websites that deliver exceptional user experiences and drive conversions.',
      color: 'from-orange-500 to-amber-500'
    },
    { 
      icon: Megaphone, 
      title: 'Marketing', 
      description: 'Strategic digital marketing campaigns that amplify your message and grow your audience.',
      color: 'from-purple-500 to-violet-500'
    },
    { 
      icon: Video, 
      title: 'Video Production', 
      description: 'Compelling video content that tells your story and captivates viewers across all platforms.',
      color: 'from-cyan-500 to-teal-500'
    },
    { 
      icon: Camera, 
      title: 'Photography', 
      description: 'Stunning visual imagery that captures the essence of your brand and products.',
      color: 'from-rose-500 to-pink-500'
    },
  ]

  const portfolio = [
    {
      title: 'Nexus Brand Identity',
      category: 'Branding',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80',
      color: 'from-pink-500/80 to-orange-500/80'
    },
    {
      title: 'Stellar Web Platform',
      category: 'Web Design',
      image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&q=80',
      color: 'from-purple-500/80 to-pink-500/80'
    },
    {
      title: 'Bloom Campaign',
      category: 'Marketing',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80',
      color: 'from-orange-500/80 to-red-500/80'
    },
    {
      title: 'Horizon Films',
      category: 'Video Production',
      image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&q=80',
      color: 'from-cyan-500/80 to-blue-500/80'
    },
    {
      title: 'Essence Editorial',
      category: 'Photography',
      image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=80',
      color: 'from-rose-500/80 to-purple-500/80'
    },
    {
      title: 'Pulse Rebrand',
      category: 'Branding',
      image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=800&q=80',
      color: 'from-amber-500/80 to-orange-500/80'
    },
  ]

  const process = [
    { icon: Search, title: 'Discovery', desc: 'Understanding your vision, goals, and audience through deep research.' },
    { icon: Lightbulb, title: 'Strategy', desc: 'Crafting a roadmap that aligns creativity with business objectives.' },
    { icon: Palette, title: 'Design', desc: 'Bringing ideas to life through stunning visuals and thoughtful UX.' },
    { icon: Rocket, title: 'Launch', desc: 'Delivering polished work that makes an immediate impact.' },
  ]

  const team = [
    { 
      name: 'Alex Rivera', 
      role: 'Creative Director', 
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
      social: { linkedin: '#', twitter: '#' }
    },
    { 
      name: 'Maya Chen', 
      role: 'Lead Designer', 
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
      social: { linkedin: '#', twitter: '#' }
    },
    { 
      name: 'Jordan Blake', 
      role: 'Marketing Strategist', 
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
      social: { linkedin: '#', twitter: '#' }
    },
    { 
      name: 'Sam Torres', 
      role: 'Video Producer', 
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80',
      social: { linkedin: '#', twitter: '#' }
    },
  ]

  const clients = [
    'GOOGLE', 'SPOTIFY', 'NETFLIX', 'AIRBNB', 'STRIPE', 'NOTION'
  ]

  const testimonials = [
    {
      quote: "Working with this team transformed our brand completely. Their creative vision and execution exceeded all expectations.",
      author: 'Sarah Mitchell',
      role: 'CEO, TechVenture',
      avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&q=80'
    },
    {
      quote: "The attention to detail and strategic thinking they bring to every project is remarkable. Highly recommended!",
      author: 'David Park',
      role: 'Founder, Startup Labs',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80'
    },
    {
      quote: "They don't just create designs, they create experiences. Our conversion rates increased by 200% after the rebrand.",
      author: 'Emily Zhang',
      role: 'Marketing Director, GrowthCo',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80'
    },
  ]

  const navItems = ['Services', 'Work', 'Process', 'Team', 'Contact']

  return (
    <main className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-black/95 backdrop-blur-md py-4' : 'bg-transparent py-6'
      }`}>
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-orange-500 flex items-center justify-center">
              <span className="font-black text-xl">C</span>
            </div>
            <span className="text-xl font-bold tracking-tight">CREATIVE<span className="text-pink-500">.</span></span>
          </motion.div>
          
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item}
                className="text-sm text-gray-400 hover:text-white transition-colors relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-pink-500 to-orange-500 group-hover:w-full transition-all duration-300" />
              </button>
            ))}
          </nav>

          <motion.button 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="hidden md:flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-pink-500 to-orange-500 text-black font-medium text-sm hover:opacity-90 transition-opacity"
          >
            Let&apos;s Talk
            <ArrowRight className="w-4 h-4" />
          </motion.button>
          
          <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-black/98 backdrop-blur-lg pt-24 md:hidden"
          >
            <nav className="flex flex-col items-center gap-8 p-8">
              {navItems.map((item, i) => (
                <motion.button
                  key={item}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="text-2xl font-medium text-gray-300 hover:text-white transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </motion.button>
              ))}
              <motion.button 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-4 flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-500 to-orange-500 text-black font-medium"
              >
                Let&apos;s Talk
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920&q=80" 
            alt="Creative workspace" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/80 to-black" />
        </div>
        
        {/* Gradient orbs */}
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-pink-500/30 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-orange-500/30 rounded-full blur-3xl" />
        
        <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 border border-white/10 mb-8"
          >
            <span className="w-2 h-2 bg-gradient-to-r from-pink-500 to-orange-500 rounded-full animate-pulse" />
            <span className="text-sm text-gray-400">Award-Winning Creative Agency</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-tight"
          >
            We Create{' '}
            <span className="bg-gradient-to-r from-pink-500 via-rose-500 to-orange-500 bg-clip-text text-transparent">
              Experiences
            </span>
            {' '}That Matter
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-lg md:text-xl text-gray-400 mt-6 max-w-2xl mx-auto"
          >
            Transforming bold ideas into stunning digital realities. 
            We blend creativity with strategy to build brands that captivate.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 mt-10 justify-center"
          >
            <a href="#work" className="group px-8 py-4 bg-gradient-to-r from-pink-500 to-orange-500 text-black font-medium flex items-center justify-center gap-2 hover:opacity-90 transition-opacity">
              View Our Work
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#contact" className="px-8 py-4 border border-white/20 text-white hover:bg-white hover:text-black transition-all flex items-center justify-center gap-2">
              Start a Project
            </a>
          </motion.div>
        </div>
        
        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs text-gray-500 uppercase tracking-wider">Scroll</span>
          <div className="w-6 h-10 border border-white/20 rounded-full flex justify-center pt-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-gradient-to-b from-pink-500 to-orange-500 rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* Clients */}
      <section className="py-16 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="text-center mb-8"
          >
            <p className="text-sm text-gray-500 uppercase tracking-wider">Trusted by Industry Leaders</p>
          </motion.div>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="flex flex-wrap justify-center items-center gap-8 md:gap-16"
          >
            {clients.map((client, i) => (
              <motion.div
                key={i}
                variants={fadeIn}
                className="text-2xl md:text-3xl font-bold text-gray-600 hover:text-white transition-colors cursor-pointer"
              >
                {client}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 bg-gradient-to-b from-black to-neutral-950">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="text-center mb-16"
          >
            <span className="text-sm font-medium text-pink-500 uppercase tracking-wider">What We Do</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4">Our Services</h2>
            <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
              We offer a comprehensive suite of creative services to help your brand stand out and succeed.
            </p>
          </motion.div>
          
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {services.map((service, i) => (
              <motion.div
                key={i}
                variants={fadeIn}
                className="group relative p-8 bg-neutral-900/50 border border-white/5 hover:border-white/10 transition-all duration-300 overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                <div className={`w-14 h-14 bg-gradient-to-br ${service.color} flex items-center justify-center mb-6`}>
                  <service.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-pink-400 transition-colors">{service.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{service.description}</p>
                <div className="mt-6 flex items-center text-sm text-gray-500 group-hover:text-white transition-colors">
                  Learn More <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Portfolio */}
      <section id="work" className="py-24 bg-neutral-950">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16"
          >
            <div>
              <span className="text-sm font-medium text-pink-500 uppercase tracking-wider">Portfolio</span>
              <h2 className="text-4xl md:text-5xl font-bold mt-4">Selected Works</h2>
            </div>
            <button className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
              View All Projects <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolio.map((project, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: i * 0.1 }}
                className="group relative aspect-[4/5] overflow-hidden cursor-pointer"
              >
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${project.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute inset-0 p-6 flex flex-col justify-end translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="text-xs text-pink-300 uppercase tracking-wider mb-2">{project.category}</span>
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <div className="flex items-center gap-2 text-sm text-white/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    View Project <ExternalLink className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 bg-gradient-to-b from-neutral-950 to-black">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="text-center mb-16"
          >
            <span className="text-sm font-medium text-pink-500 uppercase tracking-wider">How We Work</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4">Our Process</h2>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: i * 0.15 }}
                className="relative"
              >
                <div className="text-6xl font-bold text-white/5 absolute -top-4 -left-2">{i + 1}</div>
                <div className="relative z-10 pt-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-orange-500 flex items-center justify-center mb-4">
                    <step.icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                  <p className="text-gray-400 text-sm">{step.desc}</p>
                </div>
                {i < process.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-pink-500/50 to-transparent" style={{ width: 'calc(100% - 3rem)' }} />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="text-center mb-16"
          >
            <span className="text-sm font-medium text-pink-500 uppercase tracking-wider">The Team</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4">Meet Our Creatives</h2>
            <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
              A team of passionate designers, strategists, and creators ready to bring your vision to life.
            </p>
          </motion.div>
          
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {team.map((member, i) => (
              <motion.div
                key={i}
                variants={fadeIn}
                className="group text-center"
              >
                <div className="relative mb-6 overflow-hidden">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full aspect-square object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-pink-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <h3 className="text-lg font-bold">{member.name}</h3>
                <p className="text-pink-400 text-sm mb-3">{member.role}</p>
                <div className="flex justify-center gap-3">
                  <a href={member.social.linkedin} className="w-8 h-8 border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-colors">
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a href={member.social.twitter} className="w-8 h-8 border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-colors">
                    <Twitter className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gradient-to-b from-black to-neutral-950">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="text-center mb-16"
          >
            <span className="text-sm font-medium text-pink-500 uppercase tracking-wider">Testimonials</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4">What Clients Say</h2>
          </motion.div>
          
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {testimonials.map((testimonial, i) => (
              <motion.div
                key={i}
                variants={slideIn}
                className="p-8 bg-neutral-900/50 border border-white/5 relative"
              >
                <Quote className="w-8 h-8 text-pink-500/30 absolute top-6 right-6" />
                <p className="text-gray-300 mb-6 relative z-10">&quot;{testimonial.quote}&quot;</p>
                <div className="flex items-center gap-4">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.author}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-medium">{testimonial.author}</p>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 bg-neutral-950">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div
              variants={fadeIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
            >
              <span className="text-sm font-medium text-pink-500 uppercase tracking-wider">Get in Touch</span>
              <h2 className="text-4xl md:text-5xl font-bold mt-4">Let&apos;s Create Something Amazing</h2>
              <p className="text-gray-400 mt-6 mb-8">
                Ready to start your project? Fill out the form and we&apos;ll get back to you within 24 hours.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-neutral-900 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-pink-500" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Email us</p>
                    <p className="font-medium">hello@creative.agency</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-neutral-900 flex items-center justify-center">
                    <Phone className="w-5 h-5 text-pink-500" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Call us</p>
                    <p className="font-medium">+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-neutral-900 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-pink-500" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Visit us</p>
                    <p className="font-medium">123 Creative Street, NYC 10001</p>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              variants={fadeIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
            >
              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Name</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 bg-neutral-900 border border-white/10 focus:border-pink-500 outline-none transition-colors"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Email</label>
                    <input 
                      type="email" 
                      className="w-full px-4 py-3 bg-neutral-900 border border-white/10 focus:border-pink-500 outline-none transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Subject</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 bg-neutral-900 border border-white/10 focus:border-pink-500 outline-none transition-colors"
                    placeholder="Project inquiry"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Message</label>
                  <textarea 
                    rows={5}
                    className="w-full px-4 py-3 bg-neutral-900 border border-white/10 focus:border-pink-500 outline-none transition-colors resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>
                <button 
                  type="submit"
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-pink-500 to-orange-500 text-black font-medium hover:opacity-90 transition-opacity"
                >
                  Send Message
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-r from-pink-900/30 via-black to-orange-900/30">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Start Your Project?</h2>
            <p className="text-gray-400 mb-8 max-w-xl mx-auto">
              Let&apos;s collaborate and bring your creative vision to life. We&apos;re excited to hear about your next big idea.
            </p>
            <a href="#contact" className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-pink-500 to-orange-500 text-black font-medium hover:opacity-90 transition-opacity">
              Start a Project
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-black border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-orange-500 flex items-center justify-center">
                  <span className="font-black text-xl">C</span>
                </div>
                <span className="text-xl font-bold tracking-tight">CREATIVE<span className="text-pink-500">.</span></span>
              </div>
              <p className="text-gray-500 text-sm max-w-md">
                We are a creative agency specializing in branding, web design, and digital experiences. 
                Let&apos;s create something amazing together.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><a href="#" className="hover:text-white transition-colors">Branding</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Web Design</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Marketing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Video Production</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Connect</h4>
              <div className="flex gap-3">
                <a href="#" className="w-10 h-10 border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-colors">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="#" className="w-10 h-10 border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-colors">
                  <Twitter className="w-4 h-4" />
                </a>
                <a href="#" className="w-10 h-10 border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-colors">
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-500">© 2024 Creative Agency. All rights reserved.</p>
            <div className="flex gap-6 text-sm text-gray-500">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
