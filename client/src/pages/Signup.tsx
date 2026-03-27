import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Signup() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const response = await fetch('http://127.0.0.1:5000/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Signup failed');
      }

      setSuccess(true);
      setFormData({ name: '', email: '', password: '' });
    } catch (err: any) {
      setError(err.message || 'An error occurred during signup');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#8683c3] p-4 flex flex-col items-center justify-center font-sans tracking-tight">
      {/* Main App Container */}
      <div className="w-full max-w-[1280px] min-h-[750px] bg-[#0d0a15] rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative overflow-hidden flex flex-col">
        
        {/* Glow */}
        <div className="absolute top-1/2 right-[15%] -translate-y-1/2 w-[600px] h-[600px] bg-[#6754a3]/20 blur-[130px] rounded-full pointer-events-none"></div>

        {/* Header */}
        <header className="flex items-center px-12 py-10 relative z-10">
          <div className="text-xl font-bold text-white w-64 tracking-wider">TeamForge AI</div>
          <nav className="hidden md:flex gap-10 text-base text-gray-400 font-medium">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <a href="#" className="hover:text-white transition-colors">Features</a>
            <a href="#" className="hover:text-white transition-colors">Team</a>
          </nav>
        </header>

        {/* Content */}
        <main className="flex-1 flex items-center relative z-10 w-full px-12 lg:px-24 pb-12">
          <div className="w-full flex items-center justify-between gap-8 h-full">
            
            {/* Left Typography */}
            <div className="max-w-md">
              <h1 className="text-6xl font-extrabold tracking-tight text-white mb-8">SIGN UP</h1>
              <p className="text-gray-400 text-lg mb-1">Create an account!</p>
              <p className="text-gray-400 text-lg mb-12">Find your next hackathon team</p>

              <button className="flex items-center gap-4 border border-gray-600 rounded-full px-6 py-3 transition-colors mb-12 hover:bg-white/5">
                <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-6 h-6" />
                <span className="text-gray-300 font-medium">Sign up with google</span>
              </button>

              <p className="text-gray-400 text-lg">
                Already a member? <Link to="/login" className="text-white font-bold text-xl ml-2 hover:underline">Log in</Link>
              </p>
            </div>

            {/* Right Form Card */}
            <div className="w-full max-w-[480px]">
              <div className="bg-white/[0.04] backdrop-blur-2xl border border-white/[0.08] rounded-[2rem] p-10 shadow-[0_8px_32px_rgba(0,0,0,0.3)]">
                 
                 {error && (
                   <div className="mb-6 p-3 bg-red-900/30 border border-red-500/50 rounded-xl text-red-200 text-sm text-center">
                     {error}
                   </div>
                 )}
                 {success && (
                   <div className="mb-6 p-3 bg-green-900/30 border border-green-500/50 rounded-xl text-green-200 text-sm text-center">
                     Account created successfully! You can now log in.
                   </div>
                 )}

                 <form onSubmit={handleSubmit} className="space-y-5">
                   <div>
                     <label className="block text-gray-200 text-base font-medium mb-3 pl-2">Full Name</label>
                     <input 
                       type="text"
                       name="name"
                       value={formData.name}
                       onChange={handleChange}
                       required
                       placeholder="E.g. John Doe" 
                       className="w-full bg-white/[0.06] border border-transparent focus:border-[#8683c3]/50 focus:bg-white/[0.08] rounded-full px-6 py-4 outline-none text-white placeholder-gray-500 transition-all font-medium"
                     />
                   </div>

                   <div>
                     <label className="block text-gray-200 text-base font-medium mb-3 pl-2">E-Mail</label>
                     <input 
                       type="email"
                       name="email"
                       value={formData.email}
                       onChange={handleChange}
                       required
                       placeholder="E.g. user@teamforge.ai" 
                       className="w-full bg-white/[0.06] border border-transparent focus:border-[#8683c3]/50 focus:bg-white/[0.08] rounded-full px-6 py-4 outline-none text-white placeholder-gray-500 transition-all font-medium"
                     />
                   </div>
                   
                   <div>
                     <label className="block text-gray-200 text-base font-medium mb-3 pl-2">Password</label>
                     <input 
                       type="password"
                       name="password"
                       value={formData.password}
                       onChange={handleChange}
                       required
                       placeholder="E.g. user@teamforge.ai" 
                       className="w-full bg-white/[0.06] border border-transparent focus:border-[#8683c3]/50 focus:bg-white/[0.08] rounded-full px-6 py-4 outline-none text-white placeholder-gray-500 transition-all font-medium"
                     />
                   </div>

                   <button 
                     type="submit" 
                     disabled={loading}
                     className="w-full bg-[#8683c3] hover:bg-[#7774b3] text-[#0d0a15] font-bold text-lg tracking-wide rounded-full px-6 py-4 mt-8 transition-colors disabled:opacity-50 flex items-center justify-center shadow-lg"
                   >
                     {loading ? 'SIGNING UP...' : 'SIGN UP'}
                   </button>
                 </form>
              </div>
            </div>

          </div>
        </main>
      </div>

      {/* Footer Outside */}
      <footer className="mt-8 text-white font-medium flex items-center justify-center gap-2">
        <span className="text-xl">©</span> <span>Copyright 2026</span>
      </footer>
    </div>
  );
}
