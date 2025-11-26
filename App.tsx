import React, { useState } from 'react';
import { Menu, X, BookOpen } from 'lucide-react';
import ArticleContent from './components/ArticleContent';
import Navigation from './components/Navigation';

const App: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#fdfbf7] font-sans text-gray-900">
      {/* Mobile Header */}
      <div className="lg:hidden bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-50 px-4 py-3 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-2 font-bold text-lg">
          <BookOpen className="w-5 h-5 text-amber-500" />
          <span className="tracking-wide">Analysis Report</span>
        </div>
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-md transition-colors"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Main Container */}
      <div className="max-w-screen-2xl mx-auto flex items-start">
        
        {/* Sidebar Navigation (Desktop) - Dark Theme */}
        <aside className="hidden lg:block w-80 sticky top-0 h-screen overflow-y-auto border-r border-slate-800 bg-slate-900 p-8 shadow-2xl">
          <div className="mb-10">
            <h1 className="text-2xl font-black tracking-tight text-white mb-2 leading-none">
              <span className="text-amber-500">God</span>, <span className="text-blue-500">Code</span>,<br/>& <span className="text-emerald-500">Grift</span>
            </h1>
            <div className="h-1 w-12 bg-gradient-to-r from-amber-500 via-blue-500 to-emerald-500 rounded-full mt-4"></div>
            <p className="text-xs text-slate-400 font-medium uppercase tracking-widest mt-2">Analysis Report</p>
          </div>
          <Navigation variant="dark" />
        </aside>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 z-40 bg-white pt-20 px-6 pb-6 overflow-y-auto">
             <Navigation variant="light" onLinkClick={() => setIsMobileMenuOpen(false)} />
          </div>
        )}

        {/* Main Content Area */}
        <main className="flex-1 min-w-0 bg-[#fdfbf7]">
          <div className="max-w-4xl mx-auto px-4 sm:px-8 py-12 lg:py-16">
            <ArticleContent />
          </div>
          
          {/* Footer */}
          <footer className="border-t border-gray-200 bg-white py-12 px-4 text-center text-slate-500 text-sm">
            <p>&copy; 2025 Comprehensive Analysis. All rights reserved.</p>
          </footer>
        </main>

      </div>
    </div>
  );
};

export default App;