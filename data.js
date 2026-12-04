// 2026 Haeundae Nanum & Haengbok Hospital Inpatient Fee Database
// Decay points: d15 (1-15 days), d16 (16-30 days), d31 (31+ days)
const INPATIENT_FEE_DB = {
  general: {
    '1인실': { d15: 200000, d16: 200000, d31: 200000 }, // 일반병동 1인실 상급병실료 일 20만원 (30일 600만원), // 일반병동 1인실 상급병실 차액 일 35만원 (전액 비급여/본인부담)
    '2인실': { d15: 168125, d16: 168125, d31: 168125 }, // 일반병동 2인실(715호) 병원비 약 390만원 기준 일 168,125원 (본인부담 40% 기준 30일 입원료 약 201.7만원)
    '3인실': { d15: 142390, d16: 130150, d31: 124030 },
    '4인실': { d15: 121990, d16: 111790, d31: 106690 }
  },
  integrated: {
    '1인실': { d15: 250000, d16: 250000, d31: 250000 }, // 간호간병통합 1인실 상급병실료 일 25만원, // 간호간병통합 1인실 상급병실 차액 일 45만원
    '2인실': { d15: 243450, d16: 243450, d31: 243450 }, // 간호간병통합 2인실 체감 미적용 고정 수가 (실영수증 243,450원/일, 본인부담 40% 기준 30일 약 292만원, 31일 3,018,780원)
    '3인실': { d15: 228310, d16: 205470, d31: 194050 },
    '4인실': { d15: 213180, d16: 191850, d31: 181190 },
    '8인실': { d15: 182020, d16: 163810, d31: 154700 }
  }
};

// Detailed Wards and Rooms configuration mapping (User Specifications)
const WARD_ROOM_CONFIG = {
  '5병동': {
    type: 'integrated',
    rooms: {
      '8인실': { name: '8인실 (다인실)', baseRoomKey: '8인실' }
    }
  },
  '6병동': {
    type: 'general',
    rooms: {
      '4인실': { name: '4인실', baseRoomKey: '4인실' },
      '3인실 (609호) [4인실 수가]': { name: '3인실 (609호) [4인실 수가]', baseRoomKey: '4인실' },
      '3인실 (606호)': { name: '3인실 (606호)', baseRoomKey: '3인실' }
    }
  },
  '7병동': {
    type: 'general',
    rooms: {
      '4인실': { name: '4인실', baseRoomKey: '4인실' },
      '3인실 (717호, 718호)': { name: '3인실 (717호, 718호)', baseRoomKey: '3인실' },
      '3인실 (709호) [4인실 수가]': { name: '3인실 (709호) [4인실 수가]', baseRoomKey: '4인실' },
      '1인실 (706호)': { name: '1인실 (706호)', baseRoomKey: '1인실' },
      '1인실 (715호 VIP)': { name: '1인실 (715호 VIP)', baseRoomKey: '1인실' }
    }
  },
  '8병동': {
    type: 'integrated',
    rooms: {
      '4인실': { name: '4인실', baseRoomKey: '4인실' },
      '3인실 [4인실 수가]': { name: '3인실 (809호, 819호) [4인실 수가]', baseRoomKey: '4인실' },
      '3인실': { name: '3인실 (806호, 815호, 818호)', baseRoomKey: '3인실' }
    }
  }
};

