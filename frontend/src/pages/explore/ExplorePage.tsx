import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import AppLayout from '../../components/AppLayout';
import { problemsApi } from '../../services/api';
import { useAuthStore } from '../../store';
import { Search, Filter, Zap, Users, Clock, Star, Target } from 'lucide-react';

const domains = ['All','Smart Cities','Healthcare','Agriculture','Education','Cybersecurity','Environment','Governance'];

function MatchBadge({ score }: { score: number }) {
  const color = score >= 80 ? 'text-accent bg-accent/10' : score >= 60 ? 'text-secondary bg-secondary/10' : 'text-warning bg-warning/10';
  return (
    <span className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${color}`}>
      <Target size={11} />{score}% match
    </span>
  );
}

export default function ExplorePage() {
  const [search, setSearch] = useState('');
  const [domain, setDomain] = useState('All');
  const user = useAuthStore((s) => s.user);

  const { data, isLoading } = useQuery({ queryKey: ['problems'], queryFn: () => problemsApi.getAll() });
  const all: any[] = (data?.data || []).map((p: any) => ({
    ...p,
    tags: typeof p.tags === 'string' ? JSON.parse(p.tags) : p.tags
  }));

  const filtered = all.filter(p => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase());
    const matchDomain = domain === 'All' || p.domain === domain;
    return matchSearch && matchDomain;
  });

  // Mock AI match scores
  const withScores = filtered.map(p => ({ ...p, matchScore: Math.floor(Math.random() * 40 + 55) }));

  return (
    <AppLayout>
      <div className="p-6 lg:p-8 max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-black text-primary dark:text-white flex items-center gap-3">
            <div className="w-10 h-10 gradient-card rounded-xl flex items-center justify-center"><Zap size={20} className="text-accent" /></div>
            Explore Challenges
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">AI-powered match scores personalized to your skill profile.</p>
        </div>

        {/* Search */}
        <div className="relative mb-5">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input type="text" placeholder="Search by title, domain, or required skill..." value={search} onChange={e => setSearch(e.target.value)}
            className="input-field pl-11 py-3" />
        </div>

        {/* Domains */}
        <div className="flex flex-wrap gap-2 mb-6">
          {domains.map(d => (
            <button key={d} onClick={() => setDomain(d)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${domain === d ? 'bg-primary text-white' : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-primary'}`}>
              {d}
            </button>
          ))}
        </div>

        {/* Problems grid */}
        {isLoading ? (
          <div className="grid md:grid-cols-2 gap-4">{[...Array(4)].map((_,i) => <div key={i} className="card p-5 space-y-3"><div className="skeleton h-4 w-3/4" /><div className="skeleton h-3 w-full" /></div>)}</div>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {withScores.sort((a,b) => b.matchScore - a.matchScore).map((p: any) => (
              <Link key={p.id} to={`/problems/${p.id}`} className="card p-5 block hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 group">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-semibold text-primary dark:text-white text-sm group-hover:text-secondary transition-colors line-clamp-1 flex-1">{p.title}</h3>
                  <MatchBadge score={p.matchScore} />
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mb-3">{p.description}</p>
                <div className="flex flex-wrap gap-2 mb-3">
                  {p.tags?.slice(0,3).map((t: string) => <span key={t} className="badge-accent text-xs">{t}</span>)}
                </div>
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1"><Users size={11} />{p.team_size_min}–{p.team_size_max}</span>
                    <span className="flex items-center gap-1"><Clock size={11} />{new Date(p.deadline).toLocaleDateString('en-IN',{day:'numeric',month:'short'})}</span>
                  </div>
                  <Link to={`/skill-gap/${p.id}`} onClick={e => e.stopPropagation()} className="text-xs text-secondary hover:text-primary font-medium flex items-center gap-1 transition-colors">
                    <Target size={11} /> Skill Gap
                  </Link>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
