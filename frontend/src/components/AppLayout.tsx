import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Search, Users, Bell, User, LogOut,
  Zap, Moon, Sun, Trophy, BookOpen, MessageSquare, Code2, ChevronRight, Shield
} from 'lucide-react';
import { useAuthStore, useThemeStore } from '../store';

const studentLinks = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', color: 'text-sky-400', bg: 'bg-sky-500/15' },
  { to: '/explore', icon: Search, label: 'Explore', color: 'text-violet-400', bg: 'bg-violet-500/15' },
  { to: '/hackathons', icon: Trophy, label: 'Hackathons', color: 'text-emerald-400', bg: 'bg-emerald-500/15' },
  { to: '/my-teams', icon: Users, label: 'My Teams', color: 'text-emerald-400', bg: 'bg-emerald-500/15' },
  { to: '/leaderboard', icon: Trophy, label: 'Leaderboard', color: 'text-amber-400', bg: 'bg-amber-500/15' },
  { to: '/interview-prep', icon: MessageSquare, label: 'Interview Prep', color: 'text-pink-400', bg: 'bg-pink-500/15' },
  { to: '/resume-builder', icon: Code2, label: 'Resume Builder', color: 'text-cyan-400', bg: 'bg-cyan-500/15' },
];

const orgLinks = [
  { to: '/org/dashboard', icon: LayoutDashboard, label: 'Dashboard', color: 'text-sky-400', bg: 'bg-sky-500/15' },
  { to: '/org/problems/new', icon: BookOpen, label: 'Post Challenge', color: 'text-emerald-400', bg: 'bg-emerald-500/15' },
  { to: '/org/analytics', icon: Trophy, label: 'Analytics', color: 'text-amber-400', bg: 'bg-amber-500/15' },
];

const adminLinks = [
  { to: '/admin', icon: Shield, label: 'Admin Panel', color: 'text-red-400', bg: 'bg-red-500/15' },
  { to: '/dashboard', icon: LayoutDashboard, label: 'Stats Overview', color: 'text-sky-400', bg: 'bg-sky-500/15' },
];

interface Props { children: React.ReactNode; }

