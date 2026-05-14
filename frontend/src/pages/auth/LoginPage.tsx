import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Zap, Eye, EyeOff, ArrowLeft, Shield, Sparkles, Users, Globe } from 'lucide-react';
import { authApi } from '../../services/api';
import { useAuthStore } from '../../store';
import toast from 'react-hot-toast';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const { setAuth } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await authApi.login({ email, password });
      setAuth(data.user, data.accessToken);
      toast.success(`Welcome back, ${data.user.name}!`, {
        icon: '🚀',
        style: { borderRadius: '12px', background: '#0F172A', color: '#fff' }
      });
      if (data.user.role === 'admin') navigate('/admin');
      else if (data.user.role === 'org') navigate('/org/dashboard');
      else navigate('/dashboard');
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Login failed. Check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-surface dark:bg-slate-950 font-sans selection:bg-accent/30 selection:text-accent-dark">
      {/* Left panel - Decorative */}
      <div className="hidden lg:flex w-[45%] bg-primary relative flex-col items-center justify-center p-16 overflow-hidden">
        {/* Animated Orbs */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-50">
          <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-accent/20 rounded-full blur-[120px] animate-pulse-slow" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-primary-light/30 rounded-full blur-[120px] animate-pulse" />
        </div>

        <div className="relative z-10 text-center max-w-md">
          <div className="w-20 h-20 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl flex items-center justify-center mx-auto mb-10 shadow-2xl group hover:rotate-12 transition-transform duration-500">
            <Zap size={40} className="text-accent group-hover:scale-110 transition-transform" />
          </div>
          <h2 className="text-5xl font-black text-white mb-6 tracking-tighter uppercase leading-[1.1]">
            Unlock Your <br />
            <span className="text-accent">Potential.</span>
          </h2>
          <p className="text-slate-400 text-lg leading-relaxed font-medium mb-12">
            Sign in to access India's most advanced AI-powered collaboration platform for student innovators.
          </p>
          
          <div className="grid grid-cols-2 gap-6">
            {[
              { label: 'Students', value: '12.5k+', icon: Users },
              { label: 'Colleges', value: '280+', icon: Globe }
            ].map((stat) => (
              <div key={stat.label} className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 text-left hover:bg-white/10 transition-colors">
                <stat.icon size={20} className="text-accent mb-4" />
                <div className="text-2xl font-black text-white">{stat.value}</div>
                <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer info */}
        <div className="absolute bottom-10 inset-x-0 text-center text-[10px] font-black uppercase tracking-[0.3em] text-slate-600">
          SECURED BY NEXAGUARD AI
        </div>
      </div>

      {/* Right panel - Form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md animate-fade-in">
          <Link to="/" className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-widest text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-white mb-12 transition-colors group">
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Back to Nexus
          </Link>

          <div className="glass rounded-3xl p-8 sm:p-10 shadow-2xl border-white/20 dark:border-slate-800/50">
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <Sparkles className="text-accent animate-pulse" size={20} />
                <h1 className="text-4xl font-black text-primary dark:text-white tracking-tighter uppercase">Sign In</h1>
              </div>
              <p className="text-base text-slate-500 dark:text-slate-400 font-medium">Welcome back to the NexaBridge ecosystem.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="block text-sm font-black uppercase tracking-widest text-slate-500 dark:text-slate-400">Email Identity</label>
                <div className="relative group">
                  <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-accent transition-colors" />
                  <input id="email" type="email" required className="input-premium pl-12" placeholder="you@college.edu.in"
                    value={email} onChange={e => setEmail(e.target.value)} />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="block text-sm font-black uppercase tracking-widest text-slate-500 dark:text-slate-400">Access Key</label>
                  <a href="#" className="text-xs font-black uppercase tracking-widest text-accent hover:text-accent-dark transition-colors">Recover?</a>
                </div>
                <div className="relative group">
                  <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-accent transition-colors" />
                  <input id="password" type={showPass ? 'text' : 'password'} required className="input-premium pl-12 pr-12" placeholder="••••••••"
                    value={password} onChange={e => setPassword(e.target.value)} />
                  <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors">
                    {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <button id="login-btn" type="submit" disabled={loading} className="w-full btn-accent py-4 text-base font-black uppercase tracking-[0.2em] shadow-glow flex items-center justify-center gap-3">
                {loading ? (
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>AUTHORIZE ACCESS <Shield size={18} /></>
                )}
              </button>
            </form>

            <div className="mt-10 pt-8 border-t border-slate-100 dark:border-slate-800 text-center">
              <p className="text-base font-medium text-slate-500 dark:text-slate-400">
                New to the platform?{' '}
                <Link to="/register" className="text-accent hover:text-accent-dark font-black uppercase tracking-widest transition-colors">Create Identity</Link>
              </p>
            </div>

            <div className="mt-6 p-4 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-100 dark:border-slate-800/50 text-center">
              <div className="text-xs font-black uppercase tracking-widest text-slate-400 mb-1">Testing Credentials</div>
              <div className="text-sm font-bold text-slate-600 dark:text-slate-300">
                demo@student.com <span className="mx-2 text-slate-300">/</span> Demo@123
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
