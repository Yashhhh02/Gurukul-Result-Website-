import { ReactNode } from 'react';
import Sidebar from '@/components/admin/Sidebar';
import { ThemeToggle } from '@/components/admin/ThemeToggle';

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-screen print:h-auto bg-gray-50 dark:bg-slate-950 text-gray-900 dark:text-slate-50 overflow-hidden print:overflow-visible font-sans transition-colors duration-300">
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden print:overflow-visible">
        {/* Top Gradient Accent Line */}
        <div className="h-[3px] bg-gradient-to-r from-[#03045E] via-[#023E8A] via-[#0077B6] to-[#00B4D8] w-full shrink-0 print:hidden" />
        <header className="h-16 bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-800 flex items-center justify-between px-6 shrink-0 z-10 transition-colors duration-300 print:hidden">
          <div className="flex items-center gap-3">
            <img
              src="/gurukul-logo.png"
              alt="Gurukul Vidyapeeth Logo"
              className="w-9 h-9 object-contain rounded-full border border-gray-200 dark:border-slate-700 shadow-xs"
            />
            <div>
              <h2 className="text-base font-bold bg-gradient-to-r from-[#03045E] to-[#0077B6] dark:from-[#90E0EF] dark:to-white bg-clip-text text-transparent leading-tight">Gurukul Vidyapeeth</h2>
              <p className="text-xs text-gray-500 dark:text-slate-400">Admin Portal Management</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#03045E] via-[#023E8A] to-[#0077B6] text-white font-bold flex items-center justify-center shadow-md">
              A
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto print:overflow-visible p-6 print:p-0 bg-gray-50/50 dark:bg-slate-950 transition-colors duration-300">
          {children}
        </main>
      </div>
    </div>
  );
}
