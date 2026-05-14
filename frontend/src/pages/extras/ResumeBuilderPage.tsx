import React, { useState } from 'react';
import AppLayout from '../../components/AppLayout';
import { useAuthStore } from '../../store';
import { FileText, Download, Wand2, Loader, CheckCircle, User, Code, Star, Award } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { usersApi } from '../../services/api';

const MOCK_RESUME = {
  summary: "Innovative Computer Science student from IIT Bombay with hands-on experience in AI/ML, full-stack development, and IoT systems. Led cross-college teams through the NexaBridge platform to deliver impactful solutions for national challenges including waste management AI and precision agriculture systems. Recognized for technical excellence, collaborative leadership, and delivering production-ready solutions.",
  skills: { Technical: ['Python','React.js','Node.js','Machine Learning','TensorFlow','IoT','Docker'], Creative: ['UI/UX Design','Figma'], Management: ['Project Management','Agile/Scrum'] },
  projects: [
    { title: 'WasteVision AI', role: 'Team Lead', duration: '3 months', description: 'Architected and delivered a real-time waste segregation system leveraging YOLO v8 computer vision deployed on edge IoT devices across 50 smart bins in Mumbai. The system achieved 94% accuracy and reduced manual sorting costs by 35%. Built the full-stack dashboard for real-time monitoring and analytics.' },
    { title: 'RuralCare Telemedicine', role: 'Full Stack Developer', duration: '2 months', description: 'Developed a low-bandwidth telemedicine platform serving 5,000+ rural patients in Maharashtra and Karnataka. Integrated AI-assisted preliminary diagnosis reducing doctor consultation time by 40%. Built using React Native and Node.js with WebRTC for video consultations.' },
  ],
  achievements: ['🏆 National Challenge Winner — AI Waste Management, Smart Cities Mission 2024','🥇 Best Team Formation Award — NexaBridge Platform 2024','⭐ 28 Peer Endorsements across Python, Machine Learning, and IoT','📜 3 Verified Project Completions on NexaBridge'],
};

export default function ResumeBuilderPage() {
  const user = useAuthStore((s) => s.user);
  const { data: profileData } = useQuery({ queryKey: ['user', user?.id], queryFn: () => usersApi.getProfile(user!.id), enabled: !!user });
  const profile = profileData?.data;

  const [generated, setGenerated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resume, setResume] = useState<typeof MOCK_RESUME | null>(null);

  const generate = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 2200));
    setResume(MOCK_RESUME);
    setGenerated(true);
    setLoading(false);
  };

  return (
    <AppLayout>
      <div className="p-6 lg:p-8 max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-black text-primary dark:text-white flex items-center gap-4">
              <div className="w-12 h-12 gradient-card rounded-xl flex items-center justify-center"><FileText size={24} className="text-accent" /></div>
              AI Resume Builder
            </h1>
            <p className="text-lg text-slate-500 dark:text-slate-400 mt-2 font-medium">Auto-generate a professional resume from your NexaBridge activity using GPT-4.</p>
          </div>
          {generated && (
            <button onClick={() => window.print()} className="btn-accent flex items-center gap-2 text-sm">
              <Download size={16} /> Export PDF
            </button>
          )}
        </div>

        {!generated ? (
          <div className="max-w-xl mx-auto text-center">
            <div className="card p-10">
              <div className="w-20 h-20 gradient-card rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-glow animate-float">
                <Wand2 size={36} className="text-accent" />
              </div>
              <h2 className="text-xl font-black text-primary dark:text-white mb-3">Generate Your AI Resume</h2>
              <p className="text-slate-500 dark:text-slate-400 text-sm mb-6 leading-relaxed">
                Our AI analyzes your NexaBridge profile — projects, skills, evaluations, endorsements, and badges — to write a professional, tailored resume in seconds.
              </p>
              <div className="grid grid-cols-2 gap-3 mb-8 text-left">
                {[['✅','Skills & Proficiency'],['🏆','Projects & Achievements'],['⭐','Peer Endorsements'],['🎖️','Badges & Verifications']].map(([icon, label]) => (
                  <div key={label} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                    <span>{icon}</span><span>{label}</span>
                  </div>
                ))}
              </div>
              <button onClick={generate} disabled={loading} className="btn-primary w-full py-3 flex items-center justify-center gap-3 text-base disabled:opacity-60">
                {loading ? (
                  <><Loader size={18} className="animate-spin" /> Generating with GPT-4...</>
                ) : (
                  <><Wand2 size={18} /> Generate My Resume</>
                )}
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-5" id="resume-preview">
            {/* Resume Header */}
            <div className="gradient-card rounded-card p-8 text-white">
              <div className="flex items-start gap-5">
                <div className="w-16 h-16 bg-accent/20 rounded-full border-2 border-accent/40 flex items-center justify-center text-2xl font-black">
                  {user?.name?.[0]}
                </div>
                <div>
                  <h2 className="text-4xl font-black">{profile?.name || user?.name || 'Student Name'}</h2>
                  <p className="text-white/80 text-lg mt-1 font-medium">{profile?.email || user?.email} · {profile?.college?.name || 'Institute of Technology'}</p>
                  <div className="flex gap-3 mt-4">
                    {['github.com/user','linkedin.com/in/user'].map(l => (
                      <span key={l} className="text-xs bg-white/10 px-3 py-1 rounded-full">{l}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Summary */}
            <div className="card p-6">
              <h3 className="text-xl font-black text-primary dark:text-white flex items-center gap-3 mb-4"><User size={20} className="text-accent" />Professional Summary</h3>
              <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-medium">{resume?.summary}</p>
            </div>

            {/* Skills */}
            <div className="card p-6">
              <h3 className="text-xl font-black text-primary dark:text-white flex items-center gap-3 mb-5"><Code size={20} className="text-accent" />Skills & Expertise</h3>
              <div className="space-y-3">
                {Object.entries(resume?.skills || {}).map(([cat, skills]) => (
                  <div key={cat}>
                    <p className="text-xs font-semibold text-slate-400 uppercase mb-2">{cat}</p>
                    <div className="flex flex-wrap gap-2">
                      {(skills as string[]).map(s => <span key={s} className="badge-primary">{s}</span>)}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Projects */}
            <div className="card p-6">
              <h3 className="font-bold text-primary dark:text-white flex items-center gap-2 mb-4"><Star size={16} className="text-accent" />Projects</h3>
              <div className="space-y-5">
                {resume?.projects.map((p, i) => (
                  <div key={i} className="border-l-2 border-accent pl-4">
                    <div className="flex items-start justify-between">
                      <h4 className="font-semibold text-primary dark:text-white">{p.title}</h4>
                      <span className="text-xs text-slate-400">{p.duration}</span>
                    </div>
                    <p className="text-xs text-secondary font-medium mb-2">{p.role} · NexaBridge Platform</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{p.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div className="card p-6">
              <h3 className="font-bold text-primary dark:text-white flex items-center gap-2 mb-4"><Award size={16} className="text-accent" />Achievements & Recognition</h3>
              <div className="space-y-2">
                {resume?.achievements.map((a, i) => <p key={i} className="text-sm text-slate-600 dark:text-slate-300">{a}</p>)}
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 bg-accent/10 rounded-card border border-accent/20">
              <CheckCircle size={18} className="text-accent flex-shrink-0" />
              <p className="text-sm text-slate-600 dark:text-slate-300">Resume generated by NexaBridge AI · Click <strong>Export PDF</strong> to download</p>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