// 원무 관리자 실시간 설정용 기본 표준 데이터 마스터 (병동별 1,2,3,4,8인실)
const DEFAULT_WARD_ROOM_SETTINGS = {
  '5병동_8인실': {
    ward: '5병동',
    roomKey: '8인실',
    name: '8인실 (다인실)',
    type: 'integrated',
    baseRoomKey: '8인실',
    target30: 2991990, // 약 300만원
    d15: 182020,
    d16: 163810,
    d31: 154700,
    basicCareDaily: 50000,
    copayRate: 0.20,
    fixedCopay: null,
    presets: [2800000, 2900000, 2990000, 3000000, 3100000]
  },
  '6병동_4인실': {
    ward: '6병동',
    roomKey: '4인실',
    name: '4인실',
    type: 'general',
    baseRoomKey: '4인실',
    target30: 2830219, // 6병동 4인실 (30일 약 283만원)
    d15: 121990,
    d16: 111790,
    d31: 106690,
    basicCareDaily: 38660,
    copayRate: 0.20,
    fixedCopay: null,
    presets: [2600000, 2700000, 2830000, 2900000, 3000000]
  },
  '6병동_3인실 (609호) [4인실 수가]': {
    ward: '6병동',
    roomKey: '3인실 (609호) [4인실 수가]',
    name: '3인실 (609호) [4인실 수가]',
    type: 'general',
    baseRoomKey: '4인실',
    target30: 2830219,
    d15: 121990,
    d16: 111790,
    d31: 106690,
    basicCareDaily: 38660,
    copayRate: 0.20,
    fixedCopay: null,
    presets: [2600000, 2700000, 2830000, 2900000, 3000000]
  },
  '6병동_3인실 (606호)': {
    ward: '6병동',
    roomKey: '3인실 (606호)',
    name: '3인실 (606호)',
    type: 'general',
    baseRoomKey: '3인실',
    target30: 3399148, // 30일 약 340만원 (입원료 30% 고정 122.6만 + 비입원료 217.3만)
    d15: 142390,
    d16: 130150,
    d31: 124030,
    basicCareDaily: 38000,
    copayRate: 0.30,
    fixedCopay: 0.30,
    presets: [3200000, 3300000, 3400000, 3500000, 3600000]
  },
  '7병동_4인실': {
    ward: '7병동',
    roomKey: '4인실',
    name: '4인실',
    type: 'general',
    baseRoomKey: '4인실',
    target30: 2830219,
    d15: 121990,
    d16: 111790,
    d31: 106690,
    basicCareDaily: 38660,
    copayRate: 0.20,
    fixedCopay: null,
    presets: [2600000, 2700000, 2830000, 2900000, 3000000]
  },
  '7병동_3인실 (717호, 718호)': {
    ward: '7병동',
    roomKey: '3인실 (717호, 718호)',
    name: '3인실 (717호, 718호)',
    type: 'general',
    baseRoomKey: '3인실',
    target30: 3399148, // 30일 약 340만원
    d15: 142390,
    d16: 130150,
    d31: 124030,
    basicCareDaily: 38000,
    copayRate: 0.30,
    fixedCopay: 0.30,
    presets: [3200000, 3300000, 3400000, 3500000, 3600000]
  },
  '7병동_3인실 (709호) [4인실 수가]': {
    ward: '7병동',
    roomKey: '3인실 (709호) [4인실 수가]',
    name: '3인실 (709호) [4인실 수가]',
    type: 'general',
    baseRoomKey: '4인실',
    target30: 2830219,
    d15: 121990,
    d16: 111790,
    d31: 106690,
    basicCareDaily: 38660,
    copayRate: 0.20,
    fixedCopay: null,
    presets: [2600000, 2700000, 2830000, 2900000, 3000000]
  },
  '7병동_1인실 (706호)': {
    ward: '7병동',
    roomKey: '1인실 (706호)',
    name: '1인실 (706호)',
    type: 'general',
    baseRoomKey: '1인실',
    target30: 8172718, // 30일 약 817만원 (1일 20만원 병실료 600만 + 본인부담 약 217.3만)
    d15: 200000,
    d16: 200000,
    d31: 200000,
    basicCareDaily: 38000,
    copayRate: 1.00,
    fixedCopay: 1.00,
    presets: [7500000, 7800000, 8000000, 8170000, 8500000]
  },
  '7병동_1인실 (715호 VIP)': {
    ward: '7병동',
    roomKey: '1인실 (715호 VIP)',
    name: '1인실 (715호 VIP)',
    type: 'general',
    baseRoomKey: '1인실',
    target30: 9672718, // 30일 약 967만원 (1일 25만원 VIP 병실료 750만 + 본인부담 약 217.3만)
    d15: 250000,
    d16: 250000,
    d31: 250000,
    basicCareDaily: 38000,
    copayRate: 1.00,
    fixedCopay: 1.00,
    presets: [8500000, 9000000, 9500000, 9670000, 10000000]
  },
  '8병동_4인실': {
    ward: '8병동',
    roomKey: '4인실',
    name: '4인실',
    type: 'integrated',
    baseRoomKey: '4인실',
    target30: 3100000, // 8병동 4인실 (310만원 기준)
    d15: 206000,
    d16: 185400,
    d31: 175100,
    basicCareDaily: 50000,
    copayRate: 0.20,
    fixedCopay: null,
    presets: [2900000, 3000000, 3100000, 3170000, 3250000]
  },
  '8병동_3인실 [4인실 수가]': {
    ward: '8병동',
    roomKey: '3인실 [4인실 수가]',
    name: '3인실 (809호, 819호) [4인실 수가]',
    type: 'integrated',
    baseRoomKey: '4인실',
    target30: 3100000,
    d15: 206000,
    d16: 185400,
    d31: 175100,
    basicCareDaily: 50000,
    copayRate: 0.20,
    fixedCopay: null,
    presets: [2900000, 3000000, 3100000, 3170000, 3250000]
  },
  '8병동_3인실': {
    ward: '8병동',
    roomKey: '3인실',
    name: '3인실 (806호, 815호, 818호)',
    type: 'integrated',
    baseRoomKey: '3인실',
    target30: 3894510, // 30일 환자본인부담 약 390만원 (입원료 30% 약 195.2만 + 집중재활/식대/검사 등 194.2만)
    d15: 228310,
    d16: 205470,
    d31: 194050,
    basicCareDaily: 50000,
    copayRate: 0.30,
    fixedCopay: 0.30,
    presets: [3700000, 3800000, 3890000, 3950000, 4100000]
  }
};

