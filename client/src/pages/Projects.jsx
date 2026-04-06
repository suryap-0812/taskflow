import React from 'react';

const Projects = () => {
  const projects = [
    { title: 'Marketing Campaign', tasks: 12, completed: 8, progress: 67, color: 'bg-blue-600' },
    { title: 'New Web Interface', tasks: 24, completed: 15, progress: 62, color: 'bg-indigo-600' },
    { title: 'App Redesign', tasks: 18, completed: 18, progress: 100, color: 'bg-emerald-600' }
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-black text-slate-800 tracking-tight">Projects</h1>
          <p className="text-slate-500 mt-1">Manage and track your ongoing projects.</p>
        </div>
        <button className="px-5 py-2.5 bg-blue-600 text-white rounded-2xl text-sm font-bold shadow-lg hover:bg-blue-700 transition-colors">
          New Project
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((p, i) => (
          <div key={i} className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col h-full hover:shadow-xl transition-shadow cursor-pointer group">
            <div className="flex items-center justify-between mb-6">
              <div className={`w-12 h-12 ${p.color} rounded-2xl flex items-center justify-center text-white shadow-inner group-hover:scale-110 transition-transform`}>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2z" />
                </svg>
              </div>
              <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${p.progress === 100 ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
                {p.progress === 100 ? 'Completed' : 'In Progress'}
              </span>
            </div>
            
            <h3 className="text-xl font-bold text-slate-800 mb-2 truncate group-hover:text-blue-600 transition-colors">{p.title}</h3>
            <p className="text-sm text-slate-500 mb-6">{p.tasks} total tasks</p>
            
            <div className="mt-auto">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-bold text-slate-700">{p.progress}%</span>
                <span className="text-xs text-slate-400 font-medium">{p.completed}/{p.tasks} Completed</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div 
                  className={`${p.color} h-full rounded-full transition-all duration-1000`} 
                  style={{ width: `${p.progress}%` }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
