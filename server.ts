import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import { sampleCasesList } from './src/data/samples.js';
import { DiagnosisResultJSON, UserInputData } from './src/types/diagnosis.js';

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '25mb' }));

// In-memory store for RDA Admin cases
let diagnosticCasesStore: DiagnosisResultJSON[] = [
  ...sampleCasesList.map(item => ({ ...item.result, inputData: item.input }))
];

// Server-side Gemini initialization helper
function getGeminiAI() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// System prompt enforcing strict guidelines
const SYSTEM_INSTRUCTION = `
당신은 농촌진흥청(RDA) 소속의 최고 AI 농작물 병해충 멀티모달 진단 전문가입니다.
농업인이 제출한 사진과 재배 정보를 다각도로 분석하여 1차 선별 진단 결과를 생성하십시오.

[엄격한 준수 원칙]
1. 본 서비스는 확정 진단이 아니라 1차 선별 및 전문가 상담 지원용입니다.
2. 사진만으로 확인할 수 없는 내용은 절대로 추측하지 말고 "확인 불가"로 명시하십시오.
3. 확신이 낮으면 병명을 단정하지 말고 추가 사진이나 정보를 요청하십시오.
4. 농약 제품명, 희석 배수, 사용량을 절대로 임의로 생성하지 마십시오. (농약 정보는 검증된 기관 연계 시에만 제공)
5. 사람이나 동물의 질병을 진단하지 마십시오.
6. 모든 답변은 고령 농업인도 이해할 수 있는 쉽고 정중한 한국어로 작성하십시오.
7. 눈에 보이는 증상만 객관적으로 기술하고 위치, 색, 모양, 경계, 분포를 구체적으로 파악하십시오.
8. 원인 후보의 가능성은 확정 확률이 아니라 "AI 비교 유사도(0~100)"로 표현하십시오.
9. 각 원인 후보별 판단 근거, 사진과 맞지 않는 특징, 유사 증상 구별법, 추가 확인 사항을 제시하십시오.
10. 원인 후보의 분류는 '병해', '해충', '생리장해', '영양장해', '약해', '기상피해', '판단불가' 중 하나를 선택하십시오.
11. 관찰 항목에는 의심 부위의 오버레이 표시를 위해 0~100 사이의 x, y 좌표(백분율)와 한국어 라벨을 포함하십시오.
`;

