import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import AppLayout from '../../components/AppLayout';
import { problemsApi, statsApi } from '../../services/api';
import { useAuthStore } from '../../store';
import { Plus, BookOpen, Users, BarChart3, CheckCircle, Clock, ArrowRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const DOMAIN_DATA = [
  { name: 'Smart Cities', value: 2 }, { name: 'Healthcare', value: 1 },
  { name: 'Agriculture', value: 1 }, { name: 'Cybersecurity', value: 2 },
  { name: 'Governance', value: 1 }, { name: 'Environment', value: 1 },
];
const COLORS = ['#1A3C6E','#2E75B6','#00C896','#FF6B35','#8B5CF6','#EC4899'];

const TEAM_PROGRESS = [
  { name: 'Week 1', teams: 1 }, { name: 'Week 2', teams: 2 },
  { name: 'Week 3', teams: 2 }, { name: 'Week 4', teams: 3 },
];

export default function OrgDashboardPage() {
  const user = useAuthStore((s) => s.user);
  const { data: problemsData, isLoading: problemsLoading } = useQuery({ 
    queryKey: ['org-problems', user?.id], 
    queryFn: () => problemsApi.getAll() 
  });
  
  const { data: statsData } = useQuery({
    queryKey: ['org-stats', user?.id],
    queryFn: () => statsApi.getOrg(user!.id),
    enabled: !!user?.id
  });

  const problems: any[] = problemsData?.data?.slice(0, 5) || [];
  const stats = statsData?.data;

  return (
    <AppLayout>
      <div className="p-6 lg:p-8 max-w-7xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-black text-primary dark:text-white tracking-tight">Organization Dashboard</h1>
            <p className="text-slate-500 dark:text-slate-400 text-lg mt-2 font-medium">Manage your challenges, teams, and analytics.</p>
          </div>
          <Link to="/org/problems/new" className="btn-accent flex items-center gap-2 text-base font-bold px-6 py-3">
            <Plus size={20} /> Post New Challenge
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Active Challenges', value: stats?.activeChallenges ?? '...', icon: BookOpen, color: 'bg-primary/10 text-primary' },
            { label: 'Teams Formed', value: stats?.teamsFormed ?? '...', icon: Users, color: 'bg-secondary/10 text-secondary' },
            { label: 'Applications Recv', value: stats?.totalApplications ?? '...', icon: Clock, color: 'bg-warning/10 text-warning' },
            { label: 'Solutions Submitted', value: 1, icon: CheckCircle, color: 'bg-accent/10 text-accent' },
          ].map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="stat-card">
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${color}`}><Icon size={20} /></div>
              <div>
                <div className="text-4xl font-black text-primary dark:text-white">{value}</div>
                <div className="text-base font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">{label}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Active Challenges */}
          <div className="lg:col-span-2 card p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-2xl font-black text-primary dark:text-white">Your Challenges</h2>
              <Link to="/org/problems/new" className="text-base text-secondary hover:text-primary font-bold flex items-center gap-1">
                Add New <ArrowRight size={16} />
              </Link>
            </div>
            {problemsLoading ? <div className="space-y-3">{[1,2,3].map(i => <div key={i} className="skeleton h-12" />)}</div> : (
              <div className="divide-y divide-slate-50 dark:divide-slate-800">
                {problems.map((p: any) => (
                  <div key={p.id} className="py-3 flex items-center gap-3">
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-base text-primary dark:text-white line-clamp-1">{p.title}</p>
                      <p className="text-sm text-slate-400 font-medium">{p.domain} · Due {new Date(p.deadline).toLocaleDateString('en-IN')}</p>
                    </div>
                    <span className={`badge py-1 px-3 text-sm font-bold flex-shrink-0 ${p.status === 'open' ? 'badge-success' : p.status === 'active' ? 'badge-primary' : 'bg-slate-100 text-slate-500'}`}>{p.status}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Domain Distribution */}
          <div className="card p-6">
            <h2 className="font-bold text-primary dark:text-white mb-4 flex items-center gap-2"><BarChart3 size={16} className="text-accent" />Domain Breakdown</h2>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie 
                  data={stats?.domainDistribution?.map((d: any) => ({ name: d.domain, value: d._count })) || DOMAIN_DATA} 
                  cx="50%" cy="50%" innerRadius={45} outerRadius={75} dataKey="value" label={({ name }) => name} labelLine={false}
                >
                  {(stats?.domainDistribution || DOMAIN_DATA).map((_, i: number) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Team Formation Trend */}
        <div className="card p-6">
          <h2 className="font-bold text-primary dark:text-white mb-5">Team Formation Trend</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={TEAM_PROGRESS}>
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="teams" fill="#2E75B6" radius={[4, 4, 0, 0]} name="Teams" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </AppLayout>
  );
}
