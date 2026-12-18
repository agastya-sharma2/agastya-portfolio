import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { 
  Mail,  
  Terminal, 
  Code2, 
  Shield, 
  Cpu, 
  ExternalLink, 
  Trophy, 
  Menu, 
  X,
  ChevronUp,
  MonitorSmartphone,
  Music,
  Footprints,
  HouseWifi,
  Box,
} from 'lucide-react';

import { FaGithub, FaDiscord } from "react-icons/fa";

import wordguesser from "./assets/wordguesser.jpg"
import posture from "./assets/posture.jpg"
import brain from "./assets/brain.png"
import { DiPython } from 'react-icons/di';

// ==========================================
// --- DATA ---
// ==========================================

const PROFILE = {
  name: "Agastya",
  tagline: "Student Software Developer",
  bio: "A high school student passionate about software development, Linux, and cybersecurity. I enjoy building projects that help me understand how technology works from the ground up. Whether I'm writing a new script or tinkering with hardware, I'm always eager to learn something new.",
  email: "agastya_sharma@iCloud.com",
  github: "https://github.com/agastya-sharma2",
  discord: "https://discord.com/users/1522437359621115914",
  resume: "#[RESUME_LINK]",
  avatar: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?q=80&w=600&auto=format&fit=crop" // Tasteful placeholder abstract/code image
};

const NAV_LINKS = [
  { name: "Home", id: "home" },
  { name: "Skills", id: "skills" },
  { name: "Projects", id: "projects" },
  { name: "Focus", id: "focus" },
  { name: "Hackathons", id: "hackathons" },
  { name: "Leadership", id: "leadership" },
  { name: "Awards", id: "awards" },
  { name: "Beyond", id: "beyond" },
  { name: "Goals", id: "goals" },
  { name: "Contact", id: "contact" },
];

const SKILLS = [
  {
    category: "Languages",
    items: ["Python", "HTML", "CSS", "Swift", "SwiftUI"]
  },
  {
    category: "Frameworks & Tech",
    items: ["Flask", "Ollama", "JSON", "OpenCV"]
  },
  {
    category: "Tools & Hardware",
    items: ["Git", "Linux", "Raspberry Pi", "Arduino", "CAD"]
  }
];

const PROJECTS = [
  {
    title: "Posture Corrector",
    description: "A fully local, AI-powered posture awerness system",
    learned: "How to train a model and run it locally on a Raspberry Pi.",
    tech: ["Python", "OpenCV", "MoveNet Thunder", "Raspberry Pi", "Pi Camera 3", "Touch Display 2"],
    github: "https://github.com/agastya-sharma2/Posture-corrector",
    demo: null,
    image: posture
  },
  {
    title: "Second Brain",
    description: "A model based off of a students notes/materials from classes paired with a LLM to discuss topics with the context of the notes.",
    learned: "Learned how to work with embeddings, run local AI, and build web applications with Flask.",
    tech: ["Python", "Flask", "Embeddings", "Ollama", "SQLite"],
    github: "https://github.com/agastya-sharma2/knowledge-brain/tree/v1",
    demo: null,
    image: brain
  },
  {
    title: "Word Guesser",
    description: "An algorithm that uses information theory and entropy to efficiently guess a word chosen by the user.",
    learned: "Developed an understanding of information theory, entropy, and mathematical functions used to make efficient predictions.",
    tech: ["Python"],
    github: "https://github.com/agastya-sharma2/word-guesser",
    demo: null,
    image: wordguesser
  }
];

const FOCUS_AREAS = [
  { title: "Home Assistant", desc: "Making my home smarter by building automations and integrating Ollama for local AI capabilities.", icon: <HouseWifi size={24} className="text-purple-400" /> },
  { title: "Cybersecurity", desc: "Building my Linux and networking skills by solving challenges on CTF platforms.", icon: <Shield size={24} className="text-blue-400" /> },
  { title: "Python Tools", desc: "Building CLI tools to automate repetitive tasks and improve my workflow.", icon: <Code2 size={24} className="text-rose-400" /> }
];