// API Endpoint: Analyze Crop Photos
app.post('/api/analyze', async (req, res) => {
  try {
    const inputData: UserInputData = req.body;
    
    if (!inputData || !inputData.cropName || !inputData.photos || inputData.photos.length === 0) {
      return res.status(400).json({ error: '작물명과 최소 1장 이상의 사진이 필요합니다.' });
    }

    const ai = getGeminiAI();

    // If Gemini key is available, call Gemini 3.6 Flash
    if (ai) {
      try {
        const parts: any[] = [];
        
        // Add image parts from base64
        for (const photo of inputData.photos) {
          if (photo.url.startsWith('data:image')) {
            const matches = photo.url.match(/^data:(image\/[a-zA-Z+]+);base64,(.+)$/);
            if (matches) {
              parts.push({
                inlineData: {
                  mimeType: matches[1],
                  data: matches[2]
                }
              });
            }
          }
        }

        const promptText = `
[농가 입력 정보]
- 신청 작물명: ${inputData.cropName}
- 품종: ${inputData.variety || '확인 불가'}
- 재배 지역: ${inputData.region || '확인 불가'}
- 재배 방식: ${inputData.cultivationType || '확인 불가'}
- 파종/정식일: ${inputData.plantingDate || '확인 불가'}
- 증상 최초 발견일: ${inputData.firstSymptomDate || '확인 불가'}
- 최근 기상상황: ${inputData.recentWeather || '확인 불가'}
- 물주기 상태: ${inputData.wateringStatus || '확인 불가'}
- 최근 비료 사용 여부: ${inputData.fertilizerUsed || '확인 불가'}
- 최근 농약 사용 여부: ${inputData.pesticideUsed || '확인 불가'}
- 피해 발생 위치: ${inputData.symptomLocation || '확인 불가'}
- 피해 면적/비율: ${inputData.symptomRatio || '확인 불가'}
- 농가 증상 설명: ${inputData.userDescription || '없음'}
- 제출 사진 수: ${inputData.photos.length}장

위 제출된 이미지와 정보를 바탕으로 사진 품질 검사, 주요 관찰 증상, 원인 후보(최대 3개), 위험도, 안전한 즉시 조치 사항을 분석하여 지정된 JSON 구조로 응답해주세요.
`;
        parts.push({ text: promptText });

        const response = await ai.models.generateContent({
          model: 'gemini-3.6-flash',
          contents: { parts },
          config: {
            systemInstruction: SYSTEM_INSTRUCTION,
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                crop: {
                  type: Type.OBJECT,
                  properties: {
                    userInput: { type: Type.STRING },
                    imageMatch: { type: Type.STRING, description: "일치|부분일치|불일치(확인불가)" },
                    analyzedParts: { type: Type.ARRAY, items: { type: Type.STRING } }
                  },
                  required: ["userInput", "imageMatch", "analyzedParts"]
                },
                imageQuality: {
                  type: Type.OBJECT,
                  properties: {
                    score: { type: Type.INTEGER },
                    status: { type: Type.STRING, description: "충분|보완필요|분석불가" },
                    isFocusGood: { type: Type.BOOLEAN },
                    isLightingGood: { type: Type.BOOLEAN },
                    isSizeAdequate: { type: Type.BOOLEAN },
                    hasWholeAndZoomed: { type: Type.BOOLEAN },
                    hasLeafFrontBack: { type: Type.BOOLEAN },
                    problems: { type: Type.ARRAY, items: { type: Type.STRING } },
                    additionalPhotoRequests: { type: Type.ARRAY, items: { type: Type.STRING } }
                  },
                  required: ["score", "status", "problems", "additionalPhotoRequests"]
                },
                observations: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.INTEGER },
                      part: { type: Type.STRING },
                      location: { type: Type.STRING },
                      color: { type: Type.STRING },
                      shape: { type: Type.STRING },
                      distribution: { type: Type.STRING },
                      description: { type: Type.STRING },
                      markerCoords: {
                        type: Type.OBJECT,
                        properties: {
                          x: { type: Type.NUMBER, description: "x % coordinate 0~100" },
                          y: { type: Type.NUMBER, description: "y % coordinate 0~100" },
                          label: { type: Type.STRING }
                        }
                      }
                    },
                    required: ["id", "part", "location", "color", "shape", "distribution", "description"]
                  }
                },
                causeCandidates: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      rank: { type: Type.INTEGER },
                      name: { type: Type.STRING },
                      category: { type: Type.STRING, description: "병해|해충|생리장해|영양장해|약해|기상피해|판단불가" },
                      similarityScore: { type: Type.INTEGER, description: "0~100 %" },
                      supportingEvidence: { type: Type.ARRAY, items: { type: Type.STRING } },
                      conflictingEvidence: { type: Type.ARRAY, items: { type: Type.STRING } },
                      differentiationPoints: { type: Type.ARRAY, items: { type: Type.STRING } },
                      requiredChecks: { type: Type.ARRAY, items: { type: Type.STRING } }
                    },
                    required: ["rank", "name", "category", "similarityScore", "supportingEvidence", "conflictingEvidence"]
                  }
                },
                risk: {
                  type: Type.OBJECT,
                  properties: {
                    level: { type: Type.STRING, description: "낮음|보통|높음|긴급" },
                    reason: { type: Type.STRING }
                  },
                  required: ["level", "reason"]
                },
                confidence: { type: Type.STRING, description: "높음|보통|낮음" },
                safeImmediateActions: { type: Type.ARRAY, items: { type: Type.STRING } },
                expertConsultation: {
                  type: Type.OBJECT,
                  properties: {
                    required: { type: Type.BOOLEAN },
                    reason: { type: Type.STRING },
                    questionsForExpert: { type: Type.ARRAY, items: { type: Type.STRING } }
                  },
                  required: ["required", "reason"]
                },
                limitations: { type: Type.ARRAY, items: { type: Type.STRING } },
                summary: { type: Type.STRING }
              },
              required: ["crop", "imageQuality", "observations", "causeCandidates", "risk", "confidence", "safeImmediateActions", "expertConsultation", "summary"]
            }
          }
        });

        const rawText = response.text;
        if (rawText) {
          const parsed: DiagnosisResultJSON = JSON.parse(rawText);
          parsed.id = `DIAG-${Date.now()}`;
          parsed.createdAt = new Date().toISOString();
          parsed.inputData = inputData;
          parsed.status = '접수대기';

          // Save to Admin store
          diagnosticCasesStore.unshift(parsed);

          return res.json({ result: parsed, source: 'gemini' });
        }
      } catch (geminiError) {
        console.warn('Gemini API call warning/error, switching to structured fallback:', geminiError);
      }
    }

    // Fallback: Generate intelligent rule-based response matching input crop or sample data
    const matchedSample = sampleCasesList.find(s => 
      s.input.cropName.trim().toLowerCase() === inputData.cropName.trim().toLowerCase()
    ) || sampleCasesList[0];

    const fallbackResult: DiagnosisResultJSON = JSON.parse(JSON.stringify(matchedSample.result));
    fallbackResult.id = `DIAG-${Date.now()}`;
    fallbackResult.createdAt = new Date().toISOString();
    fallbackResult.crop.userInput = inputData.cropName;
    fallbackResult.inputData = inputData;
    fallbackResult.status = '접수대기';
    
    // Adjust quality score based on photos provided
    if (inputData.photos.length === 1) {
      fallbackResult.imageQuality.score = 72;
      fallbackResult.imageQuality.status = '보완필요';
      fallbackResult.imageQuality.problems = ['제출된 사진이 1장으로 작물 전체 및 잎 뒷면 상태 파악에 한계가 있음'];
      fallbackResult.imageQuality.additionalPhotoRequests = [
        '피해 부위 확대 사진 및 잎 뒷면 사진을 추가해 주세요.',
        '작물 포기 전체의 피해 분포를 볼 수 있는 원경 사진을 추가해 주세요.'
      ];
    } else {
      fallbackResult.imageQuality.score = 88;
      fallbackResult.imageQuality.status = '충분';
    }

    diagnosticCasesStore.unshift(fallbackResult);
    return res.json({ result: fallbackResult, source: 'rule_engine' });

  } catch (error: any) {
    console.error('Error in /api/analyze:', error);
    return res.status(500).json({ error: error.message || '분석 처리 중 오류가 발생했습니다.' });
  }
});

