import React from 'react';
import { ShieldAlert, CheckCircle, AlertTriangle, ArrowRight, Camera, PlusCircle, RefreshCw } from 'lucide-react';
import { ImageQualityResult, PhotoCategoryItem } from '../types/diagnosis';

interface PhotoQualityModalProps {
  isOpen: boolean;
  onClose: () => void;
  photos: PhotoCategoryItem[];
  qualityResult: ImageQualityResult;
  onProceed: () => void;
  onAddMorePhotos: () => void;
}

export const PhotoQualityCheckModal: React.FC<PhotoQualityModalProps> = ({
  isOpen,
  onClose,
  photos,
  qualityResult,
  onProceed,
  onAddMorePhotos,
}) => {
  if (!isOpen) return null;

  const scoreColor =
    qualityResult.score >= 80
      ? 'text-emerald-700 bg-emerald-100 border-emerald-300'
      : qualityResult.score >= 60
      ? 'text-amber-700 bg-amber-100 border-amber-300'
      : 'text-rose-700 bg-rose-100 border-rose-300';

  const statusBadge =
    qualityResult.status === '충분'
      ? 'bg-emerald-600 text-white'
      : qualityResult.status === '보완필요'
      ? 'bg-amber-600 text-white'
      : 'bg-rose-600 text-white';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-2xl border-2 border-emerald-600 space-y-6 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="text-center space-y-2 border-b border-stone-200 pb-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-900">
            <ShieldAlert className="w-4 h-4 text-emerald-700" />
            <span>AI 사전 품질 검사 결과</span>
          </div>
          <h3 className="text-2xl font-extrabold text-stone-900">제출 사진 품질 판정</h3>
          <p className="text-sm text-stone-600">진단 신뢰도를 높이기 위한 사전 사전점검입니다.</p>
        </div>

        {/* Score & Status Badge */}
        <div className="flex items-center justify-between p-4 bg-stone-50 rounded-2xl border border-stone-200">
          <div>
            <div className="text-xs text-stone-500 font-bold mb-1">사진 종합 평가 점수</div>
            <div className="flex items-baseline gap-2">
              <span className={`text-4xl font-black px-3 py-1 rounded-2xl border ${scoreColor}`}>
                {qualityResult.score}점
              </span>
              <span className="text-stone-400 font-bold text-sm">/ 100점</span>
            </div>
          </div>
          <div className="text-right">
            <span className={`px-4 py-1.5 rounded-full text-base font-extrabold shadow-xs ${statusBadge}`}>
              {qualityResult.status}
            </span>
            <p className="text-xs text-stone-500 mt-1.5">등록 사진 {photos.length}장</p>
          </div>
        </div>

        {/* Checklist details */}
        <div className="space-y-2 text-sm bg-stone-50 p-4 rounded-2xl border border-stone-200">
          <h4 className="font-extrabold text-stone-900 mb-2 text-base">사진 품질 항목별 상태</h4>
          
          <div className="grid grid-cols-2 gap-2">
            <div className="flex items-center gap-2 p-2 bg-white rounded-xl border border-stone-200">
              {qualityResult.isFocusGood ? (
                <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0" />
              ) : (
                <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0" />
              )}
              <span className="font-semibold text-stone-800">초점 명확성</span>
            </div>

            <div className="flex items-center gap-2 p-2 bg-white rounded-xl border border-stone-200">
              {qualityResult.isLightingGood ? (
                <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0" />
              ) : (
                <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0" />
              )}
              <span className="font-semibold text-stone-800">조명 및 밝기</span>
            </div>

            <div className="flex items-center gap-2 p-2 bg-white rounded-xl border border-stone-200">
              {qualityResult.hasWholeAndZoomed ? (
                <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0" />
              ) : (
                <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0" />
              )}
              <span className="font-semibold text-stone-800">전체/확대 조합</span>
            </div>

            <div className="flex items-center gap-2 p-2 bg-white rounded-xl border border-stone-200">
              {qualityResult.hasLeafFrontBack ? (
                <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0" />
              ) : (
                <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0" />
              )}
              <span className="font-semibold text-stone-800">잎 앞/뒷면 촬영</span>
            </div>
          </div>
        </div>

        {/* Specific photo requests / recommendations */}
        {qualityResult.additionalPhotoRequests && qualityResult.additionalPhotoRequests.length > 0 && (
          <div className="p-4 bg-amber-50 border-l-4 border-amber-500 rounded-xl space-y-2">
            <h4 className="font-bold text-amber-900 text-sm flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              <span>권장 촬영 보완 안내</span>
            </h4>
            <ul className="space-y-1 text-xs sm:text-sm text-amber-900 list-disc list-inside font-medium">
              {qualityResult.additionalPhotoRequests.map((reqText, i) => (
                <li key={i}>{reqText}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Action buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <button
            onClick={onAddMorePhotos}
            className="py-3.5 px-4 bg-stone-100 hover:bg-stone-200 text-stone-800 font-extrabold rounded-2xl border border-stone-300 transition-colors flex items-center justify-center gap-2 text-base"
          >
            <RefreshCw className="w-5 h-5 text-stone-600" />
            <span>사진 추가 / 수정하기</span>
          </button>

          <button
            onClick={onProceed}
            className="py-3.5 px-4 bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold rounded-2xl shadow-md transition-colors flex items-center justify-center gap-2 text-base"
          >
            <span>이대로 분석 진행</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
