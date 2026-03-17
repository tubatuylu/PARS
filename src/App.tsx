/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { BookOpen, Globe, LogOut, Settings, X } from 'lucide-react';
import Dashboard from './components/Dashboard';
import MapBot from './components/MapBot';
import GISViewer from './components/GISViewer';
import ParsLogo from './components/ParsLogo';
import AdminPanel from './components/AdminPanel';
import type { GradeLevel, Tab } from './types';

export default function App() {
  const [grade, setGrade] = useState<GradeLevel | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');

  if (!grade) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-3xl shadow-xl max-w-md w-full text-center border border-slate-100">
          <div className="flex justify-center mb-6">
            <ParsLogo />
          </div>
          <p className="text-slate-500 mb-8 text-lg mt-4">Coğrafya öğrenim platformuna hoş geldin. Lütfen sınıfını seç.</p>
          <div className="grid grid-cols-2 gap-4">
            {[9, 10, 11, 12].map((g) => (
              <button
                key={g}
                onClick={() => setGrade(g as GradeLevel)}
                className="py-4 px-6 bg-slate-50 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 border border-slate-200 rounded-2xl font-bold text-slate-700 transition-all shadow-sm"
              >
                {g}. Sınıf
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-slate-50 flex flex-col relative overflow-hidden">
      {/* Top Navbar */}
      <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 z-20 shrink-0 shadow-sm">
        <div className="flex items-center gap-3 w-48">
          <ParsLogo />
        </div>
        
        <div className="flex-1 flex justify-center gap-4">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-full font-bold transition-all ${activeTab === 'dashboard' ? 'bg-emerald-100 text-emerald-800 shadow-inner' : 'text-slate-600 hover:bg-slate-100'}`}
          >
            <BookOpen size={20} />
            Ders İçerikleri
          </button>
          <button
            onClick={() => setActiveTab('admin')}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-full font-bold transition-all ${activeTab === 'admin' ? 'bg-purple-100 text-purple-800 shadow-inner' : 'text-slate-600 hover:bg-slate-100'}`}
          >
            <Settings size={20} />
            Yönetim
          </button>
        </div>
        
        <div className="flex items-center justify-end gap-4 w-48">
          <div className="px-4 py-1.5 bg-slate-100 rounded-xl text-sm text-slate-700 font-bold border border-slate-200">
            {grade}. Sınıf
          </div>
          <button
            onClick={() => {
              setGrade(null);
              setActiveTab('dashboard');
            }}
            className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
            title="Çıkış Yap"
          >
            <LogOut size={22} />
          </button>
        </div>
      </header>

      {/* Main Content Area with Left Globe Icon */}
      <div className="flex-1 flex relative overflow-hidden">
        {/* Left Floating Globe Icon */}
        <div className="absolute left-6 bottom-6 z-50 flex flex-col gap-4 items-start">
          <button
            onClick={() => setActiveTab(activeTab === 'gis' ? 'dashboard' : 'gis')}
            className={`p-4 rounded-full shadow-2xl transition-transform hover:scale-110 ${activeTab === 'gis' ? 'bg-emerald-600 text-white' : 'bg-white text-emerald-600 border border-slate-200 hover:bg-emerald-50'}`}
            title="IAMGIS Uygulaması"
          >
            <Globe size={32} />
          </button>
        </div>

        {/* Content */}
        <main className="flex-1 overflow-y-auto w-full h-full">
          {activeTab === 'dashboard' ? (
            <div className="p-4 md:p-8 pb-24 pl-28">
              <Dashboard grade={grade} />
            </div>
          ) : activeTab === 'admin' ? (
            <div className="p-4 md:p-8 pb-24 pl-28">
              <AdminPanel grade={grade} />
            </div>
          ) : (
            <div className="w-full h-full relative">
              <GISViewer />
            </div>
          )}
        </main>
      </div>

      {/* Floating Chat Widget */}
      <MapBot grade={grade} />
    </div>
  );
}
