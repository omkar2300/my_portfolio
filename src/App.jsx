import React, { useState, useEffect } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Code, 
  Brain, 
  Briefcase, 
  Terminal,
  ArrowUpRight,
  Menu,
  X
} from 'lucide-react';

const App = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      const sections = ['home', 'experience', 'projects', 'skills', 'education'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top >= -200 && rect.top <= 400;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      setMobileMenuOpen(false);
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const navItems = [
    { id: 'home', label: 'Index' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Work' },
    { id: 'skills', label: 'Stack' },
    { id: 'education', label: 'Education' }
  ];

  return (
    <div className="w-full min-h-screen bg-black text-zinc-300 selection:bg-white selection:text-black font-sans antialiased overflow-x-hidden">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled || mobileMenuOpen ? 'bg-black/95 backdrop-blur-md border-b border-white/10 py-4' : 'bg-transparent py-6 md:py-8'
      }`}>
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex justify-between items-center">
          <div className="flex items-center gap-2 group cursor-pointer" onClick={() => scrollTo('home')}>
            <div className="w-8 h-8 md:w-10 md:h-10 bg-white flex items-center justify-center font-black text-black text-sm md:text-base">OK</div>
            <span className="font-bold tracking-tighter text-white text-lg md:text-xl hidden xs:inline-block">OMKAR.K</span>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1 bg-zinc-900/50 p-1 border border-white/5 rounded-sm">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`px-5 py-2 text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${
                  activeSection === item.id ? 'bg-white text-black' : 'text-zinc-500 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <a 
              href="mailto:omkarkumbhar2300@gmail.com"
              className="hidden sm:flex items-center gap-2 bg-white text-black px-4 md:px-6 py-2 md:py-2.5 text-[10px] font-black uppercase tracking-widest hover:bg-zinc-200 transition-all"
            >
              Contact
            </a>
            <button 
              className="lg:hidden text-white p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden absolute top-full left-0 w-full bg-black border-b border-white/10 transition-all duration-300 overflow-hidden ${
          mobileMenuOpen ? 'max-h-screen opacity-100 py-6' : 'max-h-0 opacity-0 py-0'
        }`}>
          <div className="flex flex-col px-6 gap-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`text-left py-3 text-xs font-black uppercase tracking-[0.2em] border-b border-white/5 ${
                  activeSection === item.id ? 'text-white' : 'text-zinc-500'
                }`}
              >
                {item.label}
              </button>
            ))}
            <a 
              href="mailto:omkarkumbhar2300@gmail.com"
              className="sm:hidden text-center bg-white text-black py-4 text-[10px] font-black uppercase tracking-widest mt-4"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 md:pt-48 md:pb-32 px-6 md:px-12 min-h-screen flex flex-col justify-center border-b border-white/5 relative">
        <div className="max-w-[1440px] mx-auto w-full relative z-10">
          <div className="inline-block px-3 py-1 border border-white/20 text-white text-[10px] font-black uppercase tracking-[0.3em] mb-8 md:mb-12">
            Final Year Computer Science Student
          </div>
          
          <h1 className="text-6xl md:text-8xl lg:text-[10rem] xl:text-[12rem] font-black text-white mb-8 md:mb-10 tracking-tighter leading-[0.9] md:leading-[0.8] uppercase select-none">
            BUILDING <br />
            <span className="text-zinc-900 drop-shadow-[0_0_1px_rgba(255,255,255,0.15)]">SYSTEMS.</span>
          </h1>
          
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 md:gap-16">
            <p className="max-w-2xl text-xl md:text-3xl text-zinc-400 leading-snug font-medium">
              Frontend Developer and AI Enthusiast. I craft high-performance interfaces and integrate intelligent models into web architectures.
            </p>
            
            <div className="flex items-center gap-8 md:gap-12 lg:mb-4">
              <a href="https://github.com" target="_blank" className="text-zinc-500 hover:text-white transition-all hover:scale-110">
                <Github className="w-8 h-8 md:w-10 md:h-10" />
              </a>
              <a href="https://linkedin.com" target="_blank" className="text-zinc-500 hover:text-white transition-all hover:scale-110">
                <Linkedin className="w-8 h-8 md:w-10 md:h-10" />
              </a>
              <a href="mailto:omkarkumbhar2300@gmail.com" className="text-zinc-500 hover:text-white transition-all hover:scale-110">
                <Mail className="w-8 h-8 md:w-10 md:h-10" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 md:py-40 px-6 md:px-12 border-b border-white/5">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
            <div className="lg:w-1/3">
              <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500 mb-6">01 // Experience</h2>
              <h3 className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tighter uppercase leading-none">Industry <br />Experience</h3>
            </div>
            
            <div className="lg:w-2/3">
              <div className="group border-t border-white/10 pt-10 md:pt-12">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-10 md:mb-12">
                  <div>
                    <h4 className="text-3xl md:text-4xl font-black text-white group-hover:italic transition-all uppercase leading-tight">Frontend Developer Intern</h4>
                    <p className="text-zinc-500 font-bold uppercase tracking-widest text-sm mt-3">5TechG Lab LLP • Remote</p>
                  </div>
                  <div className="text-zinc-500 font-mono text-xs tracking-widest uppercase mt-1">July 2025 — Present</div>
                </div>
                <ul className="space-y-6 md:space-y-8 max-w-2xl">
                  <li className="flex gap-6">
                    <span className="text-white font-bold text-xl">—</span>
                    <span className="text-zinc-400 text-lg md:text-xl leading-relaxed">Developing responsive UI architectures using React.js and Redux Toolkit for enterprise dashboards.</span>
                  </li>
                  <li className="flex gap-6">
                    <span className="text-white font-bold text-xl">—</span>
                    <span className="text-zinc-400 text-lg md:text-xl leading-relaxed">Bridging the gap between complex REST API data and intuitive user experiences.</span>
                  </li>
                  <li className="flex gap-6">
                    <span className="text-white font-bold text-xl">—</span>
                    <span className="text-zinc-400 text-lg md:text-xl leading-relaxed">Collaborating with designers and QA to deliver features with 99% UI/UX consistency.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 md:py-40 px-6 md:px-12 bg-[#050505] border-b border-white/5">
        <div className="max-w-[1440px] mx-auto">
          <div className="mb-20 md:mb-24">
            <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500 mb-6">02 // Selected Work</h2>
            <h3 className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter uppercase leading-none">Featured Projects.</h3>
          </div>

          <div className="grid lg:grid-cols-2 gap-px bg-white/10 border border-white/10">
            {/* Project 1 */}
            <div className="bg-black p-10 md:p-16 group hover:bg-zinc-900 transition-all duration-500 flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center gap-4 mb-10">
                  <span className="w-12 h-px bg-white"></span>
                  <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500 italic">AI & Document Intelligence</span>
                </div>
                <h4 className="text-4xl md:text-5xl font-black text-white mb-8 tracking-tighter uppercase leading-none">Report Buddy</h4>
                <p className="text-zinc-400 text-lg md:text-xl mb-12 leading-relaxed">
                  Automated extraction and summarization system leveraging the Gemini API to process PDF, DOCX, and Excel files into structured reports.
                </p>
                <div className="flex flex-wrap gap-3 mb-12">
                  {['React', 'Flask', 'Gemini AI', 'Python'].map(t => (
                    <span key={t} className="text-[10px] font-black uppercase tracking-widest border border-white/20 px-3 py-1.5">{t}</span>
                  ))}
                </div>
              </div>
              <div className="flex justify-between items-center mt-auto pt-8 border-t border-white/5">
                 <span className="text-[10px] font-black uppercase tracking-widest text-zinc-600">Mini Project</span>
                 <div className="w-14 h-14 border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                   <ArrowUpRight className="w-6 h-6" />
                 </div>
              </div>
            </div>

            {/* Project 2 */}
            <div className="bg-black p-10 md:p-16 group hover:bg-zinc-900 transition-all duration-500 flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center gap-4 mb-10">
                  <span className="w-12 h-px bg-white"></span>
                  <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500 italic">OCR & NLP Implementation</span>
                </div>
                <h4 className="text-4xl md:text-5xl font-black text-white mb-8 tracking-tighter uppercase leading-none">FormEzy AI</h4>
                <p className="text-zinc-400 text-lg md:text-xl mb-12 leading-relaxed">
                  A multilingual government form assistant using Llama 3.1 and EasyOCR to improve accessibility for low-literacy users in India.
                </p>
                <div className="flex flex-wrap gap-3 mb-12">
                  {['Llama 3.1', 'EasyOCR', 'NLP', 'React'].map(t => (
                    <span key={t} className="text-[10px] font-black uppercase tracking-widest border border-white/20 px-3 py-1.5">{t}</span>
                  ))}
                </div>
              </div>
              <div className="flex justify-between items-center mt-auto pt-8 border-t border-white/5">
                 <span className="text-[10px] font-black uppercase tracking-widest text-zinc-600">Hackathon Project</span>
                 <div className="w-14 h-14 border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                   <ArrowUpRight className="w-6 h-6" />
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 md:py-40 px-6 md:px-12 border-b border-white/5">
        <div className="max-w-[1440px] mx-auto">
          <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500 mb-20 text-center">03 // Technical Stack</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 divide-y lg:divide-y-0 md:divide-x divide-white/10 border-t border-b border-white/10">
            <div className="p-12 md:p-20 text-center lg:text-left hover:bg-white hover:text-black transition-all duration-500 group">
              <h4 className="font-black uppercase tracking-[0.2em] text-xs mb-12 group-hover:text-black">Languages</h4>
              <ul className="space-y-6 text-3xl md:text-5xl font-black group-hover:text-black text-zinc-700">
                <li className="hover:italic transition-all">Python</li>
                <li className="hover:italic transition-all">C++</li>
                <li className="hover:italic transition-all">Java</li>
                <li className="text-sm tracking-[0.3em] font-black uppercase pt-4">JS • CSS • HTML</li>
              </ul>
            </div>
            
            <div className="p-12 md:p-20 text-center lg:text-left hover:bg-white hover:text-black transition-all duration-500 group">
              <h4 className="font-black uppercase tracking-[0.2em] text-xs mb-12 group-hover:text-black">Intelligence</h4>
              <ul className="space-y-6 text-3xl md:text-5xl font-black group-hover:text-black text-zinc-700">
                <li className="hover:italic transition-all">NLP</li>
                <li className="hover:italic transition-all">Numpy</li>
                <li className="hover:italic transition-all">Pandas</li>
                <li className="hover:italic transition-all">ML • DL</li>
              </ul>
            </div>

            <div className="p-12 md:p-20 text-center lg:text-left hover:bg-white hover:text-black transition-all duration-500 group md:col-span-2 lg:col-span-1">
              <h4 className="font-black uppercase tracking-[0.2em] text-xs mb-12 group-hover:text-black">Core Dev</h4>
              <ul className="space-y-6 text-3xl md:text-5xl font-black group-hover:text-black text-zinc-700">
                <li className="hover:italic transition-all">React.js</li>
                <li className="hover:italic transition-all">Redux</li>
                <li className="hover:italic transition-all">Git / GitHub</li>
                <li className="hover:italic transition-all">VS Code</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Education & Leadership */}
      <section id="education" className="py-24 md:py-40 px-6 md:px-12">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 md:gap-40">
            <div>
              <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500 mb-12">04 // Education</h2>
              <div className="space-y-16">
                <div className="border-l-4 border-white/5 pl-8 hover:border-white transition-all duration-500 group">
                  <h4 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tighter mb-3 group-hover:italic">Shivaji University, DOT</h4>
                  <p className="text-zinc-400 font-bold uppercase tracking-widest text-xs">B.Tech Computer Science • CGPA 7.4</p>
                  <p className="text-zinc-600 text-xs mt-4 font-mono tracking-widest">2022 — 2026</p>
                </div>
                <div className="border-l-4 border-white/5 pl-8 opacity-60 hover:opacity-100 transition-all duration-500">
                  <h4 className="text-xl md:text-2xl font-black text-zinc-300 uppercase tracking-tighter mb-2">S.R.V.M. High School</h4>
                  <p className="text-zinc-500 font-bold uppercase tracking-widest text-xs">HSC • 62.67%</p>
                </div>
                <div className="border-l-4 border-white/5 pl-8 opacity-60 hover:opacity-100 transition-all duration-500">
                  <h4 className="text-xl md:text-2xl font-black text-zinc-300 uppercase tracking-tighter mb-2">Jath Highschool</h4>
                  <p className="text-zinc-500 font-bold uppercase tracking-widest text-xs">SSC • 93%</p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500 mb-12">05 // Responsibility</h2>
              <div className="space-y-12">
                <div className="flex gap-8 items-start group">
                  <div className="w-12 h-12 md:w-16 md:h-16 border border-white/10 flex items-center justify-center shrink-0 font-black text-white text-xl group-hover:bg-white group-hover:text-black transition-all duration-500">01</div>
                  <div className="pt-2">
                    <h4 className="text-xl md:text-2xl font-black text-white uppercase tracking-tighter">Student Lead</h4>
                    <p className="text-zinc-500 text-sm mt-2 font-bold uppercase tracking-widest">ISTE Student Chapter • Treasurer</p>
                  </div>
                </div>
                <div className="flex gap-8 items-start group opacity-60 hover:opacity-100 transition-all duration-500">
                  <div className="w-12 h-12 md:w-16 md:h-16 border border-white/10 flex items-center justify-center shrink-0 font-black text-white text-xl group-hover:bg-white group-hover:text-black transition-all duration-500">02</div>
                  <div className="pt-2">
                    <h4 className="text-xl md:text-2xl font-black text-white uppercase tracking-tighter">Member</h4>
                    <p className="text-zinc-500 text-sm mt-2 font-bold uppercase tracking-widest">Indian Society for Technical Education</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-24 md:py-48 px-6 md:px-12 border-t border-white/10 text-center relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto">
          <h2 className="text-6xl md:text-8xl lg:text-[12rem] font-black text-white tracking-tighter mb-16 uppercase leading-[0.85] select-none">
            LET'S <br />
            <span className="text-zinc-900 drop-shadow-[0_0_1px_rgba(255,255,255,0.2)]">IMPACT.</span>
          </h2>
          
          <div className="flex flex-col md:flex-row justify-center items-center gap-12 mb-24">
            <a href="mailto:omkarkumbhar2300@gmail.com" className="text-xl md:text-5xl font-black text-white hover:italic transition-all decoration-2 underline underline-offset-[12px] decoration-zinc-800 hover:decoration-white">omkarkumbhar2300@gmail.com</a>
          </div>

          <div className="flex flex-wrap justify-center gap-10 md:gap-16 mb-24">
              <a href="https://github.com" target="_blank" className="text-[10px] md:text-xs font-black uppercase tracking-[0.4em] text-zinc-500 hover:text-white transition-colors">GitHub</a>
              <a href="https://linkedin.com" target="_blank" className="text-[10px] md:text-xs font-black uppercase tracking-[0.4em] text-zinc-500 hover:text-white transition-colors">LinkedIn</a>
              <a href="mailto:omkarkumbhar2300@gmail.com" className="text-[10px] md:text-xs font-black uppercase tracking-[0.4em] text-zinc-500 hover:text-white transition-colors">Email</a>
          </div>

          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] font-black uppercase tracking-[0.2em] text-zinc-600">
            <p>© 2025 Omkar Kumbhar • All Rights Reserved</p>
            <p className="italic">Built for Precision & Scalability</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;