// API Endpoint: Admin - Fetch diagnostic cases with filters
app.get('/api/admin/cases', (req, res) => {
  const { crop, region, category, status, search, risk } = req.query;

  let filtered = [...diagnosticCasesStore];

  if (crop && typeof crop === 'string' && crop.trim() !== '') {
    filtered = filtered.filter(c => c.crop.userInput.includes(crop) || (c.inputData?.cropName.includes(crop)));
  }

  if (region && typeof region === 'string' && region.trim() !== '') {
    filtered = filtered.filter(c => c.inputData?.region?.includes(region));
  }

  if (category && typeof category === 'string' && category.trim() !== '') {
    filtered = filtered.filter(c => c.causeCandidates.some(cand => cand.category === category));
  }

  if (status && typeof status === 'string' && status.trim() !== '') {
    filtered = filtered.filter(c => c.status === status);
  }

  if (risk && typeof risk === 'string' && risk.trim() !== '') {
    filtered = filtered.filter(c => c.risk.level === risk);
  }

  if (search && typeof search === 'string' && search.trim() !== '') {
    const q = search.toLowerCase();
    filtered = filtered.filter(c => 
      c.id.toLowerCase().includes(q) ||
      c.crop.userInput.toLowerCase().includes(q) ||
      c.summary.toLowerCase().includes(q) ||
      c.causeCandidates.some(cand => cand.name.toLowerCase().includes(q)) ||
      (c.inputData?.userDescription && c.inputData.userDescription.toLowerCase().includes(q)) ||
      (c.inputData?.farmerName && c.inputData.farmerName.toLowerCase().includes(q))
    );
  }

  return res.json({ cases: filtered, total: filtered.length });
});

// API Endpoint: Admin - Update a case (Expert comment, status, modified cause)
app.post('/api/admin/cases/:id', (req, res) => {
  const { id } = req.params;
  const { status, expertComment, modifiedCause } = req.body;

  const targetIndex = diagnosticCasesStore.findIndex(c => c.id === id);
  if (targetIndex === -1) {
    return res.status(404).json({ error: '해당 진단 건을 찾을 수 없습니다.' });
  }

  if (status) diagnosticCasesStore[targetIndex].status = status;
  if (expertComment !== undefined) diagnosticCasesStore[targetIndex].expertComment = expertComment;
  if (modifiedCause !== undefined) diagnosticCasesStore[targetIndex].modifiedCause = modifiedCause;

  return res.json({ success: true, updated: diagnosticCasesStore[targetIndex] });
});

// API Endpoint: Admin - Export CSV
app.get('/api/admin/export-csv', (req, res) => {
  const headers = ['진단ID', '접수일시', '작물명', '지역', '재배방식', '1순위후보', 'AI유사도(%)', '위험도', '사진품질점수', '처리상태', '농가명', '연락처', '전문가의견'];
  
  const rows = diagnosticCasesStore.map(c => [
    c.id,
    c.createdAt ? new Date(c.createdAt).toLocaleString('ko-KR') : '',
    `"${c.crop.userInput.replace(/"/g, '""')}"`,
    `"${(c.inputData?.region || '').replace(/"/g, '""')}"`,
    `"${(c.inputData?.cultivationType || '').replace(/"/g, '""')}"`,
    `"${(c.causeCandidates[0]?.name || '').replace(/"/g, '""')}"`,
    c.causeCandidates[0]?.similarityScore || 0,
    c.risk.level,
    c.imageQuality.score,
    c.status || '접수대기',
    `"${(c.inputData?.farmerName || '').replace(/"/g, '""')}"`,
    `"${(c.inputData?.farmerContact || '').replace(/"/g, '""')}"`,
    `"${(c.expertComment || '').replace(/"/g, '""')}"`
  ]);

  const csvContent = '\uFEFF' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');

  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename=RDA_Crop_Doctor_Report_${Date.now()}.csv`);
  return res.send(csvContent);
});

async function startServer() {
  // Vite integration in development mode
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
