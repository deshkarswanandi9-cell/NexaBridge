import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, Minimize2 } from 'lucide-react';

interface Msg { role: 'user' | 'bot'; content: string; }

const GREET = "Hi! I'm **NexaBot** 🤖 — your NexaBridge assistant. I can help you:\n- 🔍 Find relevant problem statements\n- 🧠 Understand AI matchmaking\n- 📋 Guide profile setup\n- ❓ Answer any platform questions\n\nHow can I help you today?";

const FAQ: Record<string, string> = {
  'matchmaking': "Our AI matchmaking uses **OpenAI embeddings** to represent each student's skills as a vector. It then finds the optimal team combination that maximizes skill coverage and college diversity for each problem statement!",
  'team': "Teams are formed in two ways: **AI Mode** (automatic — AI picks the best students) or **Manual Mode** (apply yourself and get AI assistance). You can switch modes per problem.",
  'apply': "To apply for a challenge, go to **Browse Challenges** → click a problem → hit **Apply Now**. You'll be matched with complementary teammates from other colleges.",
  'profile': "Go to **My Profile** to add skills with proficiency sliders (1–5), upload your resume for AI parsing, connect GitHub, and track your profile completeness score.",
  'leaderboard': "The leaderboard scores you on: problems solved × difficulty + evaluation scores + endorsements received. Filter by domain, state, or college!",
  'resume': "Use the **AI Resume Builder** (sidebar → Resume Builder) to auto-generate a professional resume from your NexaBridge projects, endorsements, and badges in seconds.",
  'interview': "The **AI Interview Prep** module conducts a personalized mock interview based on your projects and skills. It asks 8 questions and gives a detailed score report!",
  'register': "Click **Get Started** on the home page, choose your role (Student/Org/Mentor), fill in your details, and you're in! It takes under 2 minutes.",
};

function getBotReply(msg: string): string {
  const lower = msg.toLowerCase();
  for (const [key, reply] of Object.entries(FAQ)) {
    if (lower.includes(key)) return reply;
  }
  if (lower.includes('help') || lower.includes('hello') || lower.includes('hi')) return GREET;
  if (lower.includes('support') || lower.includes('bug') || lower.includes('issue')) {
    return "I'll create a support ticket for you. 🎫 Please email **support@nexabridge.in** with details, or describe the issue here and I'll escalate it to our team!";
  }
  return "That's a great question! I'm still learning. For detailed help, please visit our **Help Center** or email support@nexabridge.in. Is there anything else I can assist with?";
}

export default function NexaBot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ role: 'bot', content: GREET }]);
  const [input, setInput] = useState('');
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs]);

  const send = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setMsgs(prev => [...prev, { role: 'user', content: userMsg }]);
    setInput('');
    setTimeout(() => {
      setMsgs(prev => [...prev, { role: 'bot', content: getBotReply(userMsg) }]);
    }, 600);
  };

  return (
    <>
      {/* Floating button */}
      <button onClick={() => setOpen(!open)} aria-label="Open NexaBot"
        className="fixed bottom-6 right-6 w-14 h-14 gradient-card rounded-full flex items-center justify-center shadow-glow hover:scale-110 transition-transform z-50">
        {open ? <X size={22} className="text-white" /> : <MessageCircle size={22} className="text-accent" />}
      </button>

      {/* Chat window */}
      {open && (
        <div className="fixed bottom-24 right-6 w-80 sm:w-96 z-50 card flex flex-col overflow-hidden shadow-glass animate-slide-up" style={{ height: '480px' }}>
          {/* Header */}
          <div className="gradient-card px-4 py-3 flex items-center gap-3">
            <div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center">
              <Bot size={16} className="text-accent" />
            </div>
            <div>
              <p className="font-bold text-white text-sm">NexaBot</p>
              <p className="text-xs text-white/60 flex items-center gap-1"><span className="w-1.5 h-1.5 bg-accent rounded-full" />Always online</p>
            </div>
            <button onClick={() => setOpen(false)} className="ml-auto text-white/60 hover:text-white transition-colors"><Minimize2 size={16} /></button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin bg-slate-50 dark:bg-slate-900">
            {msgs.map((m, i) => (
              <div key={i} className={`flex gap-2 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
                {m.role === 'bot' && (
                  <div className="w-6 h-6 gradient-card rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Bot size={12} className="text-accent" />
                  </div>
                )}
                <div className={`max-w-[85%] px-3 py-2 rounded-2xl text-xs leading-relaxed whitespace-pre-wrap ${
                  m.role === 'bot' ? 'bg-white dark:bg-slate-800 text-primary dark:text-white shadow-sm rounded-tl-sm' : 'bg-primary text-white rounded-tr-sm'
                }`}>
                  {m.content}
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          {/* Quick replies */}
          <div className="px-3 pt-2 bg-slate-50 dark:bg-slate-900 flex gap-1.5 overflow-x-auto scrollbar-thin pb-1">
            {['Matchmaking?','Apply to challenge','Resume Builder','Leaderboard'].map(q => (
              <button key={q} onClick={() => { setInput(q); }}
                className="flex-shrink-0 text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full px-2.5 py-1 text-slate-500 hover:text-primary hover:border-primary transition-all whitespace-nowrap">
                {q}
              </button>
            ))}
          </div>

          {/* Input */}
          <div className="p-3 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 flex gap-2">
            <input type="text" value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()}
              placeholder="Ask NexaBot..." className="input-field flex-1 py-2 text-xs" />
            <button onClick={send} className="btn-primary p-2 flex-shrink-0"><Send size={14} /></button>
          </div>
        </div>
      )}
    </>
  );
}
