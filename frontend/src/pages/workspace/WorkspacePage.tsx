import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { io, Socket } from 'socket.io-client';
import { Send, Plus, GripVertical, CheckCircle, Clock, AlertCircle, Users, Video, File } from 'lucide-react';
import AppLayout from '../../components/AppLayout';
import { teamsApi } from '../../services/api';
import { useAuthStore } from '../../store';
import toast from 'react-hot-toast';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';
const TASK_COLS = ['todo','inprogress','done'] as const;
type TaskStatus = typeof TASK_COLS[number];

const colConfig: Record<TaskStatus, { label: string; icon: any; color: string }> = {
  todo:       { label: 'To Do',      icon: AlertCircle,  color: 'border-t-slate-400' },
  inprogress: { label: 'In Progress',icon: Clock,        color: 'border-t-secondary' },
  done:       { label: 'Done',       icon: CheckCircle,  color: 'border-t-accent' },
};

export default function WorkspacePage() {
  const { teamId } = useParams<{ teamId: string }>();
  const user = useAuthStore((s) => s.user);
  const qc = useQueryClient();
  const socketRef = useRef<Socket | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<any[]>([]);
  const [tab, setTab] = useState<'chat' | 'tasks' | 'files'>('chat');
  const [newTask, setNewTask] = useState({ title: '', priority: 'medium', status: 'todo' });
  const [showTaskForm, setShowTaskForm] = useState(false);

  const { data: teamData } = useQuery({ queryKey: ['team', teamId], queryFn: () => teamsApi.getTeam(teamId!) });
  const { data: projData } = useQuery({ queryKey: ['project', teamId], queryFn: () => teamsApi.getProject(teamId!) });
  const { data: msgData } = useQuery({ queryKey: ['messages', teamId], queryFn: () => teamsApi.getMessages(teamId!) });
  const { data: taskData } = useQuery({
    queryKey: ['tasks', projData?.data?.id], queryFn: () => teamsApi.getTasks(projData!.data.id), enabled: !!projData?.data?.id
  });

  const createTaskMut = useMutation({
    mutationFn: (data: any) => teamsApi.createTask({ ...data, project_id: projData?.data?.id }),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['tasks'] }); setShowTaskForm(false); setNewTask({ title:'', priority:'medium', status:'todo' }); }
  });
  const updateTaskMut = useMutation({
    mutationFn: ({ id, status }: any) => teamsApi.updateTask(id, { status }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['tasks'] }),
  });

  useEffect(() => {
    if (msgData?.data) setMessages(msgData.data);
  }, [msgData]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    const socket = io(SOCKET_URL);
    socketRef.current = socket;
    socket.emit('join_team', teamId);
    socket.on('message_received', (msg: any) => setMessages(prev => [...prev, msg]));
    return () => { socket.disconnect(); };
  }, [teamId]);

  const sendMessage = () => {
    if (!message.trim() || !socketRef.current) return;
    socketRef.current.emit('send_message', { teamId, senderId: user?.id, content: message });
    setMessage('');
  };

  const team = teamData?.data;
  const tasks: any[] = taskData?.data || [];

  return (
    <AppLayout>
      <div className="flex h-full">
        {/* Main */}
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-white dark:bg-slate-900">
            <div>
              <h1 className="font-bold text-primary dark:text-white">{team?.name || 'Team Workspace'}</h1>
              <p className="text-xs text-slate-400">{team?.problem?.title}</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {team?.members?.slice(0,4).map((m: any) => (
                  <div key={m.id} className="w-7 h-7 rounded-full bg-primary text-white text-xs flex items-center justify-center border-2 border-white dark:border-slate-900">
                    {m.user?.name?.[0]}
                  </div>
                ))}
                {team?.members?.length > 4 && <div className="w-7 h-7 rounded-full bg-slate-200 text-slate-600 text-xs flex items-center justify-center border-2 border-white">+{team.members.length-4}</div>}
              </div>
              <a href="https://meet.jit.si/nexabridge-team" target="_blank" rel="noreferrer"
                className="btn-secondary text-xs flex items-center gap-1 py-1.5 px-3">
                <Video size={13} /> Video Call
              </a>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 px-6">
            {(['chat','tasks','files'] as const).map(t => (
              <button key={t} onClick={() => setTab(t)}
                className={`px-4 py-3 text-sm font-medium capitalize border-b-2 transition-all ${tab === t ? 'border-primary text-primary dark:text-white' : 'border-transparent text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'}`}>
                {t}
              </button>
            ))}
          </div>

          {/* Chat Tab */}
          {tab === 'chat' && (
            <div className="flex-1 flex flex-col overflow-hidden">
              <div className="flex-1 overflow-y-auto p-6 space-y-4 scrollbar-thin">
                {messages.length === 0 && (
                  <div className="text-center py-10 text-slate-400 text-sm">No messages yet. Say hello! 👋</div>
                )}
                {messages.map((m: any, i: number) => {
                  const isMe = m.sender_id === user?.id;
                  return (
                    <div key={m.id || i} className={`flex gap-3 ${isMe ? 'flex-row-reverse' : ''}`}>
                      <div className="w-8 h-8 rounded-full bg-primary text-white text-xs flex items-center justify-center flex-shrink-0">
                        {(m.sender?.name || 'U')[0]}
                      </div>
                      <div className={`max-w-xs lg:max-w-md ${isMe ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
                        {!isMe && <span className="text-xs text-slate-400">{m.sender?.name}</span>}
                        <div className={`px-4 py-2.5 rounded-2xl text-sm ${isMe ? 'bg-primary text-white rounded-tr-sm' : 'bg-white dark:bg-slate-800 text-primary dark:text-white shadow-sm rounded-tl-sm border border-slate-100 dark:border-slate-700'}`}>
                          {m.content}
                        </div>
                        <span className="text-xs text-slate-300 dark:text-slate-600">{new Date(m.created_at).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})}</span>
                      </div>
                    </div>
                  );
                })}
                <div ref={chatEndRef} />
              </div>
              <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900">
                <div className="flex items-center gap-3">
                  <input type="text" value={message} onChange={e => setMessage(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendMessage()}
                    placeholder="Type a message... (Enter to send)"
                    className="input-field flex-1" />
                  <button onClick={sendMessage} className="btn-primary p-2.5 flex-shrink-0"><Send size={16} /></button>
                </div>
              </div>
            </div>
          )}

          {/* Tasks Tab (Kanban) */}
          {tab === 'tasks' && (
            <div className="flex-1 overflow-auto p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold text-primary dark:text-white">Kanban Board</h2>
                <button onClick={() => setShowTaskForm(!showTaskForm)} className="btn-accent text-xs flex items-center gap-1 py-2 px-3">
                  <Plus size={14} /> New Task
                </button>
              </div>
              {showTaskForm && (
                <div className="card p-4 mb-4 grid sm:grid-cols-3 gap-3">
                  <input className="input-field col-span-2" placeholder="Task title..." value={newTask.title} onChange={e => setNewTask(n => ({...n,title:e.target.value}))} />
                  <select className="input-field" value={newTask.priority} onChange={e => setNewTask(n => ({...n,priority:e.target.value}))}>
                    <option value="low">Low Priority</option><option value="medium">Medium</option><option value="high">High</option>
                  </select>
                  <div className="flex gap-2 col-span-3">
                    <button onClick={() => createTaskMut.mutate(newTask)} className="btn-primary text-xs py-2">Create</button>
                    <button onClick={() => setShowTaskForm(false)} className="btn-secondary text-xs py-2">Cancel</button>
                  </div>
                </div>
              )}
              <div className="grid md:grid-cols-3 gap-4">
                {TASK_COLS.map(col => {
                  const colTasks = tasks.filter(t => t.status === col);
                  const { label, icon: Icon, color } = colConfig[col];
                  return (
                    <div key={col} className={`bg-slate-50 dark:bg-slate-800/50 rounded-xl border-t-4 ${color} p-4`}>
                      <div className="flex items-center gap-2 mb-4">
                        <Icon size={16} className="text-slate-400" />
                        <span className="font-semibold text-sm text-slate-600 dark:text-slate-300">{label}</span>
                        <span className="ml-auto bg-slate-200 dark:bg-slate-700 text-slate-500 text-xs rounded-full px-2 py-0.5">{colTasks.length}</span>
                      </div>
                      <div className="space-y-2">
                        {colTasks.map((t: any) => (
                          <div key={t.id} className="card p-3 group cursor-grab active:cursor-grabbing">
                            <div className="flex items-start gap-2">
                              <GripVertical size={14} className="text-slate-300 mt-0.5 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-primary dark:text-white">{t.title}</p>
                                {t.due_date && <p className="text-xs text-slate-400 mt-1 flex items-center gap-1"><Clock size={10} />{new Date(t.due_date).toLocaleDateString()}</p>}
                              </div>
                            </div>
                            <div className="flex gap-1 mt-2">
                              {TASK_COLS.filter(s => s !== col).map(s => (
                                <button key={s} onClick={() => updateTaskMut.mutate({ id: t.id, status: s })}
                                  className="text-xs text-slate-400 hover:text-primary transition-colors">→{s}</button>
                              ))}
                            </div>
                          </div>
                        ))}
                        {colTasks.length === 0 && <div className="text-center py-4 text-xs text-slate-300 dark:text-slate-600">No tasks yet</div>}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Files Tab */}
          {tab === 'files' && (
            <div className="flex-1 flex items-center justify-center p-6">
              <div className="text-center">
                <File size={48} className="mx-auto text-slate-300 dark:text-slate-600 mb-4" />
                <h3 className="font-semibold text-primary dark:text-white mb-2">Shared Files</h3>
                <p className="text-sm text-slate-400">File sharing via Cloudinary coming soon. Use GitHub for code.</p>
                <a href="https://github.com" target="_blank" rel="noreferrer" className="btn-secondary mt-4 inline-flex items-center gap-2 text-sm">
                  Open GitHub Repo
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Team Members Sidebar */}
        <aside className="hidden xl:flex w-64 border-l border-slate-100 dark:border-slate-800 flex-col bg-white dark:bg-slate-900">
          <div className="p-4 border-b border-slate-100 dark:border-slate-800">
            <h3 className="font-semibold text-sm text-primary dark:text-white flex items-center gap-2"><Users size={15} /> Team Members</h3>
          </div>
          <div className="p-4 space-y-3 overflow-y-auto scrollbar-thin">
            {team?.members?.map((m: any) => (
              <div key={m.id} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary text-white text-xs flex items-center justify-center">{m.user?.name?.[0]}</div>
                <div>
                  <p className="text-xs font-semibold text-primary dark:text-white">{m.user?.name}</p>
                  <p className="text-xs text-slate-400 capitalize">{m.role}</p>
                </div>
                <div className="ml-auto w-2 h-2 rounded-full bg-accent" title="Online" />
              </div>
            ))}
          </div>
        </aside>
      </div>
    </AppLayout>
  );
}