const HACKATHONS = [
  {
    event: "<hack> Cupertino 2025",
    date: "April 2025",
    description: "Built a website to educate users about sustainable energy.",
    tech: ["Python", "Streamlit"],
    awards: "Participation"
  },
  {
    event: "<hack> Cupertino 2026",
    date: "April 2026",
    description: "Developed a web application that helps athletes plan their pre-workout, workout, and post-workout routines.",
    tech: ["Python", "Flask", "OpenRouter"],
    awards: "Participation"
  },
  {
    event: "FireHacks",
    date: "July 2026",
    description: "Created a second brain based off of a students notes/materials from their classes and linked it to an LLM so students could discuss with the context of their notes.",
    tech: ["Python", "Flask", "Ollama", "SQLite", "Embeddings"],
    awards: "Participation"
  },
  {
    event: "Artificathon 2026",
    date: "December 2026",
    description: "Made a fully local, AI-powered posture awerness system.",
    tech: ["Python", "OpenCV", "MoveNet Thunder", "Raspberry Pi", "Pi Camera 3", "Touch Display 2"],
    awards: "2nd Place!"
  }
];

const AWARDS = [
  { title: "Opportunity X", year: "2023", description: "Developed an algorithm that uses information theory to efficiently guess a user's chosen word.", place: "1st Place" },
  { title: "Artificathon", year: "2026", description: "Built a fully local, AI-powered posture awareness system.", place: "2nd Place" },
  { title: "Synopsys Championship", year: "2026", description: "Developed a posture monitoring system that helps users maintain healthy posture while working.", place: "Participation" },
];

const LEADERSHIP = [
  {
    title: "Head of Robotics Club",
    organization: "Lawson Middle School",
    period: "2025 - 2026",
    description: "Lead a team of more than 20 students in designing, building, and programming robots. Mentor 6th-, 7th-, and 8th-grade students in programming, robotics, and problem-solving using LEGO EV3.",
    icon: <Cpu size={48} className="text-white/50" />
  },
  {
    title: "Python Bootcamp",
    organization: "Codestarters",
    period: "August 2026",
    description: "Taught a class of students of all age groups interested in learning the basics of python and how to get started with coding.",
    icon: <DiPython size={48} className="text-white/50" />
  }
];

const HOBBIES = [
  { name: "3D Printing", icon: <Box size={32} /> },
  { name: "Trumpet", icon: <Music size={32} /> },
  { name: "Cross Country", icon: <Footprints size={32} /> }
];

// ==========================================
// --- HOOKS ---
// ==========================================

const useScrollSpy = (ids: string[], offset: number = 100) => {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: `-${offset}px 0px -40% 0px` }
    );

    ids.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => {
      ids.forEach((id) => {
        const element = document.getElementById(id);
        if (element) observer.unobserve(element);
      });
    };
  }, [ids, offset]);

  return activeId;
};

// ==========================================
// --- REUSABLE COMPONENTS ---
// ==========================================

const GlassCard = ({ children, className = "", hover = true }: { children: React.ReactNode, className?: string, hover?: boolean }) => (
  <div className={`bg-white/[0.02] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6 md:p-8 shadow-2xl shadow-black/50 ${hover ? 'transition-all duration-300 hover:bg-white/[0.04] hover:border-white/[0.12] hover:-translate-y-1' : ''} ${className}`}>
    {children}
  </div>
);

const SectionHeader = ({ title, subtitle }: { title: string, subtitle?: string }) => (
  <div className="mb-12 md:mb-16">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4"
    >
      {title}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-zinc-400 text-lg md:text-xl max-w-2xl"
      >
        {subtitle}
      </motion.p>
    )}
  </div>
);

const AnimatedSection = ({ id, children, className = "" }: { id: string, children: React.ReactNode, className?: string }) => (
  <section id={id} className={`py-24 md:py-32 scroll-mt-20 ${className}`}>
    <div className="max-w-6xl mx-auto px-6 md:px-12">
      {children}
    </div>
  </section>
);

const Button = ({ href, children, variant = "primary", icon }: { href: string, children: React.ReactNode, variant?: "primary" | "secondary" | "outline", icon?: React.ReactNode }) => {
  const baseStyles = "inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300 hover:scale-105 active:scale-95";
  const variants = {
    primary: "bg-white text-black hover:bg-zinc-200 shadow-[0_0_20px_rgba(255,255,255,0.3)]",
    secondary: "bg-zinc-800 text-white hover:bg-zinc-700",
    outline: "bg-transparent text-white border border-white/20 hover:bg-white/5"
  };
  return (
    <a href={href} className={`${baseStyles} ${variants[variant]}`}>
      {icon}
      {children}
    </a>
  );
};

