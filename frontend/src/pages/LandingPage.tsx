import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Users, BookOpen, Trophy, Zap, Globe, Star, ChevronRight, Menu, X, Moon, Sun, Sparkles, Shield, Rocket } from 'lucide-react';
import { useThemeStore, useAuthStore } from '../store';

const stats = [
  { label: 'Students Registered', value: 12500, suffix: '+', icon: Users, color: 'text-accent' },
  { label: 'Problem Statements', value: 340, suffix: '+', icon: BookOpen, color: 'text-sky-400' },
  { label: 'Colleges Connected', value: 280, suffix: '+', icon: Globe, color: 'text-amber-400' },
  { label: 'Solutions Delivered', value: 89, suffix: '', icon: Trophy, color: 'text-accent' },
];

const domains = ['Smart Cities','Healthcare','Agriculture','Education','Cybersecurity','Energy','Governance','Environment'];

const steps = [
  { n: '01', title: 'Create Your Profile', desc: 'Sign up, add your skills, upload your resume, and connect your GitHub. Our AI analyses your profile instantly.', icon: Users, color: 'from-sky-500 to-blue-600' },
  { n: '02', title: 'Explore Challenges', desc: 'Browse real problem statements from government bodies, NGOs, and PSUs. Get AI-powered match scores for every challenge.', icon: Sparkles, color: 'from-emerald-500 to-teal-600' },
  { n: '03', title: 'Form & Build', desc: 'Get matched with complementary students from different colleges. Collaborate in our built-in workspace and submit your solution.', icon: Rocket, color: 'from-violet-500 to-purple-600' },
];

const testimonials = [
  { name: 'Arjun Sharma', college: 'IIT Bombay', text: 'NexaBridge connected me with amazing teammates from 4 different states. We built a waste management AI that\'s now being piloted in Mumbai!', avatar: 'AS' },
  { name: 'Priya Nair', college: 'VJTI Mumbai', text: 'The AI matchmaking is incredible. I was paired with exactly the right team — we won ₹2 lakhs!', avatar: 'PN' },
  { name: 'Dr. Rajesh Kumar', college: 'Mentor', text: 'As a mentor, the quality of student teams NexaBridge forms is outstanding. Cross-college diversity brings fresh perspectives.', avatar: 'RK' },
];

