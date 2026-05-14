import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import AppLayout from '../../components/AppLayout';
import { matchmakingApi } from '../../services/api';
import { useAuthStore } from '../../store';
import { Target, BookOpen, ExternalLink, CheckCircle, XCircle, TrendingUp } from 'lucide-react';

const MOCK_GAP = {
  present: ['Python', 'Machine Learning', 'Data Analysis'],
  missing: ['React Native', 'IoT Basics', 'Data Visualization'],
  resources: [
    { skill: 'React Native', platform: 'Udemy', title: 'React Native - The Practical Guide', url: 'https://www.udemy.com/course/react-native-the-practical-guide/', hours: '30h', free: false },
    { skill: 'React Native', platform: 'YouTube', title: 'React Native Crash Course', url: 'https://www.youtube.com/results?search_query=react+native+tutorial', hours: '4h', free: true },
    { skill: 'IoT Basics', platform: 'NPTEL', title: 'Introduction to IoT', url: 'https://nptel.ac.in', hours: '40h', free: true },
    { skill: 'Data Visualization', platform: 'Coursera', title: 'Data Visualization with Python', url: 'https://www.coursera.org/learn/python-for-data-visualization', hours: '20h', free: false },
    { skill: 'Data Visualization', platform: 'YouTube', title: 'Matplotlib & Seaborn Full Course', url: 'https://www.youtube.com/results?search_query=matplotlib+seaborn+tutorial', hours: '5h', free: true },
  ],
};

export default function SkillGapPage() {
  const { problemId } = useParams<{ problemId: string }>();
  const user = useAuthStore((s) => s.user);

  const { data, isLoading } = useQuery({
    queryKey: ['skill-gap', user?.id, problemId],
    queryFn: () => matchmakingApi.skillGap(user!.id, problemId!),
    enabled: !!user && !!problemId,
  });

  // Use API data or fallback to mock
  const gap = data?.data || MOCK_GAP;

  const total = gap.present.length + gap.missing.length;
  const matchPct = Math.round((gap.present.length / total) * 100);

  return (
    <AppLayout>
      <div className="p-6 lg:p-8 max-w-4xl mx-auto">
        <div className="mb-8">
          <Link to={`/problems/${problemId}`} className="text-sm text-secondary hover:text-primary flex items-center gap-1 mb-3">← Back to Problem</Link>
          <h1 className="text-4xl font-black text-primary dark:text-white flex items-center gap-4">
            <div className="w-12 h-12 gradient-card rounded-xl flex items-center justify-center"><Target size={24} className="text-accent" /></div>
            Skill Gap Analysis
          </h1>
          <p className="text-lg text-slate-500 dark:text-slate-400 mt-2 font-medium">Personalized analysis powered by AI</p>
        </div>

        {/* Score */}
        <div className="card p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-black text-primary dark:text-white text-2xl">Your Match Score</h2>
              <p className="text-base text-slate-500 dark:text-slate-400 font-medium mt-1">Based on required skills for this challenge</p>
            </div>
            <div className="text-right">
              <span className="text-5xl font-black text-primary dark:text-white">{matchPct}%</span>
              <p className="text-base font-bold text-slate-400 uppercase tracking-widest mt-1">match</p>
            </div>
          </div>
          <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full rounded-full transition-all duration-1000"
              style={{ width: `${matchPct}%`, background: matchPct >= 70 ? '#00C896' : matchPct >= 40 ? '#2E75B6' : '#FF6B35' }} />
          </div>
          <div className="flex justify-between mt-3 text-sm font-bold text-slate-500 uppercase tracking-wide">
            <span>{gap.present?.length || 0} skills you have</span><span>{gap.missing?.length || 0} skills to learn</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Present */}
          <div className="card p-5">
            <h3 className="text-xl font-black text-primary dark:text-white flex items-center gap-3 mb-5"><CheckCircle size={20} className="text-accent" />Skills You Have</h3>
            <div className="space-y-2">
              {gap.present.map(s => (
                <div key={s} className="flex items-center gap-3 p-2.5 bg-accent/5 rounded-lg border border-accent/10">
                  <CheckCircle size={18} className="text-accent flex-shrink-0" />
                  <span className="text-base font-bold text-primary dark:text-white">{s}</span>
                  <span className="ml-auto badge-success py-0.5 px-2 text-xs font-bold uppercase tracking-wider">✓ Verified</span>
                </div>
              ))}
            </div>
          </div>

          {/* Missing */}
          <div className="card p-5">
            <h3 className="text-xl font-black text-primary dark:text-white flex items-center gap-3 mb-5"><XCircle size={20} className="text-warning" />Skills to Learn</h3>
            <div className="space-y-2">
              {gap.missing.map(s => (
                <div key={s} className="flex items-center gap-3 p-2.5 bg-warning/5 rounded-lg border border-warning/10">
                  <XCircle size={18} className="text-warning flex-shrink-0" />
                  <span className="text-base font-bold text-primary dark:text-white">{s}</span>
                  <span className="ml-auto badge-warning py-0.5 px-2 text-xs font-bold uppercase tracking-wider">Gap</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Learning Resources */}
        <div className="card p-6">
          <h3 className="font-bold text-primary dark:text-white flex items-center gap-2 mb-5">
            <TrendingUp size={18} className="text-accent" /> Learning Resources
            <span className="badge-accent ml-2">AI Curated</span>
          </h3>
          <div className="space-y-4">
            {gap.missing.map(skill => (
              <div key={skill}>
                <h4 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase mb-2">{skill}</h4>
                <div className="grid sm:grid-cols-2 gap-3">
                  {gap.resources.filter(r => r.skill === skill).map((r, i) => (
                    <a key={i} href={r.url} target="_blank" rel="noreferrer"
                      className="flex items-start gap-3 p-3 rounded-xl border border-slate-100 dark:border-slate-700 hover:border-secondary hover:shadow-sm transition-all group">
                      <div className="w-8 h-8 bg-secondary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <BookOpen size={14} className="text-secondary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-primary dark:text-white group-hover:text-secondary transition-colors line-clamp-1">{r.title}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs text-slate-400">{r.platform}</span>
                          <span className="text-xs text-slate-300">·</span>
                          <span className="text-xs text-slate-400">{r.hours}</span>
                          <span className={`text-xs font-semibold ml-auto ${r.free ? 'text-accent' : 'text-slate-400'}`}>{r.free ? 'Free' : 'Paid'}</span>
                        </div>
                      </div>
                      <ExternalLink size={12} className="text-slate-300 group-hover:text-secondary transition-colors flex-shrink-0 mt-0.5" />
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
