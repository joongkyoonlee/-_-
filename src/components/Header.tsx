import React from 'react';
import { Sprout, FileText, UserCheck, HelpCircle, Database, ZoomIn } from 'lucide-react';

interface HeaderProps {
  currentView: 'home' | 'input' | 'result' | 'admin';
  setCurrentView: (view: 'home' | 'input' | 'result' | 'admin') => void;
  fontScale: number; // 1.0, 1.15, 1.3
  setFontScale: (scale: number) => void;
  onOpenGuide: () => void;
  onOpenReference: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  setCurrentView,
  fontScale,
  setFontScale,
  onOpenGuide,
  onOpenReference,
}) => {
  const cycleFontScale = () => {
    if (fontScale === 1.0) setFontScale(1.15);
    else if (fontScale === 1.15) setFontScale(1.3);
    else setFontScale(1.0);
  };

  const fontLabel = fontScale === 1.0 ? '글자 보통' : fontScale === 1.15 ? '글자 크게' : '글자 아주크게';

  return (
    <header className="bg-[#166534] text-white shadow-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-6 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Logo & Title */}
        <div 
          onClick={() => setCurrentView('home')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
            <div className="w-6 h-6 bg-[#166534] rounded-sm flex items-center justify-center text-white">
              <Sprout className="w-4 h-4 text-white" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-green-100 font-medium text-xs">농촌진흥청 RDA</span>
              <span className="text-orange-300 text-xs font-bold">전문가 모드</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white group-hover:text-green-100 transition-colors">
              AI 농작물 병해충 사진 진단 도우미
            </h1>
          </div>
        </div>

        {/* Action Controls & Navigation */}
        <div className="flex flex-wrap items-center gap-2.5 justify-center sm:justify-end">
          {/* Senior Font Size Selector */}
          <button
            onClick={cycleFontScale}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-white/15 hover:bg-white/25 active:bg-white/30 text-white rounded-xl text-xs sm:text-sm font-bold transition-all border border-white/20 shadow-xs"
            title="고령 농업인을 위한 글자 크기 조절"
          >
            <ZoomIn className="w-4 h-4 text-orange-300" />
            <span>{fontLabel}</span>
          </button>

          {/* Guide Button */}
          <button
            onClick={onOpenGuide}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-white/15 hover:bg-white/25 text-white rounded-xl text-xs sm:text-sm font-medium border border-white/20 transition-colors"
          >
            <HelpCircle className="w-4 h-4 text-green-200" />
            <span>촬영 가이드</span>
          </button>

          {/* Verified Reference Linkage Button */}
          <button
            onClick={onOpenReference}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-white/15 hover:bg-white/25 text-white rounded-xl text-xs sm:text-sm font-medium border border-white/20 transition-colors"
          >
            <Database className="w-4 h-4 text-green-200" />
            <span className="hidden sm:inline">검증자료 연계</span>
          </button>

          {/* Mode Switch: Farmer Diagnosis vs Staff Admin */}
          <div className="bg-black/20 p-1 rounded-2xl flex items-center border border-white/20 ml-1">
            <button
              onClick={() => setCurrentView('home')}
              className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-1 ${
                currentView !== 'admin'
                  ? 'bg-white text-[#166534] shadow-sm'
                  : 'text-green-100 hover:text-white'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>농가 진단</span>
            </button>
            <button
              onClick={() => setCurrentView('admin')}
              className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-1 ${
                currentView === 'admin'
                  ? 'bg-white text-[#166534] shadow-sm'
                  : 'text-green-100 hover:text-white'
              }`}
            >
              <UserCheck className="w-4 h-4" />
              <span>직원용 관리자</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
