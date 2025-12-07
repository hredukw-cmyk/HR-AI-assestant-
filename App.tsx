import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import EmailDrafter from './components/EmailDrafter';
import ChatArea from './components/ChatArea';
import InterviewPrep from './components/InterviewPrep';
import JobDescription from './components/JobDescription';
import Dashboard from './components/Dashboard';
import CompanyProfile from './components/CompanyProfile';
import CvAnalyzer from './components/CvAnalyzer';
import TaskManager from './components/TaskManager';
import { ToolId } from './types';

function App() {
  const [currentTool, setCurrentTool] = useState<ToolId>(ToolId.DASHBOARD);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const renderContent = () => {
    switch (currentTool) {
      case ToolId.DASHBOARD:
        return <Dashboard onNavigate={setCurrentTool} />;
      case ToolId.EMAIL_REPLY:
        return <EmailDrafter />;
      case ToolId.JOB_DESCRIPTION:
        return <JobDescription />;
      case ToolId.CV_ANALYZER:
        return <CvAnalyzer />;
      case ToolId.TASK_MANAGER:
        return <TaskManager />;
      case ToolId.POLICY_CHAT:
        return (
          <ChatArea 
            title="مساعد السياسات والاستفسارات" 
            placeholder="اسأل عن قانون العمل، كتابة اللوائح، أو إجراءات الموارد البشرية..."
          />
        );
      case ToolId.INTERVIEW_PREP:
        return <InterviewPrep />;
      case ToolId.COMPANY_PROFILE:
        return <CompanyProfile />;
      default:
        return <Dashboard onNavigate={setCurrentTool} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
      <Sidebar 
        currentTool={currentTool} 
        onSelectTool={setCurrentTool}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />

      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {/* Mobile Header */}
        <div className="md:hidden bg-white border-b border-slate-200 p-4 flex items-center justify-between z-10">
          <h1 className="text-lg font-bold text-slate-800">موارد AI</h1>
          <button 
            onClick={() => setIsMobileMenuOpen(true)}
            className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          </button>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 overflow-auto scroll-smooth">
          <div className="p-4 md:p-8 max-w-7xl mx-auto w-full">
            {renderContent()}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;