// Disease classifications, limits, and onset guidelines from MoHW/HIRA
const DISEASE_GUIDELINES = {
  cns_stroke: { name: '뇌졸중 (뇌경색, 뇌출혈)', onsetLimit: 90, stayLimit: 180, category: '중추신경계' },
  cns_brain_injury: { name: '외상성/비외상성 뇌손상', onsetLimit: 90, stayLimit: 180, category: '중추신경계' },
  cns_spinal_injury: { name: '척수손상 (신경계 마비 등)', onsetLimit: 90, stayLimit: 180, category: '중추신경계' },
  msk_hip_single: { name: '고관절·골반·대퇴 골절 (단일 부위)', onsetLimit: 30, stayLimit: 30, category: '근골격계' },
  msk_hip_multi: { name: '고관절·골반·대퇴 골절 (다발 부위)', onsetLimit: 60, stayLimit: 60, category: '근골격계' },
  msk_knee_double: { name: '양측 슬관절 치환술', onsetLimit: 30, stayLimit: 30, category: '근골격계' },
  amputation: { name: '하지 부위 절단', onsetLimit: 60, stayLimit: 60, category: '하지절단' },
  disuse_syndrome: { name: '비사용 증후군', onsetLimit: 60, stayLimit: 60, category: '비사용증후군' }
};

// Patient category definitions and benefit copay rates
const COPAY_RATES = {
  nhi_general: { name: '일반병', rate: 0.20, type: 'nhi', label: '고관절 / 척수·뇌질환 일반' },
  nhi_rare: { name: '희귀', rate: 0.10, type: 'nhi', label: '희귀난치성 질환' },
  nhi_severe: { name: '중증', rate: 0.05, type: 'nhi', label: '중증질환자' },
  medical_type2: { name: '급여', rate: 0.10, type: 'medical', label: '의료급여 2종' },
  medical_type2_disabled: { name: '급여', rate: null, type: 'special_billing', label: '의료급여 2종 장애인 (식대+전액+비급여)' },
  medical_type1: { name: '급여1종', rate: null, type: 'special_billing', label: '의료급여 1종 (식대+전액+비급여)' },
  near_poverty_type2: { name: '차상위', rate: 0.14, type: 'nhi', label: '차상위 2종' },
  near_poverty_type1: { name: '차상위1종', rate: null, type: 'special_billing', label: '차상위 1종 (식대+전액+비급여)' },
  workers_comp: { name: '산재', rate: 0.00, type: 'workers_comp', label: '근로복지공단 산재보험' }
};

// 2026 Inpatient Ceiling Thresholds (Annual) - MoHW / HIRA Standard
const CEILING_THRESHOLDS_2026 = {
  decile_1: { name: '1구간 (1분위)', threshold: 900000, longStayThreshold: 1430000 },
  decile_2_3: { name: '2구간 (2~3분위)', threshold: 1120000, longStayThreshold: 1810000 },
  decile_4_5: { name: '3구간 (4~5분위)', threshold: 1730000, longStayThreshold: 2450000 },
  decile_6_7: { name: '4구간 (6~7분위)', threshold: 3260000, longStayThreshold: 4040000 },
  decile_8: { name: '5구간 (8분위)', threshold: 4460000, longStayThreshold: 5800000 },
  decile_9: { name: '6구간 (9분위)', threshold: 5360000, longStayThreshold: 6980000 },
  decile_10: { name: '7구간 (10분위)', threshold: 8430000, longStayThreshold: 10960000 }
};

// 2026 Prepay Ceiling Max Amounts
const MAX_PREPAY_CEILING_2026 = {
  standard: 8430000,
  longStay: 10960000
};


// Rehab treatment daily cost constants before insurance (2026 심평원 고시 및 영수증 실청구액 반영)
const REHAB_COST_DAILY_BEFORE_INS = {
  intensive: 215000, // 일 215,000원 (실영수증 일 207,000~215,000원 기준, 월 약 650만원 상당, 본인부담 20% 약 129만원)
  standard: 110000,  // 일 110,000원 (월 약 330만원 상당)
  none: 0
};

// 기본 진료·검사·약제비 일일 기준 (보험 적용 전 수가: 진찰료, 기본 혈액/소변검사, 영상진단, 기본 원내약제 및 필수처치료)
const BASIC_CARE_DAILY_BEFORE_INS = {
  '5병동': 50000,    // 5병동 8인실 간호간병통합 (급여 20% 본인부담 시 30일 약 30만원, 영수증 기준 총병원비 약 299만~300만원 맞춤)
  '8병동_2인실': 85000, // 8병동 2인실 (급여 20% 본인부담 시 30일 약 51만원, 2인실 총액 약 510만원 기준)
  general: 38000,    // 일반병동 기본 (3인실 718호 총액 약 310만원 기준)
  integrated: 50000  // 간호간병통합병동 기본 (5병동 다인실 최대입원비 약 300만원 기준)
};

