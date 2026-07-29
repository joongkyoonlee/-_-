import React, { useEffect, useState } from 'react';
import { Loader2, CheckCircle2, Sprout, Cpu } from 'lucide-react';

const ANALYSIS_STEPS = [
  '1. 입력 사진의 농작물 여부 및 품질 확인 중...',
  '2. 신청 작물명과 제출 이미지의 일치성 검증 중...',
  '3. 잎·줄기·열매·뿌리 등 관찰 분석 부위 구별 중...',
  '4. 눈에 보이는 병반 및 변색 증상 객관적 관찰 중...',
  '5. 이상 부위의 위치, 색, 모양, 경계 및 분포 정밀 파악 중...',
  '6. 병해·해충·생리장해·영양장해·기상피해 범주 분류 중...',
  '7. 원인 후보 상위 3개 및 AI 비교 유사도 산출 중...',
  '8. 후보별 판정 근거와 일치/불일치 특징 정리 중...',
  '9. 확산 위험도 및 긴급 대응 필요성 판단 중...',
  '10. 추가 확인 질문 및 보완 촬영 항목 추출 중...',
  '11. 전문가 상담용 진단 데이터 및 안전조치 생성 완료 중...'
];

export const LoadingScreen: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep(prev => (prev < ANALYSIS_STEPS.length - 1 ? prev + 1 : prev));
    }, 800);

    return () => clearInterval(interval);
  }, []);

  const progressPercent = Math.round(((currentStep + 1) / ANALYSIS_STEPS.length) * 100);

  return (
    <div className="max-w-2xl mx-auto py-12 px-4 text-center space-y-8">
      {/* Animated Icon & Badge */}
      <div className="relative inline-block">
        <div className="w-24 h-24 bg-emerald-100 text-emerald-800 rounded-3xl flex items-center justify-center mx-auto shadow-inner border-2 border-emerald-300 animate-pulse">
          <Sprout className="w-12 h-12" />
        </div>
        <div className="absolute -bottom-2 -right-2 bg-amber-500 text-emerald-950 p-2 rounded-2xl shadow-md">
          <Cpu className="w-6 h-6 animate-spin" />
        </div>
      </div>

      {/* Main Title */}
      <div className="space-y-2">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900">
          AI 농작물 멀티모달 분석 진행 중
        </h2>
        <p className="text-base text-stone-600">
          Gemini 3.6 Flash 모델이 제출된 영상 및 재배 정보를 다각도로 검토하고 있습니다.
        </p>
      </div>

      {/* Progress Bar */}
      <div className="space-y-2 bg-white p-6 rounded-3xl border border-stone-200 shadow-sm text-left">
        <div className="flex justify-between items-center text-sm font-bold text-stone-700">
          <span>단계별 진단 진행률</span>
          <span className="text-emerald-700 font-extrabold text-lg">{progressPercent}%</span>
        </div>

        <div className="w-full bg-stone-100 h-4 rounded-full overflow-hidden p-0.5 border border-stone-200">
          <div
            className="bg-gradient-to-r from-emerald-600 to-amber-500 h-full rounded-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Current Active Step */}
        <div className="pt-4 space-y-2">
          {ANALYSIS_STEPS.map((stepText, idx) => {
            const isDone = idx < currentStep;
            const isCurrent = idx === currentStep;

            if (!isDone && !isCurrent && idx > currentStep + 2) return null; // Show active window

            return (
              <div
                key={idx}
                className={`flex items-center gap-3 p-2.5 rounded-xl transition-all ${
                  isCurrent
                    ? 'bg-amber-50 border border-amber-300 text-amber-950 font-bold text-sm shadow-xs'
                    : isDone
                    ? 'text-stone-500 text-xs'
                    : 'text-stone-400 text-xs opacity-60'
                }`}
              >
                {isDone ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                ) : isCurrent ? (
                  <Loader2 className="w-4 h-4 text-amber-600 animate-spin flex-shrink-0" />
                ) : (
                  <div className="w-4 h-4 rounded-full border border-stone-300 flex-shrink-0" />
                )}
                <span className="truncate">{stepText}</span>
              </div>
            );
          })}
        </div>
      </div>

      <p className="text-xs text-stone-500">
        * 사진 수와 설명 길이에 따라 약 3초~8초 소요될 수 있습니다.
      </p>
    </div>
  );
};
