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
      setMessage({ type: 'success', text: 'Profile updated successfully!' });
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-[#8683c3] border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-600 font-bold tracking-widest text-xs uppercase">Loading Profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex font-sans selection:bg-[#8683c3]/20">
      
      {/* Sidebar (Identity Card) */}
      <aside className="w-80 border-r border-slate-200 bg-white h-screen sticky top-0 flex flex-col p-8 z-20 shadow-sm hidden lg:flex">
         <div className="mb-12 flex items-center gap-3">
            <div className="w-8 h-8 bg-[#8683c3] rounded-lg shadow-sm"></div>
            <span className="text-lg font-bold tracking-tight text-slate-900">TeamForge</span>
         </div>

         <div className="flex-1 space-y-12">
            {/* User Meta Card */}
            <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 text-center shadow-sm">
               <div className="w-20 h-20 mx-auto mb-4 rounded-full border-2 border-[#8683c3]/30 bg-white flex items-center justify-center font-bold text-3xl text-[#8683c3]">
                  {formData.name.charAt(0)}
               </div>
               <h2 className="text-xl font-bold mb-1 text-slate-900">{formData.name}</h2>
               <p className="text-[#8683c3] text-[10px] font-bold uppercase tracking-widest">{formData.experienceLevel} Developer</p>
               
               <div className="mt-6 pt-6 border-t border-slate-200 space-y-3">
                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-slate-400">
                     <span>Profile Strength</span>
                     <span className="text-[#8683c3]">90%</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                     <div className="bg-[#8683c3] h-full" style={{ width: '90%' }}></div>
                  </div>
               </div>
            </div>

            {/* Navigation */}
            <nav className="space-y-2">
               <Link to="/explore" className="flex items-center gap-3 text-slate-500 hover:text-[#8683c3] px-4 py-3 rounded-xl hover:bg-[#8683c3]/5 transition-all font-bold text-sm">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
                  Explore Users
               </Link>
               <Link to="/teams" className="flex items-center gap-3 text-slate-500 hover:text-[#8683c3] px-4 py-3 rounded-xl hover:bg-[#8683c3]/5 transition-all font-bold text-sm">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
                  My Teams
               </Link>
               <Link to="/invites" className="flex items-center gap-3 text-slate-500 hover:text-[#8683c3] px-4 py-3 rounded-xl hover:bg-[#8683c3]/5 transition-all font-bold text-sm">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>
                  My Invites
               </Link>
               <div className="flex items-center gap-3 text-[#8683c3] bg-[#8683c3]/5 px-4 py-3 rounded-xl font-bold text-sm border border-[#8683c3]/10">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
                  My Profile
               </div>
            </nav>
         </div>

         <div className="pt-8 border-t border-slate-100">
             <footer className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                TeamForge AI v1.2
             </footer>
         </div>
      </aside>

      {/* Main Content (The Form) */}
      <main className="flex-1 h-screen overflow-y-auto relative z-10 scrollbar-hide flex flex-col">
         
         <header className="h-20 px-12 border-b border-slate-200 flex items-center justify-between sticky top-0 bg-white/80 backdrop-blur-md z-30">
            <h1 className="text-lg font-bold text-slate-800">Edit Profile</h1>
            <div className="flex gap-3">
               <Link to="/dashboard" className="px-6 py-2 rounded-full border border-slate-200 text-xs font-bold text-slate-500 transition-all hover:bg-slate-50">Cancel</Link>
               <button onClick={handleSubmit} className="px-8 py-2 rounded-full bg-[#8683c3] text-white text-xs font-bold transition-all hover:bg-[#7774b3] shadow-sm shadow-[#8683c3]/20">
                 {saving ? 'Saving...' : 'Save Changes'}
               </button>
            </div>
         </header>

         <div className="max-w-4xl mx-auto w-full px-12 py-12 space-y-10">
            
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

            <form onSubmit={handleSubmit} className="space-y-10 pb-32">
               
               {/* Basic Info Section */}
               <section className="bg-white border border-slate-200 rounded-3xl p-8 space-y-6 shadow-sm">
                  <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                     <h3 className="text-sm font-bold text-slate-800 uppercase tracking-widest">Basic Information</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 opacity-60">
                     <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 pl-1">Name</label>
                        <input type="text" value={formData.name} disabled className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-slate-400 cursor-not-allowed font-medium" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 pl-1">Email</label>
                        <input type="text" value={formData.email} disabled className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-slate-400 cursor-not-allowed font-medium" />
                     </div>
                  </div>
               </section>

               {/* Programming Skills Section */}
               <section className="bg-white border border-slate-200 rounded-3xl p-8 space-y-8 shadow-sm">
                  <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                     <h3 className="text-sm font-bold text-slate-800 uppercase tracking-widest">Programming Skills</h3>
                  </div>
                  
                  <div className="space-y-8">
                    <div className="space-y-3">
                       <label className="text-[10px] font-bold uppercase tracking-widest text-[#8683c3] pl-1">My Skills (Comma Separated)</label>
                       <input 
                         type="text" name="skills" value={formData.skills} onChange={handleChange}
                         placeholder="e.g. React, Node.js, Python"
                         className="w-full bg-slate-50 border border-slate-200 focus:border-[#8683c3]/50 focus:bg-white rounded-2xl px-6 py-4 outline-none text-slate-700 font-bold placeholder-slate-300 transition-all shadow-sm"
                       />
                       <div className="flex flex-wrap gap-2 pt-2">
                          {formData.skills.split(',').filter(s => s.trim()).map((skill, i) => (
                            <span key={i} className="bg-[#8683c3]/10 border border-[#8683c3]/20 px-4 py-2 rounded-xl text-[10px] font-bold text-[#8683c3] uppercase tracking-widest">
                               {skill.trim()}
                            </span>
                          ))}
                       </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                       <div className="space-y-2">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 pl-1">Experience Level</label>
                          <select name="experienceLevel" value={formData.experienceLevel} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-700 font-bold outline-none cursor-pointer">
                             <option value="beginner">Beginner</option>
                             <option value="intermediate">Intermediate</option>
                             <option value="advanced">Advanced</option>
                          </select>
                       </div>
                       <div className="space-y-2">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 pl-1">Availability</label>
                          <select name="availability" value={formData.availability} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-700 font-bold outline-none cursor-pointer">
                             <option value="full-time">Full-time</option>
                             <option value="part-time">Part-time</option>
                             <option value="weekends">Weekends only</option>
                          </select>
                       </div>
                    </div>
                  </div>
               </section>

               {/* Links & Rating Section */}
               <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
                     <label className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#8683c3] mb-4">
                        <img src="https://www.svgrepo.com/show/512317/github-142.svg" className="w-4 h-4 opacity-70" alt="GitHub" />
                        GitHub Link
                     </label>
                     <input type="url" name="github" value={formData.github} onChange={handleChange} placeholder="github.com/username" className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-slate-700 font-bold placeholder-slate-300 outline-none" />
                  </div>
                  <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
                     <label className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#8683c3] mb-4">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>
                        Coding Rating
                     </label>
                     <input type="number" name="rating" value={formData.rating} onChange={handleChange} className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-slate-700 font-bold outline-none" />
                  </div>
               </section>

               {/* Achievements Section */}
               <section className="bg-white border border-slate-200 rounded-3xl p-8 space-y-6 shadow-sm">
                  <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                     <h3 className="text-sm font-bold text-slate-800 uppercase tracking-widest">Achievements</h3>
                  </div>
                  <textarea 
                    name="achievements" value={formData.achievements} onChange={handleChange}
                    rows={6}
                    placeholder="List your projects, awards, or hackathon wins..."
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 text-slate-700 font-medium text-lg leading-relaxed placeholder-slate-300 outline-none resize-none"
                  />
               </section>

            </form>
         </div>

      </main>

    </div>
  );
}
