import React, { useState, useEffect } from 'react';
import { Task, SubTask } from '../types';
import { generateTaskBreakdown, generateProgressReport } from '../services/geminiService';

const TaskManager: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newDueDate, setNewDueDate] = useState('');
  const [loadingTaskId, setLoadingTaskId] = useState<string | null>(null);
  
  // Report States
  const [isReportMode, setIsReportMode] = useState(false);
  const [reportContent, setReportContent] = useState('');
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);
  
  // Filter State
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');

  // Load from LocalStorage
  useEffect(() => {
    const saved = localStorage.getItem('mawarid_tasks');
    if (saved) {
      const parsed = JSON.parse(saved).map((t: any) => ({
        ...t,
        createdAt: new Date(t.createdAt),
        dueDate: t.dueDate ? new Date(t.dueDate) : undefined
      }));
      setTasks(parsed);
    }
    
    // Request notification permission
    if ("Notification" in window && Notification.permission !== "granted") {
      Notification.requestPermission();
    }
  }, []);

  // Check for deadlines periodically
  useEffect(() => {
    const checkDeadlines = () => {
      if (Notification.permission !== "granted") return;
      
      const now = new Date();
      tasks.forEach(task => {
        if (!task.isCompleted && task.dueDate) {
          const due = new Date(task.dueDate);
          const timeDiff = due.getTime() - now.getTime();
          // Notify if due within 24 hours and not notified recently (simplified logic)
          if (timeDiff > 0 && timeDiff < 24 * 60 * 60 * 1000) {
            // Ideally we'd track if we already notified for this task ID today
          }
        }
      });
    };
    
    const interval = setInterval(checkDeadlines, 60 * 60 * 1000); // Check every hour
    return () => clearInterval(interval);
  }, [tasks]);

  // Save to LocalStorage
  useEffect(() => {
    localStorage.setItem('mawarid_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!newTaskTitle.trim()) return;
    const newTask: Task = {
      id: Date.now().toString(),
      title: newTaskTitle,
      isCompleted: false,
      createdAt: new Date(),
      dueDate: newDueDate ? new Date(newDueDate) : undefined
    };
    setTasks(prev => [newTask, ...prev]);
    setNewTaskTitle('');
    setNewDueDate('');
  };

  const toggleTask = (taskId: string) => {
    setTasks(prev => prev.map(t => 
      t.id === taskId ? { ...t, isCompleted: !t.isCompleted } : t
    ));
  };

  const deleteTask = (taskId: string) => {
    if (window.confirm('هل أنت متأكد من حذف هذه المهمة؟')) {
      setTasks(prev => prev.filter(t => t.id !== taskId));
    }
  };

  const handleAiBreakdown = async (taskId: string, title: string) => {
    setLoadingTaskId(taskId);
    try {
      const steps = await generateTaskBreakdown(title);
      const subTasks: SubTask[] = steps.map((step, idx) => ({
        id: `${taskId}_sub_${idx}`,
        text: step,
        isCompleted: false
      }));

      setTasks(prev => prev.map(t => 
        t.id === taskId ? { ...t, subTasks: subTasks } : t
      ));
    } catch (e) {
      alert("حدث خطأ أثناء تقسيم المهمة");
    } finally {
      setLoadingTaskId(null);
    }
  };

  const handleGenerateReport = async () => {
    setIsGeneratingReport(true);
    setIsReportMode(true);
    try {
      const report = await generateProgressReport(tasks);
      setReportContent(report);
    } catch (e) {
      setReportContent("فشل في توليد التقرير.");
    } finally {
      setIsGeneratingReport(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const toggleSubTask = (taskId: string, subTaskId: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id !== taskId) return t;
      if (!t.subTasks) return t;
      
      const newSubTasks = t.subTasks.map(st => 
        st.id === subTaskId ? { ...st, isCompleted: !st.isCompleted } : st
      );
      
      const allDone = newSubTasks.every(st => st.isCompleted);
      
      return { ...t, subTasks: newSubTasks, isCompleted: allDone };
    }));
  };

  const getProgress = (t: Task) => {
    if (!t.subTasks || t.subTasks.length === 0) return t.isCompleted ? 100 : 0;
    const completedCount = t.subTasks.filter(st => st.isCompleted).length;
    return Math.round((completedCount / t.subTasks.length) * 100);
  };

  const isOverdue = (task: Task) => {
    if (!task.dueDate || task.isCompleted) return false;
    return new Date(task.dueDate) < new Date();
  };

  // Filter Tasks
  const filteredTasks = tasks.filter(t => {
    if (filter === 'pending') return !t.isCompleted;
    if (filter === 'completed') return t.isCompleted;
    return true;
  });

  // Stats
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.isCompleted).length;
  const overdueTasks = tasks.filter(t => isOverdue(t)).length;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  if (isReportMode) {
    return (
      <div className="max-w-4xl mx-auto bg-white min-h-screen">
        {/* Print Controls - Hidden when printing */}
        <div className="p-4 border-b border-slate-200 flex justify-between items-center no-print sticky top-0 bg-white z-10 shadow-sm">
          <button 
            onClick={() => setIsReportMode(false)}
            className="text-slate-600 hover:text-slate-900 font-medium flex items-center gap-2"
          >
            ← العودة للمهام
          </button>
          <div className="flex gap-3">
            <button 
              onClick={handleGenerateReport}
              disabled={isGeneratingReport}
              className="px-4 py-2 bg-indigo-50 text-indigo-700 rounded-lg hover:bg-indigo-100 transition-colors text-sm font-bold"
            >
              🔄 تحديث التقرير
            </button>
            <button 
              onClick={handlePrint}
              disabled={isGeneratingReport}
              className="px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-700 transition-colors text-sm font-bold flex items-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0110.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0l.229 2.523a1.125 1.125 0 01-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0021 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 00-1.913-.247M6.34 18H5.25A2.25 2.25 0 013 15.75V9.456c0-1.081.768-2.015 1.837-2.175a48.041 48.041 0 011.913-.247m10.5 0a48.536 48.536 0 00-10.5 0m10.5 0V3.375c0-.621-.504-1.125-1.125-1.125h-8.25c-.621 0-1.125.504-1.125 1.125v3.659M18 10.5h.008v.008H18V10.5zm-3 0h.008v.008H15V10.5z" />
              </svg>
              طباعة التقرير
            </button>
          </div>
        </div>

        {/* Report Content */}
        <div className="p-8 md:p-12 print:p-0">
          {isGeneratingReport ? (
             <div className="flex flex-col items-center justify-center py-20 text-slate-500">
               <svg className="animate-spin h-10 w-10 mb-4 text-indigo-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <p className="text-lg">جاري تحليل البيانات وكتابة التقرير...</p>
             </div>
          ) : (
            <div className="prose prose-lg prose-indigo max-w-none print:prose-black">
               <div className="mb-8 border-b pb-4">
                 <h1 className="text-3xl font-bold mb-2">موارد AI</h1>
                 <p className="text-slate-500">نظام إدارة الموارد البشرية الذكي</p>
               </div>
               <div className="whitespace-pre-line text-justify leading-relaxed">
                 {reportContent}
               </div>
               <div className="mt-12 pt-8 border-t border-slate-200 text-sm text-slate-400 flex justify-between">
                 <span>تم إنشاء التقرير بواسطة الذكاء الاصطناعي</span>
                 <span>{new Date().toLocaleDateString('ar-SA')}</span>
               </div>
            </div>
          )}
        </div>
        
        {/* Print Styles */}
        <style>{`
          @media print {
            .no-print { display: none !important; }
            body { background-color: white !important; }
            nav, aside { display: none !important; }
            .prose { font-size: 12pt; }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      
      {/* Top Stats Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-2">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center">
          <span className="text-3xl font-bold text-slate-800">{completionRate}%</span>
          <span className="text-xs text-slate-500 font-medium">نسبة الإنجاز</span>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center">
          <span className="text-3xl font-bold text-indigo-600">{totalTasks}</span>
          <span className="text-xs text-slate-500 font-medium">إجمالي المهام</span>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center">
          <span className="text-3xl font-bold text-emerald-500">{completedTasks}</span>
          <span className="text-xs text-slate-500 font-medium">مكتملة</span>
        </div>
        <div className={`bg-white p-4 rounded-2xl border shadow-sm flex flex-col items-center ${overdueTasks > 0 ? 'border-red-200 bg-red-50' : 'border-slate-200'}`}>
          <span className={`text-3xl font-bold ${overdueTasks > 0 ? 'text-red-600' : 'text-slate-800'}`}>{overdueTasks}</span>
          <span className={`text-xs font-medium ${overdueTasks > 0 ? 'text-red-600' : 'text-slate-500'}`}>مهام متأخرة</span>
        </div>
      </div>

      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-800 mb-2">لوحة المهام الذكية ✅</h2>
          <p className="text-slate-600">نظّم أولوياتك واستخدم الذكاء الاصطناعي لتحسين الإنتاجية.</p>
        </div>
        
        <div className="flex gap-2">
           <button
             onClick={handleGenerateReport}
             className="bg-slate-800 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-slate-700 transition-colors shadow-lg flex items-center gap-2"
           >
             <span>📄</span>
             <span>إنشاء تقرير إنجاز</span>
           </button>
        </div>
      </header>

      {/* Add Task Input */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 flex flex-col md:flex-row gap-3">
        <input
          type="text"
          value={newTaskTitle}
          onChange={(e) => setNewTaskTitle(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addTask()}
          placeholder="أضف مهمة جديدة... (مثلاً: تجهيز رواتب هذا الشهر)"
          className="flex-1 p-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500"
        />
        <div className="md:w-48">
          <input 
            type="date" 
            value={newDueDate}
            onChange={(e) => setNewDueDate(e.target.value)}
            className="w-full p-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 text-slate-600"
          />
        </div>
        <button
          onClick={addTask}
          disabled={!newTaskTitle.trim()}
          className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-colors disabled:opacity-50 flex items-center justify-center"
        >
          <span className="text-xl leading-none">+</span>
        </button>
      </div>

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto pb-2">
         <button 
           onClick={() => setFilter('all')}
           className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-colors ${filter === 'all' ? 'bg-indigo-100 text-indigo-700' : 'bg-white text-slate-500 hover:bg-slate-50'}`}
         >
           الكل
         </button>
         <button 
           onClick={() => setFilter('pending')}
           className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-colors ${filter === 'pending' ? 'bg-indigo-100 text-indigo-700' : 'bg-white text-slate-500 hover:bg-slate-50'}`}
         >
           قيد التنفيذ
         </button>
         <button 
           onClick={() => setFilter('completed')}
           className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-colors ${filter === 'completed' ? 'bg-indigo-100 text-indigo-700' : 'bg-white text-slate-500 hover:bg-slate-50'}`}
         >
           المكتملة
         </button>
      </div>

      {/* Tasks List */}
      <div className="space-y-4">
        {filteredTasks.length === 0 && (
           <div className="text-center py-12 text-slate-400">
             <span className="text-6xl block mb-4 opacity-30">📋</span>
             <p>لا توجد مهام مطابقة للفلتر.</p>
           </div>
        )}

        {filteredTasks.map((task) => {
          const overdue = isOverdue(task);
          return (
            <div 
              key={task.id} 
              className={`bg-white rounded-2xl p-5 shadow-sm border transition-all ${
                task.isCompleted 
                  ? 'border-slate-200 bg-slate-50 opacity-75' 
                  : overdue 
                    ? 'border-red-200 bg-white ring-1 ring-red-100' 
                    : 'border-indigo-100 hover:shadow-md'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 flex-1">
                  <button 
                    onClick={() => toggleTask(task.id)}
                    className={`mt-1 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors flex-shrink-0 ${
                      task.isCompleted 
                        ? 'bg-green-500 border-green-500 text-white' 
                        : 'border-slate-300 text-transparent hover:border-indigo-500'
                    }`}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                      <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                    </svg>
                  </button>
                  
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className={`text-lg font-bold ${task.isCompleted ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
                        {task.title}
                      </h3>
                      {overdue && (
                        <span className="bg-red-100 text-red-600 text-[10px] px-2 py-0.5 rounded-full font-bold">
                          ⚠️ متأخرة
                        </span>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-4 text-xs text-slate-400 mt-1">
                       <span>📅 أضيفت: {task.createdAt.toLocaleDateString('ar-SA')}</span>
                       {task.dueDate && (
                         <span className={`flex items-center gap-1 ${overdue ? 'text-red-500 font-bold' : 'text-slate-500'}`}>
                           ⏰ استحقاق: {task.dueDate.toLocaleDateString('ar-SA')}
                         </span>
                       )}
                    </div>
                    
                    {/* Subtasks Section */}
                    {task.subTasks && task.subTasks.length > 0 && (
                      <div className="mt-4 space-y-2 bg-slate-50 p-3 rounded-lg border border-slate-100">
                        <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                          <span>خطوات التنفيذ:</span>
                          <span>{getProgress(task)}%</span>
                        </div>
                        {/* Progress Bar */}
                        <div className="w-full bg-slate-200 rounded-full h-1.5 mb-3">
                          <div 
                            className={`h-1.5 rounded-full transition-all duration-500 ${task.isCompleted ? 'bg-green-500' : 'bg-indigo-500'}`} 
                            style={{ width: `${getProgress(task)}%` }}
                          ></div>
                        </div>

                        {task.subTasks.map(st => (
                          <div key={st.id} className="flex items-center gap-2">
                             <input 
                               type="checkbox" 
                               checked={st.isCompleted} 
                               onChange={() => toggleSubTask(task.id, st.id)}
                               className="rounded text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                             />
                             <span className={`text-sm ${st.isCompleted ? 'text-slate-400 line-through' : 'text-slate-700'}`}>
                               {st.text}
                             </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                   <button 
                    onClick={() => deleteTask(task.id)}
                    className="text-slate-400 hover:text-red-500 p-2 rounded-lg hover:bg-red-50 transition-colors"
                    title="حذف المهمة"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                    </svg>
                  </button>
                  
                  {(!task.subTasks || task.subTasks.length === 0) && !task.isCompleted && (
                    <button
                      onClick={() => handleAiBreakdown(task.id, task.title)}
                      disabled={loadingTaskId === task.id}
                      className="flex items-center justify-center gap-1 bg-indigo-100 text-indigo-700 px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-indigo-200 transition-colors"
                      title="استخدم الذكاء الاصطناعي لتقسيم المهمة"
                    >
                      {loadingTaskId === task.id ? (
                        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                      ) : (
                        <>
                          <span>✨</span>
                          <span>تقسيم</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TaskManager;