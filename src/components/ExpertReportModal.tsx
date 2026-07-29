import React from 'react';
import { X, Printer, ShieldCheck, FileCheck2, AlertTriangle, Building2, Sprout } from 'lucide-react';
import { DiagnosisResultJSON } from '../types/diagnosis';

interface ExpertReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  result: DiagnosisResultJSON;
}

export const ExpertReportModal: React.FC<ExpertReportModalProps> = ({ isOpen, onClose, result }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const input = result.inputData;
  const mainPhotoUrl = input?.photos?.[0]?.url || 'https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?auto=format&fit=crop&w=800&q=80';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/70 backdrop-blur-xs overflow-y-auto print:p-0 print:bg-white print:static">
      <div className="bg-white rounded-3xl max-w-4xl w-full p-6 sm:p-8 shadow-2xl border-2 border-emerald-700 space-y-6 max-h-[92vh] overflow-y-auto print:max-h-none print:shadow-none print:border-none print:rounded-none">
        
        {/* Printable Header Controls */}
        <div className="flex items-center justify-between pb-4 border-b-2 border-emerald-800 print:hidden">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-emerald-800 text-white rounded-2xl">
              <Building2 className="w-7 h-7" />
            </div>
            <div>
              <span className="text-xs text-emerald-800 font-extrabold uppercase tracking-wider">농촌진흥청 RDA 진단연계 서식</span>
              <h3 className="text-xl font-black text-stone-900">시·군 농업기술센터 진단 의뢰용 리포트</h3>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 px-5 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold rounded-xl shadow-sm transition-colors text-sm"
            >
              <Printer className="w-4 h-4" />
              <span>진단서 인쇄 / PDF 저장</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 hover:bg-stone-100 rounded-full text-stone-500 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Print Document Body */}
        <div className="space-y-6 font-sans text-stone-900" id="printable-report">
          {/* Document Header Title */}
          <div className="text-center space-y-2 border-b-2 border-stone-800 pb-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-100 text-emerald-900 rounded-full text-xs font-bold border border-emerald-300">
              <Sprout className="w-4 h-4 text-emerald-700" />
              <span>농촌진흥청 AI 병해충 1차 선별 진단결과서</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-stone-900 tracking-tight">
              [전문가 상담 의뢰용] 농작물 이상증상 진단 서류
            </h1>
            <div className="flex flex-wrap justify-between text-xs text-stone-600 font-bold pt-1">
              <span>진단 번호: {result.id}</span>
              <span>접수 일시: {new Date(result.createdAt).toLocaleString('ko-KR')}</span>
            </div>
          </div>

          {/* Section 1: Farmer & Crop Info Grid */}
          <div className="space-y-2">
            <h2 className="text-base font-extrabold text-emerald-950 bg-emerald-50 p-2 rounded-lg border-l-4 border-emerald-700">
              1. 농가 및 작물 기본 정보
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs sm:text-sm bg-stone-50 p-3 rounded-xl border border-stone-200">
              <div>
                <span className="text-stone-500 block text-xs font-semibold">신청 작물명</span>
                <span className="font-extrabold text-stone-900">{input?.cropName || result.crop.userInput}</span>
              </div>
              <div>
                <span className="text-stone-500 block text-xs font-semibold">품종</span>
                <span className="font-bold text-stone-900">{input?.variety || '미입력(확인불가)'}</span>
              </div>
              <div>
                <span className="text-stone-500 block text-xs font-semibold">재배 지역</span>
                <span className="font-bold text-stone-900">{input?.region || '미입력(확인불가)'}</span>
              </div>
              <div>
                <span className="text-stone-500 block text-xs font-semibold">재배 방식</span>
                <span className="font-bold text-stone-900">{input?.cultivationType || '미입력'}</span>
              </div>

              <div>
                <span className="text-stone-500 block text-xs font-semibold">파종/정식일</span>
                <span className="font-medium text-stone-900">{input?.plantingDate || '미입력'}</span>
              </div>
              <div>
                <span className="text-stone-500 block text-xs font-semibold">최초 증상발견일</span>
                <span className="font-medium text-stone-900">{input?.firstSymptomDate || '미입력'}</span>
              </div>
              <div>
                <span className="text-stone-500 block text-xs font-semibold">농가 성명 (선택)</span>
                <span className="font-medium text-stone-900">{input?.farmerName || '미입력'}</span>
              </div>
              <div>
                <span className="text-stone-500 block text-xs font-semibold">연락처 (선택)</span>
                <span className="font-medium text-stone-900">{input?.farmerContact || '미입력'}</span>
              </div>
            </div>
          </div>

          {/* Section 2: Cultivation & Symptom Context */}
          <div className="space-y-2">
            <h2 className="text-base font-extrabold text-emerald-950 bg-emerald-50 p-2 rounded-lg border-l-4 border-emerald-700">
              2. 농가 작성 환경 및 피해 상황
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm bg-stone-50 p-3 rounded-xl border border-stone-200">
              <div>
                <span className="font-bold text-stone-700">최근 기상 및 관리:</span>
                <p className="text-stone-800 mt-0.5">{input?.recentWeather || '특이사항 없음'}</p>
              </div>
              <div>
                <span className="font-bold text-stone-700">물주기 / 비료 / 농약 이력:</span>
                <p className="text-stone-800 mt-0.5">
                  관수: {input?.wateringStatus || '확인불가'} / 비료: {input?.fertilizerUsed || '미기재'} / 농약: {input?.pesticideUsed || '미기재'}
                </p>
              </div>
              <div className="sm:col-span-2 border-t border-stone-200 pt-2">
                <span className="font-bold text-stone-700">사용자 설명:</span>
                <p className="text-stone-900 font-medium mt-0.5 bg-white p-2.5 rounded-lg border border-stone-200">
                  {input?.userDescription || '작성된 증상 설명이 없습니다.'}
                </p>
              </div>
            </div>
          </div>

          {/* Section 3: Diagnostic Images */}
          <div className="space-y-2">
            <h2 className="text-base font-extrabold text-emerald-950 bg-emerald-50 p-2 rounded-lg border-l-4 border-emerald-700">
              3. 제출 사진 및 AI 의심 영역 오버레이
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <span className="text-xs font-bold text-stone-700">원본 사진</span>
                <div className="aspect-4/3 rounded-xl overflow-hidden border border-stone-300 bg-stone-100">
                  <img src={mainPhotoUrl} alt="원본" className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="space-y-1">
                <span className="text-xs font-bold text-rose-700">AI 의심 부위 표시 이미지 (Nano Banana)</span>
                <div className="aspect-4/3 rounded-xl overflow-hidden border-2 border-rose-400 bg-stone-100 relative">
                  <img src={mainPhotoUrl} alt="의심 부위" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-rose-500/10 border-4 border-rose-500 rounded-xl" />
                  <div className="absolute top-2 left-2 bg-rose-600 text-white text-xs px-2 py-1 rounded font-bold">
                    의심 부위 마커 표시
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Section 4: AI Observations & Cause Candidates */}
          <div className="space-y-2">
            <h2 className="text-base font-extrabold text-emerald-950 bg-emerald-50 p-2 rounded-lg border-l-4 border-emerald-700">
              4. AI 관찰 증상 및 원인 후보 (최대 3개)
            </h2>
            <div className="space-y-2 text-xs sm:text-sm">
              {result.causeCandidates.map((cand, idx) => (
                <div key={idx} className="p-3 bg-stone-50 rounded-xl border border-stone-200 space-y-1.5">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 bg-emerald-800 text-white rounded-full font-bold flex items-center justify-center text-xs">
                        {cand.rank}
                      </span>
                      <strong className="text-sm font-extrabold text-stone-900">{cand.name}</strong>
                      <span className="bg-stone-200 text-stone-800 text-xs px-2 py-0.5 rounded font-bold">
                        {cand.category}
                      </span>
                    </div>
                    <span className="text-emerald-800 font-extrabold text-sm">
                      AI 비교 유사도: {cand.similarityScore}%
                    </span>
                  </div>

                  <div className="text-xs text-stone-700 space-y-1 pl-7">
                    <p><strong>· 판단 근거:</strong> {cand.supportingEvidence.join(', ')}</p>
                    {cand.conflictingEvidence.length > 0 && (
                      <p className="text-amber-900"><strong>· 맞지 않는 특징:</strong> {cand.conflictingEvidence.join(', ')}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 5: Quality Notes & Expert Questions */}
          <div className="space-y-2">
            <h2 className="text-base font-extrabold text-emerald-950 bg-emerald-50 p-2 rounded-lg border-l-4 border-emerald-700">
              5. 전문가 확인 요청 및 질의사항
            </h2>
            <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 space-y-2 text-xs sm:text-sm">
              <div>
                <strong className="text-stone-800">· 사진 품질 판정 점수:</strong> {result.imageQuality.score}점 ({result.imageQuality.status})
              </div>
              {result.expertConsultation.questionsForExpert.length > 0 && (
                <div>
                  <strong className="text-stone-800">· 전문가 상담 핵심 질문:</strong>
                  <ul className="list-disc list-inside text-stone-700 mt-1 pl-2 space-y-0.5">
                    {result.expertConsultation.questionsForExpert.map((q, i) => (
                      <li key={i}>{q}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Official Disclaimer Banner */}
          <div className="p-3 bg-amber-50 border-2 border-amber-400 rounded-xl text-xs text-amber-950 space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-amber-900">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              <span>법적 고지 및 안내사항</span>
            </div>
            <p className="text-amber-900">
              본 진단서는 농촌진흥청 AI 멀티모달 모델의 1차 영상 비교 분석 결과이며, 최종 확정 진단 및 약제 처방 권고서가 아닙니다. 정확한 진단과 적정 농약 사용은 반드시 관할 시·군 농업기술센터 또는 전문가의 현장 실물을 확인하십시오.
            </p>
          </div>
        </div>

        {/* Footer buttons */}
        <div className="pt-2 flex justify-between items-center print:hidden border-t border-stone-200">
          <button
            onClick={onClose}
            className="px-6 py-3 bg-stone-200 hover:bg-stone-300 text-stone-800 font-bold rounded-xl text-base"
          >
            닫기
          </button>
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-6 py-3 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold rounded-xl shadow-md transition-colors text-base"
          >
            <Printer className="w-5 h-5" />
            <span>인쇄 / PDF 출력하기</span>
          </button>
        </div>
      </div>
    </div>
  );
};
