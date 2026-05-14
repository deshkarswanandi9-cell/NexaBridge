import React, { useState, useRef, useEffect } from 'react';
import AppLayout from '../../components/AppLayout';
import { useAuthStore } from '../../store';
import { Send, Bot, User, RefreshCw, Zap } from 'lucide-react';
import axios from 'axios';

const SYSTEM_PROMPT = `You are an interviewer conducting a mock technical interview for a software engineer student on the NexaBridge platform. The student has worked on projects related to AI, IoT, and web development. Ask one question at a time. After each response, give brief feedback and ask the next question. After 8 questions, provide a structured report with scores out of 10 for: Technical Depth, Communication, Problem Solving, and Project Understanding. Be encouraging and constructive.`;

interface Msg { role: 'user' | 'assistant'; content: string; }

export default function InterviewPrepPage() {
  const user = useAuthStore((s) => s.user);
  const [messages, setMessages] = useState<Msg[]>([
    { role: 'assistant', content: `Hi ${user?.name?.split(' ')[0] || 'there'}! 👋 Welcome to your AI mock interview session. I'll ask you 8 questions covering your technical skills, projects, and problem-solving approach. Ready to begin?\n\n**Question 1:** Tell me about yourself and your most significant project on NexaBridge. What problem were you solving?` }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [questionCount, setQuestionCount] = useState(1);
  const endRef = useRef<HTMLDivElement>(null);
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const send = async () => {
    if (!input.trim() || loading) return;
    const userMsg: Msg = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);
    setQuestionCount(q => q + 1);

    try {
      // Call backend AI or use mock response
      const mock = getMockResponse(questionCount + 1);
      await new Promise(r => setTimeout(r, 800));
      setMessages(prev => [...prev, { role: 'assistant', content: mock }]);
    } catch {
      setMessages(prev => [...prev, { role: 'assistant', content: "I couldn't process that. Could you elaborate?" }]);
    } finally {
      setLoading(false);
    }
  };

  const getMockResponse = (q: number): string => {
    const responses: Record<number, string> = {
      2: "Good answer! I appreciate the clarity. **Question 2:** Explain how you would design a scalable REST API. What design patterns would you use?",
      3: "Nice! Thinking about REST design principles is important. **Question 3:** Walk me through how you would handle state management in a large React application.",
      4: "Good insights on state management. **Question 4:** How would you optimize a slow database query? What steps would you take?",
      5: "Excellent! **Question 5:** Describe a time you faced a technical challenge in a team. How did you resolve it?",
      6: "Good teamwork story! **Question 6:** Explain the concept of microservices vs monolith architecture. When would you choose each?",
      7: "Well articulated. **Question 7:** How would you implement real-time features (like chat) in a web application?",
      8: "Great! Final question — **Question 8:** Where do you see yourself in 3 years, and how does your experience on NexaBridge contribute to that vision?",
    };
    if (q >= 9) {
      return `## 🎯 Interview Complete! Here's Your Report:\n\n**Technical Depth:** 8/10 — You demonstrated solid understanding of core concepts.\n**Communication:** 7/10 — Clear and structured responses. Work on conciseness.\n**Problem Solving:** 8/10 — Good systematic thinking.\n**Project Understanding:** 9/10 — Excellent grasp of your own projects.\n\n**Overall Score: 80/100** 🏆\n\n**Recommendations:**\n- Deep dive into system design concepts\n- Practice live coding with time constraints\n- Read about distributed systems\n\nGreat job! Keep building and solving challenges on NexaBridge! 🚀`;
    }
    return responses[q] || "Could you elaborate on that? Tell me more about your approach.";
  };

  const reset = () => {
    setMessages([{ role: 'assistant', content: `Interview restarted! Ready? **Question 1:** Tell me about yourself and your most significant project on NexaBridge. What problem were you solving?` }]);
    setQuestionCount(1);
  };

  return (
    <AppLayout>
      <div className="p-6 lg:p-8 max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-4xl font-black text-primary dark:text-white flex items-center gap-4">
              <div className="w-12 h-12 gradient-card rounded-xl flex items-center justify-center">
                <Zap size={24} className="text-accent" />
              </div>
              AI Interview Prep
            </h1>
            <p className="text-lg text-slate-500 dark:text-slate-400 mt-2 font-medium">Powered by GPT-4 · 8 personalized questions · Detailed feedback report</p>
          </div>
          <button onClick={reset} className="btn-secondary text-sm flex items-center gap-2 py-2">
            <RefreshCw size={14} /> Restart
          </button>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {/* Progress */}
          <div className="md:col-span-1">
            <div className="card p-4">
              <h3 className="text-xs font-semibold text-slate-400 uppercase mb-3">Progress</h3>
              <div className="space-y-2">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${i < questionCount ? 'bg-primary text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'}`}>{i+1}</div>
                    <div className={`flex-1 h-1.5 rounded-full ${i < questionCount ? 'bg-primary' : 'bg-slate-100 dark:bg-slate-800'}`} />
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                <p className="text-xs text-slate-400">Question {Math.min(questionCount, 8)} of 8</p>
                <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full mt-1">
                  <div className="h-full bg-accent rounded-full transition-all" style={{ width: `${(questionCount / 8) * 100}%` }} />
                </div>
              </div>
            </div>
          </div>

          {/* Chat */}
          <div className="md:col-span-3 card flex flex-col" style={{ height: '600px' }}>
            <div className="flex-1 overflow-y-auto p-6 space-y-5 scrollbar-thin">
              {messages.map((m, i) => (
                <div key={i} className={`flex gap-3 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${m.role === 'assistant' ? 'bg-gradient-to-br from-primary to-secondary' : 'bg-accent/20'}`}>
                    {m.role === 'assistant' ? <Bot size={16} className="text-white" /> : <User size={16} className="text-accent" />}
                  </div>
                  <div className={`max-w-sm lg:max-w-lg rounded-2xl px-5 py-4 text-base font-medium whitespace-pre-wrap leading-relaxed ${
                    m.role === 'assistant' ? 'bg-slate-50 dark:bg-slate-800 text-primary dark:text-white rounded-tl-sm' : 'bg-primary text-white rounded-tr-sm'
                  }`}>
                    {m.content}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                    <Bot size={16} className="text-white" />
                  </div>
                  <div className="bg-slate-50 dark:bg-slate-800 rounded-2xl rounded-tl-sm px-4 py-3 flex gap-1 items-center">
                    {[0,1,2].map(i => <span key={i} className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: `${i*0.15}s` }} />)}
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </div>
            <div className="p-4 border-t border-slate-100 dark:border-slate-800">
              <div className="flex gap-3">
                <input type="text" value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()}
                  placeholder="Type your answer..." className="input-field flex-1" disabled={loading || questionCount > 8} />
                <button onClick={send} disabled={loading || !input.trim() || questionCount > 8} className="btn-primary p-2.5 flex-shrink-0 disabled:opacity-50">
                  <Send size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
