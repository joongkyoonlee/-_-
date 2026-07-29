import React from 'react';
import { X, ExternalLink, ShieldCheck, Database, Info } from 'lucide-react';

interface ReferenceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReferenceLinksModal: React.FC<ReferenceModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const rdaSystems = [
    {
      title: '국가농작물병해충관리시스템 (NCPMS)',
      desc: '농촌진흥청 병해충 예측, 도감, 병원체 정보 및 예찰 데이터 연계',
      badge: '병해충 도감',
      link: 'https://ncpms.rda.go.kr'
    },
    {
      title: '농사로 (Nongsaro) 농업기술포털',
      desc: '작물별 재배 기술, 이상 증상 가이드 및 전문가 병해충 검색 서비스',
      badge: '농업기술 포털',
      link: 'https://www.nongsaro.go.kr'
    },
    {
      title: '농약안전정보시스템 (PSS)',
      desc: '작물별 정식 등록 농약, 안전사용기준(PHI), 희석배수 공식 검색',
      badge: '등록 농약 DB',
      link: 'https://pss.rda.go.kr'
    },
    {
      title: '농업기술길잡이 & ASTIS 병해충 진단 의뢰',
      desc: '전국 농업기술센터 전문가 시·군 연계 병해충 실물 진단 의뢰 지원 시스템',
      badge: '전문가 진단 연계',
      link: 'https://astis.rda.go.kr'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 shadow-2xl border-2 border-emerald-600 space-y-6 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-stone-200">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-emerald-100 text-emerald-800 rounded-2xl">
              <Database className="w-7 h-7" />
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-stone-900">검증자료 연계 데이터 시스템</h3>
              <p className="text-sm text-stone-600">농촌진흥청 공공 데이터베이스 연계 구조</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-stone-100 rounded-full text-stone-500 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Prototype Notice Banner */}
        <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-xl text-xs sm:text-sm text-amber-900 flex items-start gap-3 shadow-xs">
          <Info className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <strong>시연용 데이터계층 구조 안내:</strong>
            <p className="mt-0.5 text-amber-800">
              본 시스템은 시제품 단계로, 임의의 농약명이나 출처를 꾸며내지 않습니다. 향후 농촌진흥청 공공 API 연동 시 아래 검증된 정식 시스템에서 실시간 정보를 조회하도록 설계되었습니다.
            </p>
          </div>
        </div>

        {/* RDA Systems List */}
        <div className="space-y-3">
          {rdaSystems.map((sys, idx) => (
            <div
              key={idx}
              className="p-4 bg-stone-50 hover:bg-emerald-50/60 rounded-2xl border border-stone-200 transition-all flex items-start justify-between gap-3"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="bg-emerald-700 text-white text-xs px-2 py-0.5 rounded font-bold">
                    {sys.badge}
                  </span>
                  <h4 className="font-extrabold text-stone-900 text-base">{sys.title}</h4>
                </div>
                <p className="text-xs sm:text-sm text-stone-600">{sys.desc}</p>
              </div>
              <a
                href={sys.link}
                target="_blank"
                rel="noreferrer"
                className="p-2 bg-white hover:bg-emerald-100 text-emerald-800 rounded-xl border border-stone-300 transition-colors flex-shrink-0"
                title="공식 사이트 바로가기"
              >
                <ExternalLink className="w-5 h-5" />
              </a>
            </div>
          ))}
        </div>

        <div className="pt-2 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-3 bg-stone-200 hover:bg-stone-300 text-stone-800 font-bold rounded-xl text-base"
          >
            닫기
          </button>
        </div>
      </div>
    </div>
  );
};
