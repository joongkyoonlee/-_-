import React, { useState, useEffect } from 'react';
import { UserCheck, Search, Filter, Download, AlertTriangle, CheckCircle, Clock, ShieldAlert, FileSpreadsheet, Building2, MessageSquare, Edit3, Save, RefreshCw } from 'lucide-react';
import { DiagnosisResultJSON, CaseStatus } from '../types/diagnosis';

export const AdminPage: React.FC = () => {
  const [cases, setCases] = useState<DiagnosisResultJSON[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [selectedCrop, setSelectedCrop] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [selectedRisk, setSelectedRisk] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // Editing Case State
  const [activeEditingCase, setActiveEditingCase] = useState<DiagnosisResultJSON | null>(null);
  const [editStatus, setEditStatus] = useState<CaseStatus>('접수대기');
  const [editExpertComment, setEditExpertComment] = useState('');
  const [editModifiedCause, setEditModifiedCause] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  // Fetch Cases from API
  const fetchCases = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (selectedCrop) params.append('crop', selectedCrop);
      if (selectedRegion) params.append('region', selectedRegion);
      if (selectedStatus) params.append('status', selectedStatus);
      if (selectedRisk) params.append('risk', selectedRisk);
      if (searchQuery) params.append('search', searchQuery);

      const res = await fetch(`/api/admin/cases?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setCases(data.cases || []);
      }
    } catch (err) {
      console.error('Error fetching admin cases:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCases();
  }, [selectedCrop, selectedRegion, selectedStatus, selectedRisk, searchQuery]);

  // Open Edit Modal
  const openEditModal = (c: DiagnosisResultJSON) => {
    setActiveEditingCase(c);
    setEditStatus(c.status || '접수대기');
    setEditExpertComment(c.expertComment || '');
    setEditModifiedCause(c.modifiedCause || c.causeCandidates[0]?.name || '');
  };

  // Save Expert Review
  const handleSaveReview = async () => {
    if (!activeEditingCase) return;
    setIsSaving(true);
    try {
      const res = await fetch(`/api/admin/cases/${activeEditingCase.id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: editStatus,
          expertComment: editExpertComment,
          modifiedCause: editModifiedCause,
        }),
      });

      if (res.ok) {
        alert('전문가 검토 의견이 성공적으로 등록되었습니다.');
        setActiveEditingCase(null);
        fetchCases();
      }
    } catch (err) {
      alert('저장 중 오류가 발생했습니다.');
    } finally {
      setIsSaving(false);
    }
  };

  // Export CSV
  const handleDownloadCSV = () => {
    window.open('/api/admin/export-csv', '_blank');
  };

  // Emergency cases count
  const urgentCount = cases.filter(c => c.risk.level === '긴급' || c.risk.level === '높음').length;
  const pendingCount = cases.filter(c => c.status === '접수대기').length;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Header Banner */}
      <div className="bg-emerald-950 text-white rounded-3xl p-6 sm:p-8 border-2 border-emerald-800 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="bg-amber-500 text-emerald-950 font-black text-xs px-3 py-1 rounded-full uppercase">
              농촌진흥청 직원 및 전문가 전용
            </span>
            <span className="text-xs text-emerald-200">RDA Admin Portal</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            농작물 병해충 진단 접수 및 관리자 시스템
          </h2>
          <p className="text-sm text-emerald-100 max-w-xl">
            전국 시·군 농기술센터 접수 사례 실시간 검토, 이상 증상 예찰, 긴급 사례 우선 관리 및 전문가 의견 입력 모듈
          </p>
        </div>

        {/* Top Summary Badges */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="bg-emerald-900/80 p-4 rounded-2xl border border-emerald-700 text-center min-w-[120px]">
            <span className="text-xs text-emerald-300 font-bold block">총 접수 건수</span>
            <span className="text-2xl font-black text-white">{cases.length}건</span>
          </div>

          <div className="bg-rose-950/80 p-4 rounded-2xl border border-rose-700 text-center min-w-[120px]">
            <span className="text-xs text-rose-300 font-bold block">긴급/높음 위험</span>
            <span className="text-2xl font-black text-rose-400">{urgentCount}건</span>
          </div>

          <button
            onClick={handleDownloadCSV}
            className="flex items-center gap-2 px-5 py-4 bg-amber-500 hover:bg-amber-400 text-emerald-950 font-black rounded-2xl shadow-md transition-all text-sm"
          >
            <FileSpreadsheet className="w-5 h-5" />
            <span>진단 결과 CSV 다운로드</span>
          </button>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h3 className="font-extrabold text-stone-900 text-lg flex items-center gap-2">
            <Filter className="w-5 h-5 text-emerald-700" />
            <span>진단 사례 검색 및 필터링</span>
          </h3>

          <button
            onClick={fetchCases}
            className="flex items-center gap-1.5 text-xs text-emerald-800 font-bold hover:underline self-end md:self-auto"
          >
            <RefreshCw className="w-4 h-4" />
            <span>새로고침</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs sm:text-sm font-bold">
          {/* Keyword Search */}
          <div className="relative sm:col-span-2">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="작물명, 진단ID, 병해충명, 지역, 농가명 검색"
              className="w-full pl-10 pr-4 py-2.5 bg-stone-50 border border-stone-300 rounded-xl text-stone-900 focus:border-emerald-700"
            />
          </div>

          {/* Risk Level Filter */}
          <select
            value={selectedRisk}
            onChange={(e) => setSelectedRisk(e.target.value)}
            className="p-2.5 bg-stone-50 border border-stone-300 rounded-xl text-stone-900 focus:border-emerald-700"
          >
            <option value="">모든 위험도 전체</option>
            <option value="긴급">긴급 사례만</option>
            <option value="높음">높음 위험만</option>
            <option value="보통">보통 위험만</option>
            <option value="낮음">낮음 위험만</option>
          </select>

          {/* Status Filter */}
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="p-2.5 bg-stone-50 border border-stone-300 rounded-xl text-stone-900 focus:border-emerald-700"
          >
            <option value="">처리 상태 전체</option>
            <option value="접수대기">접수대기</option>
            <option value="전문가검토중">전문가검토중</option>
            <option value="답변완료">답변완료</option>
            <option value="현장지도필요">현장지도필요</option>
          </select>

          {/* Crop Filter */}
          <select
            value={selectedCrop}
            onChange={(e) => setSelectedCrop(e.target.value)}
            className="p-2.5 bg-stone-50 border border-stone-300 rounded-xl text-stone-900 focus:border-emerald-700"
          >
            <option value="">모든 작물 전체</option>
            <option value="고추">고추</option>
            <option value="토마토">토마토</option>
            <option value="사과">사과</option>
            <option value="마늘">마늘</option>
            <option value="벼">벼</option>
            <option value="배추">배추</option>
          </select>
        </div>
      </div>

      {/* Cases Table / Cards */}
      <div className="bg-white rounded-3xl border border-stone-200 shadow-sm overflow-hidden space-y-4 p-6">
        <div className="flex items-center justify-between border-b border-stone-200 pb-3">
          <h3 className="font-extrabold text-stone-900 text-lg">
            진단 목록 (총 {cases.length}건)
          </h3>
          <span className="text-xs text-stone-500 font-bold">긴급 의심 사례 빨간색 강조</span>
        </div>

        {loading ? (
          <div className="py-12 text-center text-stone-500 font-bold">데이터 불러오는 중...</div>
        ) : cases.length === 0 ? (
          <div className="py-12 text-center text-stone-500 font-bold">조건에 맞는 진단 사례가 없습니다.</div>
        ) : (
          <div className="space-y-3">
            {cases.map((c) => {
              const isUrgent = c.risk.level === '긴급' || c.risk.level === '높음';

              return (
                <div
                  key={c.id}
                  className={`p-4 rounded-2xl border transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                    isUrgent
                      ? 'bg-rose-50/80 border-rose-300 ring-1 ring-rose-200'
                      : 'bg-stone-50 border-stone-200 hover:bg-stone-100/80'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-black bg-stone-900 text-white px-2 py-0.5 rounded">
                        {c.id}
                      </span>
                      <span className={`text-xs font-extrabold px-2.5 py-0.5 rounded-full ${
                        c.risk.level === '긴급'
                          ? 'bg-rose-600 text-white'
                          : c.risk.level === '높음'
                          ? 'bg-rose-500 text-white'
                          : 'bg-stone-200 text-stone-800'
                      }`}>
                        위험도 {c.risk.level}
                      </span>
                      <span className="text-xs font-bold bg-emerald-100 text-emerald-900 px-2.5 py-0.5 rounded-full border border-emerald-300">
                        {c.status || '접수대기'}
                      </span>
                      <span className="text-xs text-stone-500 font-medium">
                        {new Date(c.createdAt).toLocaleString('ko-KR')}
                      </span>
                    </div>

                    <div className="flex items-baseline gap-2 pt-1">
                      <strong className="text-lg font-black text-stone-900">
                        [{c.crop.userInput}] {c.causeCandidates[0]?.name}
                      </strong>
                      <span className="text-xs font-extrabold text-emerald-800">
                        유사도 {c.causeCandidates[0]?.similarityScore}%
                      </span>
                    </div>

                    <p className="text-xs text-stone-600 line-clamp-1 font-medium">
                      지역: {c.inputData?.region || '확인불가'} | 재배방식: {c.inputData?.cultivationType || '미선택'} | 신청자: {c.inputData?.farmerName || '익명농가'}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 self-end md:self-auto flex-shrink-0">
                    <button
                      onClick={() => openEditModal(c)}
                      className="px-4 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold rounded-xl shadow-xs transition-colors text-xs sm:text-sm flex items-center gap-1.5"
                    >
                      <Edit3 className="w-4 h-4" />
                      <span>전문가 의견 입력 / 검토</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Edit Review Modal */}
      {activeEditingCase && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 shadow-2xl border-2 border-emerald-700 space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b border-stone-200 pb-3">
              <h3 className="text-xl font-extrabold text-stone-900">
                전문가 검토 및 시·군 지도 수립 [{activeEditingCase.id}]
              </h3>
              <button
                onClick={() => setActiveEditingCase(null)}
                className="text-stone-400 hover:text-stone-700 font-bold"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-xs sm:text-sm">
              <div className="p-3 bg-stone-50 rounded-xl space-y-1">
                <p><strong>작물:</strong> {activeEditingCase.crop.userInput} ({activeEditingCase.inputData?.region || '지역 미기재'})</p>
                <p><strong>AI 1순위 후보:</strong> {activeEditingCase.causeCandidates[0]?.name} (유사도 {activeEditingCase.causeCandidates[0]?.similarityScore}%)</p>
                <p><strong>농가 설명:</strong> {activeEditingCase.inputData?.userDescription || '없음'}</p>
              </div>

              <div>
                <label className="font-extrabold text-stone-900 block mb-1">상담 처리 상태 변경:</label>
                <select
                  value={editStatus}
                  onChange={(e) => setEditStatus(e.target.value as CaseStatus)}
                  className="w-full p-3 border border-stone-300 rounded-xl font-bold text-stone-900"
                >
                  <option value="접수대기">접수대기</option>
                  <option value="전문가검토중">전문가검토중</option>
                  <option value="답변완료">답변완료</option>
                  <option value="현장지도필요">현장지도필요 (긴급 출동)</option>
                </select>
              </div>

              <div>
                <label className="font-extrabold text-stone-900 block mb-1">최종 원인 병해충명 수정/확정:</label>
                <input
                  type="text"
                  value={editModifiedCause}
                  onChange={(e) => setEditModifiedCause(e.target.value)}
                  className="w-full p-3 border border-stone-300 rounded-xl font-bold text-stone-900"
                />
              </div>

              <div>
                <label className="font-extrabold text-stone-900 block mb-1">전문가 지도 의견 및 농가 안내문 작성:</label>
                <textarea
                  rows={4}
                  value={editExpertComment}
                  onChange={(e) => setEditExpertComment(e.target.value)}
                  placeholder="예: 전형적인 갈색무늬병 증상입니다. 통풍을 유도하시고 시·군 농업기술센터를 방문하시어 수확 전 안전 사용 기준에 맞는 등록 살균제를 처방받아 살포하십시오."
                  className="w-full p-3 border border-stone-300 rounded-xl font-medium text-stone-900"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setActiveEditingCase(null)}
                className="px-5 py-2.5 bg-stone-200 text-stone-800 font-bold rounded-xl text-sm"
              >
                취소
              </button>
              <button
                onClick={handleSaveReview}
                disabled={isSaving}
                className="px-6 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold rounded-xl shadow-md transition-colors text-sm flex items-center gap-1.5"
              >
                <Save className="w-4 h-4" />
                <span>{isSaving ? '저장 중...' : '검토 완료 저장'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
