import React from 'react';
import { X, Camera, Sun, CheckCircle2, AlertTriangle, Layers, Eye } from 'lucide-react';

interface GuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const UsageGuideModal: React.FC<GuideModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 shadow-2xl border-2 border-emerald-600 space-y-6 max-h-[90vh] overflow-y-auto">
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-stone-200">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-emerald-100 text-emerald-800 rounded-2xl">
              <Camera className="w-7 h-7" />
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-stone-900">올바른 농작물 사진 촬영 방법</h3>
              <p className="text-sm text-stone-600">정확한 AI 진단을 위해 아래 촬영 가이드를 확인하세요.</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-stone-100 rounded-full text-stone-500 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Key Photography Tips */}
        <div className="space-y-4">
          <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 flex items-start gap-3">
            <CheckCircle2 className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-stone-900 text-base">1. 초점을 명확하게 맞춰주세요</h4>
              <p className="text-sm text-stone-700">스마트폰 화면을 터치하여 병반이나 피해 부위에 초점이 또렷하게 잡히도록 찍어주세요. 흐린 사진은 진단 정확도가 낮아집니다.</p>
            </div>
          </div>

          <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 flex items-start gap-3">
            <Sun className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-stone-900 text-base">2. 그림자 없는 밝은 곳에서 촬영하세요</h4>
              <p className="text-sm text-stone-700">역광이나 직사광선 그림자가 강하면 색상이 왜곡됩니다. 손으로 그늘을 가리거나 자연광이 밝은 곳에서 촬영해 주세요.</p>
            </div>
          </div>

          <div className="p-4 bg-sky-50 rounded-2xl border border-sky-200 flex items-start gap-3">
            <Layers className="w-6 h-6 text-sky-600 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-stone-900 text-base">3. 전체 모습과 근접 확대 사진을 함께 등록하세요</h4>
              <p className="text-sm text-stone-700">작물 전체의 피해 분포를 확인하는 사진 1장과, 증상 부위를 가까이에서 찍은 확대 사진 1~2장을 함께 올려주시면 품질 점수가 올라갑니다.</p>
            </div>
          </div>

          <div className="p-4 bg-purple-50 rounded-2xl border border-purple-200 flex items-start gap-3">
            <Eye className="w-6 h-6 text-purple-600 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-stone-900 text-base">4. 잎 뒷면도 확인하여 촬영하세요</h4>
              <p className="text-sm text-stone-700">해충 유충, 백색 포자층, 세균 삼출물은 잎 뒷면에 많습니다. 잎을 살짝 뒤집어 잎 뒷면 사진을 첨부해 주세요.</p>
            </div>
          </div>
        </div>

        {/* Warning Callout */}
        <div className="bg-rose-50 border-l-4 border-rose-500 p-4 rounded-xl text-xs text-rose-900 flex items-start gap-2.5">
          <AlertTriangle className="w-5 h-5 text-rose-600 flex-shrink-0 mt-0.5" />
          <span>
            <strong>주의사항:</strong> 사람, 동물의 피부질환이나 잡초, 거실 화초 사진은 진단 대상이 아닙니다. 농작물 이외의 사진은 분석이 거부될 수 있습니다.
          </span>
        </div>

        {/* Confirm Button */}
        <button
          onClick={onClose}
          className="w-full py-4 bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold rounded-2xl text-lg shadow-md transition-colors"
        >
          확인했습니다 (닫기)
        </button>
      </div>
    </div>
  );
};
