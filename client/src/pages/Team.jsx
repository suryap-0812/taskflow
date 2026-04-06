import React from 'react';

const Team = () => {
  const members = [
    { name: 'Surya Pratap', role: 'Product Designer', status: 'Online', initials: 'SP' },
    { name: 'Aditi Sharma', role: 'Software Engineer', status: 'In meeting', initials: 'AS' },
    { name: 'Karan Mehra', role: 'Backend Developer', status: 'Away', initials: 'KM' }
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto tracking-tight">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-black text-slate-800 tracking-tight">Team Members</h1>
          <p className="text-slate-500 mt-1">Manage and invite your team members.</p>
        </div>
        <button className="px-5 py-2.5 bg-blue-600 text-white rounded-2xl text-sm font-bold shadow-lg hover:bg-blue-700 transition-colors">
          Add Member
        </button>
      </div>

      <div className="bg-white border border-slate-100 rounded-3xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-50 bg-slate-50/50">
                <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Name</th>
                <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Role</th>
                <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {members.map((m, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-6 py-6 whitespace-nowrap">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-100/50 rounded-2xl flex items-center justify-center text-blue-600 font-black text-lg group-hover:scale-105 transition-transform">
                        {m.initials}
                      </div>
                      <span className="font-bold text-slate-800">{m.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-6 text-slate-500 font-medium">{m.role}</td>
                  <td className="px-6 py-6">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${m.status === 'Online' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
                      <span className={`w-1.5 h-1.5 rounded-full mr-2 ${m.status === 'Online' ? 'bg-emerald-500' : 'bg-slate-400'}`}></span>
                      {m.status}
                    </span>
                  </td>
                  <td className="px-6 py-6 text-right">
                    <button className="p-2 text-slate-300 hover:text-slate-600 rounded-xl transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                      </svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Team;
