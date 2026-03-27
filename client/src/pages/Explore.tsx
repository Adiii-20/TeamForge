import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

interface User {
  _id: string;
  name: string;
  email: string;
  skills: string[];
  experienceLevel: string;
  achievements: string[];
  github: string;
  rating: number;
  availability: string;
}

interface Team {
  _id: string;
  name: string;
}

export default function Explore() {
  const [users, setUsers] = useState<User[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  
  // Invite System State
  const [myTeams, setMyTeams] = useState<Team[]>([]);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [selectedTeamId, setSelectedTeamId] = useState('');
  const [inviting, setInviting] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const [filters, setFilters] = useState({
    experience: '',
    availability: '',
    minRating: 0
  });

  useEffect(() => {
    const fetchUsers = async () => {
      const token = localStorage.getItem('token');
      try {
        const response = await fetch('http://127.0.0.1:5000/api/user/all', {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (!response.ok) throw new Error('Failed to fetch users');
        const data = await response.json();
        setUsers(data);
        setFilteredUsers(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    const fetchMyTeams = async () => {
      const token = localStorage.getItem('token');
      try {
        const response = await fetch('http://127.0.0.1:5000/api/team/my', {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (response.ok) {
          const data = await response.json();
          setMyTeams(data);
        }
      } catch (err) {
        console.error(err);
      }
    };

    fetchUsers();
    fetchMyTeams();
  }, []);

  useEffect(() => {
    let result = users;
    if (search) {
      const term = search.toLowerCase();
      result = result.filter(u => 
        u.name.toLowerCase().includes(term) || 
        u.skills.some(s => s.toLowerCase().includes(term))
      );
    }
    if (filters.experience) result = result.filter(u => u.experienceLevel === filters.experience);
    if (filters.availability) result = result.filter(u => u.availability === filters.availability);
    if (filters.minRating > 0) result = result.filter(u => u.rating >= filters.minRating);
    setFilteredUsers(result);
  }, [search, filters, users]);

  const handleInviteClick = (user: User) => {
    setSelectedUser(user);
    setShowInviteModal(true);
  };

  const sendInvite = async () => {
    if (!selectedTeamId || !selectedUser) return;
    setInviting(true);
    const token = localStorage.getItem('token');
    try {
      const response = await fetch('http://127.0.0.1:5000/api/invite', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ toUser: selectedUser._id, teamId: selectedTeamId }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Failed to send invite');
      
      setMessage({ type: 'success', text: 'Invite sent successfully!' });
      setShowInviteModal(false);
      setTimeout(() => setMessage(null), 3000);
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message });
    } finally {
      setInviting(false);
    }
  };

  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: name === 'minRating' ? Number(value) : value }));
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex font-sans selection:bg-[#8683c3]/20">
      
      {/* Sidebar - Same as Dashboard */}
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

            <div className="flex items-center gap-3 text-[#8683c3] bg-[#8683c3]/5 px-4 py-3 rounded-xl font-bold text-sm border border-[#8683c3]/10">
               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
               Explore Users
            </div>

            <Link to="/teams" className="flex items-center gap-3 text-slate-500 hover:text-[#8683c3] px-4 py-3 rounded-xl hover:bg-[#8683c3]/5 transition-all font-bold text-sm">
               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
               My Teams
            </Link>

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
         
         {/* Top Header */}
         <header className="bg-white border-b border-slate-200 sticky top-0 z-40 px-12 py-6">
            <div className="max-w-7xl mx-auto flex flex-col gap-6">
               <div className="flex items-center justify-between">
                  <h1 className="text-2xl font-bold text-slate-900">Explore Potential Teammates</h1>
                  <p className="text-slate-500 text-sm font-medium">{filteredUsers.length} Users Found</p>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="md:col-span-2 relative group">
                     <svg className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 transition-colors group-focus-within:text-[#8683c3]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
                     <input type="text" placeholder="Search by name or skills..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full bg-slate-50 border border-slate-100 focus:border-[#8683c3]/30 rounded-2xl pl-12 pr-6 py-3 text-sm font-medium outline-none transition-all" />
                  </div>
                  <select name="experience" value={filters.experience} onChange={handleFilterChange} className="bg-slate-50 border border-slate-100 rounded-2xl px-4 py-3 text-xs font-bold text-slate-600 outline-none cursor-pointer"><option value="">All Experience</option><option value="beginner">Beginner</option><option value="intermediate">Intermediate</option><option value="advanced">Advanced</option></select>
                  <select name="availability" value={filters.availability} onChange={handleFilterChange} className="bg-slate-50 border border-slate-100 rounded-2xl px-4 py-3 text-xs font-bold text-slate-600 outline-none cursor-pointer"><option value="">All Availability</option><option value="full-time">Full-time</option><option value="part-time">Part-time</option><option value="weekends">Weekends only</option></select>
               </div>
            </div>
         </header>

         {/* Grid Area */}
         <div className="flex-1 p-12 overflow-y-auto scrollbar-hide">
            <div className="max-w-7xl mx-auto">
               
               {message && (
                  <div className={`p-4 mb-8 rounded-2xl border animate-in fade-in ${message.type === 'success' ? 'bg-green-50 border-green-100 text-green-600' : 'bg-red-50 border-red-100 text-red-600'}`}>
                    <div className="text-xs font-bold">{message.text}</div>
                  </div>
               )}

               {loading ? (
                  <div className="flex flex-col items-center justify-center py-32 opacity-50"><div className="w-10 h-10 border-4 border-[#8683c3] border-t-transparent rounded-full animate-spin mb-4"></div><p className="text-slate-400 font-bold text-xs tracking-widest uppercase">Fetching Talent...</p></div>
               ) : filteredUsers.length === 0 ? (
                  <div className="text-center py-32 space-y-4"><div className="text-4xl">🔍</div><h3 className="text-xl font-bold text-slate-800">No users found</h3></div>
               ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                     {filteredUsers.map(user => (
                        <div key={user._id} className="bg-white border border-slate-200 rounded-[2.5rem] p-8 hover:shadow-xl transition-all group flex flex-col">
                           <div className="flex items-start justify-between mb-6">
                              <div className="flex items-center gap-4">
                                 <div className="w-14 h-14 rounded-2xl border border-slate-100 bg-slate-50 flex items-center justify-center font-bold text-xl text-[#8683c3]">{user.name.charAt(0)}</div>
                                 <div className="flex flex-col"><h4 className="font-bold text-lg text-slate-900">{user.name}</h4><span className="text-[10px] font-bold text-slate-400">{user.experienceLevel}</span></div>
                              </div>
                              <div className="text-right"><div className="text-xs font-bold text-[#8683c3]">Rating: {user.rating}</div></div>
                           </div>
                           <div className="flex flex-wrap gap-2 mb-6">{user.skills.map((skill, i) => (<span key={i} className="bg-slate-50 border border-slate-100 px-3 py-1.5 rounded-xl text-[10px] font-bold text-slate-500 uppercase tracking-widest">{skill}</span>))}</div>
                           <div className="pt-6 border-t border-slate-100 flex items-center justify-between mt-auto">
                              <a href={user.github} target="_blank" rel="noreferrer" className="p-3 bg-slate-50 rounded-xl border border-slate-100 hover:bg-[#8683c3]/10 transition-all opacity-60 hover:opacity-100"><img src="https://www.svgrepo.com/show/512317/github-142.svg" className="w-5 h-5" alt="GitHub" /></a>
                              <div className="flex gap-2">
                                 <button onClick={() => handleInviteClick(user)} className="px-6 py-2.5 rounded-xl bg-[#8683c3] text-white text-xs font-bold shadow-sm shadow-[#8683c3]/20 hover:scale-105 transition-all">Invite</button>
                              </div>
                           </div>
                        </div>
                     ))}
                  </div>
               )}
            </div>
         </div>
      </main>

      {/* Invite Modal */}
      {showInviteModal && (
         <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-6 animate-in fade-in duration-300">
            <div className="bg-white rounded-[3rem] p-12 max-w-lg w-full shadow-2xl animate-in zoom-in-95 duration-300">
               <h3 className="text-2xl font-bold text-slate-900 mb-2">Send Invitation</h3>
               <p className="text-slate-500 mb-8 font-medium">Select a team to invite <span className="text-[#8683c3] font-bold">{selectedUser?.name}</span> to.</p>
               
               <div className="space-y-8">
                  <div className="space-y-2">
                     <label className="text-[10px] font-bold uppercase tracking-widest text-[#8683c3] pl-2">Select Team</label>
                     {myTeams.length === 0 ? (
                        <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl text-center">
                           <p className="text-sm text-slate-500 italic mb-3">You don't have any teams yet.</p>
                           <Link to="/teams" className="text-xs font-bold text-[#8683c3] underline">Create a team first</Link>
                        </div>
                     ) : (
                        <select 
                          value={selectedTeamId}
                          onChange={(e) => setSelectedTeamId(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none focus:border-[#8683c3]/40 text-slate-800 font-bold cursor-pointer"
                        >
                           <option value="">Choose a team...</option>
                           {myTeams.map(team => <option key={team._id} value={team._id}>{team.name}</option>)}
                        </select>
                     )}
                  </div>

                  <div className="flex gap-3">
                     <button onClick={() => setShowInviteModal(false)} className="flex-1 py-4 border border-slate-100 rounded-2xl text-slate-500 font-bold text-sm tracking-tight hover:bg-slate-50 transition-all">Cancel</button>
                     <button 
                       onClick={sendInvite}
                       disabled={inviting || !selectedTeamId}
                       className="flex-1 py-4 bg-[#8683c3] text-white rounded-2xl font-bold text-sm tracking-tight shadow-xl shadow-[#8683c3]/20 hover:scale-105 transition-all disabled:opacity-50 disabled:scale-100"
                     >
                        {inviting ? 'Sending...' : 'Send Invite'}
                     </button>
                  </div>
               </div>
            </div>
         </div>
      )}

    </div>
  );
}
