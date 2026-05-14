import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, Users, Calendar, Star, Tag, Building2, Zap, CheckCircle } from 'lucide-react';
import { problemsApi, matchmakingApi } from '../../services/api';
import { useAuthStore } from '../../store';
import toast from 'react-hot-toast';

export default function ProblemDetailPage() {
  const { id } = useParams<{ id: string }>();
  const user = useAuthStore((s) => s.user);
  const { data, isLoading } = useQuery({ queryKey: ['problem', id], queryFn: () => problemsApi.getOne(id!) });
  const p: any = data?.data ? {
    ...data.data,
    tags: typeof data.data.tags === 'string' ? JSON.parse(data.data.tags) : data.data.tags
  } : null;

  const handleApply = async () => {
    if (!user) { toast.error('Please sign in to apply.'); return; }
    try {
      await problemsApi.apply(id!, { user_id: user.id, cover_note: 'Interested in solving this challenge!' });
      toast.success('Application submitted! 🎉');
    } catch { toast.error('Failed to apply. You may have already applied.'); }
  };

  if (isLoading) return (
    <div className="min-h-screen bg-surface dark:bg-slate-900 p-8">
      <div className="max-w-4xl mx-auto space-y-4">
        <div className="skeleton h-8 w-1/2" /><div className="skeleton h-4 w-full" /><div className="skeleton h-4 w-5/6" />
      </div>
    </div>
  );

  if (!p) return <div className="text-center py-20 text-slate-400">Problem not found.</div>;

  return (
    <div className="min-h-screen bg-surface dark:bg-slate-900">
      <div className="gradient-hero py-10 px-4">
        <div className="max-w-5xl mx-auto">
          <Link to="/problems" className="inline-flex items-center gap-2 text-white/70 hover:text-white text-sm mb-6 transition-colors">
            <ArrowLeft size={16} /> All Challenges
          </Link>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span className="badge bg-accent/20 text-accent border border-accent/30 mb-3">{p.domain}</span>
              <h1 className="text-3xl font-black text-white mb-3">{p.title}</h1>
              <div className="flex flex-wrap items-center gap-4 text-sm text-white/70">
                <span className="flex items-center gap-1"><Building2 size={14} /> Posted by Government Body</span>
                <span className="flex items-center gap-1"><Users size={14} />{p.team_size_min}–{p.team_size_max} members</span>
                <span className="flex items-center gap-1"><Calendar size={14} />Due {new Date(p.deadline).toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'})}</span>
              </div>
            </div>
            <div className="text-right">
              <div className={`badge text-base px-4 py-2 ${p.difficulty_level === 'hard' ? 'bg-warning/20 text-warning border border-warning/30' : 'bg-secondary/20 text-white border border-white/20'}`}>
                {p.difficulty_level} difficulty
              </div>
              {p.reward_info && <p className="text-accent font-bold mt-2 flex items-center gap-1"><Star size={14} />{p.reward_info}</p>}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <div className="card p-6">
            <h2 className="font-bold text-primary dark:text-white text-lg mb-4">Problem Description</h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">{p.description}</p>
          </div>

          <div className="card p-6">
            <h2 className="font-bold text-primary dark:text-white text-lg mb-4 flex items-center gap-2"><Tag size={18} /> Required Skills</h2>
            <div className="flex flex-wrap gap-2">
              {p.tags?.map((tag: string) => (
                <span key={tag} className="badge-accent text-sm px-3 py-1.5">{tag}</span>
              ))}
            </div>
          </div>

          {user && (
            <div className="card p-6 border-2 border-accent/20 bg-accent/5">
              <div className="flex items-center gap-3 mb-3">
                <Zap size={20} className="text-accent" />
                <h3 className="font-bold text-primary dark:text-white">AI Skill Gap Analysis</h3>
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">See which required skills you have and what to learn.</p>
              <Link to={`/skill-gap/${p.id}`} className="btn-accent text-sm inline-flex items-center gap-2">
                View My Skill Gap <ArrowLeft size={14} className="rotate-180" />
              </Link>
            </div>
          )}
        </div>

        <div className="space-y-4">
          <div className="card p-5 sticky top-4">
            <h3 className="font-bold text-primary dark:text-white mb-4">Apply to This Challenge</h3>
            {user ? (
              <button onClick={handleApply} className="w-full btn-primary py-3 flex items-center justify-center gap-2">
                <CheckCircle size={16} /> Apply Now
              </button>
            ) : (
              <Link to="/login" className="w-full btn-primary py-3 flex items-center justify-center gap-2">Sign In to Apply</Link>
            )}
            <div className="mt-4 space-y-2 text-sm text-slate-500 dark:text-slate-400">
              <div className="flex justify-between"><span>Status</span><span className="badge-success capitalize">{p.status}</span></div>
              <div className="flex justify-between"><span>Team Size</span><span className="font-medium">{p.team_size_min}–{p.team_size_max}</span></div>
              <div className="flex justify-between"><span>Deadline</span><span className="font-medium">{new Date(p.deadline).toLocaleDateString('en-IN')}</span></div>
            </div>
          </div>

          <div className="card p-5">
            <h3 className="font-semibold text-primary dark:text-white mb-3">AI Team Matching</h3>
            <p className="text-xs text-slate-400 mb-3">Let our AI find the best teammates for you across India.</p>
            <div className="space-y-2">
              {['Skill diversity optimization','Cross-college team formation','Automated invitations'].map(f => (
                <div key={f} className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                  <CheckCircle size={12} className="text-accent flex-shrink-0" />{f}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
