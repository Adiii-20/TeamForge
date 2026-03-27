import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

interface ProfileData {
  name: string;
  email: string;
  skills: string;
  experienceLevel: string;
  achievements: string;
  github: string;
  rating: number;
  availability: string;
}

export default function Profile() {
  const [formData, setFormData] = useState<ProfileData>({
    name: '',
    email: '',
    skills: '',
    experienceLevel: 'beginner',
    achievements: '',
    github: '',
    rating: 0,
    availability: 'full-time',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem('token');
      try {
        const response = await fetch('http://127.0.0.1:5000/api/user/profile', {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (!response.ok) throw new Error('Failed to fetch profile');
        const data = await response.json();
        setFormData({
          name: data.name || '',
          email: data.email || '',
          skills: data.skills?.join(', ') || '',
          experienceLevel: data.experienceLevel || 'beginner',
          achievements: data.achievements?.join('\n') || '',
          github: data.github || '',
          rating: data.rating || 0,
          availability: data.availability || 'full-time',
        });
      } catch (err: any) {
        setMessage({ type: 'error', text: err.message });
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: name === 'rating' ? Number(value) : value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    const token = localStorage.getItem('token');

    try {
      const response = await fetch('http://127.0.0.1:5000/api/user/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error('Failed to update profile');
      setMessage({ type: 'success', text: 'Profile synced effectively!' });
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0d0a15] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-[#8683c3] border-t-transparent rounded-full animate-spin"></div>
          <p className="text-[#8683c3] font-bold tracking-widest text-xs uppercase">Initializing Spec-Sheet...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0d0a15] text-white flex font-sans selection:bg-[#8683c3]/30 overflow-hidden">
      
      {/* Background Orbs */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#8683c3]/10 blur-[150px] rounded-full animate-pulse"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#6754a3]/10 blur-[150px] rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* 1. Sidebar (Identity Card) */}
      <aside className="w-96 border-r border-white/5 bg-[#0d0a15] h-screen sticky top-0 flex flex-col p-8 z-20 shadow-2xl overflow-hidden hidden lg:flex">
         <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-[#8683c3]/10 to-transparent pointer-events-none"></div>
         
         <div className="mb-12 relative flex items-center gap-3">
            <div className="w-8 h-8 bg-[#8683c3] rounded-lg shadow-[0_0_20px_rgba(134,131,195,0.4)]"></div>
            <span className="text-lg font-black tracking-tighter uppercase italic">TeamForge Engine</span>
         </div>

         <div className="flex-1 space-y-12 relative">
            {/* User Meta Card */}
            <div className="bg-white/[0.03] border border-white/10 rounded-[2.5rem] p-8 text-center relative overflow-hidden group">
               <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#8683c3] to-transparent"></div>
               <div className="w-24 h-24 mx-auto mb-6 rounded-full border-2 border-[#8683c3] bg-gradient-to-br from-[#8683c3]/20 to-transparent flex items-center justify-center font-black text-3xl text-[#8683c3] shadow-[0_0_40px_rgba(134,131,195,0.2)]">
                  {formData.name.charAt(0)}
               </div>
               <h2 className="text-2xl font-bold mb-1">{formData.name}</h2>
               <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">{formData.experienceLevel} Developer</p>
               
               <div className="mt-8 pt-8 border-t border-white/5 space-y-4">
                  <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-gray-500">
                     <span>Profile Trust</span>
                     <span className="text-[#8683c3]">92%</span>
                  </div>
                  <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                     <div className="bg-[#8683c3] h-full shadow-[0_0_10px_#8683c3]" style={{ width: '92%' }}></div>
                  </div>
               </div>
            </div>

            {/* Quick Actions */}
            <nav className="space-y-3">
               <Link to="/dashboard" className="flex items-center gap-4 text-gray-400 hover:text-white px-6 py-4 rounded-2xl hover:bg-white/5 transition-all font-bold text-sm group">
                  <svg className="w-5 h-5 opacity-50 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>
                  Home Dashboard
               </Link>
               <div className="flex items-center gap-4 text-[#8683c3] bg-[#8683c3]/5 border border-[#8683c3]/10 px-6 py-4 rounded-2xl font-black text-sm relative">
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-[#8683c3] rounded-r-full"></div>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
                  Developer Specs
               </div>
            </nav>
         </div>

         <div className="pt-8 mt-auto border-t border-white/5">
             <footer className="text-[10px] font-black text-gray-600 uppercase tracking-[0.3em]">
                System Release v1.4
             </footer>
         </div>
      </aside>

      {/* 2. Main Content (The Form) */}
      <main className="flex-1 h-screen overflow-y-auto relative z-10 scrollbar-hide flex flex-col">
         
         <header className="h-24 px-12 border-b border-white/5 flex items-center justify-between sticky top-0 bg-[#0d0a15]/80 backdrop-blur-xl z-30">
            <h1 className="text-xl font-black uppercase tracking-widest text-[#8683c3]">Edit Workspace</h1>
            <div className="flex gap-4">
               <Link to="/dashboard" className="px-6 py-2.5 rounded-full border border-white/10 text-xs font-bold uppercase transition-all hover:bg-white/5">Discard</Link>
               <button onClick={handleSubmit} className="px-8 py-2.5 rounded-full bg-[#8683c3] text-[#0d0a15] text-xs font-extrabold uppercase tracking-widest transition-all hover:shadow-[0_0_20px_rgba(134,131,195,0.4)]">
                 {saving ? 'Syncing...' : 'Sync Profile'}
               </button>
            </div>
         </header>

         <div className="max-w-4xl mx-auto w-full px-12 py-16 space-y-12">
            
            {message && (
                <div className={`p-6 rounded-3xl border animate-in fade-in slide-in-from-top-4 duration-500 ${
                  message.type === 'success' ? 'bg-green-500/10 border-green-500/20 text-green-400' : 'bg-red-500/10 border-red-500/20 text-red-400'
                }`}>
                  <div className="text-sm font-black flex items-center gap-3 uppercase tracking-widest">
                    <span className={`w-2 h-2 rounded-full ${message.type === 'success' ? 'bg-green-400' : 'bg-red-400'} animate-pulse`}></span>
                    {message.text}
                  </div>
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-12 pb-32">
               
               {/* Identity Grid */}
               <section className="bg-white/[0.02] border border-white/5 rounded-[2.5rem] p-10 space-y-8 relative overflow-hidden">
                  <div className="flex items-center gap-3">
                     <div className="w-1 h-4 bg-[#8683c3] rounded-full"></div>
                     <h3 className="text-sm font-black uppercase tracking-widest">System Identity</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 opacity-50">
                     <div className="space-y-3">
                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 pl-1">Full Identifier</label>
                        <input type="text" value={formData.name} disabled className="w-full bg-[#0d0a15] border border-white/5 rounded-2xl px-6 py-4 text-gray-400 cursor-not-allowed font-bold" />
                     </div>
                     <div className="space-y-3">
                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 pl-1">Primary Email</label>
                        <input type="text" value={formData.email} disabled className="w-full bg-[#0d0a15] border border-white/5 rounded-2xl px-6 py-4 text-gray-400 cursor-not-allowed font-bold" />
                     </div>
                  </div>
               </section>

               {/* Tech Specs Grid */}
               <section className="bg-white/[0.03] border border-white/10 rounded-[2.5rem] p-10 space-y-10 relative group hover:border-[#8683c3]/20 transition-all">
                  <div className="flex items-center gap-3">
                     <div className="w-1 h-4 bg-[#8683c3] rounded-full"></div>
                     <h3 className="text-sm font-black uppercase tracking-widest">Technical Arsenal</h3>
                  </div>
                  
                  <div className="space-y-10">
                    <div className="space-y-4">
                       <label className="text-[10px] font-black uppercase tracking-widest text-[#8683c3] pl-1">Mastery Areas (Comma Separated)</label>
                       <input 
                         type="text" name="skills" value={formData.skills} onChange={handleChange}
                         placeholder="React, TypeScript, Rust..."
                         className="w-full bg-white/[0.04] border border-white/10 focus:border-[#8683c3]/50 focus:bg-[#8683c3]/5 rounded-[2rem] px-8 py-6 outline-none text-white text-lg font-bold placeholder-gray-700 transition-all shadow-inner"
                       />
                       <div className="flex flex-wrap gap-2 pt-2">
                          {formData.skills.split(',').filter(s => s.trim()).map((skill, i) => (
                            <span key={i} className="bg-[#8683c3]/10 border border-[#8683c3]/20 px-4 py-2 rounded-2xl text-[10px] font-black text-[#8683c3] uppercase tracking-widest">
                               {skill.trim()}
                            </span>
                          ))}
                       </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                       <div className="space-y-3">
                          <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 pl-1">Experience Maturity</label>
                          <select name="experienceLevel" value={formData.experienceLevel} onChange={handleChange} className="w-full bg-white/[0.04] border border-white/10 rounded-2xl px-6 py-5 text-white font-bold outline-none cursor-pointer appearance-none">
                             <option value="beginner" className="bg-[#0d0a15]">Beginner</option>
                             <option value="intermediate" className="bg-[#0d0a15]">Intermediate</option>
                             <option value="advanced" className="bg-[#0d0a15]">Advanced</option>
                          </select>
                       </div>
                       <div className="space-y-3">
                          <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 pl-1">Node Availability</label>
                          <select name="availability" value={formData.availability} onChange={handleChange} className="w-full bg-white/[0.04] border border-white/10 rounded-2xl px-6 py-5 text-white font-bold outline-none cursor-pointer appearance-none">
                             <option value="full-time" className="bg-[#0d0a15]">Full-time</option>
                             <option value="part-time" className="bg-[#0d0a15]">Part-time</option>
                             <option value="weekends" className="bg-[#0d0a15]">Weekends only</option>
                          </select>
                       </div>
                    </div>
                  </div>
               </section>

               {/* External Connectivity */}
               <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-white/[0.03] border border-white/10 rounded-[2.5rem] p-8 space-y-4 hover:border-[#8683c3]/20 transition-all">
                     <label className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-[#8683c3]">
                        <img src="https://www.svgrepo.com/show/512317/github-142.svg" className="w-4 h-4 invert opacity-70" alt="GitHub" />
                        Repository Path
                     </label>
                     <input type="url" name="github" value={formData.github} onChange={handleChange} placeholder="github.com/coder" className="w-full bg-transparent border-none outline-none text-white font-bold placeholder-gray-800" />
                  </div>
                  <div className="bg-white/[0.03] border border-white/10 rounded-[2.5rem] p-8 space-y-4 hover:border-[#8683c3]/20 transition-all">
                     <label className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-[#8683c3]">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>
                        Algorithm Rating
                     </label>
                     <input type="number" name="rating" value={formData.rating} onChange={handleChange} className="w-full bg-transparent border-none outline-none text-white font-bold" />
                  </div>
               </section>

               {/* Tactical Wins */}
               <section className="bg-white/[0.03] border border-white/10 rounded-[3rem] p-10 space-y-8">
                  <div className="flex items-center gap-3">
                     <div className="w-1 h-4 bg-[#8683c3] rounded-full"></div>
                     <h3 className="text-sm font-black uppercase tracking-widest">Tactical Wins & Artifacts</h3>
                  </div>
                  <textarea 
                    name="achievements" value={formData.achievements} onChange={handleChange}
                    rows={6}
                    placeholder="Document your top-tier build history..."
                    className="w-full bg-transparent border-none outline-none text-white font-medium text-lg leading-relaxed placeholder-gray-800 resize-none min-h-[150px]"
                  />
               </section>

            </form>
         </div>

      </main>

    </div>
  );
}
