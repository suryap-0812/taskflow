import React from 'react';

const UserProfile = () => {
  const user = {
    name: 'Surya Pratap',
    role: 'Product Designer',
    email: 'surya@taskflow.com',
    location: 'India',
    bio: 'Experienced product designer with a passion for designing clean and intuitive user interfaces.'
  };

  return (
    <div className="p-8 max-w-4xl mx-auto tracking-tight">
      <div className="bg-white border border-slate-100 rounded-[3rem] shadow-sm overflow-hidden p-8 flex flex-col md:flex-row gap-12 group">
        <div className="flex flex-col items-center">
          <div className="w-40 h-40 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-[3rem] flex items-center justify-center text-white text-6xl font-black shadow-xl group-hover:scale-105 transition-transform duration-500">
            {user.name.charAt(0)}
          </div>
          <button className="mt-8 px-6 py-2 bg-slate-100 text-slate-600 text-sm font-bold rounded-2xl hover:bg-slate-200 transition-colors">
            Upload Avatar
          </button>
        </div>
        
        <div className="flex-1 space-y-8">
          <div>
            <h1 className="text-4xl font-black text-slate-800 mb-1">{user.name}</h1>
            <p className="text-slate-500 font-bold text-sm tracking-widest uppercase">{user.role}</p>
          </div>
          
          <div className="space-y-4">
            <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-50 pb-2">About Me</h4>
            <p className="text-slate-600 leading-relaxed font-medium">{user.bio}</p>
          </div>

          <div className="grid grid-cols-2 gap-8 pt-4">
            <div>
              <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Email</h4>
              <p className="font-bold text-slate-800">{user.email}</p>
            </div>
            <div>
              <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Location</h4>
              <p className="font-bold text-slate-800">{user.location}</p>
            </div>
          </div>
          
          <div className="flex gap-4 pt-8">
            <button className="px-6 py-3 bg-blue-600 text-white rounded-2xl text-sm font-black shadow-lg hover:bg-blue-700 transition-all hover:scale-105 active:scale-95 duration-200">
              Edit Profile
            </button>
            <button className="px-6 py-3 bg-white border border-slate-200 text-slate-600 rounded-2xl text-sm font-black hover:bg-slate-50 transition-colors">
              Security
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