export default function AppLayout({ children }: Props) {
  const { user, logout } = useAuthStore();
  const { isDark, toggleDark } = useThemeStore();
  const location = useLocation();
  const navigate = useNavigate();
  const links = user?.role === 'admin' ? adminLinks : user?.role === 'org' ? orgLinks : studentLinks;

  const handleLogout = () => { logout(); navigate('/'); };

  const isActive = (to: string) =>
    location.pathname === to || location.pathname.startsWith(to + '/');

  return (
    <div className="flex h-screen overflow-hidden bg-slate-100 dark:bg-slate-950">
      {/* Sidebar */}
      <aside className="w-80 flex-shrink-0 hidden md:flex flex-col bg-slate-900 dark:bg-slate-950 border-r border-slate-700/60 dark:border-slate-800/80 shadow-2xl relative">
        {/* Subtle background glow */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-none">
          <div className="absolute -top-20 -left-10 w-52 h-52 bg-emerald-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-10 -right-10 w-40 h-40 bg-sky-500/10 rounded-full blur-3xl" />
        </div>

        {/* Logo */}
        <div className="relative px-6 py-6 border-b border-slate-700/60 dark:border-slate-800/80">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-sky-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/30 group-hover:scale-105 transition-transform duration-200">
              <Zap size={18} className="text-white" />
            </div>
            <div>
              <span className="font-black text-white text-2xl tracking-tight">NexaBridge</span>
              <p className="text-sm text-slate-400 font-bold -mt-0.5 capitalize tracking-wide">{user?.role ?? 'Platform'}</p>
            </div>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="relative flex-1 px-3 py-5 space-y-1 overflow-y-auto">
          <p className="text-sm font-black text-slate-400 uppercase tracking-widest px-3 pb-3 mt-4">Main Menu</p>
          {links.map(({ to, icon: Icon, label, color, bg }) => {
            const active = isActive(to);
            return (
              <Link
                key={to}
                to={to}
                className={`group flex items-center gap-3.5 px-3 py-3 rounded-xl font-semibold text-base transition-all duration-200 ${
                  active
                    ? 'bg-gradient-to-r from-emerald-500/20 to-sky-500/10 text-white border border-emerald-500/30 shadow-md'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white border border-transparent'
                }`}
              >
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-200 ${active ? bg + ' ' + color : 'bg-slate-800 text-slate-400 group-hover:' + bg + ' group-hover:' + color}`}>
                  <Icon size={18} />
                </div>
                <span className="flex-1 text-lg font-bold !text-slate-100">{label}</span>
                {active && (
                  <ChevronRight size={14} className="text-emerald-400 opacity-80" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom actions */}
        <div className="relative px-3 pb-4 border-t border-slate-700/60 dark:border-slate-800/80 pt-3 space-y-1">
          <p className="text-sm font-black text-slate-400 uppercase tracking-widest px-3 pb-2">Account Settings</p>
          <button
            onClick={toggleDark}
            className="group flex w-full items-center gap-3.5 px-3 py-3 rounded-xl font-semibold text-base text-slate-300 hover:bg-slate-800 hover:text-white transition-all duration-200 border border-transparent"
          >
            <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-slate-800 text-slate-400 group-hover:bg-amber-500/15 group-hover:text-amber-400 transition-all duration-200">
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </div>
            <span className="!text-slate-100 font-bold text-lg">{isDark ? 'Light Mode' : 'Dark Mode'}</span>
          </button>

          <Link
            to={`/profile/${user?.id}`}
            className="group flex items-center gap-3.5 px-3 py-3 rounded-xl font-semibold text-base text-slate-300 hover:bg-slate-800 hover:text-white transition-all duration-200 border border-transparent"
          >
            <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-slate-800 text-slate-400 group-hover:bg-violet-500/15 group-hover:text-violet-400 transition-all duration-200">
              <User size={20} />
            </div>
            <span className="!text-slate-100 font-bold text-lg">My Profile</span>
          </Link>

          <button
            onClick={handleLogout}
            className="group flex w-full items-center gap-3.5 px-3 py-3 rounded-xl font-semibold text-base text-slate-300 hover:bg-red-500/10 hover:text-red-300 transition-all duration-200 border border-transparent"
          >
            <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-slate-800 text-slate-400 group-hover:bg-red-500/15 group-hover:text-red-400 transition-all duration-200">
              <LogOut size={20} />
            </div>
            <span className="!text-slate-100 font-bold text-lg">Sign Out</span>
          </button>
        </div>

        {/* User card at bottom */}
        <div className="relative px-4 py-4 border-t border-slate-700/60 dark:border-slate-800/80">
          <div className="flex items-center gap-3 px-2 py-2.5 rounded-xl bg-slate-800/60">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-sky-500 flex items-center justify-center shadow-md flex-shrink-0">
              <span className="text-sm font-black text-white">{user?.name?.[0]?.toUpperCase()}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-white truncate">{user?.name}</p>
              <p className="text-sm text-slate-400 capitalize font-medium">{user?.role}</p>
            </div>
            <div className="w-2 h-2 rounded-full bg-emerald-400 flex-shrink-0 shadow-sm shadow-emerald-400/60" />
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile top bar */}
        <div className="md:hidden flex items-center justify-between px-4 py-3 bg-slate-900 border-b border-slate-700">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-emerald-400 to-sky-500 rounded-lg flex items-center justify-center">
              <Zap size={14} className="text-white" />
            </div>
            <span className="font-black text-white text-lg">NexaBridge</span>
          </div>
          <div className="flex items-center gap-2">
            <Bell size={18} className="text-slate-300" />
            <div className="w-8 h-8 bg-gradient-to-br from-emerald-400 to-sky-500 rounded-full flex items-center justify-center">
              <span className="text-xs font-black text-white">{user?.name?.[0]}</span>
            </div>
          </div>
        </div>

        {/* Page content */}
        <div className="flex-1 overflow-y-auto bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
          {children}
        </div>
      </main>
    </div>
  );
}