// ========================================================
// 해운대나눔과행복병원 실제 EMR 영수증(수납상세/의료수익) 기반 11개 세부 항목 마스터
// ========================================================
const EMR_FEES_BASELINE = {
  // 1. 진찰료 (30일 기준 총액 293,110원, 본인부담 20% = 58,622원)
  consult: { total: 293110, copay: 58622 },
  
  // 2. 식대 (1끼 8,100원, 월 3끼 총액 571,040~597,600원, 건보 50% = 285,520원)
  meals: { total: 571040, copay: 285520 },
  
  // 3. 투약(행위) (총액 71,820원, 본인부담 20% = 14,364원)
  medAction: { total: 71820, copay: 14364 },
  
  // 4. 투약(재료) (총액 190,142원, 본인부담 20% 37,475원 + 전액본인 2,768원 = 40,243원)
  medMaterial: { total: 190142, copay: 40243, fullCopay: 2768 },
  
  // 5. 처치 및 수술 (총액 73,112원, 본인부담 20% = 14,622원)
  procSurg: { total: 73112, copay: 14622 },
  
  // 6. 검사료 (영상진단 8,860원 포함):
  //  - 첫 달(초기 정밀검사 패키지): 혈액 20여종, 간염/HIV, 심전도 원격감시, 인지/언어 K-WAB, 기능평가(ROM,MFT 등)
  //    EMR 처방금액 923,631원 + 영상진단 8,860원 = 총액 932,491원 (본인부담 20% = 186,498원)
  initialMonthExam: { total: 932491, copay: 186498 },
  
  //  - 2개월차 이후(정기 추적검사 기준): 혈액 정기검사 170,285원 + 영상진단 8,860원 = 총액 179,145원 (본인 20% = 35,829원)
  routineMonthExam: { total: 179145, copay: 35829 },
  
  // 7. 전문 재활치료료 (IA802 회복기 II + IA803 회복기 III 집중치료: 총액 6,252,939원, 본인부담 20% = 1,250,588원)
  rehab: { total: 6252939, copay: 1250588 },
  
  // 8. 선별급여 (MM304 로봇 보행치료, 50% 본인부담, 월 8회: 총액 257,296원, 본인부담 128,648원)
  robotRehab: { total: 257296, copay: 128648 },
  
  // 9. 치료재료대 및 비급여 (선택진료 외 비급여: 114,080원)
  nonBenefit: { total: 114080, copay: 114080 }
};

const ROOM_COP_FIXED = { '1인실': 1.00, '2인실': 0.40, '3인실': 0.30 };
let MEAL_COST_PER_MEAL = 8100;

