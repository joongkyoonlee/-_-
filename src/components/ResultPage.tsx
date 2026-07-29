import React, { useState } from 'react';
import { ShieldAlert, AlertTriangle, CheckCircle2, ArrowLeft, FileText, Info, AlertOctagon, HelpCircle, Share2, Printer, Sprout, Check } from 'lucide-react';
import { DiagnosisResultJSON } from '../types/diagnosis';
import { ImageComparison } from './ImageComparison';
import { ExpertReportModal } from './ExpertReportModal';

interface ResultPageProps {
  result: DiagnosisResultJSON;
  onNewDiagnosis: () => void;
}

export const ResultPage: React.FC<ResultPageProps> = ({ result, onNewDiagnosis }) => {
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);

  const mainPhotoUrl =
    result.inputData?.photos?.[0]?.url ||
    'https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?auto=format&fit=crop&w=800&q=80';

  const riskBadgeStyle =
    result.risk.level === '긴급'
      ? 'bg-red-500 text-white border-red-600'
      : result.risk.level === '높음'
      ? 'bg-orange-500 text-white border-orange-600'
      : result.risk.level === '보통'
      ? 'bg-amber-500 text-white border-amber-600'
      : 'bg-[#166534] text-white border-green-700';

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-6 text-[#2D2D2D]">
      {/* Top Action Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-200 pb-4">
        <button
          onClick={onNewDiagnosis}
          className="flex items-center gap-2 text-stone-700 hover:text-[#166534] font-bold text-base transition-colors self-start sm:self-auto"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>새 진단 신청하기</span>
        </button>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsReportModalOpen(true)}
            className="flex items-center gap-2 px-5 py-2.5 bg-[#166534] hover:bg-[#0E4F26] text-white font-bold rounded-2xl shadow-sm transition-all text-sm"
          >
            <FileText className="w-4 h-4 text-orange-300" />
            <span>📄 진단서 PDF 저장 / 기술센터 제출용 자료</span>
          </button>
        </div>
      </div>

      {/* Mandatory Disclaimer Banner */}
      <div className="p-4 bg-amber-50/90 border-l-4 border-amber-500 rounded-2xl text-xs sm:text-sm text-amber-950 flex items-start gap-3 border border-amber-200/60 shadow-xs">
        <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
        <div className="space-y-0.5">
          <strong className="text-sm text-amber-900 block font-bold">
            [안내] 본 AI 멀티모달 분석은 1차 참고용 진단 자료입니다.
          </strong>
          <p className="text-amber-800">
            농약 살포 및 희석배수 결정은 전문가 확인 후 시행하십시오. 정확한 최종 확정은 가까운 시·군 농업기술센터 상담을 권장합니다.
          </p>
        </div>
      </div>

      {/* Bento Grid Top Section: Summary & Action Buttons */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Bento Tile 1: Analysis Summary */}
        <section className="lg:col-span-8 bg-white rounded-3xl border-2 border-stone-200 p-6 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-200 pb-3">
            <div>
              <span className="text-xs font-bold text-[#166534] bg-green-50 px-3 py-1 rounded-full border border-green-200">
                접수번호 #{result.id}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 mt-1">
                {result.crop.userInput} 분석 요약 정보
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <span className={`px-4 py-1.5 rounded-full text-sm font-bold border shadow-xs ${riskBadgeStyle}`}>
                위험도 {result.risk.level}
              </span>
            </div>
          </div>

          {/* 4 Stat Boxes (Bento Tile Style) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 bg-stone-50 rounded-2xl border border-stone-100">
              <p className="text-stone-500 text-xs font-bold uppercase tracking-wider">대상 작물</p>
              <p className="text-lg font-bold text-stone-900 mt-0.5">{result.crop.userInput}</p>
            </div>
            <div className="p-3 bg-stone-50 rounded-2xl border border-stone-100">
              <p className="text-stone-500 text-xs font-bold uppercase tracking-wider">사진 품질</p>
              <p className="text-lg font-bold text-green-700 mt-0.5">{result.imageQuality.score}점 ({result.imageQuality.status})</p>
            </div>
            <div className="p-3 bg-red-50 rounded-2xl border border-red-100">
              <p className="text-red-400 text-xs font-bold uppercase tracking-wider">위험도</p>
              <p className="text-lg font-bold text-red-600 mt-0.5">{result.risk.level}</p>
            </div>
            <div className="p-3 bg-blue-50 rounded-2xl border border-blue-100">
              <p className="text-blue-400 text-xs font-bold uppercase tracking-wider">신뢰도</p>
              <p className="text-lg font-bold text-blue-600 mt-0.5">{result.confidence}</p>
            </div>
          </div>

          {/* One line summary text */}
          <div className="p-4 bg-green-50/70 rounded-2xl border border-green-200 space-y-1">
            <strong className="text-xs text-[#166534] font-bold uppercase">AI 종합 요약</strong>
            <p className="text-stone-900 font-bold text-base leading-relaxed">
              {result.summary}
            </p>
          </div>
        </section>

        {/* Bento Tile 2: Immediate Action Guide & Action Buttons */}
        <section className="lg:col-span-4 flex flex-col gap-4">
          <div className="bg-[#E7F3E7] rounded-3xl border-2 border-[#D1E6D1] p-5 shadow-sm flex-1 flex flex-col justify-between">
            <div>
              <h2 className="text-xl font-bold mb-3 flex items-center text-green-900">
                실시간 긴급 조치 가이드
              </h2>
              <ul className="text-sm space-y-2 text-green-800 font-medium">
                {result.safeImmediateActions.slice(0, 3).map((action, i) => (
                  <li key={i} className="flex items-start">
                    <span className="mr-2 text-[#166534] font-bold">•</span>
                    <span>{action}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Action Buttons Stack */}
          <div className="flex flex-col gap-2.5">
            <button
              onClick={() => setIsReportModalOpen(true)}
              className="w-full bg-[#166534] text-white rounded-3xl font-bold text-base shadow-md hover:bg-[#0E4F26] flex items-center justify-center p-3.5 transition-all"
            >
              <span className="mr-2">📄</span> 진단서 PDF 저장
            </button>
            <button
              onClick={() => setIsReportModalOpen(true)}
              className="w-full bg-white border-2 border-stone-300 text-stone-800 rounded-3xl font-bold text-base shadow-xs hover:bg-stone-50 flex items-center justify-center p-3.5 transition-all"
            >
              <span className="mr-2">👩‍🌾</span> 전문가 상담 의뢰
            </button>
          </div>
        </section>
      </div>

      {/* Bento Grid Middle Section: Nano Banana Image Visualizer */}
      <section>
        <ImageComparison
          originalPhotoUrl={mainPhotoUrl}
          observations={result.observations}
          cropName={result.crop.userInput}
        />
      </section>

      {/* Bento Grid Section: Disease Candidates (Top 3) */}
      <section className="bg-white rounded-3xl border-2 border-stone-200 p-6 shadow-sm space-y-5">
        <div className="flex items-center justify-between border-b border-stone-200 pb-3">
          <h2 className="text-xl font-bold text-stone-900 flex items-center gap-2">
            <span className="w-2.5 h-6 bg-[#166534] rounded-full"></span>
            병해충 원인 후보 (Top 3)
          </h2>
          <span className="text-xs text-stone-500 font-bold">AI 유사도 점수 기준</span>
        </div>

        <div className="space-y-4">
          {result.causeCandidates.map((cand) => (
            <div
              key={cand.rank}
              className={`p-5 rounded-2xl relative transition-all ${
                cand.rank === 1
                  ? 'border-2 border-[#166534] bg-white shadow-xs'
                  : 'border border-stone-200 bg-stone-50/60 opacity-90'
              }`}
            >
              {cand.rank === 1 && (
                <div className="absolute -top-3 left-4 bg-[#166534] text-white text-xs px-3 py-1 rounded-full font-bold uppercase">
                  제1순위 ({cand.similarityScore}%)
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-200 pb-3 pt-1">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-stone-500">제{cand.rank}순위</span>
                    <h3 className="text-lg font-bold text-stone-900">{cand.name}</h3>
                    <span className="bg-stone-200 text-stone-800 text-xs px-2 py-0.5 rounded font-bold">
                      {cand.category}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs text-stone-500 font-bold">AI 유사도:</span>
                  <span className="text-xl font-extrabold text-[#166534]">{cand.similarityScore}%</span>
                </div>
              </div>

              {/* Supporting details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 text-xs sm:text-sm">
                <div className="p-3 bg-green-50/60 rounded-xl border border-green-200">
                  <strong className="text-[#166534] font-bold block mb-1">근거 (일치 특징):</strong>
                  <ul className="list-disc list-inside space-y-0.5 text-stone-800">
                    {cand.supportingEvidence.map((ev, i) => (
                      <li key={i}>{ev}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-3 bg-stone-100 rounded-xl border border-stone-200">
                  <strong className="text-stone-700 font-bold block mb-1">불일치 및 점검사항:</strong>
                  {cand.conflictingEvidence.length > 0 ? (
                    <ul className="list-disc list-inside space-y-0.5 text-stone-600">
                      {cand.conflictingEvidence.map((cev, i) => (
                        <li key={i}>{cev}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-stone-500">특이 불일치 사항 없음</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Printable / View Expert Report Modal */}
      <ExpertReportModal
        isOpen={isReportModalOpen}
        onClose={() => setIsReportModalOpen(false)}
        result={result}
      />
    </div>
  );
};
