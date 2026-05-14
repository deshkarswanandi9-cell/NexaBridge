import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { Search, Filter, Users, Clock, Star, ChevronDown, BookOpen } from 'lucide-react';
import { problemsApi } from '../../services/api';

const domains = ['All','Smart Cities','Healthcare','Agriculture','Education','Cybersecurity','Environment','Governance'];
const difficulties = ['All','easy','medium','hard'];

function ProblemCard({ p }: { p: any }) {
  return (
    <Link to={`/problems/${p.id}`} className="card p-5 block hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 group">
      <div className="flex items-start justify-between gap-3 mb-2">
        <h3 className="font-semibold text-primary dark:text-white group-hover:text-secondary transition-colors">{p.title}</h3>
        <span className={`badge flex-shrink-0 ${p.difficulty_level === 'hard' ? 'badge-warning' : p.difficulty_level === 'medium' ? 'badge-primary' : 'badge-success'}`}>
          {p.difficulty_level}
        </span>
      </div>
      <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 mb-4">{p.description}</p>
      <div className="flex flex-wrap gap-2 mb-3">
        {p.tags?.slice(0,3).map((t: string) => <span key={t} className="badge-accent">{t}</span>)}
        {p.tags?.length > 3 && <span className="badge bg-slate-100 text-slate-500">+{p.tags.length-3}</span>}
      </div>
      <div className="flex items-center justify-between text-xs text-slate-400">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1"><Users size={12} />{p.team_size_min}–{p.team_size_max}</span>
          <span className="flex items-center gap-1"><Clock size={12} />Due {new Date(p.deadline).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})}</span>
        </div>
        {p.reward_info && <span className="text-accent font-semibold flex items-center gap-1"><Star size={12} />{p.reward_info.split(' ')[0]}</span>}
      </div>
    </Link>
  );
}

export default function ProblemsPage() {
  const [search, setSearch] = useState('');
  const [domain, setDomain] = useState('All');
  const [difficulty, setDifficulty] = useState('All');

  const { data, isLoading } = useQuery({ queryKey: ['problems'], queryFn: () => problemsApi.getAll() });
  const all: any[] = data?.data || [];

  const filtered = all.filter(p => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase());
    const matchDomain = domain === 'All' || p.domain === domain;
    const matchDiff = difficulty === 'All' || p.difficulty_level === difficulty;
    return matchSearch && matchDomain && matchDiff;
  });

  return (
    <div className="min-h-screen bg-surface dark:bg-slate-900">
      {/* Header */}
      <div className="gradient-hero py-16 px-4">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h1 className="text-4xl font-black mb-3">National Challenges</h1>
          <p className="text-white/70 mb-8">Real problem statements from government bodies, NGOs, and PSUs — waiting for your team.</p>
          <div className="relative max-w-xl mx-auto">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input type="text" placeholder="Search challenges by title, domain, or skill..." value={search} onChange={e => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 rounded-card text-sm bg-white dark:bg-slate-800 text-primary dark:text-white shadow-xl focus:outline-none focus:ring-2 focus:ring-accent" />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-6">
          <div className="flex items-center gap-2">
            <Filter size={15} className="text-slate-400" />
            <span className="text-sm font-medium text-slate-500">Domain:</span>
          </div>
          {domains.map(d => (
            <button key={d} onClick={() => setDomain(d)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${domain === d ? 'bg-primary text-white' : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-primary'}`}>
              {d}
            </button>
          ))}
          <div className="ml-auto flex items-center gap-2">
            <span className="text-sm font-medium text-slate-500">Difficulty:</span>
            <select value={difficulty} onChange={e => setDifficulty(e.target.value)} className="input-field w-auto py-1.5 pr-8 text-xs">
              {difficulties.map(d => <option key={d} value={d}>{d === 'All' ? 'All Levels' : d}</option>)}
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between mb-5">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Showing <span className="font-semibold text-primary dark:text-white">{filtered.length}</span> challenges
          </p>
        </div>

        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[...Array(6)].map((_,i) => (
              <div key={i} className="card p-5 space-y-3">
                <div className="skeleton h-4 w-3/4" /><div className="skeleton h-3 w-full" /><div className="skeleton h-3 w-5/6" />
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <BookOpen size={48} className="mx-auto text-slate-300 dark:text-slate-600 mb-4" />
            <h3 className="font-semibold text-primary dark:text-white mb-2">No challenges found</h3>
            <p className="text-slate-400 text-sm">Try adjusting your filters or search term.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map(p => <ProblemCard key={p.id} p={p} />)}
          </div>
        )}
      </div>
    </div>
  );
}
