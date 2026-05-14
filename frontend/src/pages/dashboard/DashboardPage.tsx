import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { Users, BookOpen, Bell, ArrowRight, Star, Zap, CheckCircle, Clock, Trophy } from 'lucide-react';
import AppLayout from '../../components/AppLayout';
import { useAuthStore } from '../../store';
import { notificationsApi, problemsApi } from '../../services/api';

function SkeletonCard() {
  return (
    <div className="card p-5 space-y-3">
      <div className="skeleton h-4 w-2/3" />
      <div className="skeleton h-3 w-full" />
      <div className="skeleton h-3 w-4/5" />
    </div>
  );
}

export default function DashboardPage() {
  const user = useAuthStore((s) => s.user);
  const { data: notifs } = useQuery({ queryKey: ['notifications', user?.id], queryFn: () => notificationsApi.getAll(user!.id), enabled: !!user });
  const { data: problems, isLoading } = useQuery({ queryKey: ['problems'], queryFn: () => problemsApi.getAll() });

  const unread = notifs?.data?.filter((n: any) => !n.read).length || 0;
  const featuredProblems = problems?.data?.slice(0, 3) || [];

  return (
    <AppLayout>
      <div className="p-6 lg:p-8 max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-black text-primary dark:text-white tracking-tight">
              Good {new Date().getHours() < 12 ? 'Morning' : new Date().getHours() < 17 ? 'Afternoon' : 'Evening'}, {user?.name?.split(' ')[0]}! 👋
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-lg mt-2 font-medium">Here's what's happening on NexaBridge today.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Bell size={20} className="text-slate-500 dark:text-slate-400 cursor-pointer hover:text-primary transition-colors" />
              {unread > 0 && <span className="absolute -top-1 -right-1 w-4 h-4 bg-warning rounded-full text-white text-xs flex items-center justify-center font-bold">{unread}</span>}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Active Teams', value: '2', icon: Users, color: 'bg-primary/10 text-primary', change: '+1 this month' },
            { label: 'Open Challenges', value: problems?.data?.length || '—', icon: BookOpen, color: 'bg-secondary/10 text-secondary', change: 'Browse all' },
            { label: 'Notifications', value: unread, icon: Bell, color: 'bg-warning/10 text-warning', change: `${unread} unread` },
            { label: 'Rank Score', value: '2,450', icon: Trophy, color: 'bg-accent/10 text-accent', change: 'Top 15%' },
          ].map(({ label, value, icon: Icon, color, change }) => (
            <div key={label} className="stat-card">
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${color} flex-shrink-0`}>
                <Icon size={20} />
              </div>
              <div>
                <div className="text-4xl font-black text-primary dark:text-white">{value}</div>
                <div className="text-base font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">{label}</div>
                <div className="text-sm font-medium text-slate-400 dark:text-slate-500 mt-1">{change}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Recommended Problems */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-black text-primary dark:text-white flex items-center gap-3">
                <Zap size={24} className="text-accent" /> Recommended Challenges
              </h2>
              <Link to="/explore" className="text-base text-secondary hover:text-primary font-medium flex items-center gap-1">
                View all <ArrowRight size={14} />
              </Link>
            </div>
            {isLoading ? [1,2,3].map(i => <SkeletonCard key={i} />) : featuredProblems.map((p: any) => (
              <Link key={p.id} to={`/problems/${p.id}`} className="card p-5 block hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 group">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <h3 className="font-black text-primary dark:text-white text-xl group-hover:text-secondary transition-colors line-clamp-1 uppercase tracking-tight">{p.title}</h3>
                  <span className={`badge flex-shrink-0 ${p.difficulty_level === 'hard' ? 'badge-warning' : p.difficulty_level === 'medium' ? 'badge-primary' : 'badge-success'}`}>
                    {p.difficulty_level}
                  </span>
                </div>
                <p className="text-lg text-slate-600 dark:text-slate-400 line-clamp-2 mb-4 font-medium leading-relaxed">{p.description}</p>
                <div className="flex items-center gap-4 flex-wrap">
                  <span className="badge badge-accent text-sm py-1 px-3">{p.domain}</span>
                  <span className="flex items-center gap-1.5 text-sm font-bold text-slate-500"><Users size={16} />{p.team_size_min}–{p.team_size_max} members</span>
                  <span className="flex items-center gap-1.5 text-sm font-bold text-slate-500"><Clock size={16} />{new Date(p.deadline).toLocaleDateString('en-IN', { day:'numeric', month:'short' })}</span>
                  {p.reward_info && <span className="flex items-center gap-1.5 text-sm text-emerald-500 font-black tracking-wide uppercase"><Star size={16} />{p.reward_info.split(' ')[0]}</span>}
                </div>
              </Link>
            ))}
          </div>

          {/* Activity Feed */}
          <div className="space-y-4">
            <h2 className="font-bold text-primary dark:text-white">Recent Activity</h2>
            <div className="card p-4 space-y-4">
              {notifs?.data?.slice(0, 5).map((n: any) => (
                <div key={n.id} className="flex gap-3">
                  <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${n.read ? 'bg-slate-300' : 'bg-accent'}`} />
                  <div>
                    <p className="text-sm font-semibold text-primary dark:text-white">{n.title}</p>
                    <p className="text-sm text-slate-400 mt-0.5">{n.message}</p>
                    <p className="text-xs text-slate-300 dark:text-slate-600 mt-1">{new Date(n.created_at).toLocaleDateString()}</p>
                  </div>
                </div>
              )) || (
                <div className="text-center py-6 text-sm text-slate-400">
                  <CheckCircle size={32} className="mx-auto mb-2 text-slate-300" />
                  All caught up!
                </div>
              )}
            </div>

            {/* Quick Links */}
            <div className="card p-4">
              <h3 className="font-semibold text-base text-primary dark:text-white mb-3">Quick Actions</h3>
              <div className="space-y-2">
                {[
                  { label: 'Update My Skills', to: `/profile/${user?.id}`, icon: Star },
                  { label: 'Find a Team', to: '/explore', icon: Users },
                  { label: 'AI Interview Prep', to: '/interview-prep', icon: Zap },
                  { label: 'Build Resume', to: '/resume-builder', icon: BookOpen },
                ].map(({ label, to, icon: Icon }) => (
                  <Link key={to} to={to}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group">
                    <Icon size={15} className="text-slate-400 group-hover:text-accent transition-colors" />
                    <span className="text-base text-slate-600 dark:text-slate-300 group-hover:text-primary dark:group-hover:text-white transition-colors">{label}</span>
                    <ArrowRight size={12} className="ml-auto text-slate-300 group-hover:text-accent transition-colors" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
