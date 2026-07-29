import { DiagnosisResultJSON, UserInputData } from '../types/diagnosis';

// Sample 1: 고추 잎 반점 증상 (Chili Pepper Anthracnose / Leaf Spot)
export const sampleChiliCase: { input: UserInputData; result: DiagnosisResultJSON } = {
  input: {
    cropName: '고추',
    variety: '청양고추',
    region: '경상북도 안동시 임동면',
    cultivationType: '노지재배',
    plantingDate: '2026-05-10',
    firstSymptomDate: '2026-07-20',
    recentWeather: '최근 3일간 잦은 강우 및 28~32℃ 고온 다습 환경',
    wateringStatus: '자연 우천 의존, 이랑 침수 경험 있음',
    fertilizerUsed: '정식 시 추비 1회 살포',
    pesticideUsed: '10일 전 영양제 위주 살포',
    symptomLocation: '중하부 잎 및 어린 과실',
    symptomRatio: '전체 식재 면적의 약 15%',
    userDescription: '잎표면에 원형의 동갈색 반점이 생기고 병반 중앙이 약간 움푹 들어가면서 검은 점들이 보입니다. 하엽부터 노랗게 떨어집니다.',
    photos: [
      {
        id: 's1_p1',
        url: 'https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?auto=format&fit=crop&w=800&q=80',
        category: '잎 앞면',
        name: '고추_잎표면_반점.jpg'
      },
      {
        id: 's1_p2',
        url: 'https://images.unsplash.com/photo-1592417817098-8f3d6ef23a28?auto=format&fit=crop&w=800&q=80',
        category: '피해 부위 확대',
        name: '고추_병반_확대.jpg'
      }
    ],
    farmerName: '김농부 (시연용 데이터)',
    farmerContact: '010-1234-5678'
  },
  result: {
    id: 'DIAG-20260729-001',
    createdAt: '2026-07-29T14:30:00Z',
    crop: {
      userInput: '고추',
      imageMatch: '일치',
      analyzedParts: ['잎 앞면', '피해 부위 확대']
    },
    imageQuality: {
      score: 88,
      status: '충분',
      isFocusGood: true,
      isLightingGood: true,
      isSizeAdequate: true,
      hasWholeAndZoomed: false,
      hasLeafFrontBack: false,
      problems: ['작물 전체의 피해 분포 사진이 미흡함', '잎 뒷면 사진 미포함'],
      additionalPhotoRequests: [
        '잎 뒷면의 포자 형성 여부를 확인할 수 있는 사진을 추가해 주세요.',
        '고추 포기 전체의 피해 분포를 볼 수 있는 원경 사진을 촬영해 주세요.'
      ]
    },
    observations: [
      {
        id: 1,
        part: '잎 앞면',
        location: '중하부 잎 중앙 및 테두리',
        color: '동갈색 ~ 암갈색',
        shape: '원형 및 부정형의 동심원상 병반',
        distribution: '잎 곳곳에 다발성으로 산재',
        description: '병반 중앙부에 미세한 점 형태의 검은 포자층 겹무늬 관찰됨.',
        markerCoords: { x: 38, y: 42, label: '1. 동갈색 동심원 병반' }
      },
      {
        id: 2,
        part: '잎 테두리',
        location: '병반 주변',
        color: '연노란색 (황화)',
        shape: '띠 모양',
        distribution: '병반 가장자리 둘레',
        description: '병반 주위 엽육 조직이 노랗게 변색되는 세포 괴사 전조 증상.',
        markerCoords: { x: 62, y: 58, label: '2. 병반 주변 엽육 황화' }
      }
    ],
    causeCandidates: [
      {
        rank: 1,
        name: '고추 탄저병 (Colletotrichum acutatum)',
        category: '병해',
        similarityScore: 82,
        supportingEvidence: [
          '고온 다습한 장마철 기상 조건과 부합함',
          '병반 중심부에 흑색 미세 점(분생포자층)이 자줏빛/암갈색 동심원으로 관찰됨',
          '하엽에서 시작하여 윗잎 및 과실로 전염되는 전형적 양상'
        ],
        conflictingEvidence: [
          '제공된 사진에 과실 병반은 명확히 확인 불가'
        ],
        differentiationPoints: [
          '세균성점무늬병은 병반 주위에 투명한 수전상(물에 젖은 듯한) 테두리가 뚜렷하지만, 탄저병은 건조한 암갈색 겹무늬 형태를 띰'
        ],
        requiredChecks: [
          '과실 표면에 움푹 들어간 원형 병반 유무 확인',
          '습도 높은 아침에 병반 중앙 분홍색 끈적한 포자 덩어리 관찰 여부'
        ]
      },
      {
        rank: 2,
        name: '고추 세균성점무늬병 (Xanthomonas vesicatoria)',
        category: '병해',
        similarityScore: 54,
        supportingEvidence: [
          '강우 및 비바람 후 잎에 암갈색 반점 발생',
          '하엽이 황화되어 낙엽되는 증상'
        ],
        conflictingEvidence: [
          '병반 가장자리의 수자상 테두리가 불분명하고 동심원상이 두드러짐'
        ],
        differentiationPoints: [
          '세균성은 잎 뒷면에 유백색 세균 누출액(Ooze) 흔적이 남음'
        ],
        requiredChecks: [
          '잎 뒷면의 세균 삼출물 유무 확인'
        ]
      },
      {
        rank: 3,
        name: '칼슘 결핍증 (생리장해)',
        category: '생리장해',
        similarityScore: 28,
        supportingEvidence: [
          '토양 과습 시 뿌리 흡수 억제로 발생 가능'
        ],
        conflictingEvidence: [
          '생리장해는 주로 새로 나오는 신엽 끝이 마르는 반면, 본 증상은 하엽 다발성 병반임'
        ],
        differentiationPoints: [
          '영양장해는 균일한 패턴을 보이나 고온 병해는 반점이 불규칙하게 확산함'
        ],
        requiredChecks: [
          '신엽 생장점 부위 이상 유무 확인'
        ]
      }
    ],
    risk: {
      level: '높음',
      reason: '고온 다습한 날씨로 인해 인접 포기로 병반이 급격히 전염될 수 있는 환경입니다.'
    },
    confidence: '보통',
    safeImmediateActions: [
      '병든 잎과 낙엽은 즉시 수거하여 포장 외부로 멀리 배출 및 소각/매립하세요.',
      '통풍과 채광이 잘 되도록 밀식된 줄기나 하엽을 정리하세요.',
      '비바람 시 흙물 튀김을 방지하도록 비닐 멀칭 상태를 점검하세요.',
      '작업 도구(가위, 전정도구)는 사용 후 70% 알코올이나 락스 희석액으로 소독하세요.',
      '농약 살포 전 농업기술센터 상담을 통해 정확한 전용 방제 약제를 확인하세요.'
    ],
    expertConsultation: {
      required: true,
      reason: '탄저병과 세균성점무늬병은 방제 약제가 다르므로, 확정 진단 후 적합한 작물보호제를 추천받는 것이 좋습니다.',
      questionsForExpert: [
        '현재 병반 확산 속도에 따른 방제 적기 문의',
        '해당 지역 저항성 균주 발생 여부 및 추천 약제 교대 살포 방법'
      ]
    },
    limitations: [
      '사진만으로는 세균성 누출액 검사 및 미생물 배양 진단이 불가능합니다.',
      '토양 양분 상태나 뿌리 혹 형성 여부는 현장 진단이 필요합니다.'
    ],
    summary: '고추 잎 표면의 암갈색 동심원 병반으로 보아 **고추 탄저병(유사도 82%)** 가능성이 가장 높습니다. 피해 잎을 즉시 제거하고 전문가 진단 후 방제를 시행하세요.',
    status: '접수대기'
  }
};