// ==========================================
// --- SECTIONS ---
// ==========================================

const Navbar = ({ activeId }: { activeId: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-[#09090B]/80 backdrop-blur-lg border-b border-white/10 py-4' : 'bg-transparent py-6'}`}>
      <div className="w-full max-w-[1126px] mx-auto px-6 flex justify-center items-center">
        
        {/* Desktop Nav */}
        <nav className="hidden lg:inline-flex gap-1 bg-white/[0.03] p-1 rounded-full border border-white/10 backdrop-blur-md">
        {NAV_LINKS.map(link => (
          <button
            key={link.id}
            onClick={() => scrollTo(link.id)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              activeId === link.id
                ? 'bg-white/10 text-white shadow-lg'
                : 'text-zinc-400 hover:text-white hover:bg-white/5'
            }`}
            >
              {link.name}
            </button>
          ))}
        </nav>

        {/* Mobile Menu Toggle */}
        <button className="lg:hidden text-zinc-300 p-2 block mr-auto" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

          
      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden absolute top-full left-0 w-full bg-[#09090B] border-b border-white/10 shadow-2xl py-4 px-6 flex flex-col gap-2"
          >
            {NAV_LINKS.map(link => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className={`text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors ${activeId === link.id ? 'bg-white/10 text-white' : 'text-zinc-400 hover:text-white hover:bg-white/5'}`}
              >
                {link.name}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1], x: [0, 50, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 -left-32 w-96 h-96 bg-purple-600/30 rounded-full blur-[128px]"
        />
        <motion.div 
          animate={{ scale: [1, 1.5, 1], opacity: [0.1, 0.15, 0.1], y: [0, -50, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/4 -right-32 w-[30rem] h-[30rem] bg-blue-600/20 rounded-full blur-[128px]"
        />
      </div>

      <div className="max-w-6xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-start gap-6"
        >
          <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-tight">
            Hi, I'm <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">{PROFILE.name}</span>
          </h1>
          <h2 className="text-xl md:text-2xl text-zinc-300 font-medium">
            {PROFILE.tagline}
          </h2>
          <p className="text-lg text-zinc-400 max-w-lg leading-relaxed">
            {PROFILE.bio}
          </p>
          <div className="flex flex-wrap gap-4 mt-4">
            <Button href={PROFILE.github} variant="outline" icon={<FaGithub />}>GitHub</Button>
          </div>
        </motion.div>

        {/* <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="relative mx-auto lg:ml-auto max-w-md w-full aspect-square"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/20 to-blue-500/20 rounded-3xl rotate-6 scale-105 blur-lg border border-white/10"></div>
          <div className="relative w-full h-full rounded-3xl overflow-hidden border border-white/20 bg-zinc-900 shadow-2xl">
            <img 
              src={PROFILE.avatar} 
              alt={PROFILE.name} 
              className="w-full h-full object-cover opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-700 cursor-pointer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-transparent opacity-60"></div>
          </div>
        </motion.div> */}
      </div>
    </section>
  );
};



const Skills = () => (
  <AnimatedSection id="skills">
    <SectionHeader title="Technical Arsenal" subtitle="Tools and technologies I use to bring ideas to life." />
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {SKILLS.map((category, idx) => (
        <motion.div 
          key={category.category}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: idx * 0.1 }}
        >
          <GlassCard className="h-full">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              {idx === 0 ? <Code2 className="text-purple-400" /> : idx === 1 ? <MonitorSmartphone className="text-blue-400" /> : <Cpu className="text-rose-400" />}
              {category.category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {category.items.map(skill => (
                <span key={skill} className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-zinc-300 text-sm font-medium hover:bg-white/10 hover:text-white transition-colors cursor-default">
                  {skill}
                </span>
              ))}
            </div>
          </GlassCard>
        </motion.div>
      ))}
    </div>
  </AnimatedSection>
);

const Projects = () => (
  <AnimatedSection id="projects">
    <SectionHeader title="Featured Projects" subtitle="A featured selection of things I've built." />
    <div className="space-y-12 md:space-y-24">
      {PROJECTS.map((project, idx) => (
        <motion.div 
          key={project.title}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className={`flex flex-col ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-8 lg:gap-16 items-center`}
        >
          <div className="w-full lg:w-1/2 rounded-2xl overflow-hidden border border-white/10 bg-zinc-900 group">
            <div className="relative aspect-video overflow-hidden">
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] to-transparent opacity-50"></div>
            </div>
          </div>
          
          <div className="w-full lg:w-1/2 flex flex-col items-start">
            <h3 className="text-3xl font-bold text-white mb-4">{project.title}</h3>
            <div className="flex flex-wrap gap-2 mb-6">
              {project.tech.map(t => (
                <span key={t} className="text-xs font-semibold uppercase tracking-wider text-purple-400 bg-purple-500/10 px-3 py-1 rounded-full">
                  {t}
                </span>
              ))}
            </div>
            <p className="text-zinc-300 text-lg mb-6 leading-relaxed">
              {project.description}
            </p>
            <div className="mb-8 p-4 rounded-xl bg-white/5 border border-white/5 border-l-4 border-l-blue-500">
              <h4 className="text-sm font-bold text-white mb-1 uppercase tracking-wider">What I Learned</h4>
              <p className="text-sm text-zinc-400">{project.learned}</p>
            </div>
            <div className="flex gap-4">
              {project.github && <Button href={project.github} variant="secondary" icon={<Terminal size={18} />}>Code</Button>}
              {project.demo && <Button href={project.demo} variant="outline" icon={<ExternalLink size={18} />}>Demo</Button>}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  </AnimatedSection>
);

const CurrentFocus = () => (
  <AnimatedSection id="focus" className="bg-white/[0.01]">
    <SectionHeader title="Current Focus" subtitle="What's on my screen lately." />
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {FOCUS_AREAS.map((item, idx) => (
        <motion.div 
          key={item.title}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: idx * 0.1 }}
        >
          <GlassCard className="h-full text-center flex flex-col items-center">
            <div className="p-4 bg-white/5 rounded-2xl mb-6 inline-flex">
              {item.icon}
            </div>
            <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
            <p className="text-zinc-400">{item.desc}</p>
          </GlassCard>
        </motion.div>
      ))}
    </div>
  </AnimatedSection>
);

const Hackathons = () => (
  <AnimatedSection id="hackathons">
    <SectionHeader title="Hackathons" subtitle="Building and collaborating with others." />
    <div className="relative border-l border-white/10 ml-4 md:ml-0 md:mx-auto max-w-4xl space-y-12">
      {HACKATHONS.map((hackathon, idx) => (
        <motion.div 
          key={hackathon.event}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative pl-8 md:pl-0"
        >
          {/* Timeline Dot */}
          <div className="absolute left-[-5px] md:left-1/2 md:-translate-x-[5px] top-6 w-2.5 h-2.5 rounded-full bg-purple-500 ring-4 ring-[#09090B]"></div>
          
          <div className={`md:w-[45%] ${idx % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'}`}>
            <GlassCard hover={false} className="p-6">
              <span className="text-sm font-mono text-blue-400 mb-2 block">{hackathon.date}</span>
              <h3 className="text-2xl font-bold text-white mb-2">{hackathon.event}</h3>
              <p className="text-zinc-400 mb-4 text-sm">{hackathon.description}</p>
              
              {hackathon.awards && (
                <div className="flex items-center gap-2 text-rose-400 font-medium text-sm mb-4 bg-rose-500/10 w-fit px-3 py-1 rounded-md">
                  <Trophy size={16} /> {hackathon.awards}
                </div>
              )}
              
              <div className="flex flex-wrap gap-2">
                {hackathon.tech.map(t => (
                  <span key={t} className="text-xs text-zinc-300 bg-white/5 px-2 py-1 rounded">
                    {t}
                  </span>
                ))}
              </div>
            </GlassCard>
          </div>
        </motion.div>
      ))}
    </div>
  </AnimatedSection>
);

const Leadership = () => (
  <AnimatedSection id="leadership">
    <SectionHeader title="Leadership" />
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {LEADERSHIP.map((role, idx) => (
        <motion.div
          key={role.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: idx * 0.1 }}
        >
          <GlassCard className="relative overflow-hidden group h-full">
            <div className="absolute -right-20 -top-20 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl group-hover:bg-blue-500/20 transition-all duration-700"></div>
            <div className="relative z-10 flex flex-col items-start justify-between h-full gap-6">
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">{role.title}</h3>
                <span className="text-purple-400 font-medium mb-4 block">{role.organization} • {role.period}</span>
                <p className="text-zinc-300 leading-relaxed">
                  {role.description}
                </p>
              </div>
              <div className="p-4 bg-white/5 rounded-full border border-white/10">
                {role.icon}
              </div>
            </div>
          </GlassCard>
        </motion.div>
      ))}
    </div>
  </AnimatedSection>
);

const Awards = () => (
  <AnimatedSection id="awards" className="bg-white/[0.01]">
    <SectionHeader title="Awards & Honors" />
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {AWARDS.map((award, idx) => (
        <motion.div 
          key={award.title}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: idx * 0.1 }}
        >
          <GlassCard className="h-full border-t-4 border-t-yellow-500/50">
            <div className="flex justify-between items-start mb-4">
              <Trophy size={24} className="text-yellow-500" />
              <span className="text-xs font-mono text-zinc-500">{award.year}</span>
            </div>
            <h3 className="text-xl font-bold text-white mb-1">{award.title}</h3>
            <p className="text-yellow-400 text-sm font-semibold mb-3">{award.place}</p>
            <p className="text-zinc-400 text-sm">{award.description}</p>
          </GlassCard>
        </motion.div>
      ))}
    </div>
  </AnimatedSection>
);

