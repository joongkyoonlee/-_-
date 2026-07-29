/**
 * RDA AI Crop Pest & Disease Diagnosis Data Models
 */

export type CropPart = '작물 전체' | '피해 부위 확대' | '잎 앞면' | '잎 뒷면' | '줄기' | '열매' | '토양 또는 뿌리';

export type CauseCategory = '병해' | '해충' | '생리장해' | '영양장해' | '약해' | '기상피해' | '판단불가';

export type RiskLevel = '낮음' | '보통' | '높음' | '긴급';

export type ConfidenceLevel = '높음' | '보통' | '낮음';

export type CultivationType = '노지재배' | '시설재배' | '미선택';

export type CaseStatus = '접수대기' | '전문가검토중' | '답변완료' | '현장지도필요';

export interface PhotoCategoryItem {
  id: string;
  url: string; // Base64 or ObjectURL
  category: CropPart;
  name: string;
}

export interface UserInputData {
  cropName: string; // 필수: 작물명 (예: 고추)
  variety?: string; // 품종
  region?: string; // 재배지역 (예: 경상북도 안동시)
  cultivationType?: CultivationType; // 노지/시설
  plantingDate?: string; // 파종일/정식일
  firstSymptomDate?: string; // 증상 최초 발견일
  recentWeather?: string; // 최근 기상상황 (예: 지속된 고온 다습)
  wateringStatus?: string; // 물주기 상태
  fertilizerUsed?: string; // 최근 비료 사용 여부
  pesticideUsed?: string; // 최근 농약 사용 여부
  symptomLocation?: string; // 피해 위치 (예: 하단부 잎)
  symptomRatio?: string; // 피해 면적/비율 (예: 약 20%)
  userDescription?: string; // 사용자 설명
  photos: PhotoCategoryItem[]; // 필수 1~5장
  
  farmerName?: string; // 농가명 (선택)
  farmerContact?: string; // 연락처 (선택)
}

export interface ObservationItem {
  id: number;
  part: string; // 예: '잎 앞면'
  location: string; // 예: '중하부 성숙엽'
  color: string; // 예: '동갈색 ~ 검은색'
  shape: string; // 예: '동심원 형태의 가라앉은 반점'
  distribution: string; // 예: '잎 전체에 산재'
  description: string; // 상세 설명
  markerCoords?: { x: number; y: number; label: string }; // 0~100 percentage for overlay marker
}

export interface CauseCandidate {
  rank: number;
  name: string; // 원인명 (예: 고추 탄저병)
  category: CauseCategory;
  similarityScore: number; // 0~100 (%) "AI 비교 유사도"
  supportingEvidence: string[]; // 판단 근거
  conflictingEvidence: string[]; // 사진과 맞지 않는 특징
  differentiationPoints: string[]; // 유사 증상과 구별법
  requiredChecks: string[]; // 확정을 위한 추가 확인 사항
}

export interface ImageQualityResult {
  score: number; // 0~100점
  status: '충분' | '보완필요' | '분석불가';
  isFocusGood: boolean; // 초점 맞춤 여부
  isLightingGood: boolean; // 조명 적절 여부
  isSizeAdequate: boolean; // 병반 크기 충분 여부
  hasWholeAndZoomed: boolean; // 전체 + 확대 조합 여부
  hasLeafFrontBack: boolean; // 잎 앞/뒷면 유무
  problems: string[];
  additionalPhotoRequests: string[]; // 구체적인 추가 촬영 요청 문구
}

export interface DiagnosisResultJSON {
  id: string;
  createdAt: string; // ISO string
  crop: {
    userInput: string;
    imageMatch: string; // "일치" | "부분일치" | "불일치(확인불가)"
    analyzedParts: string[];
  };
  imageQuality: ImageQualityResult;
  observations: ObservationItem[];
  causeCandidates: CauseCandidate[];
  risk: {
    level: RiskLevel;
    reason: string;
  };
  confidence: ConfidenceLevel;
  safeImmediateActions: string[];
  expertConsultation: {
    required: boolean;
    reason: string;
    questionsForExpert: string[];
  };
  limitations: string[];
  summary: string;
  
  // Highlighted image data (Nano Banana or Canvas marked)
  highlightedImageOverlayUrl?: string;
  
  // Original User Inputs preserved
  inputData?: UserInputData;
  
  // Admin fields
  status?: CaseStatus;
  expertComment?: string;
  modifiedCause?: string;
}