// Sample 2: 토마토 잎 황화 증상 (Tomato Yellow Leaf Curl Virus / Magnesium deficiency)
export const sampleTomatoCase: { input: UserInputData; result: DiagnosisResultJSON } = {
  input: {
    cropName: '토마토',
    variety: '도태랑 토마토',
    region: '전라남도 담양군 봉산면',
    cultivationType: '시설재배',
    plantingDate: '2026-06-01',
    firstSymptomDate: '2026-07-24',
    recentWeather: '시설 내부 최고기온 35℃ 이상 지속',
    wateringStatus: '점적관수 매일 30분 실시',
    fertilizerUsed: '양액 재배 공급 중',
    pesticideUsed: '방충망 설치, 담배가루이 약제 1회 관주',
    symptomLocation: '상단부 신엽 및 중간엽',
    symptomRatio: '전체 동의 약 5%',
    userDescription: '상부 잎이 위쪽으로 말리면서 잎맥 사이가 노랗게 변합니다. 생장이 정지된 듯 키가 커지지 않습니다.',
    photos: [
      {
        id: 's2_p1',
        url: 'https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&w=800&q=80',
        category: '잎 앞면',
        name: '토마토_상엽_황화.jpg'
      }
    ],
    farmerName: '이토마토 (시연용 데이터)',
    farmerContact: '010-9876-5432'
  },
  result: {
    id: 'DIAG-20260729-002',
    createdAt: '2026-07-29T11:15:00Z',
    crop: {
      userInput: '토마토',
      imageMatch: '일치',
      analyzedParts: ['잎 앞면']
    },
    imageQuality: {
      score: 75,
      status: '보완필요',
      isFocusGood: true,
      isLightingGood: true,
      isSizeAdequate: true,
      hasWholeAndZoomed: false,
      hasLeafFrontBack: false,
      problems: ['단일 잎 근접 사진 1장만 제출됨', '줄기 마디 간격 및 작물 전체 사진 부족'],
      additionalPhotoRequests: [
        '토마토 생장점 부위 전체 모습 사진을 찍어주세요.',
        '잎 뒷면에 매개충(담배가루이) 유무를 확인할 수 있게 찍어주세요.'
      ]
    },
    observations: [
      {
        id: 1,
        part: '잎 가장자리 및 엽육',
        location: '신엽 상단부',
        color: '선명한 황색 (황화)',
        shape: '잎 가장자리가 위쪽으로 말림 (Cup-shaped)',
        distribution: '잎맥 사이 중심으로 전반적 황화',
        description: '잎 크기가 위축되고 엽육이 두꺼워지며 위쪽으로 오므라드는 오글거림 관찰.',
        markerCoords: { x: 50, y: 35, label: '1. 잎 가장자리 오므라듦 및 황화' }
      }
    ],
    causeCandidates: [
      {
        rank: 1,
        name: '토마토황화잎말이바이러스 (TYLCV)',
        category: '병해',
        similarityScore: 78,
        supportingEvidence: [
          '신엽 위주로 잎이 위로 말리고 잎맥 사이 황화 증상',
          '줄기 마디가 짧아지고 위축되는 전형적 바이러스 양상',
          '시설 하우스 내부 고온 환경 및 담배가루이 매개 가능성'
        ],
        conflictingEvidence: [
          '유전자 진단(PCR) 없이 외관만으로는 바이러스 단정 불가'
        ],
        differentiationPoints: [
          '마그네슘 결핍은 주로 하엽에서 발생하나, 바이러스는 상부 신엽에서 먼저 시작됨'
        ],
        requiredChecks: [
          '담배가루이(흰색 작은 나비 모양 곤충) 유충 및 성충 관찰',
          '농업기술센터 진단키트(PCR/식물바이러스 쾌속진단) 검사 필수'
        ]
      },
      {
        rank: 2,
        name: '마그네슘(Mg) 결핍증 (영양장해)',
        category: '영양장해',
        similarityScore: 42,
        supportingEvidence: [
          '잎맥은 녹색을 유지하면서 잎맥 사이가 노랗게 변함'
        ],
        conflictingEvidence: [
          '마그네슘 결핍은 이동성이 좋아 보통 아래쪽 노엽에서 발생함'
        ],
        differentiationPoints: [
          '영양 결핍은 잎이 오글거리거나 오목하게 말리는 기형을 유발하지 않음'
        ],
        requiredChecks: [
          '양액 EC/pH 수치 및 칼륨/마그네슘 비율 점검'
        ]
      },
      {
        rank: 3,
        name: '시설 내부 고온/건조 장해 (기상피해)',
        category: '기상피해',
        similarityScore: 35,
        supportingEvidence: [
          '35℃ 이상 고온 지속 시 증산작용 불균형으로 잎이 말릴 수 있음'
        ],
        conflictingEvidence: [
          '단순 증산장해는 온도 낮아지면 복원되나 황화가 지속됨'
        ],
        differentiationPoints: [
          '고온장해는 전체적으로 잎 끝이 타들어가는 형태'
        ],
        requiredChecks: [
          '차광막 작동 및 야간 온도 추이 확인'
        ]
      }
    ],
    risk: {
      level: '긴급',
      reason: '토마토황화잎말이바이러스일 경우 담배가루이에 의해 하우스 전체로 급격히 전염되어 전량 폐농 위험이 있습니다.'
    },
    confidence: '보통',
    safeImmediateActions: [
      '감염 의심 포기는 즉시 비닐봉지로 씌워 매개충이 튀지 않게 뿌리째 꺾어 추출 제거하세요.',
      '시설 하우스 출입구 및 환기창에 50메시 이상 미세 방충망을 정비하세요.',
      '노란색 끈끈이 트랩을 설치하여 담배가루이 밀도를 조사하세요.',
      '작업 시 바이러스 즙액 전연 방지를 위해 손과 도구를 소독하세요.'
    ],
    expertConsultation: {
      required: true,
      reason: '바이러스병은 전파력이 매우 강하므로 농업기술센터 쾌속진단키트 검사를 받아 유무를 확인하는 것이 시급합니다.',
      questionsForExpert: [
        '담배가루이 쾌속 진단 및 바이러스 PCR 검사 의뢰',
        '주변 포장으로의 전염 차단 방제 가이드라인'
      ]
    },
    limitations: [
      '바이러스는 혈청학적 검사나 유전자 검사 없이는 바이러스 종류를 유효하게 확정할 수 없습니다.'
    ],
    summary: '토마토 상단 신엽의 황화 및 잎말림 증상으로 보아 **토마토황화잎말이바이러스(TYLCV, 유사도 78%)**가 강력히 의심됩니다. 즉시 농업기술센터에 유전자 진단을 의뢰하세요.',
    status: '전문가검토중'
  }
};

