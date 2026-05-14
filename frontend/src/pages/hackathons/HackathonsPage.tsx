import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import AppLayout from '../../components/AppLayout';
import { hackathonsApi } from '../../services/api';
import { Trophy, Calendar, MapPin, Users, ArrowRight, Timer } from 'lucide-react';

const MOCK_HACKATHONS = [
  {
    id: 'h1',
    title: 'Smart India Hackathon 2026',
    description: 'The world\'s biggest open innovation model. Solve problem statements from top ministries and industries.',
    organizer: 'Ministry of Education',
    start_date: '2026-08-15T09:00:00Z',
    end_date: '2026-08-17T18:00:00Z',
    location: 'Hybrid / Multiple Nodal Centers',
    status: 'upcoming',
    banner_url: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=1000',
    _count: { problems: 45 }
  },
  {
    id: 'h2',
    title: 'NexaBridge AI Sprint',
    description: 'Build innovative AI solutions for rural empowerment using NexaBridge specialized APIs.',
    organizer: 'NexaBridge Foundation',
    start_date: '2026-06-10T10:00:00Z',
    end_date: '2026-06-12T20:00:00Z',
    location: 'Online',
    status: 'upcoming',
    banner_url: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=1000',
    _count: { problems: 12 }
  }
];

export default function HackathonsPage() {
  const { data, isLoading } = useQuery({ queryKey: ['hackathons'], queryFn: () => hackathonsApi.getAll() });
  const hackathons = data?.data?.length ? data.data : MOCK_HACKATHONS;

  return (
    <AppLayout>
      <div className="p-6 lg:p-10 max-w-7xl mx-auto space-y-10">
        <header>
          <h1 className="text-5xl font-black text-primary dark:text-white tracking-tight flex items-center gap-4">
            <Trophy size={48} className="text-yellow-500" /> Hackathons
          </h1>
          <p className="text-xl text-slate-500 dark:text-slate-400 mt-4 font-medium max-w-3xl">Participate in nation-wide hackathons, form elite teams with AI matchmaking, and solve high-impact problems.</p>
        </header>

        {isLoading ? (
          <div className="grid md:grid-cols-2 gap-8">
            {[1,2].map(i => <div key={i} className="skeleton h-80 rounded-3xl" />)}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-8">
            {hackathons.map((h: any) => (
              <div key={h.id} className="group card overflow-hidden hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-accent/20">
                <div className="h-48 overflow-hidden relative">
                  <img src={h.banner_url} alt={h.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-4 left-4">
                    <span className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest ${
                      h.status === 'upcoming' ? 'bg-emerald-500 text-white' : 'bg-secondary text-white'
                    }`}>
                      {h.status}
                    </span>
                  </div>
                </div>
                <div className="p-8 space-y-6">
                  <div>
                    <h2 className="text-2xl font-black text-primary dark:text-white mb-2">{h.title}</h2>
                    <p className="text-slate-500 dark:text-slate-400 font-medium line-clamp-2">{h.description}</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-3 text-slate-600 dark:text-slate-300">
                      <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center"><Calendar size={18} /></div>
                      <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase leading-none mb-1">Starts</p>
                        <p className="text-sm font-bold">{new Date(h.start_date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-slate-600 dark:text-slate-300">
                      <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center"><MapPin size={18} /></div>
                      <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase leading-none mb-1">Venue</p>
                        <p className="text-sm font-bold truncate">{h.location}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-2">
                      <div className="flex -space-x-3">
                        {[1,2,3].map(i => <div key={i} className="w-8 h-8 rounded-full border-2 border-white dark:border-slate-800 bg-slate-200 dark:bg-slate-700" />)}
                      </div>
                      <span className="text-xs font-bold text-slate-400">1.2k+ Joined</span>
                    </div>
                    <Link to={`/hackathons/${h.id}`} className="btn-primary py-2.5 px-6 rounded-2xl flex items-center gap-2 text-sm font-black transition-all">
                      View Details <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <section className="bg-gradient-to-br from-primary to-slate-900 rounded-[2.5rem] p-10 text-white relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 blur-[100px] rounded-full" />
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
            <div className="flex-1 space-y-6">
              <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-1.5 rounded-full backdrop-blur-md">
                <Timer size={16} className="text-accent" />
                <span className="text-sm font-black uppercase tracking-widest">Nexa AI Matchmaking</span>
              </div>
              <h2 className="text-4xl font-black leading-tight">Can't find a team? Let our AI build one for you.</h2>
              <p className="text-white/70 text-lg font-medium">Join any hackathon and activate AI Mode. We'll find students from other colleges with the skills you lack to build the ultimate competitive team.</p>
              <Link to="/explore" className="btn-accent inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-black text-base shadow-lg shadow-accent/20">
                Explore All Challenges <ArrowRight size={20} />
              </Link>
            </div>
            <div className="w-full md:w-1/3 aspect-square gradient-hero rounded-3xl flex items-center justify-center rotate-3 hover:rotate-0 transition-transform duration-500 shadow-glow">
              <Trophy size={120} className="text-yellow-400 drop-shadow-2xl" />
            </div>
          </div>
        </section>
      </div>
    </AppLayout>
  );
}