function StatCard({ label, value, suffix, icon: Icon, color, animate }: any) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!animate) return;
    let startTime: number | null = null;
    const duration = 2000;
    const step = (ts: number) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      setCount(Math.floor(progress * value));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [animate, value]);

  return (
    <div className="text-center p-8 glass rounded-xl hover:scale-105 transition-transform duration-500">
      <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white/5 mb-4 ${color} shadow-inner`}>
        <Icon size={28} />
      </div>
      <div className="text-4xl font-black text-primary dark:text-white tracking-tighter">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-base text-slate-500 dark:text-slate-400 mt-2 font-semibold uppercase tracking-widest">{label}</div>
    </div>
  );
}

export default function LandingPage() {
  const { isDark, toggleDark } = useThemeStore();
  const user = useAuthStore((s) => s.user);
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [statsVisible, setStatsVisible] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStatsVisible(true); },
      { threshold: 0.3 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-surface dark:bg-slate-950 transition-colors duration-500 selection:bg-accent/30 selection:text-accent-dark">
      {/* Navbar */}
      <nav className="fixed top-0 inset-x-0 z-50 bg-white/70 dark:bg-slate-950/70 backdrop-blur-heavy border-b border-white/10 dark:border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-primary dark:bg-white rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-300">
              <Zap size={20} className="text-accent group-hover:scale-110 transition-transform" />
            </div>
            <span className="font-black text-2xl text-primary dark:text-white tracking-tighter">NexaBridge</span>
          </Link>
          <div className="hidden md:flex items-center gap-10 text-base font-bold text-slate-600 dark:text-slate-300 uppercase tracking-widest">
            <Link to="/problems" className="hover:text-accent transition-colors relative group">
              Challenges
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300" />
            </Link>
            <Link to="/leaderboard" className="hover:text-accent transition-colors relative group">
              Leaderboard
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300" />
            </Link>
            <a href="#how-it-works" className="hover:text-accent transition-colors relative group">
              How It Works
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300" />
            </a>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={toggleDark} className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-300 border border-transparent hover:border-slate-200 dark:hover:border-slate-700">
              {isDark ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-slate-600" />}
            </button>
            {user ? (
              <button onClick={() => navigate('/dashboard')} className="btn-primary px-8 py-3 rounded-xl text-base font-bold uppercase tracking-widest">Dashboard</button>
            ) : (
              <div className="flex items-center gap-4">
                <Link to="/login" className="hidden lg:block text-base font-bold text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-white transition-colors">SIGN IN</Link>
                <Link to="/register" className="btn-accent px-8 py-3 rounded-xl text-base font-bold uppercase tracking-widest shadow-glow">Get Started</Link>
              </div>
            )}
            <button className="md:hidden p-2 text-primary dark:text-white" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden glass-dark absolute top-20 inset-x-0 p-6 flex flex-col gap-6 text-base font-bold uppercase tracking-widest animate-slide-up">
            <Link to="/problems" onClick={() => setMenuOpen(false)} className="text-white hover:text-accent">Challenges</Link>
            <Link to="/leaderboard" onClick={() => setMenuOpen(false)} className="text-white hover:text-accent">Leaderboard</Link>
            <Link to="/login" onClick={() => setMenuOpen(false)} className="text-white hover:text-accent">Sign In</Link>
            <Link to="/register" onClick={() => setMenuOpen(false)} className="btn-accent py-4 rounded-xl text-center">Get Started</Link>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[120px] animate-pulse-slow" />
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-primary/30 rounded-full blur-[150px] animate-pulse" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-white/5 dark:bg-slate-800/50 backdrop-blur-md border border-white/10 dark:border-slate-700/50 rounded-full px-6 py-2 text-base font-bold text-accent mb-10 animate-fade-in shadow-xl">
            <Sparkles size={16} className="animate-spin-slow" /> AI-POWERED CHALLENGE PLATFORM
          </div>
          <h1 className="text-5xl md:text-8xl font-black text-primary dark:text-white leading-[1.1] mb-8 animate-slide-up tracking-tighter">
            Build the Future of <br />
            <span className="text-gradient">Our Nation.</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-500 dark:text-slate-400 max-w-3xl mx-auto mb-12 leading-relaxed animate-fade-in [animation-delay:200ms]">
            NexaBridge unites India's brightest student talent to solve high-impact challenges from government and industry. Powered by intelligent matchmaking.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 animate-fade-in [animation-delay:400ms]">
            <Link to="/register" className="group btn-accent px-12 py-5 rounded-2xl text-lg font-black uppercase tracking-widest shadow-glow hover:scale-105 transition-all">
              Start Solving <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/problems" className="group btn-outline px-12 py-5 rounded-2xl text-lg font-black uppercase tracking-widest hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
              Browse Challenges <ChevronRight size={20} className="ml-1 opacity-50 group-hover:opacity-100 transition-opacity" />
            </Link>
          </div>

          <div className="mt-20 flex flex-wrap justify-center gap-4 animate-fade-in [animation-delay:600ms]">
            {domains.map((d, i) => (
              <span key={d} className="glass px-5 py-2 rounded-full text-sm font-bold text-slate-600 dark:text-slate-300 uppercase tracking-widest hover:border-accent/50 transition-colors cursor-default">
                {d}
              </span>
            ))}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-slate-400 uppercase text-xs font-black tracking-[0.2em]">
          Scroll to explore
          <div className="w-6 h-10 border-2 border-slate-300 dark:border-slate-700 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-accent rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section ref={statsRef} className="py-32 relative overflow-hidden bg-white dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map(s => <StatCard key={s.label} {...s} animate={statsVisible} />)}
          </div>
        </div>
      </section>

      {/* Features / How it works */}
      <section id="how-it-works" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24">
            <div className="inline-block badge-success mb-4 uppercase tracking-[0.3em]">The Process</div>
            <h2 className="text-4xl md:text-6xl font-black text-primary dark:text-white mt-4 tracking-tighter">Impact in Three Steps</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-6 max-w-2xl mx-auto text-lg leading-relaxed font-medium">
              We leverage AI to streamline team formation and problem solving, ensuring every student finds their perfect match.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-12">
            {steps.map((step, i) => (
              <div key={i} className="group relative p-10 card-premium border-none shadow-2xl overflow-hidden hover:scale-[1.02] transition-all duration-500">
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${step.color} opacity-10 blur-3xl group-hover:opacity-30 transition-opacity`} />
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center text-white mb-8 shadow-xl transform group-hover:rotate-6 transition-transform`}>
                  <step.icon size={32} />
                </div>
                <div className="text-6xl font-black text-slate-100 dark:text-slate-800/50 absolute top-6 right-8 select-none group-hover:scale-110 transition-transform">
                  {step.n}
                </div>
                <h3 className="text-2xl font-black text-primary dark:text-white mb-4 uppercase tracking-tighter">{step.title}</h3>
                <p className="text-slate-500 dark:text-slate-400 text-lg leading-relaxed font-medium">{step.desc}</p>
                <div className="mt-8 flex items-center text-accent font-bold text-base uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-300">
                  Learn More <ChevronRight size={16} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-primary dark:bg-slate-900 relative overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-end justify-between mb-20 gap-8">
            <div className="text-left">
              <div className="inline-block badge-info mb-4 text-sky-400 border-sky-400/20">Wall of Love</div>
              <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter uppercase">Community Voices</h2>
            </div>
            <p className="text-slate-400 max-w-md text-lg font-medium leading-relaxed">
              Join thousands of students and mentors who are already transforming ideas into reality.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div key={i} className="glass p-10 rounded-3xl hover:bg-white/10 transition-colors duration-500 group border-white/5">
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, j) => <Star key={j} size={16} className="text-accent fill-accent" />)}
                </div>
                <p className="text-slate-200 text-xl leading-relaxed font-medium mb-10">"{t.text}"</p>
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 bg-gradient-to-br from-accent to-emerald-600 rounded-2xl flex items-center justify-center text-white font-black text-lg shadow-xl group-hover:rotate-6 transition-transform">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="font-black text-white uppercase tracking-wider">{t.name}</div>
                    <div className="text-sm text-slate-400 font-bold tracking-widest uppercase">{t.college}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-accent/5 dark:bg-accent/5 pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <Shield className="w-20 h-20 text-accent mx-auto mb-10 animate-pulse-slow" />
          <h2 className="text-5xl md:text-7xl font-black text-primary dark:text-white mb-8 tracking-tighter uppercase">Ready to Lead?</h2>
          <p className="text-slate-500 dark:text-slate-400 text-xl md:text-2xl mb-12 max-w-2xl mx-auto leading-relaxed font-medium">
            Don't just witness the change. Be the one who drives it. Join NexaBridge today.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link to="/register" className="btn-accent px-16 py-6 rounded-2xl font-black text-xl uppercase tracking-[0.2em] shadow-glow hover:scale-105 transition-all">
              JOIN NOW
            </Link>
            <Link to="/problems" className="btn-outline px-16 py-6 rounded-2xl font-black text-xl uppercase tracking-[0.2em] hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
              EXPLORE
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white dark:bg-slate-950 text-slate-500 dark:text-slate-400 py-20 border-t border-slate-100 dark:border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
            <div className="col-span-1 lg:col-span-1">
              <div className="flex items-center gap-3 mb-8 group">
                <div className="w-10 h-10 bg-primary dark:bg-white rounded-xl flex items-center justify-center">
                  <Zap size={20} className="text-accent" />
                </div>
                <span className="font-black text-2xl text-primary dark:text-white tracking-tighter">NexaBridge</span>
              </div>
              <p className="text-lg leading-relaxed font-medium mb-8">
                Empowering the next generation of Indian innovators through AI-driven collaboration and national challenges.
              </p>
              <div className="flex items-center gap-6">
                <a href="#" className="w-10 h-10 glass flex items-center justify-center rounded-xl hover:text-accent transition-colors"><Globe size={20} /></a>
                <a href="#" className="w-10 h-10 glass flex items-center justify-center rounded-xl hover:text-accent transition-colors"><Star size={20} /></a>
              </div>
            </div>
            
            {[
              { title: 'Platform', links: ['Challenges','Leaderboard','Matchmaking','Success Stories'] },
              { title: 'Community', links: ['Register','Mentors','Discord','Events'] },
              { title: 'Resources', links: ['Resume Builder','Interview Prep','Skill Mapping','Privacy Policy'] },
            ].map(col => (
              <div key={col.title}>
                <h4 className="font-black text-primary dark:text-white mb-8 text-sm uppercase tracking-[0.3em]">{col.title}</h4>
                <ul className="space-y-4">
                  {col.links.map(l => (
                    <li key={l}>
                      <a href="#" className="text-lg font-medium hover:text-accent transition-colors block">{l}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          
          <div className="pt-12 border-t border-slate-100 dark:border-slate-900 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-base font-bold tracking-widest uppercase opacity-50">
              © 2024 NexaBridge. Crafted for Bharat.
            </div>
            <div className="flex items-center gap-4 text-sm font-black tracking-widest uppercase text-accent bg-accent/10 px-4 py-2 rounded-full">
              <Shield size={14} /> SECURITY AUDITED BY AI
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