// Sample 3: 사과 잎 병반 증상 (Apple Marssonina Blotch)
export const sampleAppleCase: { input: UserInputData; result: DiagnosisResultJSON } = {
  input: {
    cropName: '사과',
    variety: '후지 (부사)',
    region: '충청북도 충주시 산척면',
    cultivationType: '노지재배',
    plantingDate: '2020-04-15',
    firstSymptomDate: '2026-07-15',
    recentWeather: '장마철 연속 우천 및 과습',
    wateringStatus: '자연 우천',
    fertilizerUsed: '기비 처리',
    pesticideUsed: '정기 살균제 살포 2주 전 실시',
    symptomLocation: '수관 하부 내력 잎',
    symptomRatio: '전체 과수원의 약 10%',
    userDescription: '잎 표면에 자줏빛을 띤 검은 반점이 생기고 주변이 노랗게 변하면서 바람이 불면 조기 낙엽이 심합니다.',
    photos: [
      {
        id: 's3_p1',
        url: 'https://images.unsplash.com/photo-1568569350060-e8563f38c582?auto=format&fit=crop&w=800&q=80',
        category: '잎 앞면',
        name: '사과_갈색무늬병_잎.jpg'
      }
    ],
    farmerName: '박사과 (시연용 데이터)',
    farmerContact: '010-5555-4444'
  },
  result: {
    id: 'DIAG-20260729-003',
    createdAt: '2026-07-28T09:40:00Z',
    crop: {
      userInput: '사과',
      imageMatch: '일치',
      analyzedParts: ['잎 앞면']
    },
    imageQuality: {
      score: 90,
      status: '충분',
      isFocusGood: true,
      isLightingGood: true,
      isSizeAdequate: true,
      hasWholeAndZoomed: true,
      hasLeafFrontBack: false,
      problems: ['잎 뒷면 포자층 사진 추가 권장'],
      additionalPhotoRequests: ['잎 뒷면을 가까이에서 확대하여 촬영해 주세요.']
    },
    observations: [
      {
        id: 1,
        part: '잎 표면',
        location: '성숙엽 전면',
        color: '자줏빛 암갈색 반점 및 주변 황화',
        shape: '원형 또는 부정형 경계가 불분명한 반점',
        distribution: '하부 잎에 다발성 발생',
        description: '반점 내부가 직물 무늬처럼 그물망 형태를 띠며 주위 엽육이 노랗게 변해 조기 낙엽 유발.',
        markerCoords: { x: 45, y: 50, label: '1. 자줏빛 암갈색 반점 및 황화' }
      }
    ],
    causeCandidates: [
      {
        rank: 1,
        name: '사과 갈색무늬병 (Marssonina coronaria)',
        category: '병해',
        similarityScore: 86,
        supportingEvidence: [
          '장마철 과습 환경 후 수관 내부 잎에서 조기 낙엽 유발',
          '자줏빛/암갈색 반점이 퍼지면서 잎 전체가 황화되는 전형적 양상',
          '병반 표면에 소흑점(분생포자층) 형성'
        ],
        conflictingEvidence: [
          '과실 가해 흔적 미확인'
        ],
        differentiationPoints: [
          '점무늬낙엽병은 병반 경계가 비교적 선명한 반면, 갈색무늬병은 가장자리가 번지듯 불분명하고 잎 전체가 노랗게 변함'
        ],
        requiredChecks: [
          '낙엽률 및 나무 내부 통풍 상태 확인'
        ]
      },
      {
        rank: 2,
        name: '사과 점무늬낙엽병 (Alternaria mali)',
        category: '병해',
        similarityScore: 45,
        supportingEvidence: [
          '잎에 갈색 반점 형성 및 조기 낙엽'
        ],
        conflictingEvidence: [
          '점무늬낙엽병은 5~6월 신엽에 주로 발생하며 반점 크기가 작고 테두리가 명확함'
        ],
        differentiationPoints: [
          '갈색무늬병보다 병반 가장자리가 또렷하고 황화가 병반 주위에 국한됨'
        ],
        requiredChecks: [
          '신초 부위 병반 발생 여부'
        ]
      }
    ],
    risk: {
      level: '높음',
      reason: '갈색무늬병은 낙엽율이 높아지면 사과 과실 당도 저하 및 내년 꽃눈 형성 저해 등 큰 피해를 줍니다.'
    },
    confidence: '높음',
    safeImmediateActions: [
      '낙엽된 잎은 병원균의 주요 전염원이므로 긁어모아 묻거나 소각 처리하세요.',
      '도장지 정리 및 전정을 통해 나무 내부로 햇빛과 바람이 잘 통하게 하세요.',
      '과수원 바닥 배수로를 정비하여 웅덩이 물을 빼주세요.',
      '농약안전정보시스템(PSS) 기준에 등록된 적정 살균제를 전문가와 상담 후 선정하세요.'
    ],
    expertConsultation: {
      required: true,
      reason: '수확기 보호 및 이듬해 수세 관리를 위해 전용 정식 등록 약제 선택이 필요합니다.',
      questionsForExpert: [
        '수확 전 약제 살포 가능 시기 및 안전사용기준(PHI) 문의',
        '내성 방지를 위한 살균제 작용기작 교대 살포 가이드'
      ]
    },
    limitations: [
      '현장 포자 비산 관찰 및 정확한 약제 살포 이력 검토가 병행되어야 합니다.'
    ],
    summary: '사과 잎의 자줏빛 암갈색 반점과 황화 낙엽으로 보아 **사과 갈색무늬병(유사도 86%)** 가능성이 매우 높습니다. 과수원 통풍을 개선하고 낙엽을 수거하세요.',
    status: '답변완료',
    expertComment: '전형적인 갈색무늬병 증상입니다. 수관 내부 밀식 가지를 정리하시고 농기술센터 방문하여 수확전 안전기준에 맞는 살균제를 처방받으시기 바랍니다.'
  }
};

export const sampleCasesList: { input: UserInputData; result: DiagnosisResultJSON }[] = [
  sampleChiliCase,
  sampleTomatoCase,
  sampleAppleCase
];
