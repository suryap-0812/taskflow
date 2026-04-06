import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import Button from '../component/Button';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Simulate login delay
    setTimeout(() => {
      const success = login(email, password);
      if (success) {
        console.log('Login successful');
        navigate('/');
      } else {
        setError('Invalid email or password. Hint: user@gmail.com / 12345');
        setIsLoading(false);
      }
    }, 1200);
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-white selection:bg-blue-200">
      <div className="flex flex-col items-center justify-center p-8 lg:p-24 bg-white relative">
        <NavLink to="/" className="absolute top-8 left-8 flex items-center gap-2 group">
          <span className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white text-xl font-black group-hover:scale-110 transition-transform shadow-lg">T</span>
          <span className="text-xl font-black text-slate-800 tracking-tight">Taskflow</span>
        </NavLink>

        <div className="w-full max-w-md space-y-10 group">
          <div className="space-y-3">
            <h1 className="text-4xl md:text-5xl font-black text-slate-800 tracking-tighter">Welcome back.</h1>
            <p className="text-slate-500 font-medium text-lg">Log in to your account to continue.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-5">
              <div className="space-y-2">
                <label className="text-sm font-black text-slate-400 uppercase tracking-widest pl-1">Email address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-6 py-4 bg-slate-50 border border-transparent rounded-[1.5rem] focus:bg-white focus:border-blue-300 focus:ring-4 focus:ring-blue-100 transition-all outline-none font-bold text-slate-800 placeholder:text-slate-300 shadow-sm"
                  placeholder="name@company.com"
                  required
                />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center px-1">
                  <label className="text-sm font-black text-slate-400 uppercase tracking-widest">Password</label>
                  <NavLink to="/forgot-password" title="Forgot password?" className="text-xs font-black text-blue-500 hover:text-blue-700 transition-colors uppercase tracking-widest">Forgot?</NavLink>
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-6 py-4 bg-slate-50 border border-transparent rounded-[1.5rem] focus:bg-white focus:border-blue-300 focus:ring-4 focus:ring-blue-100 transition-all outline-none font-bold text-slate-800 placeholder:text-slate-300 shadow-sm"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {error && <div className="p-4 bg-rose-50 text-rose-600 rounded-2xl text-sm font-bold border border-rose-100 animate-shake">{error}</div>}

            <div className="flex items-center gap-3 pl-1">
              <input type="checkbox" className="w-5 h-5 rounded-lg border-slate-200 text-blue-600 focus:ring-blue-500 cursor-pointer" id="remember" />
              <label htmlFor="remember" className="text-sm font-bold text-slate-500 cursor-pointer hover:text-slate-700 transition-colors">Keep me signed in</label>
            </div>

            <Button type="submit" className="w-full py-5 bg-blue-600 text-white rounded-[2rem] text-lg font-black shadow-xl hover:bg-blue-700 hover:scale-[1.02] active:scale-[0.98] transition-all relative overflow-hidden group">
              {isLoading ? (
                <div className="flex items-center justify-center gap-3">
                  <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Logging in...</span>
                </div>
              ) : (
                "Log In"
              )}
            </Button>
          </form>

          <p className="text-center text-slate-500 font-bold text-sm tracking-tight pt-10">
            Don't have an account? 
            <NavLink to="/signup" className="text-blue-600 hover:text-blue-800 transition-colors pl-2 underline underline-offset-4 decoration-2">Create an account</NavLink>
          </p>
        </div>
      </div>

      <div className="hidden lg:flex bg-blue-600 items-center justify-center p-12 relative overflow-hidden">
         {/* Decorative elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-indigo-700 skew-y-12 scale-150 transform"></div>
        <div className="relative text-white space-y-8 z-10 text-center max-w-lg">
          <h2 className="text-6xl font-black tracking-tighter leading-none mb-6">Manage your flow with ease.</h2>
          <p className="text-blue-100 text-xl font-bold leading-relaxed opacity-90">Join thousands of teams who trust Taskflow for their project management needs.</p>
          <div className="pt-10 flex flex-wrap justify-center gap-4">
             {[1,2,3,4].map(i => (
               <div key={i} className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 animate-pulse" style={{ animationDelay: `${i*150}ms` }}></div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