const BeyondCoding = () => (
  <AnimatedSection id="beyond">
    <SectionHeader title="Beyond Coding" />
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
      {HOBBIES.map((hobby, idx) => (
        <motion.div 
          key={hobby.name}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: idx * 0.05 }}
        >
          <GlassCard className="text-center p-6 flex flex-col items-center justify-center aspect-square hover:bg-white/10">
            <div className="text-zinc-400 mb-4 group-hover:text-white transition-colors">
              {hobby.icon}
            </div>
            <span className="text-sm font-medium text-white">{hobby.name}</span>
          </GlassCard>
        </motion.div>
      ))}
    </div>
  </AnimatedSection>
);

const Goals = () => (
  <AnimatedSection id="goals" className="bg-white/[0.01]">
    <SectionHeader title="Looking Forward" />
    <GlassCard className="max-w-4xl text-center mx-auto border-purple-500/20">
      <p className="text-xl text-zinc-300 leading-relaxed font-light">
        My goal is to continue growing as a software engineer and study computer science. 
        I'm especially interested in artificial intelligence, cybersecurity, and systems programming. 
        I hope to build technology that is both innovative and genuinely useful while collaborating with others to solve meaningful problems.
      </p>
    </GlassCard>
  </AnimatedSection>
);

const Contact = () => (
  <AnimatedSection id="contact">
    <div className="max-w-2xl mx-auto text-center">
      <SectionHeader title="Let's Connect" subtitle="Always open to discussing technology, hackathons, or opportunities." />
      <div className="flex flex-wrap justify-center gap-4 mt-8">
        <Button href={`mailto:${PROFILE.email}`} variant="primary" icon={<Mail size={20} />}>Email Me</Button>
        <Button href={PROFILE.github} variant="secondary" icon={<FaGithub size={20} />}>GitHub</Button>
        <Button href={PROFILE.discord} variant="secondary" icon={<FaDiscord size={20} />}>Discord</Button>
      </div>
    </div>
  </AnimatedSection>
);

const Footer = () => (
  <footer className="border-t border-white/10 py-8 text-center bg-[#09090B]">
    <p className="text-zinc-500 text-sm mb-2">
      © {new Date().getFullYear()} {PROFILE.name}.
    </p>
    <p className="text-zinc-600 text-xs flex items-center justify-center gap-1">
      Built with React + TypeScript
    </p>
  </footer>
);

// ==========================================
// --- APP ROOT ---
// ==========================================

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  
  const [showBackToTop, setShowBackToTop] = useState(false);
  
  const sectionIds = NAV_LINKS.map(link => link.id);
  const activeSection = useScrollSpy(sectionIds, 150);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-zinc-100 font-sans selection:bg-purple-500/30 selection:text-white">
      {/* Scroll Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-rose-500 origin-left z-[60]"
        style={{ scaleX }}
      />

      <Navbar activeId={activeSection} />

      <main>
        <Hero />

        <Skills />
        <Projects />
        <CurrentFocus />
        <Hackathons />
        <Leadership />
        <Awards />
        <BeyondCoding />
        <Goals />
        <Contact />
      </main>

      <Footer />

      {/* Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/20 shadow-2xl z-50 transition-colors"
            aria-label="Scroll to top"
          >
            <ChevronUp size={24} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}