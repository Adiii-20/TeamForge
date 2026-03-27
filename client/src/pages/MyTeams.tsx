import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

interface Team {
  _id: string;
  name: string;
  createdBy: { name: string };
  members: { _id: string, name: string, email: string, skills: string[] }[];
  createdAt: string;
}

export default function MyTeams() {
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [newTeamName, setNewTeamName] = useState('');
  const [creating, setCreating] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const fetchTeams = async () => {
    const token = localStorage.getItem('token');
    try {
      const response = await fetch('http://127.0.0.1:5000/api/team/my', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!response.ok) throw new Error('Failed to fetch teams');
      const data = await response.json();
      setTeams(data);
    } catch (err: any) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeams();
  }, []);

  const handleCreateTeam = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTeamName.trim()) return;

    setCreating(true);
    const token = localStorage.getItem('token');
    try {
      const response = await fetch('http://127.0.0.1:5000/api/team/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ name: newTeamName }),
      });

      if (!response.ok) throw new Error('Failed to create team');
      
      const newTeam = await response.json();
      setTeams(prev => [newTeam, ...prev]);
      setNewTeamName('');
      setShowModal(false);
      setMessage({ type: 'success', text: 'Team created successfully!' });
      
      // Re-fetch to get populated members
      fetchTeams();
      
      setTimeout(() => setMessage(null), 3000);
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message });
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex font-sans selection:bg-[#8683c3]/20">
      
      {/* Sidebar - Consistent with Dashboard */}
      <aside className="w-80 border-r border-slate-200 bg-white h-screen sticky top-0 flex flex-col p-8 z-30 shadow-sm hidden lg:flex">
         <div className="mb-12 flex items-center gap-3">
            <div className="w-8 h-8 bg-[#8683c3] rounded-lg shadow-sm"></div>
            <span className="text-lg font-bold tracking-tight text-slate-900">TeamForge</span>
         </div>

         <nav className="flex-1 space-y-2 relative">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4 pl-2">Platform</div>
            
            <Link to="/dashboard" className="flex items-center gap-3 text-slate-500 hover:text-[#8683c3] px-4 py-3 rounded-xl hover:bg-[#8683c3]/5 transition-all font-bold text-sm">
               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>
               Dashboard
            </Link>

            <Link to="/explore" className="flex items-center gap-3 text-slate-500 hover:text-[#8683c3] px-4 py-3 rounded-xl hover:bg-[#8683c3]/5 transition-all font-bold text-sm">
               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
               Explore Users
            </Link>

            <div className="flex items-center gap-3 text-[#8683c3] bg-[#8683c3]/5 px-4 py-3 rounded-xl font-bold text-sm border border-[#8683c3]/10">
               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
               My Teams
            </div>

            <Link to="/invites" className="flex items-center gap-3 text-slate-500 hover:text-[#8683c3] px-4 py-3 rounded-xl hover:bg-[#8683c3]/5 transition-all font-bold text-sm">
               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>
               My Invites
            </Link>

            <Link to="/profile" className="flex items-center gap-3 text-slate-500 hover:text-[#8683c3] px-4 py-3 rounded-xl hover:bg-[#8683c3]/5 transition-all font-bold text-sm">
               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
               My Profile
            </Link>
         </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 h-screen overflow-y-auto relative z-10 scrollbar-hide flex flex-col">
         
         <header className="h-20 px-12 border-b border-slate-200 flex items-center justify-between sticky top-0 bg-white/80 backdrop-blur-md z-30">
            <h1 className="text-lg font-bold text-slate-800">My Workspace</h1>
            <button 
              onClick={() => setShowModal(true)}
              className="px-8 py-2 rounded-full bg-[#8683c3] text-white text-xs font-bold transition-all hover:bg-[#7774b3] shadow-sm shadow-[#8683c3]/20"
            >
              + Create Team
            </button>
         </header>

         <div className="max-w-7xl mx-auto w-full px-12 py-12 space-y-12">
            
            {message && (
                <div className={`p-5 rounded-2xl border animate-in fade-in slide-in-from-top-4 duration-500 ${
                  message.type === 'success' ? 'bg-green-50 border-green-100 text-green-600' : 'bg-red-50 border-red-100 text-red-600'
                }`}>
                  <div className="text-sm font-bold flex items-center gap-3">
                    <span className={`w-2 h-2 rounded-full ${message.type === 'success' ? 'bg-green-400' : 'bg-red-400'}`}></span>
                    {message.text}
                  </div>
                </div>
            )}

            {loading ? (
               <div className="flex flex-col items-center justify-center py-32 opacity-50">
                  <div className="w-10 h-10 border-4 border-[#8683c3] border-t-transparent rounded-full animate-spin mb-4"></div>
                  <p className="text-slate-400 font-bold text-xs tracking-widest uppercase">Fetching Teams...</p>
               </div>
            ) : teams.length === 0 ? (
               <div className="bg-white border border-slate-200 rounded-[3rem] p-20 text-center space-y-4 shadow-sm">
                  <div className="text-4xl text-[#8683c3]">🏗️</div>
                  <h3 className="text-xl font-bold text-slate-800">No teams found</h3>
                  <p className="text-slate-500">You haven't joined or created any teams yet. Start by creating one!</p>
                  <button onClick={() => setShowModal(true)} className="inline-block px-10 py-4 rounded-full bg-[#8683c3] text-white text-sm font-bold shadow-lg shadow-[#8683c3]/20 hover:scale-105 transition-all mt-6">Create Your First Team</button>
               </div>
            ) : (
               <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  {teams.map(team => (
                     <div key={team._id} className="bg-white border border-slate-200 rounded-[3rem] p-10 flex flex-col shadow-sm group hover:shadow-md transition-all">
                        <div className="flex justify-between items-start mb-8">
                           <div>
                              <div className="text-[10px] font-bold text-[#8683c3] uppercase tracking-widest mb-1">Active Team</div>
                              <h3 className="text-2xl font-bold text-slate-900">{team.name}</h3>
                              <p className="text-slate-500 text-sm mt-1 font-medium">Lead: <span className="font-bold">{team.createdBy.name}</span></p>
                           </div>
                           <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-[#8683c3] font-bold text-lg">
                              {team.members.length}
                           </div>
                        </div>

                        <div className="space-y-4">
                           <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-2 mb-4">Team Members</h4>
                           {team.members.map(member => (
                              <div key={member._id} className="flex items-center justify-between p-4 bg-slate-50 border border-slate-100 rounded-2xl">
                                 <div className="flex items-center gap-4">
                                    <div className="w-8 h-8 rounded-lg bg-white border border-slate-100 flex items-center justify-center font-bold text-xs text-slate-400">
                                       {member.name.charAt(0)}
                                    </div>
                                    <div>
                                       <div className="text-sm font-bold text-slate-800">{member.name}</div>
                                       <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{member.email}</div>
                                    </div>
                                 </div>
                                 <div className="flex gap-1">
                                    {member.skills.slice(0, 2).map((s, idx) => (
                                       <span key={idx} className="bg-white px-2 py-0.5 rounded-md text-[8px] font-bold text-[#8683c3] border border-[#8683c3]/10 uppercase tracking-widest">{s}</span>
                                    ))}
                                 </div>
                              </div>
                           ))}
                        </div>

                        <button className="mt-8 w-full py-4 rounded-2xl border border-slate-100 text-[#8683c3] font-bold text-xs uppercase tracking-widest hover:bg-[#8683c3] hover:text-white transition-all shadow-sm">
                           Manage Workspace
                        </button>
                     </div>
                  ))}
               </div>
            )}
         </div>
      </main>

      {/* Create Team Modal */}
      {showModal && (
         <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-6 animate-in fade-in duration-300">
            <div className="bg-white rounded-[3rem] p-12 max-w-lg w-full shadow-2xl animate-in zoom-in-95 duration-300">
               <h3 className="text-2xl font-bold text-slate-900 mb-2">Build a New Team</h3>
               <p className="text-slate-500 mb-8 font-medium">Ready to start a new project? Give your team a name to begin.</p>
               
               <form onSubmit={handleCreateTeam} className="space-y-8">
                  <div className="space-y-2">
                     <label className="text-[10px] font-bold uppercase tracking-widest text-[#8683c3] pl-2">Team Name</label>
                     <input 
                       type="text" 
                       value={newTeamName}
                       onChange={(e) => setNewTeamName(e.target.value)}
                       placeholder="e.g. Project Quantum / Core Devs"
                       className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none focus:border-[#8683c3]/40 text-slate-800 font-bold placeholder-slate-300 shadow-sm"
                     />
                  </div>

                  <div className="flex gap-3">
                     <button 
                       type="button"
                       onClick={() => setShowModal(false)}
                       className="flex-1 py-4 border border-slate-100 rounded-2xl text-slate-500 font-bold text-sm tracking-tight hover:bg-slate-50 transition-all"
                     >
                        Cancel
                     </button>
                     <button 
                       type="submit"
                       disabled={creating || !newTeamName.trim()}
                       className="flex-1 py-4 bg-[#8683c3] text-white rounded-2xl font-bold text-sm tracking-tight shadow-xl shadow-[#8683c3]/20 hover:scale-105 transition-all disabled:opacity-50 disabled:scale-100"
                     >
                        {creating ? 'Building...' : 'Create Team'}
                     </button>
                  </div>
               </form>
            </div>
         </div>
      )}

    </div>
  );
}
