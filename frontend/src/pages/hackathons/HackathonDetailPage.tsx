import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import AppLayout from '../../components/AppLayout';
import { hackathonsApi } from '../../services/api';
import { Trophy, Calendar, MapPin, Info, ArrowRight, ShieldCheck, Target, Award, Users } from 'lucide-react';

export default function HackathonDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading } = useQuery({ queryKey: ['hackathon', id], queryFn: () => hackathonsApi.getOne(id!) });
  const h = data?.data;

  if (isLoading) return (
    <AppLayout>
      <div className="p-10 max-w-5xl mx-auto space-y-8">
        <div className="skeleton h-64 rounded-3xl" />
        <div className="skeleton h-12 w-1/2" />
        <div className="skeleton h-32" />
      </div>
    </AppLayout>
  );

  if (!h) return (
    <AppLayout>
      <div className="p-10 text-center">
        <h1 className="text-2xl font-black">Hackathon not found</h1>
        <Link to="/hackathons" className="text-secondary font-bold mt-4 inline-block">Back to Hackathons</Link>
      </div>
    </AppLayout>
  );

  return (
    <AppLayout>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
        {/* Banner */}
        <div className="h-80 relative overflow-hidden">
          <img src={h.banner_url || 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=1000'} alt={h.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent" />
          <div className="absolute bottom-10 left-10 right-10 max-w-6xl mx-auto">
            <div className="flex items-end justify-between">
              <div className="space-y-4">
                <span className="bg-accent text-white px-5 py-1.5 rounded-full text-sm font-black uppercase tracking-widest">{h.status}</span>
                <h1 className="text-6xl font-black text-white tracking-tighter">{h.title}</h1>
                <div className="flex flex-wrap gap-6 text-white/80">
                  <div className="flex items-center gap-2 font-bold"><Calendar size={20} className="text-accent" /> {new Date(h.start_date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</div>
                  <div className="flex items-center gap-2 font-bold"><MapPin size={20} className="text-accent" /> {h.location}</div>
                  <div className="flex items-center gap-2 font-bold"><Users size={20} className="text-accent" /> {h.problems?.length || 0} Challenges</div>
                </div>
              </div>
              <Link to="/explore" className="btn-accent px-8 py-4 rounded-2xl font-black text-lg shadow-xl shadow-accent/20 transition-all hover:scale-105 active:scale-95">
                Join Now
              </Link>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto p-10 grid lg:grid-cols-3 gap-10">
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-12">
            <section>
              <h2 className="text-3xl font-black text-primary dark:text-white flex items-center gap-3 mb-6">
                <Info size={28} className="text-accent" /> About Hackathon
              </h2>
              <div className="prose dark:prose-invert max-w-none text-xl leading-relaxed text-slate-600 dark:text-slate-300 font-medium whitespace-pre-wrap">
                {h.description}
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-black text-primary dark:text-white flex items-center gap-3 mb-8">
                <Target size={28} className="text-accent" /> Available Challenges
              </h2>
              <div className="grid gap-6">
                {h.problems?.map((p: any) => (
                  <Link key={p.id} to={`/problems/${p.id}`} className="card p-8 group hover:border-accent/30 transition-all">
                    <div className="flex items-start justify-between">
                      <div className="space-y-4">
                        <div className="flex gap-2">
                          <span className="badge-secondary px-3 py-1 font-black text-xs uppercase tracking-tighter">{p.domain}</span>
                          <span className="bg-slate-100 dark:bg-slate-800 text-slate-500 px-3 py-1 rounded-full font-black text-xs uppercase tracking-tighter">{p.difficulty_level}</span>
                        </div>
                        <h3 className="text-2xl font-black text-primary dark:text-white group-hover:text-accent transition-colors">{p.title}</h3>
                        <p className="text-lg text-slate-500 font-medium line-clamp-2">{p.description}</p>
                      </div>
                      <ArrowRight size={24} className="text-slate-300 group-hover:text-accent group-hover:translate-x-2 transition-all" />
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="card p-8 space-y-6 bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800">
              <h3 className="text-xl font-black text-primary dark:text-white flex items-center gap-3"><Award size={24} className="text-accent" /> Prizes & Rewards</h3>
              <div className="bg-slate-50 dark:bg-slate-950 p-6 rounded-2xl border border-slate-100 dark:border-slate-800">
                <p className="text-2xl font-black text-primary dark:text-white tracking-tight">{h.prizes || 'Competitive Cash Prizes & Internships'}</p>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400 font-bold">
                  <ShieldCheck size={20} className="text-emerald-500" /> Professional Certification
                </div>
                <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400 font-bold">
                  <ShieldCheck size={20} className="text-emerald-500" /> Incubation Support
                </div>
                <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400 font-bold">
                  <ShieldCheck size={20} className="text-emerald-500" /> Mentorship sessions
                </div>
              </div>
            </div>

            <div className="card p-8 space-y-4 gradient-card text-white">
              <h3 className="text-xl font-black flex items-center gap-3"><Users size={24} /> Registration</h3>
              <p className="text-white/80 font-medium">Register before the deadline to participate in AI matchmaking.</p>
              <div className="py-2">
                <p className="text-xs font-black uppercase text-white/50 mb-1">Deadline</p>
                <p className="text-xl font-black">{new Date(h.registration_deadline).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
              </div>
              <button className="w-full bg-white text-primary py-4 rounded-2xl font-black text-lg hover:bg-slate-100 transition-all active:scale-95">
                Register Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
