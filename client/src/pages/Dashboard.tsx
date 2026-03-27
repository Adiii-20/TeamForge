import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

interface User {
  _id: string;
  name: string;
  email: string;
  skills: string[];
  experienceLevel?: string;
  github?: string;
  availability?: string;
}

export default function Dashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }

      try {
        const response = await fetch('http://127.0.0.1:5000/api/auth/me', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        if (!response.ok) {
          throw new Error('Invalid token');
        }

        const data = await response.json();
        setUser(data);
      } catch (err: any) {
        localStorage.removeItem('token');
        navigate('/login');
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0d0a15] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-[#8683c3] border-t-transparent rounded-full animate-spin"></div>
          <p className="text-[#8683c3] font-black tracking-widest text-[10px] uppercase">Syncing Workspace...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0d0a15] text-white flex font-sans selection:bg-[#8683c3]/30">
      
      {/* 1. Sidebar */}
      <aside className="w-72 border-r border-white/5 bg-[#0d0a15] h-screen sticky top-0 flex flex-col p-8 z-30 overflow-hidden group">
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-[#8683c3]/10 blur-[100px] rounded-full pointer-events-none transition-all group-hover:bg-[#8683c3]/20"></div>
        
        <div className="flex items-center gap-4 mb-16 relative">
          <div className="w-10 h-10 bg-gradient-to-br from-[#8683c3] to-[#6754a3] rounded-xl shadow-[0_0_20px_rgba(134,131,195,0.4)] flex items-center justify-center">
             <div className="w-4 h-4 bg-white/20 rounded-sm"></div>
          </div>
          <span className="text-xl font-black tracking-tighter uppercase italic">TeamForge AI</span>
        </div>

        <nav className="flex-1 space-y-3 relative">
          <div className="text-[10px] font-black text-gray-600 uppercase tracking-[0.3em] mb-6 pl-2">Console</div>
          
          <Link to="/dashboard" className="group flex items-center gap-4 bg-gradient-to-r from-[#8683c3]/20 to-transparent text-white px-6 py-4 rounded-2xl border border-[#8683c3]/30 shadow-[0_0_20px_rgba(134,131,195,0.1)] relative">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-[#8683c3] rounded-r-full shadow-[0_0_10px_#8683c3]"></div>
            <svg className="w-5 h-5 text-[#8683c3]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path></svg>
            <span className="font-bold text-sm">Dashboard</span>
          </Link>

          <Link to="/matches" className="group flex items-center gap-4 text-gray-500 hover:text-white px-6 py-4 rounded-2xl hover:bg-white/5 transition-all">
            <svg className="w-5 h-5 opacity-40 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
            <span className="font-bold text-sm">Find Matches</span>
          </Link>

          <Link to="/profile" className="group flex items-center gap-4 text-gray-500 hover:text-white px-6 py-4 rounded-2xl hover:bg-white/5 transition-all">
            <svg className="w-5 h-5 opacity-40 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
            <span className="font-bold text-sm">Developer Specs</span>
          </Link>

          <a href="#" className="group flex items-center gap-4 text-gray-500 hover:text-white px-6 py-4 rounded-2xl hover:bg-white/5 transition-all">
            <svg className="w-5 h-5 opacity-40 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path></svg>
            <span className="font-bold text-sm">Engine Config</span>
          </a>
        </nav>

        <div className="pt-8 mt-auto border-t border-white/5">
          <button 
            onClick={handleLogout}
            className="group flex items-center gap-4 text-red-400/80 hover:text-red-400 w-full px-6 py-4 rounded-2xl hover:bg-red-400/5 transition-all font-black text-xs uppercase tracking-widest"
          >
            <svg className="w-5 h-5 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
            Terminate Session
          </button>
        </div>
      </aside>

      {/* 2. Main Content */}
      <main className="flex-1 min-h-screen relative flex flex-col bg-[#0d0a15] overflow-hidden">
        
        {/* Dynamic Glows */}
        <div className="absolute top-[0%] right-[0%] w-[60%] h-[60%] bg-[#8683c3]/5 blur-[150px] rounded-full pointer-events-none z-0"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#6754a3]/5 blur-[120px] rounded-full pointer-events-none z-0"></div>
        
        {/* Top Header */}
        <header className="h-24 border-b border-white/5 flex items-center justify-between px-12 relative z-20 bg-[#0d0a15]/50 backdrop-blur-xl sticky top-0">
          <div className="flex items-center gap-6 bg-white/[0.03] rounded-2xl px-6 py-3 border border-white/5 w-[500px] group focus-within:border-[#8683c3]/30 transition-all">
            <svg className="w-4 h-4 text-gray-600 group-focus-within:text-[#8683c3]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            <input type="text" placeholder="Scan team identifiers..." className="bg-transparent border-none outline-none text-sm text-gray-300 w-full placeholder-gray-700 font-medium" />
          </div>

          <div className="flex items-center gap-8">
             <div className="flex items-center gap-4">
               <div className="text-right">
                 <div className="text-sm font-black text-white tracking-tight">{user?.name}</div>
                 <div className="text-[10px] text-[#8683c3] font-black uppercase tracking-[0.2em] opacity-80">{user?.experienceLevel || 'Beginner'} Node</div>
               </div>
               <div className="w-12 h-12 rounded-2xl border border-[#8683c3]/30 bg-gradient-to-br from-[#8683c3]/20 to-transparent flex items-center justify-center font-black text-lg text-[#8683c3] shadow-[0_0_20px_rgba(134,131,195,0.2)]">
                 {user?.name?.charAt(0)}
               </div>
             </div>
          </div>
        </header>

        {/* Dash Content */}
        <div className="flex-1 overflow-y-auto p-12 relative z-10 scrollbar-hide">
          <div className="max-w-7xl mx-auto space-y-12">
            
            {/* Header / Intro */}
            <div className="space-y-2">
               <h2 className="text-5xl font-black tracking-tighter text-white">Project Overview</h2>
               <p className="text-gray-500 font-medium text-lg">Central hub for your current builds and match telemetry.</p>
            </div>

            {/* Stats Row - VIBRANT OVERHAUL */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="relative group overflow-hidden bg-gradient-to-br from-[#8683c3]/10 to-transparent border border-white/10 p-8 rounded-[3rem] transition-all hover:border-[#8683c3]/50 hover:shadow-[0_0_40px_rgba(134,131,195,0.1)]">
                <div className="absolute -right-8 -bottom-8 w-24 h-24 bg-[#8683c3]/10 blur-2xl rounded-full group-hover:bg-[#8683c3]/20 transition-all"></div>
                <div className="flex justify-between items-start mb-6">
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/5 text-[#8683c3]">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                  </div>
                  <span className="text-[10px] font-black text-green-400 bg-green-400/10 px-3 py-1.5 rounded-xl border border-green-400/20 tracking-widest uppercase">Live Nodes</span>
                </div>
                <div className="text-5xl font-black text-white mb-2 tracking-tighter">12</div>
                <div className="text-gray-500 text-xs font-black uppercase tracking-widest">Active System Matches</div>
              </div>
              
              <div className="relative group overflow-hidden bg-gradient-to-br from-[#6754a3]/10 to-transparent border border-white/10 p-8 rounded-[3rem] transition-all hover:border-[#6754a3]/50 hover:shadow-[0_0_40px_rgba(103,84,163,0.1)]">
                <div className="absolute -right-8 -bottom-8 w-24 h-24 bg-[#6754a3]/10 blur-2xl rounded-full group-hover:bg-[#6754a3]/20 transition-all"></div>
                <div className="flex justify-between items-start mb-6">
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/5 text-[#8683c3]">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
                  </div>
                </div>
                <div className="text-5xl font-black text-white mb-2 tracking-tighter">04</div>
                <div className="text-gray-500 text-xs font-black uppercase tracking-widest">Engaged Team Clusters</div>
              </div>

              <div className="relative group overflow-hidden bg-gradient-to-br from-white/[0.05] to-transparent border border-white/10 p-8 rounded-[3rem] transition-all hover:border-white/20">
                <div className="flex justify-between items-start mb-6">
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/5 text-[#8683c3]">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                  </div>
                  <div className="flex gap-1">
                     {[1,2,3,4,5].map(i => <div key={i} className={`w-1.5 h-6 rounded-full ${i <= 4 ? 'bg-[#8683c3]' : 'bg-white/10'}`}></div>)}
                  </div>
                </div>
                <div className="text-5xl font-black text-white mb-2 tracking-tighter">85%</div>
                <div className="text-gray-500 text-xs font-black uppercase tracking-widest">Spec Core Integratiion</div>
              </div>
            </div>

            {/* Main Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              
              {/* Left Column: Feed */}
              <div className="lg:col-span-2 space-y-10">
                <div className="bg-white/[0.02] border border-white/10 rounded-[3.5rem] p-12 overflow-hidden relative group">
                   <div className="absolute top-0 right-0 w-64 h-64 bg-[#8683c3]/5 blur-[100px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                   
                   <div className="flex justify-between items-end mb-12 relative z-10">
                      <div>
                        <div className="text-[10px] font-black text-[#8683c3] uppercase tracking-[0.3em] mb-3">Neural Feed</div>
                        <h2 className="text-3xl font-black text-white tracking-tighter">Suggested Clusters</h2>
                      </div>
                      <Link to="/matches" className="text-xs font-black text-[#8683c3] hover:text-[#6754a3] uppercase tracking-widest pb-1 border-b border-transparent hover:border-[#8683c3] transition-all">Scan All</Link>
                   </div>

                   <div className="space-y-6 relative z-10">
                      {[1,2,3].map((i) => (
                        <div key={i} className="flex items-center justify-between p-6 bg-white/[0.02] border border-white/5 rounded-[2.5rem] hover:bg-white/[0.05] hover:border-[#8683c3]/30 transition-all group/item cursor-pointer">
                          <div className="flex items-center gap-6">
                            <div className="w-16 h-16 rounded-[1.5rem] bg-[#0d0a15] border border-white/10 flex items-center justify-center relative overflow-hidden">
                               <div className="absolute inset-0 bg-gradient-to-br from-[#8683c3]/20 to-transparent opacity-0 group-hover/item:opacity-100 transition-opacity"></div>
                               <svg className="w-6 h-6 text-[#8683c3]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2H5a2 2 0 00-2 2v2"></path></svg>
                            </div>
                            <div>
                              <div className="text-lg font-bold text-white mb-1 group-hover/item:text-[#8683c3] transition-colors">Vector Dynamics #{i+102}</div>
                              <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-gray-500">
                                <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span> 3/4 Slots</span>
                                <span className="w-1 h-1 bg-white/10 rounded-full"></span>
                                <span>Level {i+2} Build</span>
                              </div>
                            </div>
                          </div>
                          <button className="bg-white text-[#0d0a15] px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-[#8683c3] transition-all shadow-lg active:scale-95">
                             Initiate Link
                          </button>
                        </div>
                      ))}
                   </div>
                </div>
              </div>

              {/* Right Column: Mini-Spec */}
              <div className="space-y-10">
                <div className="bg-gradient-to-br from-[#8683c3] to-[#6754a3] p-10 rounded-[3.5rem] shadow-[0_20px_60px_rgba(134,131,195,0.25)] relative overflow-hidden group">
                   <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 blur-3xl rounded-full translate-x-12 -translate-y-12"></div>
                   <h3 className="text-2xl font-black text-[#0d0a15] mb-4 relative z-10 leading-tight">Optimization Required</h3>
                   <p className="text-[#0d0a15]/70 text-sm font-bold mb-8 relative z-10">Your developer signature is currently at 85%. Finalize your CP ratings to maximize engine matching.</p>
                   
                   <div className="h-1.5 bg-black/10 rounded-full overflow-hidden mb-10 relative z-10">
                      <div className="bg-white h-full shadow-[0_0_15px_white]" style={{ width: '85%' }}></div>
                   </div>

                   <Link 
                     to="/profile" 
                     className="block w-full bg-[#0d0a15] text-white text-center py-5 rounded-[1.5rem] font-black text-xs uppercase tracking-widest hover:scale-[1.02] transition-all shadow-2xl"
                   >
                     Complete Specs
                   </Link>
                </div>

                <div className="bg-white/[0.02] border border-white/10 rounded-[3.5rem] p-10 space-y-8">
                  <div className="flex items-center justify-between">
                     <h3 className="text-xs font-black uppercase tracking-[0.2em] text-[#8683c3]">Expertise Core</h3>
                     <Link to="/profile" className="text-[10px] font-black text-gray-600 hover:text-white transition-colors">EDIT</Link>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {user?.skills && user.skills.length > 0 ? (
                      user.skills.map((skill, i) => (
                        <span key={i} className="bg-white/5 border border-white/5 px-4 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest text-[#8683c3]">
                          {skill}
                        </span>
                      ))
                    ) : (
                      <span className="text-gray-600 font-bold italic text-sm">No data link active.</span>
                    )}
                  </div>
                  
                  {user?.github && (
                    <div className="pt-8 border-t border-white/5 flex items-center justify-between">
                       <span className="text-[10px] font-black text-gray-600 uppercase tracking-widest">Connectors</span>
                       <a href={user.github} target="_blank" rel="noreferrer" className="w-10 h-10 bg-white/5 rounded-xl border border-white/5 flex items-center justify-center hover:bg-[#8683c3]/20 hover:border-[#8683c3]/40 transition-all">
                          <img src="https://www.svgrepo.com/show/512317/github-142.svg" className="w-5 h-5 invert opacity-50 transition-opacity group-hover:opacity-100" alt="GitHub" />
                       </a>
                    </div>
                  )}
                </div>
              </div>

            </div>

          </div>
        </div>

      </main>

    </div>
  );
}
