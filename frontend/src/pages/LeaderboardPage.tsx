import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Trophy, Medal, Filter, Globe, GraduationCap, Flame, Star, ArrowUp } from 'lucide-react';
import { leaderboardApi } from '../services/api';

const MOCK_LEADERS = [
  { rank:1, name:'Arjun Sharma', college:'IIT Bombay', state:'Maharashtra', score:4250, problems_solved:8, endorsements:42 },
  { rank:2, name:'Priya Nair', college:'VJTI Mumbai', state:'Maharashtra', score:3980, problems_solved:7, endorsements:38 },
  { rank:3, name:'Vikram Patel', college:'IIT Madras', state:'Tamil Nadu', score:3720, problems_solved:6, endorsements:31 },
  { rank:4, name:'Ananya Singh', college:'NIT Karnataka', state:'Karnataka', score:3510, problems_solved:6, endorsements:29 },
  { rank:5, name:'Rahul Verma', college:'IISc Bangalore', state:'Karnataka', score:3280, problems_solved:5, endorsements:27 },
  { rank:6, name:'Sneha Reddy', college:'Anna University', state:'Tamil Nadu', score:3100, problems_solved:5, endorsements:24 },
  { rank:7, name:'Karan Mehta', college:'IIT Delhi', state:'Delhi', score:2980, problems_solved:5, endorsements:22 },
  { rank:8, name:'Divya Krishnan', college:'DTU Delhi', state:'Delhi', score:2750, problems_solved:4, endorsements:20 },
  { rank:9, name:'Aditya Joshi', college:'NIT Surat', state:'Gujarat', score:2640, problems_solved:4, endorsements:18 },
  { rank:10, name:'Pooja Gupta', college:'DAIICT Gandhinagar', state:'Gujarat', score:2480, problems_solved:4, endorsements:16 },
];

const states = ['All States','Maharashtra','Karnataka','Tamil Nadu','Delhi','Gujarat'];
const domains = ['All Domains','AI/ML','Healthcare','Agriculture','Smart Cities','Cybersecurity'];

const rankMedal: Record<number, React.ReactNode> = {
  1: <Trophy size={20} className="text-yellow-500" />,
  2: <Medal size={20} className="text-slate-400" />,
  3: <Medal size={20} className="text-amber-600" />,
};

export default function LeaderboardPage() {
  const [state, setState] = useState('All States');
  const [domain, setDomain] = useState('All Domains');

  const { data, isLoading } = useQuery({ queryKey: ['leaderboard'], queryFn: () => leaderboardApi.get() });
  const leaders = (data?.data?.length ? data.data : MOCK_LEADERS).filter((l: any) =>
    (state === 'All States' || l.state === state)
  );

  return (
    <div className="min-h-screen bg-surface dark:bg-slate-900">
      {/* Header */}
      <div className="gradient-hero py-16 px-4 text-center">
        <div className="flex items-center justify-center gap-4 mb-4">
          <Trophy size={40} className="text-yellow-400 drop-shadow-glow" />
          <h1 className="text-5xl font-black text-white drop-shadow-sm tracking-tight">National Leaderboard</h1>
        </div>
        <p className="text-white/90 text-xl max-w-2xl mx-auto font-medium">Top student problem-solvers ranked by impact, evaluations, and peer recognition. Updated in real time.</p>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-8 items-center bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
          <Filter size={18} className="text-slate-400" />
          <select value={state} onChange={e => setState(e.target.value)} className="input-field w-auto py-2.5 px-4 text-base font-bold bg-slate-50 dark:bg-slate-900 border-none shadow-sm">
            {states.map(s => <option key={s}>{s}</option>)}
          </select>
          <select value={domain} onChange={e => setDomain(e.target.value)} className="input-field w-auto py-2.5 px-4 text-base font-bold bg-slate-50 dark:bg-slate-900 border-none shadow-sm">
            {domains.map(d => <option key={d}>{d}</option>)}
          </select>
          <span className="ml-auto text-base font-bold text-slate-400">{leaders.length} students ranked</span>
        </div>

        {/* Top 3 Podium */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {leaders.slice(0,3).map((l: any) => (
            <div key={l.rank} className={`card p-6 text-center hover:shadow-xl transition-all ${l.rank === 1 ? 'border-4 border-yellow-400/50 bg-yellow-50/20 dark:bg-yellow-900/10 scale-105' : 'border-2 border-slate-50 dark:border-slate-800'}`}>
              <div className="flex justify-center mb-4">{rankMedal[l.rank]}</div>
              <div className={`w-20 h-20 rounded-3xl mx-auto flex items-center justify-center font-black text-2xl border-4 mb-4 shadow-md ${l.rank === 1 ? 'bg-yellow-50 border-yellow-400 text-yellow-600' : l.rank === 2 ? 'bg-slate-50 border-slate-400 text-slate-500' : 'bg-amber-50 border-amber-500 text-amber-600'}`}>
                {l.name[0]}
              </div>
              <p className="font-black text-xl text-primary dark:text-white mb-1">{l.name}</p>
              <p className="text-sm font-bold text-slate-500 dark:text-slate-400 mb-3 line-clamp-1">{l.college}</p>
              <div className="bg-slate-50 dark:bg-slate-900/50 py-2 rounded-xl">
                <p className="text-3xl font-black text-primary dark:text-white leading-none">{l.score.toLocaleString()}</p>
                <p className="text-xs font-black text-slate-400 uppercase tracking-widest mt-1">NexaScore</p>
              </div>
            </div>
          ))}
        </div>

        {/* Full table */}
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 dark:bg-slate-800/50">
                <tr>
                  {['Rank','Student','College / State','Score','Solved','Impact'].map(h => (
                    <th key={h} className="text-left px-6 py-4 text-sm font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                {leaders.map((l: any, i: number) => (
                  <tr key={l.rank} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2">
                        {rankMedal[l.rank] || <span className="font-black text-slate-400 w-6 text-center text-lg">{l.rank}</span>}
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 gradient-card rounded-2xl flex items-center justify-center text-white text-base font-black shadow-sm">{l.name[0]}</div>
                        <span className="font-black text-xl text-primary dark:text-white tracking-tight">{l.name}</span>
                        {i < 3 && <Flame size={16} className="text-orange-500 fill-orange-500" />}
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <p className="text-primary dark:text-white text-base font-bold">{l.college}</p>
                      <p className="text-slate-500 dark:text-slate-400 text-sm font-medium flex items-center gap-1.5 mt-0.5"><Globe size={14} />{l.state}</p>
                    </td>
                    <td className="px-6 py-5">
                      <span className="font-black text-2xl text-primary dark:text-white tracking-tighter">{l.score.toLocaleString()}</span>
                    </td>
                    <td className="px-6 py-5">
                      <span className="badge-accent text-base px-4 py-1.5 font-black">{l.problems_solved}</span>
                    </td>
                    <td className="px-6 py-5">
                      <span className="flex items-center gap-2 text-slate-700 dark:text-slate-300 font-bold text-lg"><Star size={16} className="text-yellow-400 fill-yellow-400" />{l.endorsements}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
