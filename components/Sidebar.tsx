import React from 'react';
import { ToolId } from '../types';

interface SidebarProps {
  currentTool: ToolId;
  onSelectTool: (tool: ToolId) => void;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (isOpen: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentTool, onSelectTool, isMobileMenuOpen, setIsMobileMenuOpen }) => {
  
  const menuItems = [
    { id: ToolId.DASHBOARD, label: 'لوحة التحكم', icon: '📊' },
    { id: ToolId.TASK_MANAGER, label: 'إدارة المهام', icon: '✅' },
    { id: ToolId.EMAIL_REPLY, label: 'الرد الذكي', icon: '✉️' },
    { id: ToolId.CV_ANALYZER, label: 'تحليل السير الذاتية', icon: '🕵️‍♂️' },
    { id: ToolId.JOB_DESCRIPTION, label: 'الوصف الوظيفي', icon: '📝' },
    { id: ToolId.POLICY_CHAT, label: 'مساعد السياسات', icon: '⚖️' },
    { id: ToolId.INTERVIEW_PREP, label: 'أسئلة المقابلات', icon: '🤝' },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside className={`
        fixed inset-y-0 right-0 z-30 w-64 bg-slate-900 text-white transform transition-transform duration-300 ease-in-out
        md:translate-x-0 md:static md:h-screen flex flex-col
        ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}
      `}>
        <div className="p-6 border-b border-slate-700 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-xl font-bold shadow-lg">
              م
            </div>
            <h1 className="text-xl font-bold">موارد AI</h1>
          </div>
          <button 
            onClick={() => setIsMobileMenuOpen(false)}
            className="md:hidden text-slate-400 hover:text-white"
          >
            ✕
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                onSelectTool(item.id);
                setIsMobileMenuOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                currentTool === item.id 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/50 font-medium' 
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Settings Link */}
        <div className="p-4 border-t border-slate-700">
           <button
              onClick={() => {
                onSelectTool(ToolId.COMPANY_PROFILE);
                setIsMobileMenuOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                currentTool === ToolId.COMPANY_PROFILE
                  ? 'bg-slate-700 text-white' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <span className="text-xl">⚙️</span>
              <span>الإعدادات والملف</span>
            </button>
            <div className="mt-4 text-center text-xs text-slate-500">
              v1.4.0 • Gemini 2.5 Flash
            </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;