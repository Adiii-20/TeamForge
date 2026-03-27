import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

interface Invite {
  _id: string;
  fromUser: { name: string, email: string };
  teamId: { name: string };
  status: string;
  createdAt: string;
}

export default function Invites() {
  const [invites, setInvites] = useState<Invite[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const fetchInvites = async () => {
    const token = localStorage.getItem('token');
    try {
      const response = await fetch('http://127.0.0.1:5000/api/invite', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!response.ok) throw new Error('Failed to fetch invites');
      const data = await response.json();
      setInvites(data);
    } catch (err: any) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInvites();
  }, []);

  const handleAction = async (inviteId: string, action: 'accept' | 'reject') => {
    const token = localStorage.getItem('token');
    try {
      const response = await fetch(`http://127.0.0.1:5000/api/invite/${action}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ inviteId }),
      });

      if (!response.ok) throw new Error(`Failed to ${action} invite`);
      
      setMessage({ type: 'success', text: `Successfully ${action}ed invite!` });
      setInvites(prev => prev.filter(inv => inv._id !== inviteId));
      
      setTimeout(() => setMessage(null), 3000);
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message });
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
               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>
               My Invites
            </div>

            <Link to="/profile" className="flex items-center gap-3 text-slate-500 hover:text-[#8683c3] px-4 py-3 rounded-xl hover:bg-[#8683c3]/5 transition-all font-bold text-sm">
               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
               My Profile
            </Link>
         </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 h-screen overflow-y-auto relative z-10 scrollbar-hide flex flex-col">
         
         <header className="h-20 px-12 border-b border-slate-200 flex items-center justify-between sticky top-0 bg-white/80 backdrop-blur-md z-30">
            <h1 className="text-lg font-bold text-slate-800">My Invitations</h1>
            <p className="text-slate-500 text-sm font-medium">{invites.length} Pending Invites</p>
         </header>

         <div className="max-w-4xl mx-auto w-full px-12 py-12 space-y-8">
            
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
                  <p className="text-slate-400 font-bold text-xs tracking-widest uppercase">Checking Invites...</p>
               </div>
            ) : invites.length === 0 ? (
               <div className="bg-white border border-slate-200 rounded-[3rem] p-20 text-center space-y-4">
                  <div className="text-4xl">📭</div>
                  <h3 className="text-xl font-bold text-slate-800">Inbox is empty</h3>
                  <p className="text-slate-500">You don't have any pending team invitations at the moment.</p>
                  <Link to="/explore" className="inline-block px-8 py-3 rounded-full bg-[#8683c3] text-white text-xs font-bold shadow-sm shadow-[#8683c3]/20 hover:scale-105 transition-all mt-4">Explore Users</Link>
               </div>
            ) : (
               <div className="grid grid-cols-1 gap-6">
                  {invites.map(invite => (
                     <div key={invite._id} className="bg-white border border-slate-200 rounded-[2.5rem] p-8 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="flex items-center gap-6">
                           <div className="w-16 h-16 rounded-3xl bg-slate-50 border border-slate-100 flex items-center justify-center font-bold text-2xl text-[#8683c3]">
                              {invite.fromUser.name.charAt(0)}
                           </div>
                           <div>
                              <div className="text-[10px] font-bold text-[#8683c3] uppercase tracking-widest mb-1">New Invitation</div>
                              <h3 className="text-xl font-bold text-slate-900 leading-tight">
                                Join <span className="text-[#8683c3]">"{invite.teamId.name}"</span>
                              </h3>
                              <p className="text-slate-500 text-sm mt-1">Sent by <span className="font-bold">{invite.fromUser.name}</span></p>
                           </div>
                        </div>

                        <div className="flex items-center gap-3 w-full md:w-auto">
                           <button 
                             onClick={() => handleAction(invite._id, 'reject')}
                             className="flex-1 md:flex-none px-8 py-3 rounded-2xl border border-slate-200 text-xs font-bold text-slate-500 hover:bg-slate-50 transition-all"
                           >
                              Reject
                           </button>
                           <button 
                             onClick={() => handleAction(invite._id, 'accept')}
                             className="flex-1 md:flex-none px-8 py-3 rounded-2xl bg-[#8683c3] text-white text-xs font-bold shadow-sm shadow-[#8683c3]/20 hover:scale-105 transition-all"
                           >
                              Accept & Join
                           </button>
                        </div>
                     </div>
                  ))}
               </div>
            )}
         </div>
      </main>

    </div>
  );
}
