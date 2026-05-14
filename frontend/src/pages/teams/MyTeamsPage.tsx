import React from 'react';
import AppLayout from '../../components/AppLayout';
import { Link } from 'react-router-dom';
import { Users, MessageCircle, ExternalLink, Clock, CheckCircle, AlertCircle } from 'lucide-react';

const MOCK_TEAMS = [
  { id: 'team1', name: 'Team Alpha Vision', problem: 'AI-Based Waste Segregation', status: 'active', members: 4, role: 'Leader', deadline: '2024-12-31' },
  { id: 'team2', name: 'Team HealthBridge', problem: 'Telemedicine for Rural India', status: 'active', members: 5, role: 'Member', deadline: '2024-11-30' },
];

const statusConfig: Record<string, { icon: any; color: string; label: string }> = {
  active: { icon: CheckCircle, color: 'text-accent', label: 'Active' },
  pending: { icon: Clock, color: 'text-warning', label: 'Pending' },
  closed: { icon: AlertCircle, color: 'text-slate-400', label: 'Closed' },
};

export default function MyTeamsPage() {
  return (
    <AppLayout>
      <div className="p-6 lg:p-8 max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-black text-primary dark:text-white">My Teams</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">All teams you've joined or created.</p>
        </div>

        {MOCK_TEAMS.length === 0 ? (
          <div className="text-center py-20">
            <Users size={48} className="mx-auto text-slate-300 mb-4" />
            <h3 className="font-semibold text-primary dark:text-white mb-2">No teams yet</h3>
            <p className="text-slate-400 text-sm mb-4">Browse challenges and apply to join or form a team.</p>
            <Link to="/explore" className="btn-primary text-sm">Browse Challenges</Link>
          </div>
        ) : (
          <div className="space-y-4">
            {MOCK_TEAMS.map(team => {
              const { icon: StatusIcon, color, label } = statusConfig[team.status] || statusConfig.active;
              return (
                <div key={team.id} className="card p-6 hover:shadow-lg transition-all duration-300">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <h3 className="font-bold text-primary dark:text-white text-lg">{team.name}</h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{team.problem}</p>
                    </div>
                    <div className={`flex items-center gap-1.5 text-sm font-semibold ${color}`}>
                      <StatusIcon size={15} />
                      {label}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 dark:text-slate-400 mb-5">
                    <span className="flex items-center gap-1.5"><Users size={14} />{team.members} members</span>
                    <span className="flex items-center gap-1.5"><Clock size={14} />Due {new Date(team.deadline).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})}</span>
                    <span className="badge-primary">{team.role}</span>
                  </div>

                  <div className="flex gap-3">
                    <Link to={`/workspace/${team.id}`} className="btn-primary text-sm flex items-center gap-2 py-2">
                      <MessageCircle size={14} /> Open Workspace
                    </Link>
                    <Link to={`/workspace/${team.id}`} className="btn-secondary text-sm flex items-center gap-2 py-2">
                      <ExternalLink size={14} /> View Details
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
