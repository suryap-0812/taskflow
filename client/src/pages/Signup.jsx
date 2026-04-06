import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import Button from '../component/Button';

const Signup = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    agreeToTerms: false
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    if (!formData.agreeToTerms) {
      setError('Please agree to the Terms of Service to continue.');
      setIsLoading(false);
      return;
    }

    // Simulate account creation
    setTimeout(() => {
      console.log('Account created for:', formData.fullName);
      navigate('/login');
    }, 1500);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-white selection:bg-indigo-200">
      <div className="hidden lg:flex bg-indigo-600 items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 to-indigo-800 -skew-y-12 scale-150 transform"></div>
        <div className="relative text-white space-y-8 z-10 text-center max-w-lg animate-fade-in">
          <h2 className="text-6xl font-black tracking-tighter leading-none mb-6">Build your dream project.</h2>
          <p className="text-indigo-100 text-xl font-bold leading-relaxed opacity-90">Start your 14-day free trial today. No credit card required.</p>
          <div className="pt-10 flex flex-wrap justify-center gap-6">
             {[1,2,3,4].map(i => (
               <div key={i} className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 hover:scale-110 transition-transform cursor-default flex items-center justify-center text-white/50 text-2xl font-black" style={{ animationDelay: `${i*150}ms` }}>S</div>
             ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center p-8 lg:p-24 bg-white relative">
        <NavLink to="/" className="absolute top-8 right-8 flex items-center gap-2 group">
          <span className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white text-xl font-black group-hover:rotate-12 transition-transform shadow-lg">T</span>
          <span className="text-xl font-black text-slate-800 tracking-tight">Taskflow</span>
        </NavLink>

        <div className="w-full max-w-md space-y-10">
          <div className="space-y-3">
            <h1 className="text-4xl md:text-5xl font-black text-slate-800 tracking-tighter">Get started.</h1>
            <p className="text-slate-500 font-medium text-lg">Create a new account to experience the flow.</p>
          </div>

          <form onSubmit={handleSignup} className="space-y-6">
            <div className="space-y-5">
              <div className="space-y-2">
                <label className="text-sm font-black text-slate-400 uppercase tracking-widest pl-1">Full name</label>
                <input
                  name="fullName"
                  type="text"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full px-6 py-4 bg-slate-50 border border-transparent rounded-[1.5rem] focus:bg-white focus:border-indigo-300 focus:ring-4 focus:ring-indigo-100 transition-all outline-none font-bold text-slate-800 placeholder:text-slate-300 shadow-sm"
                  placeholder="Enter your name"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-black text-slate-400 uppercase tracking-widest pl-1">Email address</label>
                <input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-6 py-4 bg-slate-50 border border-transparent rounded-[1.5rem] focus:bg-white focus:border-indigo-300 focus:ring-4 focus:ring-indigo-100 transition-all outline-none font-bold text-slate-800 placeholder:text-slate-300 shadow-sm"
                  placeholder="name@company.com"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-black text-slate-400 uppercase tracking-widest pl-1">Password</label>
                <input
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full px-6 py-4 bg-slate-50 border border-transparent rounded-[1.5rem] focus:bg-white focus:border-indigo-300 focus:ring-4 focus:ring-indigo-100 transition-all outline-none font-bold text-slate-800 placeholder:text-slate-300 shadow-sm"
                  placeholder="Create a strong password"
                  required
                />
              </div>
            </div>

            {error && <div className="p-4 bg-rose-50 text-rose-600 rounded-2xl text-sm font-bold border border-rose-100">{error}</div>}

            <div className="flex items-start gap-3 pl-1">
              <input 
                name="agreeToTerms"
                type="checkbox" 
                checked={formData.agreeToTerms}
                onChange={handleChange}
                className="w-5 h-5 mt-0.5 rounded-lg border-slate-200 text-indigo-600 focus:ring-indigo-500 cursor-pointer transition-all" 
                id="terms" 
              />
              <label htmlFor="terms" className="text-sm font-bold text-slate-500 cursor-pointer hover:text-slate-700 transition-colors leading-relaxed">
                By signing up, you agree to our <span className="text-indigo-600 underline">Terms of Service</span> and <span className="text-indigo-600 underline">Privacy Policy</span>.
              </label>
            </div>

            <Button type="submit" className="w-full py-5 bg-indigo-600 text-white rounded-[2rem] text-lg font-black shadow-xl hover:bg-indigo-700 hover:scale-[1.02] active:scale-[0.98] transition-all relative overflow-hidden group">
              {isLoading ? (
                <div className="flex items-center justify-center gap-3">
                  <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Creating your account...</span>
                </div>
              ) : (
                "Create Account"
              )}
            </Button>
          </form>

          <p className="text-center text-slate-500 font-bold text-sm tracking-tight pt-10 border-t border-slate-100">
            Already have an account? 
            <NavLink to="/login" className="text-indigo-600 hover:text-indigo-800 transition-colors pl-2 underline underline-offset-4 decoration-2">Log in here</NavLink>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