// Important Contacts & FAX Directory (기관 · 종합병원 · 재활병원 · 요양병원 통합 DB)
const CONTACT_DIRECTORY = [
  // 1. 주요 기관 (Organizations)
  { category: 'org', subCategory: 'org', region: '부산 전역', name: '두리발 (장애인 콜택시)', tel: '1555-1114', er: '-', fax: '0502-922-8001', query: '부산 두리발' },
  { category: 'org', subCategory: 'org', region: '해운대구', name: '햇님 약국 (해운대)', tel: '051-747-0880', er: '-', fax: '051-747-0881', query: '해운대 햇님약국' },
  { category: 'org', subCategory: 'org', region: '해운대구', name: '해운대나눔과행복병원 3층 원무', tel: '051-744-0123', er: '-', fax: '051-726-0544', query: '해운대나눔과행복병원' },
  { category: 'org', subCategory: 'org', region: '해운대구', name: '해운대나눔과행복병원 총무팀', tel: '051-726-0812', er: '-', fax: '051-726-0564', query: '해운대나눔과행복병원' },
  { category: 'org', subCategory: 'org', region: '전국', name: '근로복지공단 본부 (산재)', tel: '1588-0075', er: '-', fax: '0505-042-2200', query: '근로복지공단' },
  { category: 'org', subCategory: 'org', region: '부산 동부', name: '근로복지공단 부산동부지사', tel: '1588-0075', er: '-', fax: '0505-067-2102', query: '근로복지공단 부산동부지사' },
  { category: 'org', subCategory: 'org', region: '부산', name: '근로복지공단 부산의원 (산재외래)', tel: '051-790-3300', er: '-', fax: '-', query: '근로복지공단 부산의원' },

  // 2. 대학·종합병원 및 응급실 (General / University Hospitals)
  { category: 'hosp', subCategory: 'hosp', region: '해운대구', name: '해운대백병원', tel: '051-797-0100', er: '051-797-1119', fax: '051-797-0298', query: '인제대학교 해운대백병원' },
  { category: 'hosp', subCategory: 'hosp', region: '해운대구', name: '해운대부민병원', tel: '1670-0082', er: '051-602-8119', fax: '-', query: '해운대부민병원' },
  { category: 'hosp', subCategory: 'hosp', region: '기장군', name: '동남권원자력병원 (의학원)', tel: '051-720-5114', er: '051-720-5911', fax: '051-720-5992', query: '동남권원자력의학원' },
  { category: 'hosp', subCategory: 'hosp', region: '기장군', name: '기장병원', tel: '051-723-0171', er: '051-723-2119', fax: '051-723-0180', query: '부산 기장병원' },
  { category: 'hosp', subCategory: 'hosp', region: '수영구', name: '좋은강안병원', tel: '051-625-0900', er: '051-610-9119', fax: '051-621-1500', query: '좋은강안병원' },
  { category: 'hosp', subCategory: 'hosp', region: '수영구', name: '부산센텀병원 (센텀종합병원)', tel: '051-750-5000', er: '051-750-5119', fax: '051-751-1095', query: '센텀종합병원' },
  { category: 'hosp', subCategory: 'hosp', region: '수영구', name: 'BHS한서병원', tel: '1666-8275', er: '051-998-0118', fax: '051-751-4372', query: 'BHS한서병원' },
  { category: 'hosp', subCategory: 'hosp', region: '금정구', name: '세웅병원', tel: '051-500-9700', er: '051-500-9119', fax: '051-500-9393', query: '금정구 세웅병원' },
  { category: 'hosp', subCategory: 'hosp', region: '연제구', name: '세움병원', tel: '051-989-5000', er: '-', fax: '051-989-5008', query: '연제구 세움병원' },
  { category: 'hosp', subCategory: 'hosp', region: '동래구', name: '광혜병원', tel: '051-503-2111', er: '051-504-2119', fax: '051-590-3397', query: '광혜병원' },
  { category: 'hosp', subCategory: 'hosp', region: '동래구', name: '대동병원', tel: '051-554-1233', er: '051-550-9390', fax: '-', query: '대동병원' },
  { category: 'hosp', subCategory: 'hosp', region: '동래구', name: '동래봉생병원', tel: '051-520-5500', er: '051-520-5700', fax: '051-531-6102', query: '동래봉생병원' },
  { category: 'hosp', subCategory: 'hosp', region: '연제구', name: '부산의료원', tel: '051-507-3000', er: '051-607-2140', fax: '051-507-3001', query: '부산광역시의료원' },
  { category: 'hosp', subCategory: 'hosp', region: '부산진구', name: '동의병원', tel: '051-867-5101', er: '051-850-8777', fax: '051-867-5162', query: '동의병원' },
  { category: 'hosp', subCategory: 'hosp', region: '부산진구', name: '부산백병원', tel: '051-890-6114', er: '051-890-5995', fax: '051-891-6438', query: '인제대학교 부산백병원' },
  { category: 'hosp', subCategory: 'hosp', region: '서구', name: '부산대학교병원', tel: '051-240-7000', er: '051-240-7000', fax: '051-247-3216', query: '부산대학교병원' },
  { category: 'hosp', subCategory: 'hosp', region: '서구', name: '동아대학교병원 (권역응급)', tel: '051-240-2000', er: '051-240-5300', fax: '-', query: '동아대학교병원' },
  { category: 'hosp', subCategory: 'hosp', region: '서구', name: '고신대학교복음병원', tel: '051-990-6114', er: '051-990-6200', fax: '051-990-3005', query: '고신대학교복음병원' },
  { category: 'hosp', subCategory: 'hosp', region: '경남 양산', name: '양산부산대학교병원', tel: '1577-7512', er: '055-360-1476', fax: '055-360-1008', query: '양산부산대학교병원' },
  { category: 'hosp', subCategory: 'hosp', region: '울산 동구', name: '울산대학교병원 (권역응급)', tel: '052-250-7000', er: '052-250-7119', fax: '-', query: '울산대학교병원' },

  // 3. 부산 재활병원 (Rehabilitation Hospitals)
  { category: 'hosp', subCategory: 'rehab', region: '연제구', name: '워크재활병원 (회복기재활)', tel: '051-714-4119', er: '-', fax: '051-955-3118', query: '워크재활병원' },
  { category: 'hosp', subCategory: 'rehab', region: '남구', name: '파크사이드병원 (회복기재활)', tel: '051-629-8000', er: '-', fax: '051-429-8188', query: '파크사이드재활의학병원' },
  { category: 'hosp', subCategory: 'rehab', region: '사상구', name: '큰솔1병원 (회복기재활)', tel: '051-322-9000', er: '-', fax: '051-322-9300', query: '부산 큰솔병원' },
  { category: 'hosp', subCategory: 'rehab', region: '사상구', name: '큰솔2병원 (회복기재활)', tel: '051-322-9000', er: '-', fax: '051-322-0053', query: '부산 큰솔병원' },
  { category: 'hosp', subCategory: 'rehab', region: '서구', name: '동아대학교대신병원 (회복기재활)', tel: '051-960-0100', er: '-', fax: '051-960-0000', query: '동아대학교대신병원' },
  { category: 'hosp', subCategory: 'rehab', region: '북구', name: '맥켄지일신재활병원 (회복기재활)', tel: '051-363-2331', er: '-', fax: '-', query: '맥켄지일신재활병원' },
  { category: 'hosp', subCategory: 'rehab', region: '남구', name: '봉생힐링병원 (회복기재활)', tel: '051-668-6000', er: '-', fax: '051-668-6089', query: '봉생힐링병원' },
  { category: 'hosp', subCategory: 'rehab', region: '북구', name: '메드윌병원 (재활)', tel: '051-519-8000', er: '-', fax: '051-519-8007', query: '메드윌병원' },
  { category: 'hosp', subCategory: 'rehab', region: '연제구', name: '새봄병원 (재활)', tel: '051-503-8288', er: '-', fax: '051-501-1555', query: '부산 새봄병원' },

  // 4. 부산 요양병원 (Nursing / Long-term Care Hospitals)
  { category: 'hosp', subCategory: 'nursing', region: '해운대구', name: '센텀이루다병원 (요양)', tel: '051-608-7000', er: '-', fax: '051-745-8389', query: '센텀이루다요양병원' },
  { category: 'hosp', subCategory: 'nursing', region: '해운대구', name: '해운대성심요양병원', tel: '051-743-5555', er: '-', fax: '051-743-5556', query: '해운대성심요양병원' },
  { category: 'hosp', subCategory: 'nursing', region: '해운대구', name: '한빛요양병원', tel: '051-929-2000', er: '-', fax: '051-929-2002', query: '해운대 한빛요양병원' },
  { category: 'hosp', subCategory: 'nursing', region: '해운대구', name: '달맞이요양병원', tel: '051-744-5275', er: '-', fax: '-', query: '달맞이요양병원' },
  { category: 'hosp', subCategory: 'nursing', region: '기장군', name: '새소망요양병원', tel: '051-722-4848', er: '-', fax: '-', query: '기장 새소망요양병원' },
  { category: 'hosp', subCategory: 'nursing', region: '기장군', name: '기장연세요양병원', tel: '051-741-7525', er: '-', fax: '-', query: '기장연세요양병원' },
  { category: 'hosp', subCategory: 'nursing', region: '기장군', name: '현대요양병원', tel: '051-721-7582', er: '-', fax: '-', query: '기장 현대요양병원' },
  { category: 'hosp', subCategory: 'nursing', region: '동래구', name: '동래요양병원', tel: '051-557-7011', er: '-', fax: '-', query: '동래요양병원' },
  { category: 'hosp', subCategory: 'nursing', region: '동래구', name: '노블레스요양병원', tel: '051-532-1005', er: '-', fax: '-', query: '동래 노블레스요양병원' },
  { category: 'hosp', subCategory: 'nursing', region: '동래/금정', name: 'BHS동래한서요양병원', tel: '051-509-3000', er: '-', fax: '-', query: 'BHS동래한서요양병원' }
];

