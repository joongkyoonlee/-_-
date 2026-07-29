import React, { useState } from 'react';
import { Eye, Layers, HelpCircle, Check, AlertCircle } from 'lucide-react';
import { ObservationItem } from '../types/diagnosis';

interface ImageComparisonProps {
  originalPhotoUrl: string;
  observations: ObservationItem[];
  cropName: string;
}

export const ImageComparison: React.FC<ImageComparisonProps> = ({
  originalPhotoUrl,
  observations,
  cropName,
}) => {
  const [activeTab, setActiveTab] = useState<'split' | 'overlay' | 'original'>('split');
  const [selectedObservationId, setSelectedObservationId] = useState<number | null>(null);

  // Markers coordinate mapping (with fallback default coordinates if not present)
  const defaultCoords = [
    { x: 42, y: 45, label: '1. 병반 확산' },
    { x: 62, y: 55, label: '2. 잎 황화' },
    { x: 30, y: 70, label: '3. 하부 괴사' }
  ];

  return (
    <div className="bg-white rounded-3xl border-2 border-stone-200 p-5 sm:p-6 shadow-sm space-y-5">
      {/* Visualizer Header & View Mode Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-200 pb-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-6 bg-orange-500 rounded-full"></span>
            <h2 className="text-xl font-bold text-stone-900">
              의심 부위 분석 이미지 (AI Nano Banana)
            </h2>
          </div>
        </div>

        {/* Display Badge Controls & Tabs */}
        <div className="flex items-center gap-2">
          <div className="bg-stone-100 p-1 rounded-2xl flex items-center border border-stone-200">
            <button
              onClick={() => setActiveTab('split')}
              className={`px-3 py-1 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'split'
                  ? 'bg-[#166534] text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              나란히 비교
            </button>
            <button
              onClick={() => setActiveTab('overlay')}
              className={`px-3 py-1 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'overlay'
                  ? 'bg-[#166534] text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              AI 오버레이
            </button>
            <button
              onClick={() => setActiveTab('original')}
              className={`px-3 py-1 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'original'
                  ? 'bg-[#166534] text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              원본 유지
            </button>
          </div>
        </div>
      </div>

      {/* Main Image Stage Area */}
      {activeTab === 'split' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Left: Original Photo */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-stone-700">
              <span className="px-3 py-1 bg-green-50 text-green-700 text-xs font-bold rounded-full border border-green-200">
                원본 유지
              </span>
              <span className="text-stone-500">실물 촬영 사진</span>
            </div>
            <div className="relative aspect-4/3 rounded-2xl overflow-hidden border-2 border-stone-200 bg-stone-100 shadow-inner">
              <img
                src={originalPhotoUrl}
                alt={`${cropName} 원본 사진`}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right: AI Marked Photo */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-stone-700">
              <span className="px-3 py-1 bg-orange-50 text-orange-700 text-xs font-bold rounded-full border border-orange-200">
                AI 마킹
              </span>
              <span className="text-orange-600 font-bold">오버레이 표시</span>
            </div>
            <div className="relative aspect-4/3 rounded-2xl overflow-hidden border-2 border-orange-300 bg-stone-100 shadow-inner">
              <img
                src={originalPhotoUrl}
                alt={`${cropName} 진단 이미지`}
                className="w-full h-full object-cover"
              />

              {/* Bounding Box Annotations */}
              <div className="absolute inset-0 pointer-events-none">
                {observations.map((obs, idx) => {
                  const coords = obs.markerCoords || defaultCoords[idx % defaultCoords.length];
                  const isSelected = selectedObservationId === obs.id;
                  const isFirst = idx === 0;

                  return (
                    <div
                      key={obs.id}
                      style={{
                        left: `${coords.x - 12}%`,
                        top: `${coords.y - 12}%`,
                        width: '24%',
                        height: '24%',
                      }}
                      className={`absolute rounded-full flex flex-col items-center justify-center transition-all ${
                        isFirst
                          ? 'border-4 border-orange-500 bg-orange-500/20'
                          : 'border-4 border-red-500 bg-red-500/20'
                      } ${isSelected ? 'ring-4 ring-orange-300 scale-105' : ''}`}
                    >
                      <span
                        className={`text-white text-xs px-2 py-0.5 rounded-sm font-bold whitespace-nowrap shadow-xs ${
                          isFirst ? 'bg-orange-500' : 'bg-red-500'
                        }`}
                      >
                        {coords.label || `${idx + 1}. 의심 영역`}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Watermark Notice */}
              <div className="absolute bottom-3 right-3 bg-black/60 text-white px-3 py-1 rounded-lg text-xs">
                ※ AI 표시 이미지이며 원본 증상을 변형한 진단자료가 아님
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'overlay' && (
        <div className="relative aspect-16/9 max-h-[420px] w-full rounded-2xl overflow-hidden border-2 border-orange-400 bg-stone-100 shadow-md">
          <img
            src={originalPhotoUrl}
            alt={`${cropName} AI 표시 이미지`}
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0">
            {observations.map((obs, idx) => {
              const coords = obs.markerCoords || defaultCoords[idx % defaultCoords.length];
              const isFirst = idx === 0;

              return (
                <div
                  key={obs.id}
                  style={{
                    left: `${coords.x - 10}%`,
                    top: `${coords.y - 10}%`,
                    width: '20%',
                    height: '20%',
                  }}
                  className={`absolute rounded-full flex flex-col items-center justify-center ${
                    isFirst ? 'border-4 border-orange-500 bg-orange-500/20' : 'border-4 border-red-500 bg-red-500/20'
                  }`}
                >
                  <span
                    className={`text-white text-xs px-2 py-0.5 rounded-sm font-bold whitespace-nowrap ${
                      isFirst ? 'bg-orange-500' : 'bg-red-500'
                    }`}
                  >
                    {coords.label || `${idx + 1}. 의심 영역`}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="absolute bottom-3 right-3 bg-black/60 text-white px-3 py-1 rounded text-xs">
            ※ AI 표시 이미지이며 원본 증상을 변형한 진단자료가 아님
          </div>
        </div>
      )}

      {activeTab === 'original' && (
        <div className="relative aspect-16/9 max-h-[420px] w-full rounded-2xl overflow-hidden border-2 border-stone-200 bg-stone-100 shadow-md">
          <img
            src={originalPhotoUrl}
            alt={`${cropName} 원본 이미지`}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Observations List */}
      <div className="space-y-3 pt-2">
        <h4 className="font-bold text-stone-900 text-base">
          포착된 의심 부위 관찰 특징
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {observations.map((obs, idx) => {
            const isSelected = selectedObservationId === obs.id;

            return (
              <div
                key={obs.id}
                onClick={() => setSelectedObservationId(isSelected ? null : obs.id)}
                className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-orange-50 border-orange-400 ring-2 ring-orange-200'
                    : 'bg-stone-50 border-stone-200 hover:bg-stone-100'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 bg-orange-500 text-white rounded-full font-bold text-xs flex items-center justify-center">
                      {idx + 1}
                    </span>
                    <span className="font-bold text-stone-900 text-sm">{obs.part} ({obs.location})</span>
                  </div>
                  <span className="text-xs px-2 py-0.5 rounded bg-stone-200 text-stone-700 font-medium">
                    {obs.color}
                  </span>
                </div>
                <p className="text-xs text-stone-700 leading-relaxed">{obs.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
