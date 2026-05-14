import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Building2, GraduationCap, Briefcase, Zap, ArrowRight, ArrowLeft, Check } from 'lucide-react';
import { authApi } from '../../services/api';
import { useAuthStore } from '../../store';
import toast from 'react-hot-toast';

const roles = [
  { id: 'student', label: 'Student', desc: 'Join teams, solve challenges, build your portfolio', icon: GraduationCap, color: 'border-secondary bg-secondary/5' },
  { id: 'org', label: 'Organization', desc: 'Post problem statements, find talented teams', icon: Building2, color: 'border-warning bg-warning/5' },
  { id: 'mentor', label: 'Mentor', desc: 'Guide student teams and share your expertise', icon: Briefcase, color: 'border-accent bg-accent/5' },
];

export default function RegisterPage() {
  const [step, setStep] = useState(1);
  const [role, setRole] = useState('');
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [loading, setLoading] = useState(false);
  const { setAuth } = useAuthStore();
  const navigate = useNavigate();

  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  const handleRegister = async () => {
    if (form.password !== form.confirmPassword) { toast.error('Passwords do not match'); return; }
    setLoading(true);
    try {
      const { data } = await authApi.register({ ...form, role });
      setAuth(data.user, data.accessToken);
      toast.success('Welcome to NexaBridge! 🎉');
      if (role === 'org') navigate('/org/dashboard');
      else navigate('/dashboard');
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface dark:bg-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        <Link to="/" className="inline-flex items-center gap-2 text-base text-slate-500 hover:text-primary dark:text-slate-400 mb-8 transition-colors">
          <ArrowLeft size={16} /> Back to Home
        </Link>

        {/* Progress */}
        <div className="flex items-center gap-2 mb-8">
          {[1, 2].map((s) => (
            <React.Fragment key={s}>
              <div className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold transition-all ${step >= s ? 'bg-primary text-white' : 'bg-slate-200 text-slate-500 dark:bg-slate-700'}`}>
                {step > s ? <Check size={14} /> : s}
              </div>
              {s < 2 && <div className={`flex-1 h-1 rounded transition-all ${step > s ? 'bg-primary' : 'bg-slate-200 dark:bg-slate-700'}`} />}
            </React.Fragment>
          ))}
        </div>

        <div className="card p-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 gradient-card rounded-xl flex items-center justify-center">
              <Zap size={18} className="text-accent" />
            </div>
            <div>
              <h1 className="text-xl font-black text-primary dark:text-white">
                {step === 1 ? 'Choose Your Role' : 'Create Your Account'}
              </h1>
              <p className="text-sm text-slate-400">Step {step} of 2</p>
            </div>
          </div>

          {step === 1 && (
            <div className="space-y-3">
              <p className="text-base text-slate-500 dark:text-slate-400 mb-5">How will you use NexaBridge?</p>
              {roles.map(({ id, label, desc, icon: Icon, color }) => (
                <button key={id} onClick={() => setRole(id)}
                  className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left ${role === id ? color + ' border-current' : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'}`}>
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${role === id ? 'bg-current/10' : 'bg-slate-100 dark:bg-slate-800'}`}>
                    <Icon size={20} className={role === id ? '' : 'text-slate-500'} />
                  </div>
                  <div>
                    <div className="font-semibold text-base text-primary dark:text-white">{label}</div>
                    <div className="text-sm text-slate-400">{desc}</div>
                  </div>
                  {role === id && <Check size={16} className="ml-auto text-current" />}
                </button>
              ))}
              <button disabled={!role} onClick={() => setStep(2)}
                className="w-full btn-primary mt-4 flex items-center justify-center gap-2 disabled:opacity-40">
                Continue <ArrowRight size={16} />
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Full Name</label>
                <div className="relative">
                  <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input id="reg-name" type="text" required className="input-field pl-10" placeholder="Arjun Sharma"
                    value={form.name} onChange={e => set('name', e.target.value)} />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Email Address</label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input id="reg-email" type="email" required className="input-field pl-10" placeholder="you@college.edu.in"
                    value={form.email} onChange={e => set('email', e.target.value)} />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Password</label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input id="reg-password" type="password" required className="input-field pl-10" placeholder="••••••••"
                    value={form.password} onChange={e => set('password', e.target.value)} />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Confirm Password</label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input id="reg-confirm" type="password" required className="input-field pl-10" placeholder="••••••••"
                    value={form.confirmPassword} onChange={e => set('confirmPassword', e.target.value)} />
                </div>
              </div>
              <div className="flex gap-3 mt-2">
                <button onClick={() => setStep(1)} className="btn-secondary flex-1">Back</button>
                <button id="register-btn" onClick={handleRegister} disabled={loading || !form.name || !form.email || !form.password}
                  className="btn-primary flex-1 flex items-center justify-center gap-2 disabled:opacity-50">
                  {loading ? <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : 'Create Account'}
                </button>
              </div>
            </div>
          )}

          <p className="mt-6 text-center text-base text-slate-500 dark:text-slate-400">
            Already have an account?{' '}
            <Link to="/login" className="text-secondary font-semibold hover:text-primary transition-colors">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
