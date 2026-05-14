import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import AppLayout from '../../components/AppLayout';
import { usersApi } from '../../services/api';
import { useAuthStore } from '../../store';
import { Link2, Star, Award, BookOpen, Edit3, ExternalLink, Save, X, Plus, Trash2, ShieldCheck } from 'lucide-react';
import toast from 'react-hot-toast';

const BADGES = [
  { name: 'Problem Solver', icon: ShieldCheck, color: 'text-emerald-500' },
  { name: 'Team Player', icon: ShieldCheck, color: 'text-blue-500' },
  { name: 'Innovator', icon: ShieldCheck, color: 'text-amber-500' },
  { name: 'National Contributor', icon: ShieldCheck, color: 'text-purple-500' }
];

export default function ProfilePage() {
  const { id } = useParams<{ id: string }>();
  const me = useAuthStore((s) => s.user);
  const isMe = me?.id === id;
  const qc = useQueryClient();

  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState({ bio: '', github_url: '', linkedin_url: '', resume_url: '' });
  const [skillForm, setSkillForm] = useState({ name: '', proficiency: 3 });

  const { data, isLoading, refetch } = useQuery({ 
    queryKey: ['user', id], 
    queryFn: () => usersApi.getProfile(id!),
  });
  const user = data?.data;

  const updateProfile = useMutation({
    mutationFn: (data: any) => usersApi.updateProfile(id!, data),
    onSuccess: () => {
      refetch();
      setIsEditing(false);
      toast.success('Profile updated!');
    }
  });

  const addSkill = useMutation({
    mutationFn: (data: any) => usersApi.addSkill(id!, data),
    onSuccess: () => {
      refetch();
      setSkillForm({ name: '', proficiency: 3 });
      toast.success('Skill added!');
    }
  });

  const removeSkill = useMutation({
    // We'll need to add this to services/api.ts or just use axios here
    mutationFn: (skillId: string) => usersApi.removeSkill(id!, skillId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['user', id] });
      toast.success('Skill removed');
    }
  });

  const completeness = user ? [
    !!user.bio, !!user.avatar_url, !!user.student_profile?.github_url,
    !!user.student_profile?.linkedin_url, !!user.student_profile?.resume_url,
    user.skills?.length > 0,
  ].filter(Boolean).length / 6 * 100 : 0;

  if (isLoading) return (
    <AppLayout>
      <div className="p-8 space-y-4 max-w-4xl mx-auto">
        {[...Array(4)].map((_, i) => <div key={i} className="skeleton h-24 rounded-card" />)}
      </div>
    </AppLayout>
  );

  return (
    <AppLayout>
      <div className="p-6 lg:p-8 max-w-4xl mx-auto space-y-6">
        {/* Profile card */}
        <div className="card overflow-hidden">
          <div className="h-32 gradient-hero" />
          <div className="px-8 pb-8">
            <div className="flex items-end justify-between -mt-12 mb-6">
              <div className="w-24 h-24 rounded-2xl border-4 border-white dark:border-slate-800 gradient-card flex items-center justify-center text-white text-3xl font-black shadow-xl">
                {user?.name?.[0]}
              </div>
              {isMe && !isEditing && (
                <button onClick={() => setIsEditing(true)} className="btn-secondary text-base font-bold flex items-center gap-2 px-6 py-2.5">
                  <Edit3 size={18} /> Edit Profile
                </button>
              )}
            </div>
            
            {!isEditing ? (
              <>
                <h1 className="text-4xl font-black text-primary dark:text-white">{user?.name}</h1>
                <p className="text-xl text-secondary font-bold mt-1">{user?.college?.name} · {user?.student_profile?.department}</p>
                <p className="text-lg text-slate-500 dark:text-slate-400 mt-4 max-w-2xl font-medium leading-relaxed">{user?.bio || 'No bio yet.'}</p>
                <div className="flex flex-wrap gap-4 mt-6">
                  {user?.student_profile?.github_url && (
                    <a href={user.student_profile.github_url} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-base font-bold text-slate-600 hover:text-primary dark:text-slate-300 dark:hover:text-white transition-colors bg-slate-100 dark:bg-slate-800 px-4 py-2 rounded-xl">
                      <Link2 size={18} /> GitHub <ExternalLink size={14} />
                    </a>
                  )}
                  {user?.student_profile?.linkedin_url && (
                    <a href={user.student_profile.linkedin_url} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-base font-bold text-slate-600 hover:text-primary dark:text-slate-300 dark:hover:text-white transition-colors bg-slate-100 dark:bg-slate-800 px-4 py-2 rounded-xl">
                      <Link2 size={18} /> LinkedIn <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              </>
            ) : (
              <div className="space-y-4 animate-fade-in">
                <div className="grid gap-4">
                  <div>
                    <label className="block text-sm font-black text-slate-400 uppercase tracking-widest mb-1.5">Bio</label>
                    <textarea className="input-field text-base font-medium min-h-[100px]" value={form.bio} onChange={e => setForm({...form, bio: e.target.value})} placeholder="Tell us about yourself..." />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-black text-slate-400 uppercase tracking-widest mb-1.5">GitHub URL</label>
                      <input type="text" className="input-field text-base font-medium" value={form.github_url} onChange={e => setForm({...form, github_url: e.target.value})} placeholder="https://github.com/..." />
                    </div>
                    <div>
                      <label className="block text-sm font-black text-slate-400 uppercase tracking-widest mb-1.5">LinkedIn URL</label>
                      <input type="text" className="input-field text-base font-medium" value={form.linkedin_url} onChange={e => setForm({...form, linkedin_url: e.target.value})} placeholder="https://linkedin.com/in/..." />
                    </div>
                  </div>
                </div>
                <div className="flex gap-3 pt-2">
                  <button onClick={() => setIsEditing(false)} className="btn-secondary flex-1 py-3 font-bold text-base flex items-center justify-center gap-2"><X size={18} /> Cancel</button>
                  <button onClick={() => updateProfile.mutate({ bio: form.bio, student_profile: { github_url: form.github_url, linkedin_url: form.linkedin_url } })} 
                    className="btn-primary flex-1 py-3 font-bold text-base flex items-center justify-center gap-2" disabled={updateProfile.isPending}>
                    {updateProfile.isPending ? 'Saving...' : <><Save size={18} /> Save Changes</>}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Completeness */}
        {isMe && (
          <div className="card p-6">
            <div className="flex items-center justify-between mb-3">
              <span className="text-lg font-bold text-primary dark:text-white">Profile Completeness</span>
              <span className="font-black text-2xl text-accent">{Math.round(completeness)}%</span>
            </div>
            <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-accent to-emerald-400 rounded-full transition-all duration-1000 shadow-[0_0_10px_rgba(0,200,150,0.3)]" style={{ width: `${completeness}%` }} />
            </div>
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-6">
          {/* Skills */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-black text-primary dark:text-white flex items-center gap-3">
                <Star size={24} className="text-accent fill-accent" /> Skills
              </h2>
            </div>
            
            {isMe && (
              <div className="mb-8 p-6 bg-white dark:bg-slate-800 rounded-3xl border-2 border-slate-100 dark:border-slate-700 shadow-sm">
                <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-4">Add New Skill</h3>
                <div className="flex flex-col gap-4">
                  <div className="relative">
                    <input type="text" className="input-field text-lg font-bold pl-12" placeholder="Skill name (e.g. React, Python)" value={skillForm.name} onChange={e => setSkillForm({...skillForm, name: e.target.value})} />
                    <Star size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" />
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="flex-1">
                      <div className="flex justify-between mb-2">
                        <span className="text-xs font-black text-slate-500 uppercase">Proficiency Level</span>
                        <span className="text-xs font-black text-primary dark:text-white bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded-lg">{skillForm.proficiency}/5</span>
                      </div>
                      <input type="range" min="1" max="5" className="w-full h-2 bg-slate-100 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-primary" value={skillForm.proficiency} onChange={e => setSkillForm({...skillForm, proficiency: Number(e.target.value)})} />
                    </div>
                    <button id="add-skill-btn" onClick={() => addSkill.mutate({ name: skillForm.name, proficiency_level: skillForm.proficiency, category: 'Technical' })}
                      disabled={!skillForm.name.trim() || addSkill.isPending} className="btn-primary py-3 px-8 rounded-2xl flex items-center gap-2 text-base font-black disabled:opacity-30 disabled:cursor-not-allowed shadow-lg shadow-primary/20 transition-all active:scale-95">
                      {addSkill.isPending ? <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Plus size={20} />}
                      {addSkill.isPending ? 'Adding...' : 'Add Skill'}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {user?.skills?.length > 0 ? (
              <div className="space-y-4">
                {user.skills.map((s: any) => (
                  <div key={s.id} className="group">
                    <div className="flex justify-between text-base mb-1.5 items-center">
                      <span className="font-bold text-primary dark:text-white">{s.skill.name}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-slate-500 font-bold text-sm bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-lg">Level {s.proficiency_level}/5</span>
                        {isMe && (
                          <button onClick={() => removeSkill.mutate(s.skill_id)} className="text-slate-300 hover:text-red-500 transition-colors">
                            <Trash2 size={14} />
                          </button>
                        )}
                      </div>
                    </div>
                    <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-secondary to-accent rounded-full shadow-[0_0_8px_rgba(46,117,182,0.2)]" style={{ width: `${(s.proficiency_level / 5) * 100}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            ) : <p className="text-lg text-slate-400 font-medium italic">No skills added yet.</p>}
          </div>

          {/* Badges */}
          <div className="card p-6">
            <h2 className="text-2xl font-black text-primary dark:text-white flex items-center gap-3 mb-6"><Award size={24} className="text-accent" /> Badges</h2>
            <div className="grid grid-cols-2 gap-4">
              {BADGES.map((b, i) => {
                const Icon = b.icon;
                return (
                  <div key={b.name} className={`flex items-center gap-4 p-5 rounded-3xl border-2 transition-all duration-300 ${i < 2 ? 'border-accent/20 bg-accent/5 shadow-sm' : 'border-slate-50 dark:border-slate-800 opacity-30 grayscale'}`}>
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-inner ${i < 2 ? 'bg-accent text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'}`}>
                      <Icon size={24} />
                    </div>
                    <span className="text-xs font-black text-primary dark:text-white leading-tight uppercase tracking-widest">{b.name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Academic */}
        {user?.student_profile && (
          <div className="card p-6">
            <h2 className="text-2xl font-black text-primary dark:text-white flex items-center gap-3 mb-6"><BookOpen size={24} className="text-accent" /> Academic Background</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                { label: 'Degree', value: user.student_profile.degree || '—', color: 'text-primary' },
                { label: 'Year', value: user.student_profile.year_of_study ? `Year ${user.student_profile.year_of_study}` : '—', color: 'text-secondary' },
                { label: 'CGPA', value: user.student_profile.cgpa?.toFixed(2) || '—', color: 'text-accent' },
                { label: 'Department', value: user.student_profile.department || '—', color: 'text-primary' },
                { label: 'College', value: user.college?.name || '—', color: 'text-slate-600' },
                { label: 'State', value: user.college?.state || '—', color: 'text-slate-500' },
              ].map(({ label, value, color }) => (
                <div key={label} className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800 group hover:border-accent/30 transition-colors">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{label}</p>
                  <p className={`font-black text-lg ${color} dark:text-white line-clamp-1`}>{value}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
