import React from 'react';
import { Camera, Upload, HelpCircle, AlertTriangle, ShieldCheck, FileCheck, Layers, Sparkles, Sprout, ArrowRight, BookOpen } from 'lucide-react';
import { sampleChiliCase, sampleTomatoCase, sampleAppleCase } from '../data/samples';
import { DiagnosisResultJSON, UserInputData } from '../types/diagnosis';

interface HomePageProps {
  onStartDiagnosis: () => void;
  onOpenGuide: () => void;
  onLoadSample: (input: UserInputData, result: DiagnosisResultJSON) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onStartDiagnosis,
  onOpenGuide,
  onLoadSample,
}) => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-6 text-[#2D2D2D]">
      {/* Bento Grid Top Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Bento Tile 1: Hero Banner */}
        <section className="lg:col-span-7 bg-white rounded-3xl border-2 border-stone-200 p-6 sm:p-8 shadow-sm flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-50 text-green-800 rounded-full font-bold text-xs border border-green-200">
              <Sprout className="w-4 h-4 text-[#166534]" />
              <span>농촌진흥청 RDA AI 스마트 농업 기술 서비스</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight leading-tight">
              AI 농작물 병해충<br /> 사진 진단 도우미
            </h1>
            <p className="text-base sm:text-lg font-medium text-stone-600 leading-relaxed">
              작물 사진을 올리면 이상 증상을 분석하고 병해충 가능성과 즉시 대응 가이드를 안내합니다.
            </p>
          </div>

          {/* Highlighted Warning Notice */}
          <div className="bg-amber-50/80 border-l-4 border-amber-500 p-4 rounded-2xl text-left flex items-start gap-3 border border-amber-200/60 text-xs sm:text-sm text-amber-950">
            <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <strong className="block font-bold text-amber-900 text-sm">
                AI 분석은 1차 참고용입니다.
              </strong>
              <span className="text-amber-800">
                최종 진단과 농약 처방은 농업기술센터 전문가에게 확인하세요.
              </span>
            </div>
          </div>
        </section>

        {/* Bento Tile 2: Immediate Action Triggers (Green Bento Box) */}
        <section className="lg:col-span-5 bg-[#E7F3E7] rounded-3xl border-2 border-[#D1E6D1] p-6 shadow-sm flex flex-col justify-between space-y-4">
          <div>
            <h2 className="text-xl font-extrabold text-green-900 mb-2 flex items-center gap-2">
              <span className="w-2.5 h-6 bg-[#166534] rounded-full"></span>
              빠른 사진 진단 시작
            </h2>
            <p className="text-xs sm:text-sm text-green-800 font-medium">
              카메라로 찍거나 갤러리의 의심 부위 사진을 올려 신속히 분석받으세요.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {/* Button 1: Start Camera / Photo */}
            <button
              onClick={onStartDiagnosis}
              className="w-full bg-[#166534] hover:bg-[#0E4F26] text-white rounded-2xl font-bold text-lg shadow-md transition-all flex items-center justify-between p-4 group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                  <Camera className="w-6 h-6 text-white" />
                </div>
                <div className="text-left">
                  <span className="block font-bold">1. 사진으로 바로 진단하기</span>
                  <span className="text-xs text-green-200 font-normal">카메라 촬영 / 앨범 업로드</span>
                </div>
              </div>
              <ArrowRight className="w-6 h-6 text-orange-300 group-hover:translate-x-1 transition-transform" />
            </button>

            {/* Button 2: Usage Guide */}
            <button
              onClick={onOpenGuide}
              className="w-full bg-white hover:bg-stone-50 border-2 border-stone-300 text-stone-800 rounded-2xl font-bold text-base shadow-xs transition-all flex items-center justify-between p-3.5 group"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-stone-100 rounded-xl flex items-center justify-center text-stone-700">
                  <HelpCircle className="w-5 h-5" />
                </div>
                <span className="font-bold">2. 촬영 가이드 확인</span>
              </div>
              <BookOpen className="w-5 h-5 text-stone-500 group-hover:scale-110 transition-transform" />
            </button>
          </div>
        </section>
      </div>

      {/* Bento Grid Middle Row: Immediate Demo Testing Cards */}
      <section className="bg-white rounded-3xl border-2 border-stone-200 p-6 sm:p-8 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-200 pb-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-6 bg-orange-500 rounded-full"></span>
            <h3 className="text-xl font-bold text-stone-900">
              실행 즉시 테스트해보기 (샘플 시연)
            </h3>
          </div>
          <span className="text-xs font-bold text-green-700 bg-green-50 px-3 py-1 rounded-full border border-green-200">
            AI 멀티모달 진단 시연 사례
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
          {/* Sample 1: Chili */}
          <div
            onClick={() => onLoadSample(sampleChiliCase.input, sampleChiliCase.result)}
            className="p-4 rounded-2xl border-2 border-stone-200 hover:border-[#166534] bg-stone-50 hover:bg-green-50/30 transition-all cursor-pointer group space-y-3 shadow-xs"
          >
            <div className="aspect-4/3 rounded-xl overflow-hidden bg-stone-200 relative border border-stone-300">
              <img
                src={sampleChiliCase.input.photos[0].url}
                alt="고추 잎 반점"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
              />
              <span className="absolute bottom-2 left-2 bg-[#166534] text-white text-xs font-bold px-2.5 py-0.5 rounded-full">
                고추
              </span>
            </div>
            <div>
              <strong className="text-base font-bold text-stone-900 block group-hover:text-[#166534]">
                고추 잎 반점 증상
              </strong>
              <p className="text-xs text-stone-500">탄저병 / 세균성점무늬병 추정 사례</p>
            </div>
            <div className="flex items-center text-xs font-bold text-[#166534] gap-1 pt-1">
              <span>샘플 결과 보기</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>

          {/* Sample 2: Tomato */}
          <div
            onClick={() => onLoadSample(sampleTomatoCase.input, sampleTomatoCase.result)}
            className="p-4 rounded-2xl border-2 border-stone-200 hover:border-[#166534] bg-stone-50 hover:bg-green-50/30 transition-all cursor-pointer group space-y-3 shadow-xs"
          >
            <div className="aspect-4/3 rounded-xl overflow-hidden bg-stone-200 relative border border-stone-300">
              <img
                src={sampleTomatoCase.input.photos[0].url}
                alt="토마토 잎 황화"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
              />
              <span className="absolute bottom-2 left-2 bg-[#166534] text-white text-xs font-bold px-2.5 py-0.5 rounded-full">
                토마토
              </span>
            </div>
            <div>
              <strong className="text-base font-bold text-stone-900 block group-hover:text-[#166534]">
                토마토 잎 황화 증상
              </strong>
              <p className="text-xs text-stone-500">황화잎말이바이러스(TYLCV) 사례</p>
            </div>
            <div className="flex items-center text-xs font-bold text-[#166534] gap-1 pt-1">
              <span>샘플 결과 보기</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>

          {/* Sample 3: Apple */}
          <div
            onClick={() => onLoadSample(sampleAppleCase.input, sampleAppleCase.result)}
            className="p-4 rounded-2xl border-2 border-stone-200 hover:border-[#166534] bg-stone-50 hover:bg-green-50/30 transition-all cursor-pointer group space-y-3 shadow-xs"
          >
            <div className="aspect-4/3 rounded-xl overflow-hidden bg-stone-200 relative border border-stone-300">
              <img
                src={sampleAppleCase.input.photos[0].url}
                alt="사과 잎 병반"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
              />
              <span className="absolute bottom-2 left-2 bg-[#166534] text-white text-xs font-bold px-2.5 py-0.5 rounded-full">
                사과
              </span>
            </div>
            <div>
              <strong className="text-base font-bold text-stone-900 block group-hover:text-[#166534]">
                사과 잎 병반 증상
              </strong>
              <p className="text-xs text-stone-500">갈색무늬병 조기 낙엽 사례</p>
            </div>
            <div className="flex items-center text-xs font-bold text-[#166534] gap-1 pt-1">
              <span>샘플 결과 보기</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </div>
      </section>

      {/* Bento Grid Bottom Row: Key Capabilities */}
      <section className="bg-white rounded-3xl border-2 border-stone-200 p-6 sm:p-8 shadow-sm space-y-4">
        <h3 className="font-bold text-stone-900 text-lg flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-[#166534]" />
          <span>핵심 지원 기능 (Bento Grid View)</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs sm:text-sm">
          <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-1">
            <strong className="text-[#166534] block text-base font-bold">1. 병해충 증상 다각도 분석</strong>
            <p className="text-stone-600">Gemini 멀티모달 모델 기반 이미지 및 재배 환경 정밀 분석</p>
          </div>

          <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-1">
            <strong className="text-[#166534] block text-base font-bold">2. Nano Banana 시각화</strong>
            <p className="text-stone-600">원본 변형 없이 의심 영역 테두리 및 마커를 오버레이로 표시</p>
          </div>

          <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-1">
            <strong className="text-[#166534] block text-base font-bold">3. 사진 품질 점수 검포</strong>
            <p className="text-stone-600">100점 만점 품질 점수 및 초점/조명/잎뒷면 보완 가이드 제공</p>
          </div>

          <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-1">
            <strong className="text-[#166534] block text-base font-bold">4. 기술센터 제출용 진단서</strong>
            <p className="text-stone-600">전문가 현장 검증용 정식 진단 서식 생성 및 PDF 출력을 지원</p>
          </div>
        </div>
      </section>
    </div>
  );
};