// 54개 병실 마스터 데이터 (병실별_수가적용_정리표.xlsx 기준)
const ROOM_DIRECTORY_DATA = [
  { id: '5병동_500', ward: '5병동', wardType: 'integrated', room: '500', roomType: '7인실', feeApplied: '7인실', baseRoomKey: '8인실', capacity: 7, note: '' },
  { id: '5병동_501', ward: '5병동', wardType: 'integrated', room: '501', roomType: '8인실', feeApplied: '8인실', baseRoomKey: '8인실', capacity: 8, note: '' },
  { id: '5병동_502', ward: '5병동', wardType: 'integrated', room: '502', roomType: '8인실', feeApplied: '8인실', baseRoomKey: '8인실', capacity: 8, note: '' },
  { id: '5병동_503', ward: '5병동', wardType: 'integrated', room: '503', roomType: '8인실', feeApplied: '8인실', baseRoomKey: '8인실', capacity: 8, note: '' },
  { id: '5병동_504', ward: '5병동', wardType: 'integrated', room: '504', roomType: '8인실', feeApplied: '8인실', baseRoomKey: '8인실', capacity: 8, note: '' },
  { id: '5병동_505', ward: '5병동', wardType: 'integrated', room: '505', roomType: '7인실', feeApplied: '7인실', baseRoomKey: '8인실', capacity: 7, note: '' },
  { id: '5병동_506', ward: '5병동', wardType: 'integrated', room: '506', roomType: '8인실', feeApplied: '8인실', baseRoomKey: '8인실', capacity: 8, note: '' },
  { id: '6병동_601', ward: '6병동', wardType: 'general', room: '601', roomType: '4인실', feeApplied: '4인실', baseRoomKey: '4인실', capacity: 4, note: '' },
  { id: '6병동_602', ward: '6병동', wardType: 'general', room: '602', roomType: '4인실', feeApplied: '4인실', baseRoomKey: '4인실', capacity: 4, note: '' },
  { id: '6병동_603', ward: '6병동', wardType: 'general', room: '603', roomType: '4인실', feeApplied: '4인실', baseRoomKey: '4인실', capacity: 4, note: '' },
  { id: '6병동_605', ward: '6병동', wardType: 'general', room: '605', roomType: '4인실', feeApplied: '4인실', baseRoomKey: '4인실', capacity: 4, note: '' },
  { id: '6병동_606', ward: '6병동', wardType: 'general', room: '606', roomType: '3인실', feeApplied: '3인실', baseRoomKey: '3인실', capacity: 3, note: '3인실 정규 수가 적용' },
  { id: '6병동_607', ward: '6병동', wardType: 'general', room: '607', roomType: '4인실', feeApplied: '4인실', baseRoomKey: '4인실', capacity: 4, note: '' },
  { id: '6병동_608', ward: '6병동', wardType: 'general', room: '608', roomType: '4인실', feeApplied: '4인실', baseRoomKey: '4인실', capacity: 4, note: '' },
  { id: '6병동_609', ward: '6병동', wardType: 'general', room: '609', roomType: '3인실', feeApplied: '4인실', baseRoomKey: '4인실', capacity: 3, note: '3인실이나 4인실 수가 적용' },
  { id: '6병동_610', ward: '6병동', wardType: 'general', room: '610', roomType: '4인실', feeApplied: '4인실', baseRoomKey: '4인실', capacity: 4, note: '' },
  { id: '7병동_701', ward: '7병동', wardType: 'general', room: '701', roomType: '4인실', feeApplied: '4인실', baseRoomKey: '4인실', capacity: 4, note: '' },
  { id: '7병동_702', ward: '7병동', wardType: 'general', room: '702', roomType: '4인실', feeApplied: '4인실', baseRoomKey: '4인실', capacity: 4, note: '' },
  { id: '7병동_703', ward: '7병동', wardType: 'general', room: '703', roomType: '4인실', feeApplied: '4인실', baseRoomKey: '4인실', capacity: 4, note: '' },
  { id: '7병동_704', ward: '7병동', wardType: 'general', room: '704', roomType: '4인실', feeApplied: '4인실', baseRoomKey: '4인실', capacity: 4, note: '' },
  { id: '7병동_705', ward: '7병동', wardType: 'general', room: '705', roomType: '4인실', feeApplied: '4인실', baseRoomKey: '4인실', capacity: 4, note: '' },
  { id: '7병동_706', ward: '7병동', wardType: 'general', room: '706', roomType: '1인실', feeApplied: '1인실', baseRoomKey: '1인실', capacity: 1, note: '1인실 신설 (일 20만원)' },
  { id: '7병동_707', ward: '7병동', wardType: 'general', room: '707', roomType: '4인실', feeApplied: '4인실', baseRoomKey: '4인실', capacity: 4, note: '' },
  { id: '7병동_708', ward: '7병동', wardType: 'general', room: '708', roomType: '4인실', feeApplied: '4인실', baseRoomKey: '4인실', capacity: 4, note: '' },
  { id: '7병동_709', ward: '7병동', wardType: 'general', room: '709', roomType: '3인실', feeApplied: '4인실', baseRoomKey: '4인실', capacity: 3, note: '3인실이나 4인실 수가 적용' },
  { id: '7병동_710', ward: '7병동', wardType: 'general', room: '710', roomType: '4인실', feeApplied: '4인실', baseRoomKey: '4인실', capacity: 4, note: '' },
  { id: '7병동_711', ward: '7병동', wardType: 'general', room: '711', roomType: '4인실', feeApplied: '4인실', baseRoomKey: '4인실', capacity: 4, note: '' },
  { id: '7병동_712', ward: '7병동', wardType: 'general', room: '712', roomType: '4인실', feeApplied: '4인실', baseRoomKey: '4인실', capacity: 4, note: '' },
  { id: '7병동_713', ward: '7병동', wardType: 'general', room: '713', roomType: '4인실', feeApplied: '4인실', baseRoomKey: '4인실', capacity: 4, note: '' },
  { id: '7병동_714', ward: '7병동', wardType: 'general', room: '714', roomType: '4인실', feeApplied: '4인실', baseRoomKey: '4인실', capacity: 4, note: '' },
  { id: '7병동_715', ward: '7병동', wardType: 'general', room: '715', roomType: '1인실 VIP', feeApplied: '1인실', baseRoomKey: '1인실', capacity: 1, note: '1인실 VIP (일 25만원)' },
  { id: '7병동_717', ward: '7병동', wardType: 'general', room: '717', roomType: '3인실', feeApplied: '3인실', baseRoomKey: '3인실', capacity: 3, note: '' },
  { id: '7병동_718', ward: '7병동', wardType: 'general', room: '718', roomType: '3인실', feeApplied: '3인실', baseRoomKey: '3인실', capacity: 3, note: '' },
  { id: '7병동_720', ward: '7병동', wardType: 'general', room: '720', roomType: '4인실', feeApplied: '4인실', baseRoomKey: '4인실', capacity: 4, note: '' },
  { id: '8병동_801', ward: '8병동', wardType: 'integrated', room: '801', roomType: '4인실', feeApplied: '4인실', baseRoomKey: '4인실', capacity: 4, note: '' },
  { id: '8병동_802', ward: '8병동', wardType: 'integrated', room: '802', roomType: '4인실', feeApplied: '4인실', baseRoomKey: '4인실', capacity: 4, note: '' },
  { id: '8병동_803', ward: '8병동', wardType: 'integrated', room: '803', roomType: '4인실', feeApplied: '4인실', baseRoomKey: '4인실', capacity: 4, note: '' },
  { id: '8병동_804', ward: '8병동', wardType: 'integrated', room: '804', roomType: '4인실', feeApplied: '4인실', baseRoomKey: '4인실', capacity: 4, note: '' },
  { id: '8병동_805', ward: '8병동', wardType: 'integrated', room: '805', roomType: '4인실', feeApplied: '4인실', baseRoomKey: '4인실', capacity: 4, note: '' },
  { id: '8병동_806', ward: '8병동', wardType: 'integrated', room: '806', roomType: '3인실', feeApplied: '3인실', baseRoomKey: '3인실', capacity: 3, note: '3인실 전환 완료' },
  { id: '8병동_807', ward: '8병동', wardType: 'integrated', room: '807', roomType: '4인실', feeApplied: '4인실', baseRoomKey: '4인실', capacity: 4, note: '' },
  { id: '8병동_808', ward: '8병동', wardType: 'integrated', room: '808', roomType: '4인실', feeApplied: '4인실', baseRoomKey: '4인실', capacity: 4, note: '' },
  { id: '8병동_809', ward: '8병동', wardType: 'integrated', room: '809', roomType: '3인실', feeApplied: '4인실', baseRoomKey: '4인실', capacity: 3, note: '3인실이나 4인실 수가 적용' },
  { id: '8병동_810', ward: '8병동', wardType: 'integrated', room: '810', roomType: '4인실', feeApplied: '4인실', baseRoomKey: '4인실', capacity: 4, note: '' },
  { id: '8병동_811', ward: '8병동', wardType: 'integrated', room: '811', roomType: '4인실', feeApplied: '4인실', baseRoomKey: '4인실', capacity: 4, note: '' },
  { id: '8병동_812', ward: '8병동', wardType: 'integrated', room: '812', roomType: '4인실', feeApplied: '4인실', baseRoomKey: '4인실', capacity: 4, note: '' },
  { id: '8병동_813', ward: '8병동', wardType: 'integrated', room: '813', roomType: '4인실', feeApplied: '4인실', baseRoomKey: '4인실', capacity: 4, note: '' },
  { id: '8병동_814', ward: '8병동', wardType: 'integrated', room: '814', roomType: '4인실', feeApplied: '4인실', baseRoomKey: '4인실', capacity: 4, note: '' },
  { id: '8병동_815', ward: '8병동', wardType: 'integrated', room: '815', roomType: '3인실', feeApplied: '3인실', baseRoomKey: '3인실', capacity: 3, note: '3인실 전환 완료' },
  { id: '8병동_816', ward: '8병동', wardType: 'integrated', room: '816', roomType: '4인실', feeApplied: '4인실', baseRoomKey: '4인실', capacity: 4, note: '' },
  { id: '8병동_817', ward: '8병동', wardType: 'integrated', room: '817', roomType: '4인실', feeApplied: '4인실', baseRoomKey: '4인실', capacity: 4, note: '' },
  { id: '8병동_818', ward: '8병동', wardType: 'integrated', room: '818', roomType: '3인실', feeApplied: '3인실', baseRoomKey: '3인실', capacity: 3, note: '3인실 전환 완료' },
  { id: '8병동_819', ward: '8병동', wardType: 'integrated', room: '819', roomType: '3인실', feeApplied: '4인실', baseRoomKey: '4인실', capacity: 3, note: '3인실이나 4인실 수가 적용' },
  { id: '8병동_820', ward: '8병동', wardType: 'integrated', room: '820', roomType: '4인실', feeApplied: '4인실', baseRoomKey: '4인실', capacity: 4, note: '' }
];
