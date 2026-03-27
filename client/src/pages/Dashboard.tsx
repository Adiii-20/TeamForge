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
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-[#8683c3] border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-600 font-bold tracking-widest text-xs uppercase">Loading Dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex font-sans selection:bg-[#8683c3]/20">
      
      {/* 1. Sidebar */}
      <aside className="w-72 border-r border-slate-200 bg-white h-screen sticky top-0 flex flex-col p-8 z-30 shadow-sm hidden lg:flex">
        
        <div className="flex items-center gap-4 mb-16 relative">
          <div className="w-10 h-10 bg-gradient-to-br from-[#8683c3] to-[#6754a3] rounded-xl shadow-sm flex items-center justify-center">
             <div className="w-4 h-4 bg-white/40 rounded-sm"></div>
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900">TeamForge</span>
        </div>

        <nav className="flex-1 space-y-2 relative">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4 pl-2">Platform</div>
          
          <Link to="/dashboard" className="group flex items-center gap-4 bg-[#8683c3]/10 text-[#8683c3] px-6 py-4 rounded-2xl border border-[#8683c3]/10 relative">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-[#8683c3] rounded-r-full shadow-sm"></div>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path></svg>
            <span className="font-bold text-sm">Dashboard</span>
          </Link>

          <Link to="/explore" className="group flex items-center gap-4 text-slate-500 hover:text-[#8683c3] px-6 py-4 rounded-2xl hover:bg-[#8683c3]/5 transition-all">
            <svg className="w-5 h-5 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            <span className="font-bold text-sm">Explore Users</span>
          </Link>

          <Link to="/teams" className="group flex items-center gap-4 text-slate-500 hover:text-[#8683c3] px-6 py-4 rounded-2xl hover:bg-[#8683c3]/5 transition-all">
            <svg className="w-5 h-5 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
            <span className="font-bold text-sm">My Teams</span>
          </Link>

          <Link to="/invites" className="group flex items-center gap-4 text-slate-500 hover:text-[#8683c3] px-6 py-4 rounded-2xl hover:bg-[#8683c3]/5 transition-all">
            <svg className="w-5 h-5 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg>
            <span className="font-bold text-sm">My Invites</span>
          </Link>

          <Link to="/profile" className="group flex items-center gap-4 text-slate-500 hover:text-[#8683c3] px-6 py-4 rounded-2xl hover:bg-[#8683c3]/5 transition-all">
            <svg className="w-5 h-5 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
            <span className="font-bold text-sm">My Profile</span>
          </Link>
        </nav>

        <div className="pt-8 border-t border-slate-100 mt-auto">
          <button 
            onClick={handleLogout}
            className="group flex items-center gap-4 text-red-500/80 hover:text-red-500 w-full px-6 py-4 rounded-2xl hover:bg-red-500/5 transition-all font-bold text-xs uppercase tracking-widest"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
            Logout
          </button>
        </div>
      </aside>

      {/* 2. Main Content */}
      <main className="flex-1 min-h-screen relative flex flex-col bg-slate-50 overflow-hidden">
        
        {/* Top Header */}
        <header className="h-20 border-b border-slate-200 flex items-center justify-between px-12 relative z-20 bg-white/80 backdrop-blur-md sticky top-0">
          <div className="flex items-center gap-4 bg-slate-100 rounded-2xl px-6 py-2 border border-slate-100 w-[400px] group focus-within:border-[#8683c3]/30 transition-all">
            <svg className="w-4 h-4 text-slate-400 group-focus-within:text-[#8683c3]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            <input type="text" placeholder="Search matches..." className="bg-transparent border-none outline-none text-sm text-slate-600 w-full placeholder-slate-400 font-medium" />
          </div>

          <div className="flex items-center gap-6">
             <div className="flex items-center gap-4">
               <div className="text-right">
                 <div className="text-sm font-bold text-slate-900 tracking-tight">{user?.name}</div>
                 <div className="text-[10px] text-[#8683c3] font-bold uppercase tracking-widest opacity-80">{user?.experienceLevel || 'Beginner'} Developer</div>
               </div>
               <div className="w-10 h-10 rounded-xl border border-slate-200 bg-[#8683c3]/5 flex items-center justify-center font-bold text-lg text-[#8683c3]">
                 {user?.name?.charAt(0)}
               </div>
             </div>
          </div>
        </header>

        {/* Dash Content */}
        <div className="flex-1 overflow-y-auto p-12 relative z-10 scrollbar-hide">
          <div className="max-w-7xl mx-auto space-y-12">
            
            {/* Stats Row List */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white border border-slate-200 p-8 rounded-3xl transition-all hover:shadow-md">
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-[#8683c3]/10 rounded-2xl text-[#8683c3]">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                  </div>
                  <span className="text-[10px] font-bold text-green-500 bg-green-50 px-3 py-1.5 rounded-xl tracking-widest uppercase border border-green-100">Live</span>
                </div>
                <div className="text-4xl font-bold text-slate-900 mb-1 tracking-tight">12</div>
                <div className="text-slate-500 text-xs font-bold uppercase tracking-widest">Active Matches</div>
              </div>
              
              <div className="bg-white border border-slate-200 p-8 rounded-3xl transition-all hover:shadow-md">
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-[#8683c3]/10 rounded-2xl text-[#8683c3]">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
                  </div>
                </div>
                <div className="text-4xl font-bold text-slate-900 mb-1 tracking-tight">04</div>
                <div className="text-slate-500 text-xs font-bold uppercase tracking-widest">My Teams</div>
              </div>

              <div className="bg-white border border-slate-200 p-8 rounded-3xl transition-all hover:shadow-md">
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-[#8683c3]/10 rounded-2xl text-[#8683c3]">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                  </div>
                  <div className="flex gap-1">
                     {[1,2,3,4,5].map(i => <div key={i} className={`w-1.5 h-6 rounded-full ${i <= 4 ? 'bg-[#8683c3]' : 'bg-slate-100'}`}></div>)}
                  </div>
                </div>
                <div className="text-4xl font-bold text-slate-900 mb-1 tracking-tight">85%</div>
                <div className="text-slate-500 text-xs font-bold uppercase tracking-widest">Profile Completion</div>
              </div>
            </div>

            {/* Main Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              
              {/* Left Column: Feed */}
              <div className="lg:col-span-2 space-y-10">
                <div className="bg-white border border-slate-200 rounded-[3rem] p-10 shadow-sm relative overflow-hidden group">
                   <div className="flex justify-between items-center mb-10 relative z-10">
                      <div>
                        <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Recommended Teams</h2>
                        <p className="text-slate-500 text-sm mt-1">Based on your programming skills.</p>
                      </div>
                      <Link to="/matches" className="text-xs font-bold text-[#8683c3] hover:underline uppercase tracking-widest">View All</Link>
                   </div>

                   <div className="space-y-4 relative z-10">
                      {[1,2,3].map((i) => (
                        <div key={i} className="flex items-center justify-between p-6 bg-slate-50 border border-slate-100 rounded-2xl hover:bg-white hover:shadow-sm transition-all group/item cursor-pointer">
                          <div className="flex items-center gap-6">
                            <div className="w-14 h-14 rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
                               <svg className="w-6 h-6 text-[#8683c3]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2H5a2 2 0 00-2 2v2"></path></svg>
                            </div>
                            <div>
                              <div className="text-lg font-bold text-slate-800 mb-1 group-hover/item:text-[#8683c3] transition-colors">Project Alpha #{i+20}</div>
                              <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                                <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-green-500"></span> 3/4 Members</span>
                                <span className="w-1 h-1 bg-slate-200 rounded-full"></span>
                                <span>Intermediate Level</span>
                              </div>
                            </div>
                          </div>
                          <button className="bg-white border border-slate-200 text-[#8683c3] px-6 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-[#8683c3] hover:text-white transition-all">
                             Join Team
                          </button>
                        </div>
                      ))}
                   </div>
                </div>
              </div>

              {/* Right Column: Mini-Profile */}
              <div className="space-y-8">
                <div className="bg-gradient-to-br from-[#8683c3] to-[#7774b3] p-10 rounded-[3rem] shadow-lg shadow-[#8683c3]/20 relative overflow-hidden group">
                   <h3 className="text-xl font-bold text-white mb-2 relative z-10">Improve Profile</h3>
                   <p className="text-white/80 text-sm font-medium mb-8 relative z-10">Link your GitHub to increase your chances of finding a great match.</p>
                   
                   <div className="h-1.5 bg-white/20 rounded-full overflow-hidden mb-10 relative z-10">
                      <div className="bg-white h-full" style={{ width: '85%' }}></div>
                   </div>

                   <Link 
                     to="/profile" 
                     className="block w-full bg-white text-[#8683c3] text-center p-4 rounded-2xl font-bold text-sm tracking-tight hover:shadow-xl transition-all"
                   >
                     Edit Profile
                   </Link>
                </div>

                <div className="bg-white border border-slate-200 rounded-[3rem] p-10 space-y-8 shadow-sm">
                  <div className="flex items-center justify-between">
                     <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">My Skills</h3>
                     <Link to="/profile" className="text-[10px] font-bold text-[#8683c3] hover:underline">Edit</Link>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {user?.skills && user.skills.length > 0 ? (
                      user.skills.map((skill, i) => (
                        <span key={i} className="bg-slate-50 border border-slate-100 px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest text-slate-600">
                          {skill}
                        </span>
                      ))
                    ) : (
                      <span className="text-slate-400 font-bold italic text-sm">No skills added.</span>
                    )}
                  </div>
                  
                  {user?.github && (
                    <div className="pt-8 border-t border-slate-100 flex items-center justify-between">
                       <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Connectors</span>
                       <a href={user.github} target="_blank" rel="noreferrer" className="w-10 h-10 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-center hover:bg-[#8683c3]/10 hover:border-[#8683c3]/20 transition-all">
                          <img src="https://www.svgrepo.com/show/512317/github-142.svg" className="w-5 h-5 opacity-60" alt="GitHub" />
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
