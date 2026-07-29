import React, { useState } from 'react';
import { Camera, Upload, Mic, Trash2, ChevronRight, AlertCircle, ArrowLeft, Image as ImageIcon, Sparkles, Check, HelpCircle, User } from 'lucide-react';
import { UserInputData, PhotoCategoryItem, CropPart, CultivationType } from '../types/diagnosis';
import { startVoiceRecognition } from '../utils/speech';
import { sampleChiliCase, sampleTomatoCase, sampleAppleCase } from '../data/samples';

interface InputPageProps {
  onSubmitDiagnosis: (data: UserInputData) => void;
  onBackToHome: () => void;
  initialSampleType?: string | null;
}

const POPULAR_CROPS = [
  '고추', '토마토', '사과', '마늘', '벼', '배추', '딸기', '오이', '포도', '수박', '대파', '감자'
];

const PHOTO_CATEGORIES: CropPart[] = [
  '작물 전체',
  '피해 부위 확대',
  '잎 앞면',
  '잎 뒷면',
  '줄기',
  '열매',
  '토양 또는 뿌리'
];

export const InputPage: React.FC<InputPageProps> = ({
  onSubmitDiagnosis,
  onBackToHome,
  initialSampleType,
}) => {
  // Form State
  const [cropName, setCropName] = useState('');
  const [variety, setVariety] = useState('');
  const [region, setRegion] = useState('');
  const [cultivationType, setCultivationType] = useState<CultivationType>('미선택');
  const [plantingDate, setPlantingDate] = useState('');
  const [firstSymptomDate, setFirstSymptomDate] = useState('');
  const [recentWeather, setRecentWeather] = useState('');
  const [wateringStatus, setWateringStatus] = useState('');
  const [fertilizerUsed, setFertilizerUsed] = useState('');
  const [pesticideUsed, setPesticideUsed] = useState('');
  const [symptomLocation, setSymptomLocation] = useState('');
  const [symptomRatio, setSymptomRatio] = useState('');
  const [userDescription, setUserDescription] = useState('');
  const [farmerName, setFarmerName] = useState('');
  const [farmerContact, setFarmerContact] = useState('');

  const [photos, setPhotos] = useState<PhotoCategoryItem[]>([]);
  const [isRecordingVoice, setIsRecordingVoice] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [showOptionalFields, setShowOptionalFields] = useState(false);

  // Quick Sample Loader
  const loadSample = (sample: typeof sampleChiliCase) => {
    setCropName(sample.input.cropName);
    setVariety(sample.input.variety || '');
    setRegion(sample.input.region || '');
    setCultivationType(sample.input.cultivationType || '미선택');
    setPlantingDate(sample.input.plantingDate || '');
    setFirstSymptomDate(sample.input.firstSymptomDate || '');
    setRecentWeather(sample.input.recentWeather || '');
    setWateringStatus(sample.input.wateringStatus || '');
    setFertilizerUsed(sample.input.fertilizerUsed || '');
    setPesticideUsed(sample.input.pesticideUsed || '');
    setSymptomLocation(sample.input.symptomLocation || '');
    setSymptomRatio(sample.input.symptomRatio || '');
    setUserDescription(sample.input.userDescription || '');
    setFarmerName(sample.input.farmerName || '');
    setFarmerContact(sample.input.farmerContact || '');
    setPhotos([...sample.input.photos]);
    setShowOptionalFields(true);
    setValidationError(null);
  };

  // Handle Photo File Upload
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    if (photos.length + files.length > 5) {
      alert('사진은 최대 5장까지 등록하실 수 있습니다.');
      return;
    }

    Array.from(files).forEach((file: File, idx: number) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          const newPhoto: PhotoCategoryItem = {
            id: `photo_${Date.now()}_${idx}`,
            url: event.target.result as string,
            category: photos.length === 0 ? '잎 앞면' : '피해 부위 확대',
            name: file.name
          };
          setPhotos(prev => [...prev, newPhoto]);
        }
      };
      reader.readAsDataURL(file);
    });

    e.target.value = ''; // Reset
    setValidationError(null);
  };

  // Remove Photo
  const removePhoto = (id: string) => {
    setPhotos(prev => prev.filter(p => p.id !== id));
  };

  // Update Category per Photo
  const updatePhotoCategory = (id: string, category: CropPart) => {
    setPhotos(prev =>
      prev.map(p => (p.id === id ? { ...p, category } : p))
    );
  };

  // Handle Voice Microphone Input
  const handleStartVoice = () => {
    setIsRecordingVoice(true);
    startVoiceRecognition({
      onResult: (text) => {
        setUserDescription(prev => (prev ? `${prev} ${text}` : text));
      },
      onError: (err) => {
        alert(err);
        setIsRecordingVoice(false);
      },
      onEnd: () => {
        setIsRecordingVoice(false);
      }
    });
  };

  // Form Submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!cropName.trim()) {
      setValidationError('작물명을 입력하거나 아래 버튼에서 선택해 주세요.');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (photos.length === 0) {
      setValidationError('최소 1장 이상의 이상 증상 사진을 등록해 주세요.');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setValidationError(null);

    const inputData: UserInputData = {
      cropName: cropName.trim(),
      variety: variety.trim(),
      region: region.trim(),
      cultivationType,
      plantingDate,
      firstSymptomDate,
      recentWeather: recentWeather.trim(),
      wateringStatus: wateringStatus.trim(),
      fertilizerUsed: fertilizerUsed.trim(),
      pesticideUsed: pesticideUsed.trim(),
      symptomLocation: symptomLocation.trim(),
      symptomRatio: symptomRatio.trim(),
      userDescription: userDescription.trim(),
      photos,
      farmerName: farmerName.trim(),
      farmerContact: farmerContact.trim()
    };

    onSubmitDiagnosis(inputData);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-8">
      {/* Header Bar */}
      <div className="flex items-center justify-between border-b border-stone-200 pb-4">
        <button
          onClick={onBackToHome}
          className="flex items-center gap-2 text-stone-700 hover:text-emerald-800 font-extrabold text-base transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>첫 화면으로 돌아가기</span>
        </button>
        <span className="text-xs bg-amber-100 text-amber-900 font-extrabold px-3 py-1 rounded-full border border-amber-300">
          [필수] 작물명 & 사진 1~5장
        </span>
      </div>

      {/* Validation Alert */}
      {validationError && (
        <div className="p-4 bg-rose-50 border-l-4 border-rose-500 rounded-2xl text-rose-900 flex items-center gap-3 font-bold text-base shadow-sm animate-bounce">
          <AlertCircle className="w-6 h-6 text-rose-600 flex-shrink-0" />
          <span>{validationError}</span>
        </div>
      )}

      {/* Demo Quick Sample Buttons */}
      <div className="bg-emerald-50 p-5 rounded-3xl border border-emerald-200 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-600" />
            <h3 className="font-extrabold text-emerald-950 text-base">
              빠른 테스트용 샘플 데이터 채우기 (시연)
            </h3>
          </div>
          <span className="text-xs text-emerald-700 font-bold">버튼을 누르면 서식이 자동 작성됩니다</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <button
            type="button"
            onClick={() => loadSample(sampleChiliCase)}
            className="p-3 bg-white hover:bg-emerald-100/80 rounded-2xl border border-emerald-300 text-left transition-all shadow-xs group"
          >
            <div className="text-xs text-amber-700 font-bold">샘플 1</div>
            <div className="font-black text-stone-900 text-sm group-hover:text-emerald-900">
              고추 잎 반점 증상
            </div>
            <div className="text-xs text-stone-500 truncate">안동시 노지 고추 탄저병 사례</div>
          </button>

          <button
            type="button"
            onClick={() => loadSample(sampleTomatoCase)}
            className="p-3 bg-white hover:bg-emerald-100/80 rounded-2xl border border-emerald-300 text-left transition-all shadow-xs group"
          >
            <div className="text-xs text-amber-700 font-bold">샘플 2</div>
            <div className="font-black text-stone-900 text-sm group-hover:text-emerald-900">
              토마토 잎 황화 증상
            </div>
            <div className="text-xs text-stone-500 truncate">담양군 시설 토마토 TYLCV 사례</div>
          </button>

          <button
            type="button"
            onClick={() => loadSample(sampleAppleCase)}
            className="p-3 bg-white hover:bg-emerald-100/80 rounded-2xl border border-emerald-300 text-left transition-all shadow-xs group"
          >
            <div className="text-xs text-amber-700 font-bold">샘플 3</div>
            <div className="font-black text-stone-900 text-sm group-hover:text-emerald-900">
              사과 잎 병반 증상
            </div>
            <div className="text-xs text-stone-500 truncate">충주시 노지 사과 갈색무늬병 사례</div>
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 text-[#2D2D2D]">
        {/* Step 1: Crop Name (Required) */}
        <div className="bg-white p-6 rounded-3xl border-2 border-stone-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <label htmlFor="crop-name-input" className="text-lg sm:text-xl font-bold text-stone-900 flex items-center gap-2">
              <span className="w-7 h-7 bg-[#166534] text-white rounded-full text-sm font-bold flex items-center justify-center">1</span>
              <span>진단할 작물명 입력 <strong className="text-red-600">*필수</strong></span>
            </label>
            <span className="text-xs text-stone-500 font-bold">정확한 작물명 작성</span>
          </div>

          <input
            id="crop-name-input"
            type="text"
            value={cropName}
            onChange={(e) => setCropName(e.target.value)}
            placeholder="예: 고추, 토마토, 사과, 마늘, 벼"
            className="w-full p-4 border-2 border-stone-300 rounded-2xl text-lg font-bold text-stone-900 focus:border-[#166534] focus:ring-4 focus:ring-green-100 outline-none"
          />

          {/* Quick Crop Select Pills */}
          <div className="space-y-2">
            <span className="text-xs text-stone-500 font-bold block">주요 작물 빠른 선택:</span>
            <div className="flex flex-wrap gap-2">
              {POPULAR_CROPS.map((crop) => (
                <button
                  key={crop}
                  type="button"
                  onClick={() => setCropName(crop)}
                  className={`px-3.5 py-2 rounded-xl text-sm font-bold border transition-all ${
                    cropName === crop
                      ? 'bg-[#166534] text-white border-[#166534] shadow-xs'
                      : 'bg-stone-50 text-stone-800 border-stone-300 hover:bg-green-50'
                  }`}
                >
                  {crop}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Step 2: Photos Upload & Preview (Required 1~5) */}
        <div className="bg-white p-6 rounded-3xl border-2 border-stone-200 shadow-sm space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-200 pb-3">
            <label className="text-lg sm:text-xl font-bold text-stone-900 flex items-center gap-2">
              <span className="w-7 h-7 bg-[#166534] text-white rounded-full text-sm font-bold flex items-center justify-center">2</span>
              <span>증상 사진 등록 (1~5장) <strong className="text-red-600">*필수</strong></span>
            </label>
            <span className="text-xs text-[#166534] font-bold bg-green-50 px-3 py-1 rounded-full border border-green-200">
              현재 등록: {photos.length} / 5장
            </span>
          </div>

          {/* Photo Drop Zone / Camera triggers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Native Camera Upload */}
            <label className="p-6 border-3 border-dashed border-emerald-600 rounded-3xl bg-emerald-50/50 hover:bg-emerald-100/60 transition-all cursor-pointer text-center flex flex-col items-center justify-center space-y-2 group">
              <div className="p-3 bg-emerald-800 text-white rounded-2xl group-hover:scale-110 transition-transform shadow-md">
                <Camera className="w-8 h-8" />
              </div>
              <span className="text-base font-extrabold text-emerald-950">카메라로 실물 바로 촬영</span>
              <span className="text-xs text-emerald-800 font-medium">스마트폰 카메라로 증상 사진 찍기</span>
              <input
                type="file"
                accept="image/*"
                capture="environment"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>

            {/* Album Gallery Upload */}
            <label className="p-6 border-3 border-dashed border-stone-300 rounded-3xl bg-stone-50 hover:bg-stone-100 transition-all cursor-pointer text-center flex flex-col items-center justify-center space-y-2 group">
              <div className="p-3 bg-stone-800 text-white rounded-2xl group-hover:scale-110 transition-transform shadow-md">
                <Upload className="w-8 h-8" />
              </div>
              <span className="text-base font-extrabold text-stone-900">갤러리 앨범 사진 선택</span>
              <span className="text-xs text-stone-600 font-medium">저장된 사진 파일 불러오기</span>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
          </div>

          {/* Registered Photos List with Category Dropdowns */}
          {photos.length > 0 && (
            <div className="space-y-4 pt-2">
              <h4 className="font-extrabold text-stone-900 text-base">
                등록된 사진 목록 ({photos.length}장) - 각 사진의 부위를 지정해 주세요
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {photos.map((photo, index) => (
                  <div key={photo.id} className="p-3 bg-stone-50 rounded-2xl border border-stone-200 space-y-3 shadow-xs">
                    <div className="relative aspect-4/3 rounded-xl overflow-hidden border border-stone-300 bg-stone-200">
                      <img src={photo.url} alt={`사진 ${index + 1}`} className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => removePhoto(photo.id)}
                        className="absolute top-2 right-2 p-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-full shadow-md transition-colors"
                        title="사진 삭제"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <span className="absolute bottom-2 left-2 bg-stone-900/80 text-white text-xs font-bold px-2 py-0.5 rounded">
                        사진 {index + 1}
                      </span>
                    </div>

                    {/* Category Selector */}
                    <div className="space-y-1">
                      <label htmlFor={`photo-cat-${photo.id}`} className="text-xs font-bold text-stone-700 block">촬영 부위 선택:</label>
                      <select
                        id={`photo-cat-${photo.id}`}
                        value={photo.category}
                        onChange={(e) => updatePhotoCategory(photo.id, e.target.value as CropPart)}
                        className="w-full p-2 bg-white border border-stone-300 rounded-xl text-xs font-bold text-stone-900 focus:border-emerald-700"
                      >
                        {PHOTO_CATEGORIES.map(cat => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Step 3: User Symptom Description with Voice Microphone Button */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <label htmlFor="user-description-textarea" className="text-base sm:text-lg font-extrabold text-stone-900 flex items-center gap-2">
              <span className="w-6 h-6 bg-stone-800 text-white rounded-full text-xs font-black flex items-center justify-center">3</span>
              <span>직접 작성하는 이상 증상 설명 (선택)</span>
            </label>

            {/* Voice Input Button */}
            <button
              type="button"
              onClick={handleStartVoice}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold shadow-xs transition-all ${
                isRecordingVoice
                  ? 'bg-rose-600 text-white animate-pulse'
                  : 'bg-amber-500 hover:bg-amber-600 text-stone-950'
              }`}
            >
              <Mic className="w-4 h-4" />
              <span>{isRecordingVoice ? '음성 듣는 중...' : '음성으로 말하기'}</span>
            </button>
          </div>

          <textarea
            id="user-description-textarea"
            rows={3}
            value={userDescription}
            onChange={(e) => setUserDescription(e.target.value)}
            placeholder="예: 3일 전부터 잎 표면에 반점이 번지기 시작했고, 하단부부터 노랗게 낙엽이 집니다. 반점 중앙에 검은 점이 보입니다."
            className="w-full p-4 border border-stone-300 rounded-2xl text-base font-medium text-stone-900 focus:border-emerald-700 focus:ring-4 focus:ring-emerald-100"
          />
        </div>

        {/* Collapsible Optional Cultivation Context Section */}
        <div className="bg-white rounded-3xl border border-stone-200 shadow-sm overflow-hidden">
          <button
            type="button"
            onClick={() => setShowOptionalFields(!showOptionalFields)}
            className="w-full p-6 text-left font-extrabold text-base sm:text-lg text-stone-900 flex items-center justify-between hover:bg-stone-50 transition-colors"
          >
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 bg-stone-300 text-stone-800 rounded-full text-xs font-black flex items-center justify-center">4</span>
              <span>상세 재배 환경 및 과거 관리 정보 (선택 - 클릭하여 열기)</span>
            </div>
            <span className="text-xs bg-stone-100 text-stone-700 px-3 py-1 rounded-full font-bold">
              {showOptionalFields ? '접기 ▲' : '더보기 ▼'}
            </span>
          </button>

          {showOptionalFields && (
            <div className="p-6 border-t border-stone-200 bg-stone-50/50 space-y-6">
              <p className="text-xs text-stone-600">
                * 상세한 재배 정보를 입력하시면 AI가 생리장해 및 기상피해 원인을 더욱 정밀하게 분석합니다.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm font-bold">
                <div>
                  <label htmlFor="crop-variety-input" className="text-xs text-stone-700 block mb-1">품종명</label>
                  <input
                    id="crop-variety-input"
                    type="text"
                    value={variety}
                    onChange={(e) => setVariety(e.target.value)}
                    placeholder="예: 청양고추, 도태랑"
                    className="w-full p-3 bg-white border border-stone-300 rounded-xl text-stone-900"
                  />
                </div>

                <div>
                  <label htmlFor="crop-region-input" className="text-xs text-stone-700 block mb-1">재배 지역</label>
                  <input
                    id="crop-region-input"
                    type="text"
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    placeholder="예: 경상북도 안동시 임동면"
                    className="w-full p-3 bg-white border border-stone-300 rounded-xl text-stone-900"
                  />
                </div>

                <div>
                  <label htmlFor="crop-cultivation-type-select" className="text-xs text-stone-700 block mb-1">재배 방식</label>
                  <select
                    id="crop-cultivation-type-select"
                    value={cultivationType}
                    onChange={(e) => setCultivationType(e.target.value as CultivationType)}
                    className="w-full p-3 bg-white border border-stone-300 rounded-xl text-stone-900"
                  >
                    <option value="미선택">미선택</option>
                    <option value="노지재배">노지재배</option>
                    <option value="시설재배">시설재배 (하우스)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="crop-planting-date-input" className="text-xs text-stone-700 block mb-1">파종일 또는 정식일</label>
                  <input
                    id="crop-planting-date-input"
                    type="date"
                    value={plantingDate}
                    onChange={(e) => setPlantingDate(e.target.value)}
                    className="w-full p-3 bg-white border border-stone-300 rounded-xl text-stone-900"
                  />
                </div>

                <div>
                  <label htmlFor="crop-first-symptom-date-input" className="text-xs text-stone-700 block mb-1">증상 최초 발견일</label>
                  <input
                    id="crop-first-symptom-date-input"
                    type="date"
                    value={firstSymptomDate}
                    onChange={(e) => setFirstSymptomDate(e.target.value)}
                    className="w-full p-3 bg-white border border-stone-300 rounded-xl text-stone-900"
                  />
                </div>

                <div>
                  <label htmlFor="crop-symptom-ratio-input" className="text-xs text-stone-700 block mb-1">피해 면적 또는 비율</label>
                  <input
                    id="crop-symptom-ratio-input"
                    type="text"
                    value={symptomRatio}
                    onChange={(e) => setSymptomRatio(e.target.value)}
                    placeholder="예: 약 15%, 3개 포기"
                    className="w-full p-3 bg-white border border-stone-300 rounded-xl text-stone-900"
                  />
                </div>

                <div>
                  <label htmlFor="crop-symptom-location-input" className="text-xs text-stone-700 block mb-1">피해 발생 위치</label>
                  <input
                    id="crop-symptom-location-input"
                    type="text"
                    value={symptomLocation}
                    onChange={(e) => setSymptomLocation(e.target.value)}
                    placeholder="예: 하부 잎, 신엽, 과실"
                    className="w-full p-3 bg-white border border-stone-300 rounded-xl text-stone-900"
                  />
                </div>

                <div>
                  <label htmlFor="crop-recent-weather-input" className="text-xs text-stone-700 block mb-1">최근 기상상황</label>
                  <input
                    id="crop-recent-weather-input"
                    type="text"
                    value={recentWeather}
                    onChange={(e) => setRecentWeather(e.target.value)}
                    placeholder="예: 3일간 연속 고온 다습 폭우"
                    className="w-full p-3 bg-white border border-stone-300 rounded-xl text-stone-900"
                  />
                </div>

                <div>
                  <label htmlFor="crop-watering-status-input" className="text-xs text-stone-700 block mb-1">물주기 상태</label>
                  <input
                    id="crop-watering-status-input"
                    type="text"
                    value={wateringStatus}
                    onChange={(e) => setWateringStatus(e.target.value)}
                    placeholder="예: 토양 과습, 자연 우천"
                    className="w-full p-3 bg-white border border-stone-300 rounded-xl text-stone-900"
                  />
                </div>

                <div>
                  <label htmlFor="crop-fertilizer-used-input" className="text-xs text-stone-700 block mb-1">최근 비료 사용 여부</label>
                  <input
                    id="crop-fertilizer-used-input"
                    type="text"
                    value={fertilizerUsed}
                    onChange={(e) => setFertilizerUsed(e.target.value)}
                    placeholder="예: 정식시 추비 1회 살포"
                    className="w-full p-3 bg-white border border-stone-300 rounded-xl text-stone-900"
                  />
                </div>

                <div>
                  <label htmlFor="crop-pesticide-used-input" className="text-xs text-stone-700 block mb-1">최근 농약 사용 여부</label>
                  <input
                    id="crop-pesticide-used-input"
                    type="text"
                    value={pesticideUsed}
                    onChange={(e) => setPesticideUsed(e.target.value)}
                    placeholder="예: 10일 전 영양제 살포"
                    className="w-full p-3 bg-white border border-stone-300 rounded-xl text-stone-900"
                  />
                </div>
              </div>

              {/* Farmer Personal Info (Optional) */}
              <div className="pt-4 border-t border-stone-200 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="farmer-name-input" className="text-xs text-stone-700 block mb-1">농가 성명 (전문가 상담용 선택사항)</label>
                  <input
                    id="farmer-name-input"
                    type="text"
                    value={farmerName}
                    onChange={(e) => setFarmerName(e.target.value)}
                    placeholder="예: 홍길동"
                    className="w-full p-3 bg-white border border-stone-300 rounded-xl text-stone-900"
                  />
                </div>

                <div>
                  <label htmlFor="farmer-contact-input" className="text-xs text-stone-700 block mb-1">연락처 (선택)</label>
                  <input
                    id="farmer-contact-input"
                    type="text"
                    value={farmerContact}
                    onChange={(e) => setFarmerContact(e.target.value)}
                    placeholder="예: 010-1234-5678"
                    className="w-full p-3 bg-white border border-stone-300 rounded-xl text-stone-900"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Submit Big Button */}
        <button
          type="submit"
          className="w-full py-5 px-6 bg-[#166534] hover:bg-[#0E4F26] text-white font-bold text-xl sm:text-2xl rounded-3xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-3 border-2 border-green-800 min-h-[64px]"
        >
          <Sparkles className="w-8 h-8 text-amber-300" />
          <span>AI 농작물 병해충 진단 시작하기</span>
          <ChevronRight className="w-8 h-8 text-amber-300" />
        </button>
      </form>
    </div>
  );
};
