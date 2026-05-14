import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import AppLayout from '../../components/AppLayout';
import { problemsApi } from '../../services/api';
import { useAuthStore } from '../../store';
import { BookOpen, Plus, X } from 'lucide-react';
import toast from 'react-hot-toast';

const domains = ['Smart Cities','Healthcare','Agriculture','Education','Cybersecurity','Environment','Governance','Energy','Transport'];

export default function OrgNewProblemPage() {
  const user = useAuthStore((s) => s.user);
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '', description: '', domain: 'Smart Cities', difficulty_level: 'medium',
    team_size_min: 3, team_size_max: 5, deadline: '', reward_info: '', tags: [] as string[],
  });
  const [tagInput, setTagInput] = useState('');

  const set = (k: string, v: any) => setForm(f => ({ ...f, [k]: v }));

  const addTag = () => {
    if (tagInput.trim() && !form.tags.includes(tagInput.trim())) {
      set('tags', [...form.tags, tagInput.trim()]);
      setTagInput('');
    }
  };
  const removeTag = (t: string) => set('tags', form.tags.filter(x => x !== t));

  const mut = useMutation({
    mutationFn: () => problemsApi.create({ ...form, org_id: user?.id }),
    onSuccess: () => { toast.success('Challenge posted!'); navigate('/org/dashboard'); },
    onError: () => toast.error('Failed to post challenge.'),
  });

  return (
    <AppLayout>
      <div className="p-6 lg:p-8 max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-black text-primary dark:text-white flex items-center gap-4">
            <div className="w-12 h-12 gradient-card rounded-xl flex items-center justify-center"><BookOpen size={24} className="text-accent" /></div>
            Post a New Challenge
          </h1>
          <p className="text-lg text-slate-500 dark:text-slate-400 mt-2 font-medium">Create a real-world problem statement for student teams to solve.</p>
        </div>

        <div className="card p-6 space-y-6">
          <div>
            <label className="block text-base font-bold text-slate-700 dark:text-slate-300 mb-2">Challenge Title *</label>
            <input id="problem-title" type="text" className="input-field" placeholder="e.g., AI-Based Waste Segregation System" value={form.title} onChange={e => set('title', e.target.value)} />
          </div>

          <div>
            <label className="block text-base font-bold text-slate-700 dark:text-slate-300 mb-2">Description *</label>
            <textarea className="input-field min-h-[120px] resize-none" placeholder="Describe the problem in detail — context, expected outcome, constraints..."
              value={form.description} onChange={e => set('description', e.target.value)} />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-base font-bold text-slate-700 dark:text-slate-300 mb-2">Domain *</label>
              <select className="input-field" value={form.domain} onChange={e => set('domain', e.target.value)}>
                {domains.map(d => <option key={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-base font-bold text-slate-700 dark:text-slate-300 mb-2">Difficulty *</label>
              <select className="input-field" value={form.difficulty_level} onChange={e => set('difficulty_level', e.target.value)}>
                <option value="easy">Easy</option><option value="medium">Medium</option><option value="hard">Hard</option>
              </select>
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-base font-bold text-slate-700 dark:text-slate-300 mb-2">Min Team Size</label>
              <input type="number" className="input-field" min={1} max={10} value={form.team_size_min} onChange={e => set('team_size_min', Number(e.target.value))} />
            </div>
            <div>
              <label className="block text-base font-bold text-slate-700 dark:text-slate-300 mb-2">Max Team Size</label>
              <input type="number" className="input-field" min={1} max={10} value={form.team_size_max} onChange={e => set('team_size_max', Number(e.target.value))} />
            </div>
            <div>
              <label className="block text-base font-bold text-slate-700 dark:text-slate-300 mb-2">Deadline *</label>
              <input type="date" className="input-field" value={form.deadline} onChange={e => set('deadline', e.target.value)} />
            </div>
          </div>

          <div>
            <label className="block text-base font-bold text-slate-700 dark:text-slate-300 mb-2">Required Skills / Tags</label>
            <div className="flex gap-2 mb-2">
              <input type="text" className="input-field" placeholder="e.g. Python, IoT, ML..." value={tagInput} onChange={e => setTagInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addTag())} />
              <button type="button" onClick={addTag} className="btn-secondary py-3 px-6 flex items-center gap-2 text-base font-bold"><Plus size={18} /> Add</button>
            </div>
            <div className="flex flex-wrap gap-2">
              {form.tags.map(t => (
                <span key={t} className="badge-accent flex items-center gap-2 py-1.5 px-3 text-sm font-bold">
                  {t}
                  <button onClick={() => removeTag(t)} className="hover:text-red-500 transition-colors"><X size={11} /></button>
                </span>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-base font-bold text-slate-700 dark:text-slate-300 mb-2">Reward / Recognition (optional)</label>
            <input type="text" className="input-field" placeholder="e.g. ₹2,00,000 + Incubation Support" value={form.reward_info} onChange={e => set('reward_info', e.target.value)} />
          </div>

          <div className="flex gap-3 pt-2">
            <button onClick={() => navigate('/org/dashboard')} className="btn-secondary flex-1 py-4 text-lg font-bold">Cancel</button>
            <button id="post-challenge-btn" onClick={() => mut.mutate()} disabled={mut.isPending || !form.title || !form.description || !form.deadline}
              className="btn-primary flex-1 flex items-center justify-center gap-3 py-4 text-lg font-bold disabled:opacity-50">
              {mut.isPending ? <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <BookOpen size={20} />}
              Post Challenge
            </button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
