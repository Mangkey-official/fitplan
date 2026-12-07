// FitPlan v2 데이터베이스
// - 직장인 초간단 매일 고정 아침 프리셋
// - 주말(토/일) 점심 식단 풀 + 요일별 저녁 식단 풀
// - 운동 전 밴드 스트레칭 루틴
// - 초보/중급/고급 × 1개월/3개월/6개월 점진적 풀업·푸쉬업·복근 루틴

window.FITPLAN_DATA = {
  days: [
    { key: 'mon', label: '월', full: '월요일', isWeekend: false },
    { key: 'tue', label: '화', full: '화요일', isWeekend: false },
    { key: 'wed', label: '수', full: '수요일', isWeekend: false },
    { key: 'thu', label: '목', full: '목요일', isWeekend: false },
    { key: 'fri', label: '금', full: '금요일', isWeekend: false },
    { key: 'sat', label: '토', full: '토요일', isWeekend: true },
    { key: 'sun', label: '일', full: '일요일', isWeekend: true }
  ],

  levels: {
    beginner: {
      label: '초보자',
      badge: '초급 · 기초 근력 & 자세',
      summary: '밴드 보조 풀업·네거티브·무릎/인클라인 푸쉬업으로 관절 부담 없이 정확한 자세와 기초 근력을 만듭니다.'
    },
    intermediate: {
      label: '중급자',
      badge: '중급 · 정자세 볼륨 확장',
      summary: '맨몸 정자세 풀업·친업·다양한 푸쉬업 변형과 행잉 복근 운동으로 근력과 상체 라인을 탄탄하게 키웁니다.'
    },
    advanced: {
      label: '고급자',
      badge: '고급 · 고강도 스트렝스 & 변형',
      summary: '와이드/L-싯 풀업, 아처·파이크 푸쉬업, 토투바·드래곤플래그 준비 등 고강도 맨몸 근비대·스트렝스 루틴입니다.'
    }
  },

  durations: {
    1: {
      months: 1,
      weeks: 4,
      label: '1개월 플랜',
      short: '4주 집중',
      phases: [
        { from: 1, to: 1, name: '1단계 · 자세 세팅 & 적응', repDelta: 0, setDelta: 0, note: '횟수보다 정확한 가동범위와 밴드 스트레칭 습관화에 집중하는 1주차입니다.' },
        { from: 2, to: 2, name: '2단계 · 리듬 안정 & 반복 증가', repDelta: 1, setDelta: 0, note: '지난주보다 세트당 1~2회씩 깔끔하게 늘려 근육에 새로운 자극을 줍니다.' },
        { from: 3, to: 3, name: '3단계 · 볼륨 업그레이드', repDelta: 2, setDelta: 1, note: '핵심 운동(풀업·푸쉬업)에 1세트를 추가해 상체 지구력을 끌어올립니다.' },
        { from: 4, to: 4, name: '4단계 · 1개월 피크 & 테스트', repDelta: 3, setDelta: 1, note: '한 달의 마무리 주차! 1주차 대비 최대 반복 횟수가 얼마나 늘었는지 체크해 보세요.' }
      ]
    },
    3: {
      months: 3,
      weeks: 12,
      label: '3개월 플랜',
      short: '12주 체형 변화',
      phases: [
        { from: 1, to: 4, name: 'Phase 1 · 기초 근력 & 자세 완성 (1~4주)', repDelta: 0, setDelta: 0, note: '어깨·견갑골 안정성과 풀업/푸쉬업의 정확한 궤도를 몸에 익히는 시기입니다.' },
        { from: 5, to: 8, name: 'Phase 2 · 볼륨 확장 & 근비대 (5~8주)', repDelta: 2, setDelta: 1, note: '세트와 반복 수를 늘리고 천천히 내리는 템포(3초)로 근육 성장을 극대화합니다.' },
        { from: 9, to: 12, name: 'Phase 3 · 고강도 마무리 & 강도 돌파 (9~12주)', repDelta: 4, setDelta: 1, note: '휴식 시간을 10초 줄이고 상위 변형 동작을 섞어 눈에 띄는 상체·복근 변화를 만듭니다.' }
      ]
    },
    6: {
      months: 6,
      weeks: 24,
      label: '6개월 플랜',
      short: '24주 마스터리',
      phases: [
        { from: 1, to: 6, name: 'Phase 1 · 기반 구축기 (1~6주)', repDelta: 0, setDelta: 0, note: '부상 없이 꾸준히 지속할 수 있는 체력과 관절 가동성을 탄탄히 다집니다.' },
        { from: 7, to: 12, name: 'Phase 2 · 볼륨 누적기 (7~12주)', repDelta: 2, setDelta: 1, note: '주간 총 풀업·푸쉬업 볼륨을 점진적으로 쌓아 상체 프레임과 근지구력을 키웁니다.' },
        { from: 13, to: 18, name: 'Phase 3 · 스트렝스 강화기 (13~18주)', repDelta: 4, setDelta: 1, note: '정지(Pause)·느린 네거티브·편측 부하를 활용해 순수 근력을 한 단계 끌어올립니다.' },
        { from: 19, to: 24, name: 'Phase 4 · 마스터리 & 체형 완성 (19~24주)', repDelta: 5, setDelta: 2, note: '상위 레벨 동작에 도전하며 6개월 전과 완전히 달라진 몸과 수행 능력을 완성합니다.' }
      ]
    }
  },

  // 직장인 초간단 매일 고정 아침 메뉴 (3분 내외 준비, 매일 먹어도 부담 없는 루틴)
  quickBreakfasts: [
    {
      id: 'qb1',
      name: '단백질 쉐이크 + 바나나 1개',
      kcal: 270,
      protein: 26,
      carbs: 32,
      fat: 4,
      prepMin: 2,
      bestFor: ['cut', 'maintain', 'bulk'],
      items: ['단백질 파우더 1스쿱 + 물/아몬드브리즈 250ml', '바나나 1개 (감량 시 1/2개)', '멀티비타민·물 한 잔'],
      tip: '출근 전 2분 컷! 쉐이커에 파우더만 미리 담아두면 눈 뜨자마자 흔들어 마실 수 있어요.'
    },
    {
      id: 'qb2',
      name: '삶은 달걀 2개 + 무가당 두유',
      kcal: 285,
      protein: 22,
      carbs: 14,
      fat: 15,
      prepMin: 2,
      bestFor: ['cut', 'maintain'],
      items: ['구운/삶은 달걀 2개', '무가당 두유 1팩 (190ml)', '방울토마토 한 줌 또는 블랙커피'],
      tip: '편의점이나 30구 구운란 박스를 사두면 조리 없이 매일 1분 만에 챙길 수 있습니다.'
    },
    {
      id: 'qb3',
      name: '그릭요거트 + 하루견과 1봉',
      kcal: 300,
      protein: 19,
      carbs: 22,
      fat: 15,
      prepMin: 2,
      bestFor: ['cut', 'maintain'],
      items: ['무가당 그릭요거트 120~150g', '하루견과 1봉 (20g)', '냉동 블루베리 한 줌 또는 꿀 반 작은술'],
      tip: '소포장 그릭요거트와 하루견과 조합은 설거지도 숟가락 하나뿐이라 직장인 최애 루틴입니다.'
    },
    {
      id: 'qb4',
      name: '사과 1/2 + 땅콩버터 + 프로틴 두유',
      kcal: 340,
      protein: 18,
      carbs: 34,
      fat: 15,
      prepMin: 3,
      bestFor: ['maintain', 'bulk'],
      items: ['세척 사과 1/2개 (또는 1개)', '100% 땅콩버터 1큰술', '고단백 두유 1팩'],
      tip: '껍질째 먹는 세척 사과를 사두면 썰 필요도 없고 오전 내내 포만감이 오래갑니다.'
    },
    {
      id: 'qb5',
      name: '오버나이트 오트밀 (전날 1분 세팅)',
      kcal: 370,
      protein: 27,
      carbs: 46,
      fat: 9,
      prepMin: 1,
      bestFor: ['maintain', 'bulk'],
      items: ['오트밀 45g + 단백질 파우더 1스쿱', '우유 또는 두유 200ml', '치아시드·견과류 약간'],
      tip: '자기 전 통에 재료만 부어 냉장고에 넣어두면 아침엔 꺼내 먹기만 하면 끝!'
    },
    {
      id: 'qb6',
      name: '프로틴 바 + 우유/두유 + 삶은 달걀 1개',
      kcal: 390,
      protein: 28,
      carbs: 36,
      fat: 14,
      prepMin: 1,
      bestFor: ['bulk', 'maintain'],
      items: ['저당 프로틴 바 1개', '우유 또는 두유 200ml', '구운 달걀 1개'],
      tip: '가방에 넣고 출근길 지하철·사무실에서 바로 먹을 수 있는 초간편 고단백 조합입니다.'
    }
  ],

  // 주말(토·일) 점심 & 요일별 저녁 식단 데이터베이스
  meals: {
    cut: {
      weekendLunch: [
        {
          id: 'cwl1',
          name: '닭가슴살 현미 비빔밥 & 달걀후라이',
          kcal: 470,
          protein: 38,
          carbs: 52,
          fat: 12,
          prepMin: 12,
          items: ['현미밥 130g', '닭가슴살 130g', '상추·오이·양배추 채소 듬뿍', '반숙 달걀후라이 1개 + 저당 고추장 1작은술'],
          tip: '주말 점심은 든든한 복합탄수화물로 에너지를 채워 주말 운동 효율을 높여보세요.'
        },
        {
          id: 'cwl2',
          name: '훈제연어 아보카도 샐러드 & 통밀빵',
          kcal: 460,
          protein: 31,
          carbs: 34,
          fat: 22,
          prepMin: 10,
          items: ['훈제연어 120g', '아보카도 1/3개 + 어린잎·방울토마토', '통밀 식빵 1장', '발사믹 올리브 드레싱'],
          tip: '주말 브런치 느낌으로 맛있게 먹으면서도 오메가3와 단백질을 완벽히 챙깁니다.'
        },
        {
          id: 'cwl3',
          name: '소고기 안심 메밀소바 (저당 육수)',
          kcal: 455,
          protein: 34,
          carbs: 56,
          fat: 10,
          prepMin: 15,
          items: ['100% 메밀면 80g', '구운 소고기 안심/우둔살 110g', '무즙·파·김가루·와사비', '삶은 달걀 1/2개'],
          tip: '일반 밀가루 면 대신 메밀 함량이 높은 면을 쓰면 혈당 부담이 훨씬 적어요.'
        },
        {
          id: 'cwl4',
          name: '새우 두부면 로제 파스타',
          kcal: 440,
          protein: 35,
          carbs: 30,
          fat: 19,
          prepMin: 15,
          items: ['두부면 1팩(100g)', '칵테일 새우 120g', '토마토소스 + 우유 소량 + 마늘·양파·브로콜리'],
          tip: '주말에 면 요리가 당길 때 두부면을 쓰면 포만감과 단백질을 동시에 잡을 수 있어요.'
        },
        {
          id: 'cwl5',
          name: '참치 깻잎 키토김밥 & 맑은 장국',
          kcal: 450,
          protein: 34,
          carbs: 22,
          fat: 24,
          prepMin: 15,
          items: ['달걀 3개 지단', '기름 뺀 참치 90g', '깻잎·오이·당근채', '미소장국 1그릇'],
          tip: '김밥이 당기는 주말 점심에 탄수화물 걱정 없이 든든하게 즐기기 좋습니다.'
        }
      ],
      dinner: [
        {
          id: 'cd1',
          name: '닭가슴살 스테이크 & 구운 채소',
          kcal: 410,
          protein: 42,
          carbs: 24,
          fat: 14,
          prepMin: 15,
          items: ['닭가슴살 150g', '브로콜리·파프리카·새송이버섯 구이', '고구마 반 개(60g)', '올리브유 1작은술'],
          tip: '에어프라이어 180도 12분이면 퇴근 후 설거지 부담 없이 촉촉하게 완성됩니다.'
        },
        {
          id: 'cd2',
          name: '연어 구이 & 아스파라거스 샐러드',
          kcal: 450,
          protein: 34,
          carbs: 16,
          fat: 26,
          prepMin: 15,
          items: ['생연어 130g', '구운 아스파라거스 5대', '양상추·루꼴라 샐러드', '레몬즙·발사믹 드레싱'],
          tip: '연어의 오메가3는 고강도 풀업·푸쉬업 후 근육 회복에 탁월합니다.'
        },
        {
          id: 'cd3',
          name: '소고기 안심 야채 샤브샤브',
          kcal: 430,
          protein: 36,
          carbs: 28,
          fat: 16,
          prepMin: 18,
          items: ['소고기 우둔/안심 120g', '배추·청경채·숙주·버섯 듬뿍', '다시마 육수', '간장 폰즈 소스 소량'],
          tip: '야채를 먼저 충분히 먹으면 저녁 배고픔을 깔끔하게 잡을 수 있어요.'
        },
        {
          id: 'cd4',
          name: '순두부 달걀탕 & 오이무침',
          kcal: 380,
          protein: 28,
          carbs: 26,
          fat: 17,
          prepMin: 12,
          items: ['순두부 1봉', '달걀 2개', '애호박·대파·버섯', '오이무침 + 현미밥 1/3공기'],
          tip: '퇴근 후 따뜻하고 속 편하게 단백질을 채우기 좋은 한식 저녁입니다.'
        },
        {
          id: 'cd5',
          name: '훈제오리 부추무침 & 쌈채소',
          kcal: 440,
          protein: 27,
          carbs: 20,
          fat: 27,
          prepMin: 12,
          items: ['훈제오리 120g(기름 닦고 굽기)', '부추 양파 겉절이', '상추·깻잎 듬뿍', '겨자소스'],
          tip: '키친타월로 겉기름을 닦아내면 담백하고 칼로리도 확 줄어듭니다.'
        },
        {
          id: 'cd6',
          name: '닭안심 양배추 굴소스 볶음',
          kcal: 395,
          protein: 38,
          carbs: 32,
          fat: 11,
          prepMin: 15,
          items: ['닭안심 150g', '양배추 150g·양파·마늘', '저염 굴소스 1작은술', '현미밥 1/3공기'],
          tip: '프라이팬 하나로 10분 만에 완성되는 직장인 퇴근 후 원팬 고단백 저녁입니다.'
        },
        {
          id: 'cd7',
          name: '구운 고등어 반토막 & 나물 한상',
          kcal: 445,
          protein: 33,
          carbs: 34,
          fat: 19,
          prepMin: 15,
          items: ['순살 고등어 구이 120g', '현미밥 1/2공기(100g)', '시금치나물·콩나물무침', '맑은 무국'],
          tip: '냉동 순살 고등어를 에어프라이어에 구우면 냄새 적고 아주 간편합니다.'
        },
        {
          id: 'cd8',
          name: '새우 아보카도 현미 포케',
          kcal: 435,
          protein: 31,
          carbs: 42,
          fat: 15,
          prepMin: 12,
          items: ['데친 칵테일 새우 120g', '현미밥 90g', '아보카도 1/3개·오이·양배추', '스리라차+간장 소스'],
          tip: '운동 직후 저녁으로 먹으면 적당한 탄수화물과 단백질이 빠르게 회복을 돕습니다.'
        },
        {
          id: 'cd9',
          name: '두부 유부초밥 & 미소장국',
          kcal: 405,
          protein: 26,
          carbs: 40,
          fat: 15,
          prepMin: 15,
          items: ['물기 짠 으깬 두부 150g + 현미밥 50g', '유부 6장(국물 꼭 짜기)', '잘게 썬 오이·파프리카', '미소된장국'],
          tip: '유부 단촛물을 꼭 짜내면 당류와 나트륨을 크게 줄일 수 있어요.'
        }
      ]
    },

    maintain: {
      weekendLunch: [
        {
          id: 'mwl1',
          name: '소고기 버섯 덮밥 (규동 스타일)',
          kcal: 590,
          protein: 36,
          carbs: 68,
          fat: 18,
          prepMin: 15,
          items: ['현미잡곡밥 180g', '소고기 불고기감 130g + 양파·표고버섯', '반숙 달걀 1개', '미소장국·김치'],
          tip: '주말 운동 전 2시간에 먹으면 풀업·푸쉬업 퍼포먼스가 확 올라갑니다.'
        },
        {
          id: 'mwl2',
          name: '닭가슴살 통밀 토마토 파스타',
          kcal: 575,
          protein: 39,
          carbs: 68,
          fat: 15,
          prepMin: 18,
          items: ['통밀 파스타면 80g', '닭가슴살 130g', '토마토소스·양파·마늘·시금치', '올리브유 1큰술'],
          tip: '주말 기분도 내면서 단백질 40g 가까이 채울 수 있는 균형 잡힌 한 그릇입니다.'
        },
        {
          id: 'mwl3',
          name: '연어 아보카도 현미 포케 볼',
          kcal: 580,
          protein: 35,
          carbs: 58,
          fat: 22,
          prepMin: 12,
          items: ['생연어 130g', '현미밥 160g', '아보카도 1/2개·에다마메·오이', '참깨 간장 드레싱'],
          tip: '불 없이 10분 만에 차릴 수 있는 깔끔한 주말 점심입니다.'
        },
        {
          id: 'mwl4',
          name: '닭가슴살 또띠아 치즈 퀘사디아 & 샐러드',
          kcal: 560,
          protein: 37,
          carbs: 54,
          fat: 21,
          prepMin: 12,
          items: ['통밀 또띠아 2장', '닭가슴살 130g + 모짜렐라 소량 + 양파·파프리카', '그린 샐러드 + 방울토마토'],
          tip: '프라이팬에 앞뒤로 노릇하게 구우면 외식 부럽지 않은 고단백 브런치가 됩니다.'
        },
        {
          id: 'mwl5',
          name: '돼지안심 제육 비빔밥 & 계란국',
          kcal: 600,
          protein: 41,
          carbs: 68,
          fat: 16,
          prepMin: 18,
          items: ['돼지안심/뒷다리살 150g 제육볶음', '현미밥 170g', '상추·콩나물', '맑은 달걀국'],
          tip: '지방 적은 안심·뒷다리살로 제육을 만들면 맛과 단백질을 모두 잡을 수 있어요.'
        }
      ],
      dinner: [
        {
          id: 'md1',
          name: '돼지안심 수육 & 부추겉절이 정식',
          kcal: 540,
          protein: 42,
          carbs: 50,
          fat: 18,
          prepMin: 20,
          items: ['삶은 돼지안심 150g', '부추·양파 겉절이', '잡곡밥 2/3공기', '쌈채소·된장'],
          tip: '비타민 B1이 풍부해 평일 야근·운동 피로 회복에 아주 좋습니다.'
        },
        {
          id: 'md2',
          name: '닭가슴살 간장마늘조림 & 쌈채소',
          kcal: 530,
          protein: 44,
          carbs: 58,
          fat: 12,
          prepMin: 15,
          items: ['닭가슴살/안심 150g 간장마늘조림', '현미밥 2/3공기', '상추·깻잎·알배추', '미역국'],
          tip: '알룰로스와 마늘을 넉넉히 넣으면 퍽퍽하지 않고 밥도둑 반찬이 됩니다.'
        },
        {
          id: 'md3',
          name: '고등어구이 & 시금치 된장찌개',
          kcal: 575,
          protein: 36,
          carbs: 54,
          fat: 23,
          prepMin: 18,
          items: ['고등어구이 1토막(140g)', '두부·호박 된장찌개', '현미밥 2/3공기', '시금치나물'],
          tip: '찌개는 두부와 채소 건더기 위주로 드시면 나트륨 부담을 줄일 수 있어요.'
        },
        {
          id: 'md4',
          name: '소고기 버섯 전골 & 잡곡밥',
          kcal: 550,
          protein: 37,
          carbs: 52,
          fat: 21,
          prepMin: 18,
          items: ['소고기 저지방 부위 130g', '표고·팽이·느타리버섯·청경채', '잡곡밥 2/3공기', '배추김치'],
          tip: '버섯과 채소를 듬뿍 넣어 포만감과 면역력을 함께 챙기세요.'
        },
        {
          id: 'md5',
          name: '새우 브로콜리 현미 볶음밥 & 달걀국',
          kcal: 545,
          protein: 33,
          carbs: 64,
          fat: 16,
          prepMin: 12,
          items: ['현미밥 160g', '새우 120g·달걀 1개', '브로콜리·당근·파', '맑은 달걀국'],
          tip: '퇴근 후 12분 컷! 햇반 현미밥과 냉동 새우만 있으면 바로 만들 수 있어요.'
        },
        {
          id: 'md6',
          name: '오징어 숙회 & 쌈채소·잡곡밥',
          kcal: 515,
          protein: 38,
          carbs: 58,
          fat: 12,
          prepMin: 15,
          items: ['데친 오징어 1마리(160g)', '미나리·오이·초고추장 소량', '잡곡밥 2/3공기', '장국'],
          tip: '오징어의 타우린이 상체 근력 운동 후 피로 해소에 도움을 줍니다.'
        },
        {
          id: 'md7',
          name: '소고기 미역국 & 들기름 두부부침',
          kcal: 555,
          protein: 35,
          carbs: 56,
          fat: 20,
          prepMin: 18,
          items: ['소고기 미역국 1그릇', '두부부침 3~4조각', '현미밥 2/3공기', '김치·나물'],
          tip: '미역국을 주말에 한 냄비 끓여두면 평일 저녁 준비 시간이 확 줄어듭니다.'
        },
        {
          id: 'md8',
          name: '두부 스테이크 & 구운 채소·고구마',
          kcal: 520,
          protein: 28,
          carbs: 58,
          fat: 19,
          prepMin: 18,
          items: ['두부 200g 스테이크', '데리야끼 소스 소량', '찐 고구마 1개(130g)', '구운 브로콜리·방울토마토'],
          tip: '주 1회 식물성 단백질 저녁으로 속을 가볍게 리프레시해 보세요.'
        }
      ]
    },

    bulk: {
      weekendLunch: [
        {
          id: 'bwl1',
          name: '소고기 부채살 스테이크 덮밥',
          kcal: 780,
          protein: 48,
          carbs: 86,
          fat: 26,
          prepMin: 15,
          items: ['소고기 부채살 180g', '현미잡곡밥 220g', '구운 마늘·양파·달걀 노른자', '와사비·미소장국'],
          tip: '주말 고강도 풀업·푸쉬업 날 최고의 에너지원입니다.'
        },
        {
          id: 'bwl2',
          name: '닭다리살 데리야끼 덮밥 & 달걀 2개',
          kcal: 760,
          protein: 46,
          carbs: 90,
          fat: 22,
          prepMin: 15,
          items: ['껍질 제거 닭다리살 180g', '현미밥 230g', '스크램블 달걀 2개 + 양파·파채', '김치'],
          tip: '부드럽고 맛있어 식욕이 떨어질 때도 칼로리와 단백질을 쉽게 채울 수 있어요.'
        },
        {
          id: 'bwl3',
          name: '소고기 통밀 라구 파스타 & 닭가슴살 샐러드',
          kcal: 770,
          protein: 50,
          carbs: 92,
          fat: 22,
          prepMin: 20,
          items: ['통밀 파스타면 100g(건면)', '다진 소고기 140g 토마토소스', '닭가슴살 80g 샐러드'],
          tip: '고탄수·고단백 조합으로 근육 글리코겐을 가득 채워줍니다.'
        },
        {
          id: 'bwl4',
          name: '삼치구이 & 소고기 된장찌개 한상',
          kcal: 750,
          protein: 48,
          carbs: 86,
          fat: 23,
          prepMin: 20,
          items: ['삼치구이 180g', '소고기 두부 된장찌개', '잡곡밥 1공기(220g)', '계란말이 2조각'],
          tip: '전통 한식 스타일로 속 편하게 깔끔한 벌크업을 할 수 있습니다.'
        },
        {
          id: 'bwl5',
          name: '닭가슴살 카레라이스 & 반숙 달걀 2개',
          kcal: 765,
          protein: 48,
          carbs: 96,
          fat: 19,
          prepMin: 18,
          items: ['현미밥 230g', '닭가슴살 170g·감자·양파 카레', '반숙 달걀 2개', '김치'],
          tip: '주말에 2~3인분 넉넉히 끓여두면 평일 저녁 한 끼까지 해결됩니다.'
        }
      ],
      dinner: [
        {
          id: 'bd1',
          name: '소고기 등심/부채살 구이 & 현미밥',
          kcal: 740,
          protein: 48,
          carbs: 74,
          fat: 27,
          prepMin: 15,
          items: ['소고기 부채살 180g', '현미밥 1공기(210g)', '구운 마늘·아스파라거스', '쌈채소'],
          tip: '소고기의 크레아틴과 단백질이 근력 운동 후 근합성을 강하게 돕습니다.'
        },
        {
          id: 'bd2',
          name: '앞다리살 제육볶음 & 잡곡밥 한상',
          kcal: 760,
          protein: 44,
          carbs: 86,
          fat: 25,
          prepMin: 18,
          items: ['돼지 앞다리살 제육 180g', '잡곡밥 1공기(220g)', '상추·깻잎 듬뿍', '두부 된장국'],
          tip: '삼겹살 대신 앞다리살을 쓰면 지방은 줄이고 단백질은 늘릴 수 있습니다.'
        },
        {
          id: 'bd3',
          name: '연어 스테이크 & 고구마·시금치 볶음',
          kcal: 720,
          protein: 42,
          carbs: 76,
          fat: 28,
          prepMin: 18,
          items: ['생연어 180g', '구운 고구마 대 1개(220g)', '마늘 시금치 볶음', '그릭요거트 100g'],
          tip: '운동 후 오메가3와 고구마 조합은 깔끔한 근육 증량에 이상적입니다.'
        },
        {
          id: 'bd4',
          name: '고등어구이 & 소고기 뭇국·두부조림',
          kcal: 735,
          protein: 46,
          carbs: 78,
          fat: 26,
          prepMin: 20,
          items: ['고등어구이 1토막(150g)', '소고기 뭇국 1그릇', '두부조림 3조각', '현미밥 1공기(210g)'],
          tip: '동물성·식물성 단백질을 골고루 섭취해 아미노산 균형을 맞춥니다.'
        },
        {
          id: 'bd5',
          name: '돼지 목살 김치찌개 & 계란말이 정식',
          kcal: 755,
          protein: 43,
          carbs: 82,
          fat: 27,
          prepMin: 20,
          items: ['돼지 목살(기름 손질) 150g + 두부 반 모 김치찌개', '달걀 2개 계란말이', '잡곡밥 1공기(220g)'],
          tip: '두부를 넉넉히 넣으면 단백질이 풍부하고 저녁 포만감이 뛰어납니다.'
        },
        {
          id: 'bd6',
          name: '소고기 버섯 볶음밥 & 그릭요거트',
          kcal: 725,
          protein: 44,
          carbs: 84,
          fat: 22,
          prepMin: 15,
          items: ['현미밥 210g + 소고기 우둔살 150g + 버섯·달걀 1개 볶음밥', '그릭요거트 120g + 꿀'],
          tip: '식후 그릭요거트의 카제인 단백질이 수면 중 근육 회복을 돕습니다.'
        },
        {
          id: 'bd7',
          name: '닭다리살 데리야끼 덮밥 & 계란국',
          kcal: 730,
          protein: 45,
          carbs: 86,
          fat: 21,
          prepMin: 15,
          items: ['껍질 벗긴 닭다리살 180g', '현미밥 220g', '양파·파채 볶음', '달걀 1개·맑은 계란국'],
          tip: '퇴근 후 빠르게 조리해 충분한 탄수화물과 단백질을 채워주세요.'
        },
        {
          id: 'bd8',
          name: '삼치구이 & 계란찜·나물 정식',
          kcal: 710,
          protein: 44,
          carbs: 80,
          fat: 22,
          prepMin: 18,
          items: ['삼치구이 180g', '현미밥 1공기(220g)', '전자레인지 계란찜 1그릇', '시금치·콩나물무침'],
          tip: '담백하고 소화가 잘되어 늦은 퇴근 후 저녁으로도 부담이 적습니다.'
        }
      ]
    }
  },

  // 운동 전 필수 밴드 스트레칭 루틴 (운동 성격에 따라 맞춤 매칭)
  bandWarmups: {
    pull: {
      title: '운동 전 밴드 스트레칭 (풀업·등·어깨 워밍업)',
      durationMin: 6,
      bandTip: '가벼운~중간 장력의 라텍스 풀업 밴드 또는 튜빙 밴드를 사용하세요.',
      exercises: [
        { name: '밴드 숄더 디스러케이션 (밴드 잡고 앞뒤 넘기기)', prescription: '12회 × 2세트', timerSec: 45, tip: '팔꿈치를 편 채 밴드를 넓게 잡고 천천히 머리 위로 넘겨 어깨 관절을 열어줍니다.' },
        { name: '밴드 풀 어파트 (가슴 앞 수평 당기기)', prescription: '15회 × 2세트', timerSec: 40, tip: '어깨를 내리고 날개뼈를 모으듯 밴드를 가슴 쪽으로 당겨 등 상부를 깨웁니다.' },
        { name: '밴드 오버헤드 광배근 스트레칭', prescription: '좌우 각 30초', timerSec: 30, tip: '철봉이나 문틀에 밴드를 걸고 엉덩이를 뒤로 빼며 겨드랑이~광배근을 길게 늘려주세요.' },
        { name: '손목·전완근 풀기 & 스카퓰라 행(견갑 당기기)', prescription: '30초 × 2세트', timerSec: 30, tip: '풀업 전 철봉에 매달려 어깨만 내렸다 올리며(견갑 하강) 그립과 어깨를 예열합니다.' }
      ]
    },
    push: {
      title: '운동 전 밴드 스트레칭 (푸쉬업·가슴·손목 워밍업)',
      durationMin: 6,
      bandTip: '가벼운 밴드로 가슴 앞쪽을 열고 회전근개와 손목을 충분히 풀어주세요.',
      exercises: [
        { name: '밴드 숄더 디스러케이션', prescription: '12회 × 2세트', timerSec: 45, tip: '굳어 있던 가슴 전면과 어깨 앞쪽을 부드럽게 열어 푸쉬업 가동범위를 늘립니다.' },
        { name: '밴드 외회전 (회전근개 워밍업)', prescription: '좌우 각 12회 × 2세트', timerSec: 40, tip: '팔꿈치를 옆구리에 붙이고 밴드를 바깥으로 벌려 어깨 부상을 예방합니다.' },
        { name: '밴드 체스트 오프너 (등 뒤 밴드 가슴 열기)', prescription: '30초 × 2세트', timerSec: 30, tip: '밴드를 등 뒤로 잡고 가슴을 활짝 펴며 흉근과 어깨 앞면을 늘려줍니다.' },
        { name: '네발기기 손목 스트레칭 & 팔꿈치 돌리기', prescription: '45초', timerSec: 45, tip: '푸쉬업 시 손목 통증을 막기 위해 손가락 방향을 앞·옆·뒤로 바꿔 체중을 살짝 실어주세요.' }
      ]
    },
    combo: {
      title: '운동 전 밴드 스트레칭 (풀업·푸쉬업 전신 상체 예열)',
      durationMin: 7,
      bandTip: '풀업과 푸쉬업을 함께 하는 날이므로 어깨·견갑·손목·코어를 고르게 풀어줍니다.',
      exercises: [
        { name: '밴드 숄더 디스러케이션', prescription: '12회 × 2세트', timerSec: 45, tip: '호흡을 내쉬며 어깨가 걸리지 않는 편안한 너비로 천천히 돌립니다.' },
        { name: '밴드 풀 어파트 + 페이스 풀', prescription: '15회 × 2세트', timerSec: 45, tip: '어깨 후면과 견갑골 주변 근육에 따뜻한 열감이 돌도록 집중하세요.' },
        { name: '밴드 사이드 벤드 (옆구리·코어 열기)', prescription: '좌우 각 10회', timerSec: 40, tip: '밴드를 머리 위로 팽팽하게 잡은 채 상체를 좌우로 기울여 복부와 광배를 깨웁니다.' },
        { name: '손목 원 그리기 & 가벼운 팔 흔들기', prescription: '40초', timerSec: 40, tip: '손목과 팔꿈치 관절을 충분히 푼 뒤 본 운동에 들어갑니다.' }
      ]
    },
    recovery: {
      title: '밴드 가동성 & 전신 피로 회복 스트레칭',
      durationMin: 10,
      bandTip: '근력 운동이 없는 회복일에는 반동 없이 깊게 호흡하며 밴드로 근육을 길게 늘려줍니다.',
      exercises: [
        { name: '밴드 숄더 디스러케이션 (천천히)', prescription: '10회 × 2세트', timerSec: 50, tip: '하루 종일 컴퓨터 앞에서 굽은 어깨와 가슴을 시원하게 열어주세요.' },
        { name: '밴드 햄스트링 스트레칭 (누워서 다리 당기기)', prescription: '좌우 각 45초', timerSec: 45, tip: '발바닥에 밴드를 걸고 무릎을 편 채 천천히 가슴 쪽으로 당겨 허리 긴장을 풀어줍니다.' },
        { name: '밴드 광배근 & 삼두근 늘리기', prescription: '좌우 각 40초', timerSec: 40, tip: '풀업과 푸쉬업으로 뭉친 팔 뒤쪽과 등 옆선을 부드럽게 이완합니다.' }
      ]
    }
  },

  // 난이도별(초보/중급/고급) 풀업 + 푸쉬업 + 복근 중심 주간 루틴
  // baseSets / baseReps / unit을 통해 1·3·6개월 주차별 점진적 과부하 자동 계산!
  workouts: {
    beginner: [
      {
        dayIndex: 0,
        title: '풀업 기초 (등·이두) & 코어 안정',
        category: '풀업 + 복근',
        warmupKey: 'pull',
        durationMin: 30,
        estKcal: 210,
        intensity: '초급 · 중',
        exercises: [
          { name: '밴드 보조 풀업 (또는 오스트레일리안 로우)', target: '광배근·이두', baseSets: 4, baseReps: 6, unit: '회', restSec: 75, scalable: true, tip: '강한 탄력 밴드에 발/무릎을 걸고 가슴이 철봉 쪽으로 올라가게 당겨주세요.' },
          { name: '네거티브 풀업 (점프 후 4초 천천히 버티며 하강)', target: '풀업 근력 핵심', baseSets: 3, baseReps: 4, unit: '회', restSec: 75, scalable: true, tip: '초보자가 첫 턱걸이를 성공하는 가장 빠른 지름길! 4초 동안 끝까지 버티세요.' },
          { name: '데드행 (철봉 매달리기) + 견갑 당기기', target: '악력·어깨 안정', baseSets: 3, baseReps: 25, unit: '초', restSec: 45, timerSec: 25, scalable: false, tip: '팔을 편 채 어깨만 귀에서 멀어지게 끌어내리며 25초 버팁니다.' },
          { name: '데드버그', target: '속코어', baseSets: 3, baseReps: 10, unit: '회(좌우)', restSec: 35, scalable: true, tip: '허리가 바닥에서 절대 뜨지 않게 배꼽을 바닥으로 꾹 누르세요.' },
          { name: '포암 플랭크', target: '복근 전체', baseSets: 3, baseReps: 35, unit: '초', restSec: 40, timerSec: 35, scalable: false, tip: '엉덩이와 복부에 힘을 주어 몸을 일직선으로 유지합니다.' }
        ]
      },
      {
        dayIndex: 1,
        title: '푸쉬업 기초 (가슴·삼두) & 상복부',
        category: '푸쉬업 + 복근',
        warmupKey: 'push',
        durationMin: 28,
        estKcal: 205,
        intensity: '초급 · 중',
        exercises: [
          { name: '인클라인 푸쉬업 (책상·소파 짚고)', target: '가슴·어깨·삼두', baseSets: 4, baseReps: 10, unit: '회', restSec: 60, scalable: true, tip: '팔꿈치가 옆으로 T자 되지 않게 몸통과 45도 각도로 내려가세요.' },
          { name: '무릎 푸쉬업 (천천히 2초 하강)', target: '가슴 전체', baseSets: 3, baseReps: 8, unit: '회', restSec: 60, scalable: true, tip: '무릎부터 어깨까지 일직선을 유지하며 가슴이 바닥 가까이 가도록 내려옵니다.' },
          { name: '벤치/의자 트라이셉스 딥스 (무릎 굽힘)', target: '팔 뒤쪽(삼두)', baseSets: 3, baseReps: 10, unit: '회', restSec: 50, scalable: true, tip: '푸쉬업 밀어내는 힘을 키우기 위해 삼두근을 탄탄하게 보강합니다.' },
          { name: '크런치 (복부 말아 올리기)', target: '상복부', baseSets: 3, baseReps: 12, unit: '회', restSec: 35, scalable: true, tip: '목을 손으로 당기지 말고 날개뼈만 바닥에서 떼며 배를 쥐어짜세요.' },
          { name: '힐 터치 (옆구리 좌우 터치)', target: '옆구리(복사근)', baseSets: 3, baseReps: 16, unit: '회', restSec: 30, scalable: true, tip: '상체를 살짝 띄운 채 좌우 발뒤꿈치를 번갈아 터치합니다.' }
        ]
      },
      {
        dayIndex: 2,
        title: '밴드 회복 스트레칭 & 가벼운 코어',
        category: '밴드 회복 + 코어',
        warmupKey: 'recovery',
        durationMin: 20,
        estKcal: 105,
        intensity: '낮음',
        exercises: [
          { name: '버드독', target: '척추·속코어', baseSets: 3, baseReps: 8, unit: '회(좌우)', restSec: 30, scalable: false, tip: '팔다리를 높이 들기보다 앞뒤로 길게 뻗으며 2초 멈추세요.' },
          { name: '글루트 브릿지', target: '둔근·허리 보호', baseSets: 3, baseReps: 12, unit: '회', restSec: 30, scalable: false, tip: '상체 운동 위주로 할 때도 허리 보호를 위해 엉덩이 근육을 깨워줍니다.' },
          { name: '고양이-소 자세 & 아기 자세', target: '척추·어깨 이완', baseSets: 2, baseReps: 50, unit: '초', restSec: 15, timerSec: 50, scalable: false, tip: '호흡을 길게 내쉬며 등과 어깨 피로를 완전히 풀어주세요.' }
        ]
      },
      {
        dayIndex: 3,
        title: '친업(언더그립) 기초 & 하복부 집중',
        category: '풀업 + 복근',
        warmupKey: 'pull',
        durationMin: 30,
        estKcal: 215,
        intensity: '초급 · 중',
        exercises: [
          { name: '밴드 보조 친업 (손바닥이 얼굴 향하게)', target: '광배근·이두 집중', baseSets: 4, baseReps: 6, unit: '회', restSec: 75, scalable: true, tip: '오버그립보다 이두근 개입이 커 초보자가 당기는 감각을 익히기 좋습니다.' },
          { name: '네거티브 친업 (턱 걸고 4초 천천히 하강)', target: '등·팔 근력', baseSets: 3, baseReps: 4, unit: '회', restSec: 70, scalable: true, tip: '내려올 때 툭 떨어지지 않고 끝까지 등 힘으로 버티는 것이 포인트입니다.' },
          { name: '밴드 시티드 로우 (앉아서 발에 밴드 걸고 당기기)', target: '등 중앙', baseSets: 3, baseReps: 12, unit: '회', restSec: 45, scalable: true, tip: '가슴을 펴고 팔꿈치를 옆구리 뒤로 깊게 당겨 등을 조여주세요.' },
          { name: '벤트 니 레그 레이즈 (무릎 굽혀 다리 들기)', target: '하복부', baseSets: 3, baseReps: 10, unit: '회', restSec: 40, scalable: true, tip: '다리를 내릴 때 허리가 뜬다면 가동범위를 줄여 복부 긴장을 유지하세요.' },
          { name: '마운틴 클라이머 (슬로우)', target: '코어 전체', baseSets: 3, baseReps: 30, unit: '초', restSec: 35, timerSec: 30, scalable: false, tip: '빠르게 뛰지 말고 무릎을 가슴 쪽으로 천천히 당겨 복부에 집중하세요.' }
        ]
      },
      {
        dayIndex: 4,
        title: '푸쉬업 자세 완성 & 복근 서킷',
        category: '푸쉬업 + 복근',
        warmupKey: 'push',
        durationMin: 28,
        estKcal: 215,
        intensity: '초급 · 중상',
        exercises: [
          { name: '네거티브 정자세 푸쉬업 (3초 천천히 내려가기)', target: '정자세 푸쉬업 전환', baseSets: 4, baseReps: 6, unit: '회', restSec: 65, scalable: true, tip: '정자세로 천천히 바닥까지 내려간 뒤 무릎을 대고 올라오면 정자세 힘이 빨리 늡니다.' },
          { name: '와이드 무릎 푸쉬업', target: '바깥 가슴', baseSets: 3, baseReps: 10, unit: '회', restSec: 55, scalable: true, tip: '손을 어깨보다 넓게 짚어 가슴 근육이 늘어나는 느낌에 집중하세요.' },
          { name: '숄더 탭 플랭크', target: '어깨 안정·코어', baseSets: 3, baseReps: 10, unit: '회(좌우)', restSec: 45, scalable: true, tip: '발을 넓게 벌려 골반이 좌우로 흔들리지 않게 버팁니다.' },
          { name: '리버스 크런치 (무릎 가슴으로 말기)', target: '하복부', baseSets: 3, baseReps: 12, unit: '회', restSec: 40, scalable: true, tip: '엉덩이가 바닥에서 살짝 들릴 정도로 하복부를 말아 올리세요.' },
          { name: '사이드 플랭크 (무릎 굽힘 가능)', target: '옆구리 코어', baseSets: 2, baseReps: 25, unit: '초(좌우)', restSec: 30, timerSec: 25, scalable: false, tip: '옆구리가 처지지 않도록 골반을 천장 쪽으로 밀어 올립니다.' }
        ]
      },
      {
        dayIndex: 5,
        title: '주말 풀업·푸쉬업·복근 통합 콤보',
        category: '풀업·푸쉬업·복근',
        warmupKey: 'combo',
        durationMin: 35,
        estKcal: 250,
        intensity: '초급 · 중상',
        exercises: [
          { name: '밴드 보조 풀업 (최대한 깔끔한 자세)', target: '등·이두', baseSets: 3, baseReps: 6, unit: '회', restSec: 70, scalable: true, tip: '반동 없이 턱이 봉 근처까지 올라오도록 집중합니다.' },
          { name: '인클라인 또는 무릎 푸쉬업', target: '가슴·삼두', baseSets: 3, baseReps: 10, unit: '회', restSec: 60, scalable: true, tip: '풀업과 푸쉬업을 번갈아 하면 상체 앞뒤 밸런스가 좋아집니다.' },
          { name: '행잉 니 레이즈 (철봉 매달려 무릎 들기)', target: '복근·악력', baseSets: 3, baseReps: 8, unit: '회', restSec: 55, scalable: true, tip: '몸이 앞뒤로 흔들리지 않게 멈춘 상태에서 무릎을 배꼽 위로 당기세요.' },
          { name: '바이시클 크런치 (천천히)', target: '복직근·복사근', baseSets: 3, baseReps: 30, unit: '초', restSec: 35, timerSec: 30, scalable: false, tip: '속도보다 상체를 비틀며 복부가 조여지는 자극에 집중합니다.' },
          { name: '맨몸 스쿼트 (하체 밸런스 보강)', target: '하체 순환', baseSets: 3, baseReps: 15, unit: '회', restSec: 40, scalable: false, tip: '주말에 가볍게 하체 혈액순환까지 챙겨 전신 대사를 끌어올립니다.' }
        ]
      },
      {
        dayIndex: 6,
        title: '완전 휴식 & 10분 밴드 이완',
        category: '휴식 / 스트레칭',
        warmupKey: 'recovery',
        durationMin: 15,
        estKcal: 70,
        intensity: '낮음',
        exercises: [
          { name: '가벼운 산책 또는 폼롤러 등·어깨 마사지', target: '근육 회복', baseSets: 1, baseReps: 15, unit: '분', restSec: 0, scalable: false, tip: '근육은 휴식과 충분한 수면·단백질 섭취 중에 성장합니다.' }
        ]
      }
    ],

    intermediate: [
      {
        dayIndex: 0,
        title: '풀업 볼륨 집중 & 행잉 복근',
        category: '풀업 + 복근',
        warmupKey: 'pull',
        durationMin: 35,
        estKcal: 265,
        intensity: '중급 · 상',
        exercises: [
          { name: '정자세 풀업 (오버그립)', target: '광배근·등 전체', baseSets: 4, baseReps: 7, unit: '회', restSec: 90, scalable: true, tip: '반동(키핑) 없이 가슴을 봉 쪽으로 당기고 내려올 때 팔을 95%까지 펴주세요.' },
          { name: '친업 (언더그립 · 어깨너비)', target: '광배 하부·이두', baseSets: 3, baseReps: 8, unit: '회', restSec: 80, scalable: true, tip: '맨 위에서 1초 정지하면 등과 이두 자극이 배가 됩니다.' },
          { name: '인버티드 로우 (낮은 봉/밴드 로우)', target: '등 두께(승모·능형근)', baseSets: 3, baseReps: 12, unit: '회', restSec: 60, scalable: true, tip: '몸을 일직선으로 유지하며 명치가 봉에 닿도록 강하게 당기세요.' },
          { name: '행잉 니 레이즈 (골반 말아 올리기)', target: '복근 전체', baseSets: 4, baseReps: 12, unit: '회', restSec: 50, scalable: true, tip: '단순히 무릎만 들지 말고 골반을 가슴 쪽으로 말아야 복근에 강하게 꽂힙니다.' },
          { name: '할로우 바디 홀드', target: '코어 고정력', baseSets: 3, baseReps: 35, unit: '초', restSec: 40, timerSec: 35, scalable: false, tip: '허리를 바닥에 완벽히 밀착한 채 팔다리를 띄워 철봉 자세의 기본을 다집니다.' }
        ]
      },
      {
        dayIndex: 1,
        title: '푸쉬업 바리에이션 & 복근 집중',
        category: '푸쉬업 + 복근',
        warmupKey: 'push',
        durationMin: 35,
        estKcal: 260,
        intensity: '중급 · 상',
        exercises: [
          { name: '정자세 풀 가동범위 푸쉬업', target: '가슴 전체', baseSets: 4, baseReps: 15, unit: '회', restSec: 70, scalable: true, tip: '가슴이 바닥 2cm 앞까지 내려갔다가 끝까지 밀어 올려 견갑을 전인하세요.' },
          { name: '디클라인 푸쉬업 (발을 의자·침대에 올림)', target: '윗가슴·어깨 전면', baseSets: 3, baseReps: 12, unit: '회', restSec: 70, scalable: true, tip: '허리가 꺾이지 않도록 복부에 힘을 꽉 주고 내려갑니다.' },
          { name: '다이아몬드 푸쉬업 (좁은 그립)', target: '안쪽 가슴·삼두', baseSets: 3, baseReps: 10, unit: '회', restSec: 65, scalable: true, tip: '양손 엄지·검지를 가까이 모아 팔꿈치가 옆구리를 스치듯 밀어 올립니다.' },
          { name: '플로어 레그 레이즈 (천천히 3초 하강)', target: '하복부', baseSets: 4, baseReps: 14, unit: '회', restSec: 45, scalable: true, tip: '발뒤꿈치가 바닥에 닿기 직전에 멈춰 복부 긴장을 끝까지 유지하세요.' },
          { name: '러시안 트위스트 (물병/무게 활용 가능)', target: '외복사근(옆구리)', baseSets: 3, baseReps: 20, unit: '회', restSec: 35, scalable: true, tip: '등을 곧게 세우고 가슴을 좌우로 시원하게 회전합니다.' }
        ]
      },
      {
        dayIndex: 2,
        title: '밴드 가동성 스트레칭 & 코어 리커버리',
        category: '밴드 회복 + 코어',
        warmupKey: 'recovery',
        durationMin: 22,
        estKcal: 120,
        intensity: '낮음',
        exercises: [
          { name: '플랭크 쏘우 (앞뒤로 밀기)', target: '속코어', baseSets: 3, baseReps: 35, unit: '초', restSec: 35, timerSec: 35, scalable: false, tip: '플랭크 자세에서 발목 반동으로 몸을 앞뒤 5cm씩 천천히 움직입니다.' },
          { name: '사이드 플랭크 힙 딥', target: '옆구리 코어', baseSets: 3, baseReps: 12, unit: '회(좌우)', restSec: 30, scalable: false, tip: '골반을 살짝 내렸다 옆구리 힘으로 다시 끌어올려 코어 안정성을 높입니다.' },
          { name: '흉추 회전 스트레칭 (오픈 북)', target: '등·어깨 가동성', baseSets: 2, baseReps: 10, unit: '회(좌우)', restSec: 15, scalable: false, tip: '굳은 상체 관절을 풀어 목·금 운동 퍼포먼스를 끌어올립니다.' }
        ]
      },
      {
        dayIndex: 3,
        title: '풀업 + 푸쉬업 슈퍼셋 & 복근',
        category: '풀업·푸쉬업·복근',
        warmupKey: 'combo',
        durationMin: 38,
        estKcal: 295,
        intensity: '중급 · 상',
        exercises: [
          { name: '슈퍼셋 A: 와이드 풀업 + 와이드 푸쉬업', target: '광배 너비 + 가슴', baseSets: 4, baseReps: 6, unit: '회+12회', restSec: 90, scalable: true, tip: '와이드 풀업 직후 휴식 없이 와이드 푸쉬업을 바로 이어서 진행합니다.' },
          { name: '슈퍼셋 B: 뉴트럴/친업 + 파이크 푸쉬업', target: '등·이두 + 어깨', baseSets: 3, baseReps: 7, unit: '회+10회', restSec: 85, scalable: true, tip: '당기기(등)와 밀기(어깨)를 묶어 짧은 시간에 최고의 펌핑을 만듭니다.' },
          { name: '행잉 트위스트 니 레이즈 (좌우 비틀기)', target: '하복부·옆구리', baseSets: 3, baseReps: 12, unit: '회', restSec: 50, scalable: true, tip: '무릎을 왼쪽·오른쪽 가슴 쪽으로 번갈아 당겨 옆구리까지 자극하세요.' },
          { name: 'V-업 (또는 턱 크런치)', target: '상·하복부 동시', baseSets: 3, baseReps: 12, unit: '회', restSec: 45, scalable: true, tip: '상체와 하체를 동시에 접으며 복부 중앙을 강하게 수축합니다.' }
        ]
      },
      {
        dayIndex: 4,
        title: '템포 푸쉬업 (근비대) & 복근 3종',
        category: '푸쉬업 + 복근',
        warmupKey: 'push',
        durationMin: 32,
        estKcal: 250,
        intensity: '중급 · 중상',
        exercises: [
          { name: '슬로우 템포 푸쉬업 (3초 하강 + 1초 정지)', target: '가슴 근비대', baseSets: 4, baseReps: 12, unit: '회', restSec: 75, scalable: true, tip: '맨 아래에서 가슴을 바닥에 대지 않고 1초 멈춘 뒤 힘차게 밀어 올립니다.' },
          { name: '아처 푸쉬업 준비 (좌우 체중 이동 푸쉬업)', target: '편측 가슴·어깨', baseSets: 3, baseReps: 10, unit: '회(교대)', restSec: 70, scalable: true, tip: '한쪽 팔에 체중의 70%를 싣고 내려가 고급 푸쉬업으로 가는 다리를 놓습니다.' },
          { name: '의자 딥스 (다리 쭉 펴기)', target: '삼두근 집중', baseSets: 3, baseReps: 14, unit: '회', restSec: 55, scalable: true, tip: '팔꿈치가 뒤쪽을 향하게 유지하며 삼두 자극에 집중합니다.' },
          { name: '바이시클 크런치 (템포 컨트롤)', target: '복직근·복사근', baseSets: 3, baseReps: 40, unit: '초', restSec: 35, timerSec: 40, scalable: false, tip: '다리를 완전히 뻗어 복부 긴장이 풀리지 않게 유지하세요.' },
          { name: '플랭크 투 푸쉬업 (코만도 플랭크)', target: '코어·어깨 지구력', baseSets: 3, baseReps: 12, unit: '회', restSec: 45, scalable: true, tip: '몸통 회전을 최소화하며 팔꿈치와 손바닥을 번갈아 짚습니다.' }
        ]
      },
      {
        dayIndex: 5,
        title: '주말 풀업 챌린지 & 하복부·전신 보강',
        category: '풀업·푸쉬업·복근',
        warmupKey: 'combo',
        durationMin: 40,
        estKcal: 300,
        intensity: '중급 · 상',
        exercises: [
          { name: '풀업 피라미드 (또는 최대반복 4세트)', target: '등 근지구력', baseSets: 4, baseReps: 8, unit: '회', restSec: 90, scalable: true, tip: '마지막 세트까지 턱이 깔끔하게 넘어가도록 집중하세요. 힘들면 마지막 2회는 네거티브로!' },
          { name: '폭발적 푸쉬업 (빠르게 밀어 올리기)', target: '상체 파워', baseSets: 3, baseReps: 12, unit: '회', restSec: 65, scalable: true, tip: '천천히 내려갔다가 손바닥이 살짝 가벼워질 정도로 빠르게 밀어냅니다.' },
          { name: '행잉 레그 레이즈 (다리 펴고 90도까지)', target: '강력한 복근', baseSets: 4, baseReps: 10, unit: '회', restSec: 60, scalable: true, tip: '반동을 죽이고 복부 힘으로만 다리를 수평(L자)까지 들어 올립니다.' },
          { name: '불가리안 스플릿 스쿼트 (주말 하체 보강)', target: '하체·코어 밸런스', baseSets: 3, baseReps: 10, unit: '회(좌우)', restSec: 55, scalable: false, tip: '주 1회 강한 하체 자극이 전신 호르몬과 상체 근성장에도 도움을 줍니다.' }
        ]
      },
      {
        dayIndex: 6,
        title: '완전 휴식 & 밴드 릴랙스',
        category: '휴식 / 스트레칭',
        warmupKey: 'recovery',
        durationMin: 15,
        estKcal: 75,
        intensity: '낮음',
        exercises: [
          { name: '어깨·광배·가슴 가벼운 이완 & 충분한 수면', target: '초회복', baseSets: 1, baseReps: 15, unit: '분', restSec: 0, scalable: false, tip: '일주일간 누적된 상체 피로를 풀고 다음 주 볼륨 증가를 준비하세요.' }
        ]
      }
    ],

    advanced: [
      {
        dayIndex: 0,
        title: '고강도 풀업 스트렝스 & 토투바 복근',
        category: '풀업 + 복근',
        warmupKey: 'pull',
        durationMin: 42,
        estKcal: 315,
        intensity: '고급 · 최상',
        exercises: [
          { name: '체스트 투 바 풀업 (가슴을 봉까지 당기기)', target: '광배근·상체 파워', baseSets: 5, baseReps: 8, unit: '회', restSec: 105, scalable: true, tip: '턱을 넘는 수준을 넘어 쇄골~윗가슴이 철봉에 닿도록 폭발적으로 당겨주세요.' },
          { name: 'L-싯 풀업 (다리를 L자로 들고 턱걸이)', target: '등 + 코어 동시 극한 자극', baseSets: 4, baseReps: 6, unit: '회', restSec: 95, scalable: true, tip: '다리를 수평으로 고정한 채 풀업하면 복근과 광배가 동시에 타오릅니다.' },
          { name: '아처 풀업 준비 (좌우 번갈아 한 손 쪽으로 당기기)', target: '원암 풀업 기초', baseSets: 3, baseReps: 6, unit: '회(교대)', restSec: 95, scalable: true, tip: '와이드 그립에서 한쪽 손 쪽으로 턱을 당기고 반대팔은 곧게 펴세요.' },
          { name: '행잉 토투바 (발끝이 철봉 터치)', target: '복근 전체 최상위', baseSets: 4, baseReps: 10, unit: '회', restSec: 65, scalable: true, tip: '반동 없이 제어하며 발끝으로 봉을 찍고 천천히 내려옵니다.' },
          { name: '플로어 L-싯 홀드 (또는 평행봉/푸쉬업바)', target: '코어·삼두 지지력', baseSets: 3, baseReps: 25, unit: '초', restSec: 50, timerSec: 25, scalable: false, tip: '어깨를 힘껏 아래로 눌러 엉덩이와 두 다리를 바닥에서 띄워 버팁니다.' }
        ]
      },
      {
        dayIndex: 1,
        title: '고급 푸쉬업 (아처·파이크) & 드래곤플래그',
        category: '푸쉬업 + 복근',
        warmupKey: 'push',
        durationMin: 42,
        estKcal: 310,
        intensity: '고급 · 최상',
        exercises: [
          { name: '아처 푸쉬업 (편측 고부하)', target: '가슴·삼두 스트렝스', baseSets: 4, baseReps: 8, unit: '회(교대)', restSec: 90, scalable: true, tip: '한 팔은 쭉 뻗어 보조만 하고 반대쪽 가슴과 팔로 체중 대부분을 밀어 올립니다.' },
          { name: '엘리베이티드 파이크 푸쉬업 (발 의자 위)', target: '어깨(삼각근)·물구나무 기초', baseSets: 4, baseReps: 10, unit: '회', restSec: 85, scalable: true, tip: '상체를 최대한 수직으로 세워 정수리가 손 앞쪽 바닥을 향하도록 내려갑니다.' },
          { name: '슈도 플란체 푸쉬업 (손을 골반 쪽으로 기울여 밀기)', target: '전면 어깨·윗가슴', baseSets: 4, baseReps: 10, unit: '회', restSec: 80, scalable: true, tip: '어깨를 손목보다 앞으로 기울인 상태를 유지하며 밀면 부하가 엄청나게 커집니다.' },
          { name: '드래곤 플래그 네거티브 (또는 턱 드래곤 플래그)', target: '코어 최강 동작', baseSets: 4, baseReps: 6, unit: '회', restSec: 75, scalable: true, tip: '날개뼈 상단만 지지하고 머리부터 발끝까지 뻣뻣한 판자처럼 천천히 내립니다.' },
          { name: '윈드쉴드 와이퍼 (누워서 다리 좌우 180도 회전)', target: '복사근·코어 회전력', baseSets: 3, baseReps: 12, unit: '회', restSec: 50, scalable: true, tip: '어깨가 바닥에서 뜨지 않게 고정하고 다리를 좌우 끝까지 통제하며 넘깁니다.' }
        ]
      },
      {
        dayIndex: 2,
        title: '밴드 가동성 & 아이소메트릭 코어',
        category: '밴드 회복 + 코어',
        warmupKey: 'recovery',
        durationMin: 25,
        estKcal: 135,
        intensity: '중하',
        exercises: [
          { name: '할로우 바디 락 (흔들기)', target: '코어 장력 유지', baseSets: 3, baseReps: 35, unit: '초', restSec: 40, timerSec: 35, scalable: false, tip: '허리가 뜨지 않는 완벽한 C자 곡선을 유지하며 앞뒤로 부드럽게 흔듭니다.' },
          { name: '원암 데드행 보조 (또는 투암 액티브 행)', target: '악력·어깨 감압', baseSets: 3, baseReps: 35, unit: '초', restSec: 40, timerSec: 35, scalable: false, tip: '고강도 당기기 후 척추와 어깨 관절을 시원하게 감압합니다.' },
          { name: '어깨·손목·고관절 밴드 풀 모빌리티', target: '부상 예방', baseSets: 2, baseReps: 60, unit: '초', restSec: 15, timerSec: 60, scalable: false, tip: '고급 맨몸 운동일수록 관절 유연성이 수행 능력의 한계를 결정합니다.' }
        ]
      },
      {
        dayIndex: 3,
        title: '고강도 풀업·푸쉬업 컴파운드 & 복근',
        category: '풀업·푸쉬업·복근',
        warmupKey: 'combo',
        durationMin: 45,
        estKcal: 340,
        intensity: '고급 · 최상',
        exercises: [
          { name: '슈퍼셋 A: 와이드 풀업 + 디클라인 다이아몬드 푸쉬업', target: '광배 + 삼두·윗가슴', baseSets: 4, baseReps: 9, unit: '회+12회', restSec: 95, scalable: true, tip: '두 동작 모두 반동 없이 끝까지 수축한 뒤 휴식합니다.' },
          { name: '슈퍼셋 B: 클로즈 친업 + 힌두(다이브바머) 푸쉬업', target: '이두·등 + 어깨·가슴', baseSets: 4, baseReps: 10, unit: '회+12회', restSec: 90, scalable: true, tip: '상체 전방위 근지구력과 펌핑을 극대화하는 조합입니다.' },
          { name: '행잉 윈드쉴드 와이퍼 (또는 행잉 L-싯 홀드)', target: '행잉 코어 마스터', baseSets: 3, baseReps: 8, unit: '회', restSec: 70, scalable: true, tip: '철봉에 매달린 채 다리를 좌우로 넘기거나 20초 이상 L-싯으로 버팁니다.' },
          { name: '플랭크 리치 (또는 앱 휠 롤아웃)', target: '항신전 복근', baseSets: 4, baseReps: 12, unit: '회', restSec: 55, scalable: true, tip: '팔을 최대한 앞으로 뻗어 복직근 전체에 강한 신장성 자극을 줍니다.' }
        ]
      },
      {
        dayIndex: 4,
        title: '폭발적 푸쉬업 & 등·복근 디테일',
        category: '푸쉬업 + 복근',
        warmupKey: 'push',
        durationMin: 38,
        estKcal: 300,
        intensity: '고급 · 상',
        exercises: [
          { name: '클랩 푸쉬업 (또는 폭발적 체스트 탭 푸쉬업)', target: '상체 속근·파워', baseSets: 4, baseReps: 8, unit: '회', restSec: 85, scalable: true, tip: '착지할 때 팔꿈치를 부드럽게 굽혀 충격을 흡수하고 다음 동작으로 연결하세요.' },
          { name: '템포 디클라인 푸쉬업 (3-1-1 템포)', target: '가슴 근비대', baseSets: 4, baseReps: 14, unit: '회', restSec: 75, scalable: true, tip: '3초 내리고 1초 멈추고 1초 만에 폭발적으로 밀어냅니다.' },
          { name: '밴드 고장력 페이스 풀 + 타월 로우', target: '후면 어깨·등 디테일', baseSets: 3, baseReps: 15, unit: '회', restSec: 50, scalable: true, tip: '강한 푸쉬업 볼륨에 맞춰 어깨 후면을 보강해 라운드 숄더를 방지합니다.' },
          { name: 'V-업 + 할로우 홀드 컴보', target: '복근 쥐어짜기', baseSets: 4, baseReps: 12, unit: '회+15초', restSec: 55, scalable: true, tip: 'V-업 12회 직후 쉬지 않고 할로우 자세로 15초 버텨 복근을 완전히 태웁니다.' }
        ]
      },
      {
        dayIndex: 5,
        title: '주말 100회 챌린지 (풀업·푸쉬업·복근 EMOM)',
        category: '풀업·푸쉬업·복근',
        warmupKey: 'combo',
        durationMin: 42,
        estKcal: 350,
        intensity: '고급 · 최상',
        exercises: [
          { name: '풀업 EMOM (매분 정각에 반복 후 잔여시간 휴식)', target: '풀업 지구력 돌파', baseSets: 10, baseReps: 5, unit: '회/분', restSec: 30, timerSec: 60, scalable: true, tip: '60초 타이머를 켜고 매분 5~7회씩 10분간 수행해 총 50~70회 볼륨을 채웁니다.' },
          { name: '푸쉬업 드롭 세트 (디클라인 → 기본 → 와이드)', target: '가슴·삼두 완전 소진', baseSets: 3, baseReps: 10, unit: '회씩 연속', restSec: 90, scalable: true, tip: '난이도를 낮춰가며 쉬지 않고 3종을 연속 수행해 강한 근비대 자극을 줍니다.' },
          { name: '행잉 레그 레이즈 + 바이시클 크런치 슈퍼셋', target: '복근 풀 패키지', baseSets: 3, baseReps: 12, unit: '회+30초', restSec: 60, scalable: true, tip: '철봉 복근 직후 매트 복근으로 이어가 복부 전체를 마감합니다.' },
          { name: '피스톨 스쿼트 (한 발 스쿼트) 또는 점프 스쿼트', target: '하체 스트렝스', baseSets: 3, baseReps: 8, unit: '회(좌우)', restSec: 60, scalable: false, tip: '주 1회 고강도 맨몸 하체로 완벽한 전신 밸런스를 완성합니다.' }
        ]
      },
      {
        dayIndex: 6,
        title: '완전 휴식 & 밴드 회복',
        category: '휴식 / 스트레칭',
        warmupKey: 'recovery',
        durationMin: 15,
        estKcal: 80,
        intensity: '낮음',
        exercises: [
          { name: '전신 밴드 이완 & 단백질·수면 충전', target: '초회복', baseSets: 1, baseReps: 15, unit: '분', restSec: 0, scalable: false, tip: '고강도 루틴일수록 일요일의 완전한 휴식이 다음 주 스트렝스 상승을 결정합니다.' }
        ]
      }
    ]
  },

  // 요일별 개별 운동 루틴 교체용 (풀업·푸쉬업·복근 중심 대체 루틴)
  altWorkouts: {
    beginner: [
      {
        title: '15분 짧은 직장인 퇴근 컷 (밴드 풀업·푸쉬업·플랭크)',
        category: '초간단 콤보',
        warmupKey: 'combo',
        durationMin: 20,
        estKcal: 175,
        intensity: '초급 · 중',
        exercises: [
          { name: '밴드 보조 풀업 (또는 네거티브 풀업)', target: '등·이두', baseSets: 3, baseReps: 5, unit: '회', restSec: 60, scalable: true, tip: '야근한 날에도 3세트만 지켜내면 루틴이 끊기지 않습니다.' },
          { name: '인클라인 또는 무릎 푸쉬업', target: '가슴·팔', baseSets: 3, baseReps: 10, unit: '회', restSec: 50, scalable: true, tip: '짧고 굵게 가슴과 팔에 자극을 줍니다.' },
          { name: '포암 플랭크 + 데드버그', target: '코어', baseSets: 3, baseReps: 30, unit: '초', restSec: 30, timerSec: 30, scalable: false, tip: '복부 긴장만 챙기고 깔끔하게 마무리하세요.' }
        ]
      }
    ],
    intermediate: [
      {
        title: '20분 퇴근 후 고효율 풀업·푸쉬업·복근 서킷',
        category: '초간단 콤보',
        warmupKey: 'combo',
        durationMin: 24,
        estKcal: 235,
        intensity: '중급 · 상',
        exercises: [
          { name: '풀업 (오버/언더 교대)', target: '등·이두', baseSets: 4, baseReps: 6, unit: '회', restSec: 65, scalable: true, tip: '짧은 휴식으로 심박수와 상체 자극을 동시에 올립니다.' },
          { name: '정자세 푸쉬업 + 다이아몬드 푸쉬업', target: '가슴·삼두', baseSets: 4, baseReps: 12, unit: '회', restSec: 60, scalable: true, tip: '바쁜 평일에도 핵심 볼륨을 놓치지 않는 고효율 루틴입니다.' },
          { name: '행잉 니 레이즈 + 할로우 홀드', target: '복근 전체', baseSets: 3, baseReps: 12, unit: '회', restSec: 45, scalable: true, tip: '마지막까지 복부 자극을 집중해서 끝냅니다.' }
        ]
      }
    ],
    advanced: [
      {
        title: '25분 고밀도 풀업·푸쉬업·복근 타바타/서킷',
        category: '고밀도 콤보',
        warmupKey: 'combo',
        durationMin: 28,
        estKcal: 290,
        intensity: '고급 · 최상',
        exercises: [
          { name: '체스트 투 바 풀업', target: '등 파워', baseSets: 4, baseReps: 7, unit: '회', restSec: 70, scalable: true, tip: '바쁜 날엔 짧고 폭발적인 스트렝스 자극에 집중합니다.' },
          { name: '아처 푸쉬업 (또는 슈도 플란체 푸쉬업)', target: '가슴·어깨', baseSets: 4, baseReps: 8, unit: '회', restSec: 70, scalable: true, tip: '각 반복의 긴장도를 높여 적은 시간으로 최대 효율을 냅니다.' },
          { name: '토투바 (또는 행잉 L-싯 홀드)', target: '복근 최상위', baseSets: 4, baseReps: 10, unit: '회', restSec: 55, scalable: true, tip: '코어를 강하게 조이며 하루 운동을 완벽히 마칩니다.' }
        ]
      }
    ]
  }
};
