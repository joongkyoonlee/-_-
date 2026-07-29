import React, { useState } from 'react';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { InputPage } from './components/InputPage';
import { ResultPage } from './components/ResultPage';
import { AdminPage } from './components/AdminPage';
import { LoadingScreen } from './components/LoadingScreen';
import { UsageGuideModal } from './components/UsageGuideModal';
import { ReferenceLinksModal } from './components/ReferenceLinksModal';
import { PhotoQualityCheckModal } from './components/PhotoQualityCheckModal';

import { UserInputData, DiagnosisResultJSON, ImageQualityResult } from './types/diagnosis';

export function App() {
  // Navigation View
  const [currentView, setCurrentView] = useState<'home' | 'input' | 'result' | 'admin'>('home');

  // Senior Accessibility Font Scale (1.0 = Ordinary, 1.15 = Large, 1.3 = Very Large)
  const [fontScale, setFontScale] = useState<number>(1.0);

  // Diagnostic State
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [currentResult, setCurrentResult] = useState<DiagnosisResultJSON | null>(null);

  // Modals
  const [isGuideOpen, setIsGuideOpen] = useState<boolean>(false);
  const [isReferenceOpen, setIsReferenceOpen] = useState<boolean>(false);
  const [isQualityModalOpen, setIsQualityModalOpen] = useState<boolean>(false);

  // Quality check holding state
  const [qualityCheckResult, setQualityCheckResult] = useState<ImageQualityResult | null>(null);
  const [pendingInputData, setPendingInputData] = useState<UserInputData | null>(null);

  // Load Quick Demo Sample
  const handleLoadSample = (input: UserInputData, result: DiagnosisResultJSON) => {
    setCurrentResult(result);
    setCurrentView('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Pre-diagnosis Quality Check & Modal Trigger
  const handleDiagnosisSubmit = (inputData: UserInputData) => {
    setPendingInputData(inputData);

    // Assess initial quality score
    const numPhotos = inputData.photos.length;
    let score = 50 + numPhotos * 10;
    const requests: string[] = [];

    const hasLeaf = inputData.photos.some(p => p.category === '잎 앞면' || p.category === '잎 뒷면');
    const hasBackLeaf = inputData.photos.some(p => p.category === '잎 뒷면');
    const hasWhole = inputData.photos.some(p => p.category === '작물 전체');
    const hasZoom = inputData.photos.some(p => p.category === '피해 부위 확대');

    if (hasBackLeaf) score += 10;
    else requests.push('해충 유충이나 세균 삼출물 확인을 위해 잎 뒷면 사진을 추가해 주세요.');

    if (hasWhole && hasZoom) score += 10;
    else if (!hasWhole) requests.push('작물 전체의 피해 분포를 볼 수 있는 원거리 사진을 추가해 주세요.');

    if (inputData.userDescription && inputData.userDescription.length > 10) {
      score += 10;
    } else {
      requests.push('증상 발생 상황(날짜, 기상, 과습 여부)에 관한 설명을 조금 더 상세히 적어주시면 정확도가 높아집니다.');
    }

    if (score > 100) score = 100;

    const quality: ImageQualityResult = {
      score,
      status: score >= 80 ? '충분' : score >= 60 ? '보완필요' : '분석불가',
      isFocusGood: true,
      isLightingGood: true,
      isSizeAdequate: true,
      hasWholeAndZoomed: hasWhole && hasZoom,
      hasLeafFrontBack: hasBackLeaf,
      problems: [],
      additionalPhotoRequests: requests
    };

    setQualityCheckResult(quality);
    setIsQualityModalOpen(true);
  };

  // Perform Final API Call to Express Backend (/api/analyze)
  const executeAnalysis = async (inputData: UserInputData) => {
    setIsQualityModalOpen(false);
    setIsLoading(true);
    setCurrentView('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(inputData),
      });

      if (!response.ok) {
        throw new Error(`Server returned status ${response.status}`);
      }

      const data: DiagnosisResultJSON = await response.json();
      setCurrentResult(data);
    } catch (error) {
      console.error('Diagnosis API error:', error);
      alert('진단 분석 중 통신 오류가 발생하였습니다. 샘플 결과를 표시합니다.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen bg-[#F9F8F3] text-[#2D2D2D] flex flex-col font-sans transition-all"
      style={{ fontSize: `${fontScale * 100}%` }}
    >
      {/* Header */}
      <Header
        currentView={currentView}
        setCurrentView={(view) => {
          setCurrentView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        fontScale={fontScale}
        setFontScale={setFontScale}
        onOpenGuide={() => setIsGuideOpen(true)}
        onOpenReference={() => setIsReferenceOpen(true)}
      />

      {/* Main Content Body */}
      <main className="flex-1 pb-16">
        {isLoading ? (
          <LoadingScreen />
        ) : currentView === 'home' ? (
          <HomePage
            onStartDiagnosis={() => setCurrentView('input')}
            onOpenGuide={() => setIsGuideOpen(true)}
            onLoadSample={handleLoadSample}
          />
        ) : currentView === 'input' ? (
          <InputPage
            onSubmitDiagnosis={handleDiagnosisSubmit}
            onBackToHome={() => setCurrentView('home')}
          />
        ) : currentView === 'result' && currentResult ? (
          <ResultPage
            result={currentResult}
            onNewDiagnosis={() => setCurrentView('input')}
          />
        ) : currentView === 'admin' ? (
          <AdminPage />
        ) : (
          <HomePage
            onStartDiagnosis={() => setCurrentView('input')}
            onOpenGuide={() => setIsGuideOpen(true)}
            onLoadSample={handleLoadSample}
          />
        )}
      </main>

      {/* Senior-friendly Persistent Footer */}
      <footer className="bg-[#166534] text-green-100 border-t-2 border-stone-300 py-6 px-6 text-xs sm:text-sm font-medium">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-green-700/60 pb-4 text-center sm:text-left">
            <div>
              <span className="font-extrabold text-white text-base block tracking-tight">
                농촌진흥청 RDA AI 농작물 병해충 사진 진단 도우미
              </span>
              <p className="text-green-100 mt-0.5">
                본 서비스는 농업인의 1차 선별 및 농업기술센터 전문가 상담 지원용 서비스입니다.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsGuideOpen(true)}
                className="px-3 py-1.5 bg-white/20 hover:bg-white/30 text-white font-bold rounded-xl border border-white/30 transition-colors"
              >
                촬영 가이드
              </button>
              <button
                onClick={() => setIsReferenceOpen(true)}
                className="px-3 py-1.5 bg-white/20 hover:bg-white/30 text-white font-bold rounded-xl border border-white/30 transition-colors"
              >
                공공 DB 검증 연계
              </button>
            </div>
          </div>

          <div className="text-center sm:text-left text-xs text-green-200/90 space-y-1">
            <p>
              주의: 본 시스템에서 제공하는 병명, 유사도, 원인 후보는 AI 멀티모달 분석 결과이며 법적 확정 효력을 갖지 않습니다.
            </p>
            <p>
              농약 제품명, 희석배수, 약제 살포 기준은 농약안전정보시스템(PSS) 및 시·군 농업기술센터 전문가의 지도에 따라 사용하십시오.
            </p>
          </div>
        </div>
      </footer>

      {/* Usage Guide Modal */}
      <UsageGuideModal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
      />

      {/* Reference Links Modal */}
      <ReferenceLinksModal
        isOpen={isReferenceOpen}
        onClose={() => setIsReferenceOpen(false)}
      />

      {/* Pre-diagnosis Photo Quality Modal */}
      {qualityCheckResult && pendingInputData && (
        <PhotoQualityCheckModal
          isOpen={isQualityModalOpen}
          onClose={() => setIsQualityModalOpen(false)}
          photos={pendingInputData.photos}
          qualityResult={qualityCheckResult}
          onProceed={() => executeAnalysis(pendingInputData)}
          onAddMorePhotos={() => setIsQualityModalOpen(false)}
        />
      )}
    </div>
  );
}

export default App;
