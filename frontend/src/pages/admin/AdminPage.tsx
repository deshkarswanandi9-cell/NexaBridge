import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import AppLayout from '../../components/AppLayout';
import { usersApi } from '../../services/api';
import { Shield, Users, BookOpen, Building2, AlertTriangle, CheckCircle, Search, BarChart3 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const PLATFORM_STATS = [
  { month: 'Jan', students: 800, problems: 12 }, { month: 'Feb', students: 1500, problems: 25 },
  { month: 'Mar', students: 3200, problems: 48 }, { month: 'Apr', students: 6800, problems: 89 },
  { month: 'May', students: 12500, problems: 120 },
];

const MOCK_USERS = [
  { id: '1', name: 'Arjun Sharma', email: 'arjun@iitb.ac.in', role: 'student', verified: true, college: 'IIT Bombay' },
  { id: '2', name: 'Ministry of Electronics', email: 'meity@gov.in', role: 'org', verified: true, college: '—' },
  { id: '3', name: 'Demo Student', email: 'demo@student.com', role: 'student', verified: true, college: 'IIT Bombay' },
  { id: '4', name: 'Dr. Rajesh Kumar', email: 'rajesh@mentor.in', role: 'mentor', verified: true, college: '—' },
  { id: '5', name: 'Smart Cities Mission', email: 'smart@gov.in', role: 'org', verified: false, college: '—' },
];

const roleColor: Record<string, string> = {
  student: 'badge-primary', org: 'badge-warning', mentor: 'badge-accent', admin: 'bg-purple-100 text-purple-700',
};

export default function AdminPage() {
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'orgs'>('overview');

  const { data: statsData, isLoading: statsLoading } = useQuery({
    queryKey: ['admin-stats'],
    queryFn: () => statsApi.getAdmin()
  });

  const stats = statsData?.data;

  const filtered = MOCK_USERS.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AppLayout>
      <div className="p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 gradient-card rounded-xl flex items-center justify-center">
            <Shield size={20} className="text-accent" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-primary dark:text-white">Admin Panel</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">Platform management and analytics</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Total Students', value: stats?.totalStudents ?? '...', icon: Users, color: 'bg-primary/10 text-primary', change: '+23% this month' },
            { label: 'Organizations', value: stats?.totalOrgs ?? '...', icon: Building2, color: 'bg-warning/10 text-warning', change: '+5 this month' },
            { label: 'Active Problems', value: stats?.totalProblems ?? '...', icon: BookOpen, color: 'bg-secondary/10 text-secondary', change: '+18 this month' },
            { label: 'Pending Verifications', value: stats?.pendingVerifications ?? '...', icon: AlertTriangle, color: 'bg-red-50 text-red-500', change: 'Requires action' },
          ].map(({ label, value, icon: Icon, color, change }) => (
            <div key={label} className="stat-card">
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${color}`}><Icon size={20} /></div>
              <div>
                <div className="text-2xl font-black text-primary dark:text-white">{value}</div>
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">{label}</div>
                <div className="text-xs text-slate-400 mt-0.5">{change}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 border-b border-slate-100 dark:border-slate-800">
          {(['overview','users','orgs'] as const).map(t => (
            <button key={t} onClick={() => setActiveTab(t)}
              className={`px-5 py-3 text-sm font-medium capitalize border-b-2 transition-all ${activeTab === t ? 'border-primary text-primary dark:text-white' : 'border-transparent text-slate-400 hover:text-slate-600'}`}>
              {t === 'overview' ? '📊 Overview' : t === 'users' ? '👤 Users' : '🏛️ Organizations'}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="card p-6">
                <h3 className="font-bold text-primary dark:text-white mb-4 flex items-center gap-2"><BarChart3 size={16} className="text-accent" />Student Growth</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={stats?.growth || PLATFORM_STATS}>
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} /><YAxis tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Line type="monotone" dataKey="students" stroke="#00C896" strokeWidth={3} dot={{ fill: '#00C896', r: 4 }} name="Students" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="card p-6">
                <h3 className="font-bold text-primary dark:text-white mb-4 flex items-center gap-2"><BarChart3 size={16} className="text-accent" />Problem Statements</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={stats?.growth || PLATFORM_STATS}>
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} /><YAxis tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Bar dataKey="problems" fill="#2E75B6" radius={[4,4,0,0]} name="Problems" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Pending Verifications */}
            <div className="card p-6">
              <h3 className="font-bold text-primary dark:text-white mb-4 flex items-center gap-2">
                <AlertTriangle size={16} className="text-warning" /> Pending Verifications
              </h3>
              <div className="divide-y divide-slate-50 dark:divide-slate-800">
                {[{ name: 'Smart Cities Mission', type: 'Organization', submitted: '2 days ago' }].map(item => (
                  <div key={item.name} className="py-3 flex items-center justify-between">
                    <div>
                      <p className="font-medium text-sm text-primary dark:text-white">{item.name}</p>
                      <p className="text-xs text-slate-400">{item.type} · Submitted {item.submitted}</p>
                    </div>
                    <div className="flex gap-2">
                      <button className="btn-accent text-xs py-1.5 px-3 flex items-center gap-1"><CheckCircle size={12} /> Approve</button>
                      <button className="btn-secondary text-xs py-1.5 px-3 text-red-500 border-red-200 hover:bg-red-500 hover:text-white">Reject</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {(activeTab === 'users' || activeTab === 'orgs') && (
          <div className="card overflow-hidden">
            <div className="p-4 border-b border-slate-50 dark:border-slate-800">
              <div className="relative max-w-sm">
                <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input type="text" placeholder="Search users..." value={search} onChange={e => setSearch(e.target.value)} className="input-field pl-9 py-2 text-sm" />
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 dark:bg-slate-800/50">
                  <tr>
                    {['Name','Email','Role','College','Verified','Actions'].map(h => (
                      <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wide">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                  {filtered
                    .filter(u => activeTab === 'users' ? u.role !== 'org' : u.role === 'org')
                    .map(u => (
                    <tr key={u.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 gradient-card rounded-full flex items-center justify-center text-white text-xs font-bold">{u.name[0]}</div>
                          <span className="font-medium text-primary dark:text-white">{u.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{u.email}</td>
                      <td className="px-4 py-3"><span className={`badge ${roleColor[u.role] || 'badge-primary'}`}>{u.role}</span></td>
                      <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{u.college}</td>
                      <td className="px-4 py-3">
                        {u.verified
                          ? <span className="flex items-center gap-1 text-accent text-xs font-semibold"><CheckCircle size={12} />Verified</span>
                          : <span className="flex items-center gap-1 text-warning text-xs font-semibold"><AlertTriangle size={12} />Pending</span>}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          <button className="text-xs text-secondary hover:text-primary font-medium transition-colors">View</button>
                          <button className="text-xs text-red-400 hover:text-red-600 font-medium transition-colors">Suspend</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
