// 식단 및 홈트레이닝 데이터베이스
// 모든 칼로리 및 영양소는 일반 1인분 기준 추정치이며, 사용자 목표 칼로리에 맞춰 안내가 조정됩니다.

window.FITPLAN_DATA = {
  days: [
    { key: 'mon', label: '월', full: '월요일' },
    { key: 'tue', label: '화', full: '화요일' },
    { key: 'wed', label: '수', full: '수요일' },
    { key: 'thu', label: '목', full: '목요일' },
    { key: 'fri', label: '금', full: '금요일' },
    { key: 'sat', label: '토', full: '토요일' },
    { key: 'sun', label: '일', full: '일요일' }
  ],

  meals: {
    cut: {
      breakfast: [
        {
          id: 'cb1',
          name: '그릭요거트 베리·아몬드 볼',
          kcal: 310,
          protein: 22,
          carbs: 28,
          fat: 12,
          prepMin: 5,
          tags: ['초간편', '고단백'],
          items: ['무가당 그릭요거트 150g', '블루베리·딸기 한 줌', '구운 아몬드 10알', '치아시드 1작은술'],
          tip: '꿀 대신 계피가루나 알룰로스를 소량 넣으면 당류를 확 줄일 수 있어요.'
        },
        {
          id: 'cb2',
          name: '삶은 달걀 & 통밀 토스트 세트',
          kcal: 340,
          protein: 21,
          carbs: 34,
          fat: 13,
          prepMin: 10,
          tags: ['든든함', '클래식'],
          items: ['삶은 달걀 2개', '통밀 식빵 1장', '방울토마토 8알', '블랙커피 또는 녹차'],
          tip: '달걀을 전날 저녁에 미리 삶아두면 아침 준비가 3분 만에 끝납니다.'
        },
        {
          id: 'cb3',
          name: '두부 스크램블 & 아보카도 샐러드',
          kcal: 330,
          protein: 20,
          carbs: 18,
          fat: 19,
          prepMin: 10,
          tags: ['저탄수', '식물성단백'],
          items: ['부침용 두부 반 모(으깨서 볶음)', '아보카도 1/3개', '어린잎 채소 한 줌', '올리브유·후추 약간'],
          tip: '두부의 물기를 키친타월로 꼭 짜서 볶으면 포슬포슬하고 고소해요.'
        },
        {
          id: 'cb4',
          name: '닭가슴살 오트밀 죽',
          kcal: 350,
          protein: 29,
          carbs: 38,
          fat: 7,
          prepMin: 8,
          tags: ['따뜻한아침', '고단백'],
          items: ['오트밀 40g', '찢은 닭가슴살 100g', '달걀 1개', '참기름 1/2작은술·김가루'],
          tip: '전자레인지에 물 200ml와 오트밀을 2분 돌린 뒤 닭가슴살과 달걀을 섞어 1분 더 돌리세요.'
        },
        {
          id: 'cb5',
          name: '사과 땅콩버터 & 무가당 두유',
          kcal: 320,
          protein: 15,
          carbs: 36,
          fat: 14,
          prepMin: 5,
          tags: ['노쿠킹', '포만감'],
          items: ['사과 1/2개(슬라이스)', '100% 무가당 땅콩버터 1큰술', '무가당 두유 1팩(190ml)', '삶은 달걀 1개'],
          tip: '사과의 식이섬유와 땅콩버터의 건강한 지방이 오전 공복감을 잘 잡아줍니다.'
        },
        {
          id: 'cb6',
          name: '양배추 라페 달걀 오픈 샌드위치',
          kcal: 345,
          protein: 19,
          carbs: 35,
          fat: 14,
          prepMin: 10,
          tags: ['장건강', '아삭함'],
          items: ['통밀 식빵 1장', '반숙 달걀후라이 2개', '채썬 양배추(레몬즙·홀그레인 머스터드)', '오이 슬라이스'],
          tip: '양배추 라페를 일요일에 한 통 만들어두면 주중 아침이 훨씬 편해져요.'
        },
        {
          id: 'cb7',
          name: '연두부 간장비빔 & 삶은 달걀',
          kcal: 295,
          protein: 23,
          carbs: 20,
          fat: 13,
          prepMin: 5,
          tags: ['속편함', '한식'],
          items: ['연두부 1팩(150g)', '삶은 달걀 2개', '저염 간장 1작은술·참기름 약간', '구운 김 1봉·방울토마토'],
          tip: '아침 입맛이 없을 때도 부담 없이 부드럽게 넘어가고 단백질이 풍부합니다.'
        },
        {
          id: 'cb8',
          name: '고구마 & 그릭요거트 키위 플레이트',
          kcal: 335,
          protein: 17,
          carbs: 48,
          fat: 8,
          prepMin: 7,
          tags: ['클린탄수', '비타민'],
          items: ['찐 고구마 소 1개(100g)', '그릭요거트 100g', '그린 키위 1개', '호두 2알'],
          tip: '키위의 액티니딘 효소가 단백질 소화를 도와줍니다.'
        },
        {
          id: 'cb9',
          name: '바나나 시금치 프로틴 스무디',
          kcal: 325,
          protein: 26,
          carbs: 36,
          fat: 8,
          prepMin: 5,
          tags: ['바쁜아침', '고단백'],
          items: ['단백질 파우더 1스쿱', '바나나 1/2개', '아몬드 브리즈 200ml', '시금치 한 줌·아몬드 5알'],
          tip: '얼음 3~4조각과 함께 갈면 시원하고 포만감이 더 오래갑니다.'
        },
        {
          id: 'cb10',
          name: '현미 참치 주먹밥 & 맑은 미역국',
          kcal: 360,
          protein: 24,
          carbs: 44,
          fat: 9,
          prepMin: 12,
          tags: ['한식', '든든함'],
          items: ['현미밥 100g', '기름 뺀 참치 60g', '다진 깻잎·김가루', '건더기 위주 미역국 반 그릇'],
          tip: '참치 기름을 꼭 짜내고 와사비나 저염 간장으로 간을 맞추면 깔끔해요.'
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
          tags: ['정석다이어트', '고단백'],
          items: ['닭가슴살 150g', '브로콜리·파프리카·새송이버섯 구이', '고구마 반 개(60g)', '올리브유 1작은술'],
          tip: '에어프라이어 180도에서 12분만 구우면 설거지도 적고 촉촉합니다.'
        },
        {
          id: 'cd2',
          name: '연어 구이 & 아스파라거스 샐러드',
          kcal: 450,
          protein: 34,
          carbs: 16,
          fat: 26,
          prepMin: 15,
          tags: ['오메가3', '저탄수'],
          items: ['생연어 130g', '구운 아스파라거스 5대', '양상추·루꼴라 샐러드', '레몬즙·발사믹 드레싱'],
          tip: '연어 자체에 건강한 지방이 풍부해 별도의 기름 없이 팬에 구워도 좋아요.'
        },
        {
          id: 'cd3',
          name: '소고기 안심 야채 샤브샤브',
          kcal: 430,
          protein: 36,
          carbs: 28,
          fat: 16,
          prepMin: 20,
          tags: ['포만감최고', '따뜻한저녁'],
          items: ['소고기 안심/우둔살 120g', '배추·청경채·숙주·버섯 듬뿍', '다시마 육수', '간장 폰즈 소스 소량'],
          tip: '야채를 먼저 충분히 먹으면 칼로리 부담 없이 배부르게 저녁을 마칠 수 있어요.'
        },
        {
          id: 'cd4',
          name: '순두부 달걀탕 & 오이무침',
          kcal: 380,
          protein: 28,
          carbs: 26,
          fat: 17,
          prepMin: 15,
          tags: ['한식', '저녁가볍게'],
          items: ['순두부 1봉', '달걀 2개', '애호박·대파·표고버섯', '오이무침 + 현미밥 1/3공기'],
          tip: '국물은 건더기 위주로 드시고 고추기름 대신 다진 마늘로 감칠맛을 내세요.'
        },
        {
          id: 'cd5',
          name: '훈제오리 부추무침 & 쌈채소',
          kcal: 440,
          protein: 27,
          carbs: 20,
          fat: 27,
          prepMin: 12,
          tags: ['외식기분', '저탄수'],
          items: ['훈제오리 120g(기름 빼고 굽기)', '부추 양파 겉절이', '상추·깻잎 듬뿍', '쌈장 대신 겨자소스'],
          tip: '키친타월로 훈제오리의 겉기름을 닦아내면 칼로리를 100kcal 가까이 줄일 수 있어요.'
        },
        {
          id: 'cd6',
          name: '참치 깻잎 키토김밥',
          kcal: 420,
          protein: 32,
          carbs: 18,
          fat: 24,
          prepMin: 18,
          tags: ['저탄수', '맛보장'],
          items: ['달걀 3개 지단', '기름 뺀 참치 80g', '깻잎 6장·당근채·오이', '김 1.5장·저당 마요네즈 소량'],
          tip: '밥 대신 얇게 썬 달걀 지단을 듬뿍 넣으면 포만감과 단백질이 동시에 올라갑니다.'
        },
        {
          id: 'cd7',
          name: '새우 아보카도 현미 포케',
          kcal: 435,
          protein: 31,
          carbs: 42,
          fat: 15,
          prepMin: 15,
          tags: ['트렌디', '균형식단'],
          items: ['데친 칵테일 새우 120g', '현미밥 90g', '아보카도 1/3개·오이·양배추', '스리라차+간장 소스'],
          tip: '현미밥 대신 곤약밥을 섞으면 탄수화물을 더 가볍게 조절할 수 있어요.'
        },
        {
          id: 'cd8',
          name: '닭안심 양배추 굴소스 볶음',
          kcal: 395,
          protein: 38,
          carbs: 32,
          fat: 11,
          prepMin: 15,
          tags: ['원팬요리', '고단백'],
          items: ['닭안심 150g', '양배추 150g·양파·마늘', '저염 굴소스 1작은술', '현미밥 1/3공기'],
          tip: '양배추를 큼직하게 썰어 센 불에 짧게 볶아야 아삭한 식감이 살아납니다.'
        },
        {
          id: 'cd9',
          name: '구운 고등어 반토막 & 나물 한상',
          kcal: 445,
          protein: 33,
          carbs: 34,
          fat: 19,
          prepMin: 18,
          tags: ['한식', '오메가3'],
          items: ['고등어 구이 120g', '현미밥 1/2공기(100g)', '시금치나물·콩나물무침', '맑은 무국'],
          tip: '생선구이는 저녁에 먹어도 소화가 잘되고 불포화지방산이 풍부합니다.'
        },
        {
          id: 'cd10',
          name: '두부 유부초밥 & 미소장국',
          kcal: 405,
          protein: 26,
          carbs: 40,
          fat: 15,
          prepMin: 15,
          tags: ['식물성', '깔끔함'],
          items: ['물기 짠 으깬 두부 150g + 현미밥 50g', '조미 유부 6장(국물 꼭 짜기)', '잘게 썬 오이·파프리카', '미소된장국'],
          tip: '유부의 단촛물을 손으로 한 번 꼭 짜내면 당분과 나트륨을 줄일 수 있어요.'
        }
      ]
    },

    maintain: {
      breakfast: [
        {
          id: 'mb1',
          name: '현미밥 & 계란말이 한식 아침',
          kcal: 470,
          protein: 24,
          carbs: 58,
          fat: 15,
          prepMin: 15,
          tags: ['한식정석', '균형'],
          items: ['현미잡곡밥 2/3공기(140g)', '달걀 2개 야채 계란말이', '시금치나물', '맑은 된장국'],
          tip: '아침에 복합탄수화물과 단백질을 함께 먹으면 오전 집중력이 안정적으로 유지됩니다.'
        },
        {
          id: 'mb2',
          name: '아보카도 에그 통밀 토스트',
          kcal: 460,
          protein: 21,
          carbs: 46,
          fat: 21,
          prepMin: 10,
          tags: ['브런치', '건강지방'],
          items: ['통밀 식빵 2장', '으깬 아보카도 1/2개', '반숙 달걀후라이 2개', '방울토마토·아메리카노'],
          tip: '후추와 레몬즙 몇 방울을 뿌리면 카페 브런치 못지않은 맛이 납니다.'
        },
        {
          id: 'mb3',
          name: '오트밀 바나나 견과 포리지 & 달걀',
          kcal: 455,
          protein: 23,
          carbs: 60,
          fat: 13,
          prepMin: 8,
          tags: ['식이섬유', '따뜻함'],
          items: ['오트밀 55g + 우유/두유 200ml', '바나나 1개', '아몬드·호두 한 줌', '삶은 달걀 1개'],
          tip: '바나나를 반은 으깨서 끓이고 반은 토핑으로 올리면 설탕 없이도 달콤해요.'
        },
        {
          id: 'mb4',
          name: '닭가슴살 또띠아 랩 & 과일',
          kcal: 480,
          protein: 32,
          carbs: 52,
          fat: 15,
          prepMin: 10,
          tags: ['휴대간편', '고단백'],
          items: ['통밀 또띠아 1장', '닭가슴살 110g', '양상추·토마토·슬라이스 치즈 1장', '사과 1/2개'],
          tip: '랩으로 단단히 말아 반으로 자르면 출근길에도 간편하게 챙길 수 있어요.'
        },
        {
          id: 'mb5',
          name: '훈제연어 크림치즈 통밀 베이글',
          kcal: 490,
          protein: 27,
          carbs: 54,
          fat: 18,
          prepMin: 7,
          tags: ['고급브런치', '오메가3'],
          items: ['통밀 베이글 1개', '훈제연어 80g', '저지방 크림치즈 1큰술', '적양파 슬라이스·케이퍼'],
          tip: '베이글을 바삭하게 토스트한 뒤 연어를 올리면 식감이 훨씬 좋습니다.'
        },
        {
          id: 'mb6',
          name: '버섯 치즈 오믈렛 & 통밀빵',
          kcal: 465,
          protein: 26,
          carbs: 40,
          fat: 22,
          prepMin: 12,
          tags: ['고단백', '든든함'],
          items: ['달걀 3개', '양송이버섯·시금치·모짜렐라 소량', '통밀빵 1장', '오렌지 1/2개'],
          tip: '약불에서 뚜껑을 덮고 천천히 익히면 부드러운 호텔식 오믈렛이 완성됩니다.'
        },
        {
          id: 'mb7',
          name: '그릭요거트 그래놀라 볼 & 삶은 달걀',
          kcal: 450,
          protein: 26,
          carbs: 50,
          fat: 16,
          prepMin: 5,
          tags: ['초간편', '장건강'],
          items: ['그릭요거트 150g', '저당 그래놀라 40g', '제철 과일 한 줌', '삶은 달걀 2개'],
          tip: '그래놀라는 통귀리 함량이 높고 당류가 낮은 제품을 고르는 것이 포인트입니다.'
        },
        {
          id: 'mb8',
          name: '두부김치 & 잡곡밥 콩나물국',
          kcal: 475,
          protein: 24,
          carbs: 58,
          fat: 15,
          prepMin: 12,
          tags: ['한식', '속든든'],
          items: ['데친 두부 반 모', '볶음김치 소량', '잡곡밥 2/3공기', '맑은 콩나물국'],
          tip: '김치는 기름을 최소한으로 두르고 물 2큰술을 넣어 촉촉하게 볶으세요.'
        },
        {
          id: 'mb9',
          name: '누룽지 & 부드러운 계란찜',
          kcal: 440,
          protein: 22,
          carbs: 62,
          fat: 11,
          prepMin: 12,
          tags: ['속편한한식', '따뜻함'],
          items: ['현미 누룽지 60g(끓인 것)', '달걀 2개 전자레인지 계란찜', '멸치견과류볶음', '배추김치'],
          tip: '위장이 예민한 아침에 따뜻하고 편안하게 에너지를 채울 수 있습니다.'
        },
        {
          id: 'mb10',
          name: '참치마요 현미 주먹밥 & 달걀국',
          kcal: 485,
          protein: 28,
          carbs: 56,
          fat: 16,
          prepMin: 12,
          tags: ['한식', '간편'],
          items: ['현미밥 150g', '기름 뺀 참치 80g + 하프마요 1작은술', '구운 김', '파 달걀국 1그릇'],
          tip: '주먹밥에 다진 단무지 대신 오이피클이나 깻잎을 넣으면 더 상큼합니다.'
        }
      ],
      dinner: [
        {
          id: 'md1',
          name: '연어 아보카도 현미 포케 볼',
          kcal: 560,
          protein: 34,
          carbs: 56,
          fat: 22,
          prepMin: 15,
          tags: ['균형식', '오메가3'],
          items: ['생연어 130g', '현미밥 150g', '아보카도 1/3개·에다마메·해초', '참깨 간장 드레싱'],
          tip: '운동 후 저녁으로 먹으면 양질의 탄수화물과 단백질이 근육 회복을 돕습니다.'
        },
        {
          id: 'md2',
          name: '돼지안심 수육 & 부추겉절이',
          kcal: 540,
          protein: 42,
          carbs: 50,
          fat: 18,
          prepMin: 25,
          tags: ['저지방고단백', '한식'],
          items: ['삶은 돼지안심/뒷다리살 150g', '부추·양파 겉절이', '잡곡밥 2/3공기', '쌈채소·된장'],
          tip: '돼지안심은 닭가슴살 못지않게 지방이 적고 비타민 B1이 풍부해 피로 회복에 좋아요.'
        },
        {
          id: 'md3',
          name: '닭가슴살 간장조림 & 쌈채소 정식',
          kcal: 530,
          protein: 44,
          carbs: 58,
          fat: 12,
          prepMin: 18,
          tags: ['고단백', '집밥'],
          items: ['닭가슴살/닭안심 150g 간장마늘조림', '현미밥 2/3공기', '상추·깻잎·알배추', '맑은 미역국'],
          tip: '조림 소스에 알룰로스와 마늘을 넉넉히 넣으면 퍽퍽하지 않고 감칠맛이 납니다.'
        },
        {
          id: 'md4',
          name: '고등어구이 & 시금치 된장찌개',
          kcal: 575,
          protein: 36,
          carbs: 54,
          fat: 23,
          prepMin: 20,
          tags: ['집밥정석', '오메가3'],
          items: ['고등어구이 1토막(140g)', '두부·호박 넣은 된장찌개', '현미밥 2/3공기', '시금치나물'],
          tip: '된장찌개 국물은 적당히 남기고 두부와 채소 건더기를 듬뿍 드세요.'
        },
        {
          id: 'md5',
          name: '닭가슴살 통밀 토마토 파스타',
          kcal: 565,
          protein: 38,
          carbs: 68,
          fat: 15,
          prepMin: 18,
          tags: ['원팬', '별미'],
          items: ['통밀 파스타면 75g(건면)', '닭가슴살 130g', '홀토마토·양파·마늘·시금치', '올리브유 1큰술'],
          tip: '통밀면은 혈당 상승이 완만해 저녁 파스타로도 부담이 훨씬 적습니다.'
        },
        {
          id: 'md6',
          name: '소고기 버섯 전골 & 잡곡밥',
          kcal: 550,
          protein: 37,
          carbs: 52,
          fat: 21,
          prepMin: 20,
          tags: ['따뜻한국물', '풍성함'],
          items: ['소고기 불고기감(저지방) 130g', '표고·팽이·느타리버섯·청경채', '잡곡밥 2/3공기', '배추김치'],
          tip: '버섯의 식이섬유와 베타글루칸이 면역력과 포만감을 동시에 챙겨줍니다.'
        },
        {
          id: 'md7',
          name: '새우 브로콜리 현미 볶음밥 & 달걀국',
          kcal: 545,
          protein: 33,
          carbs: 64,
          fat: 16,
          prepMin: 15,
          tags: ['간편한끼', '균형'],
          items: ['현미밥 160g', '새우 120g·달걀 1개', '브로콜리·당근·파', '맑은 달걀국'],
          tip: '파기름을 소량만 내고 센 불에 빠르게 볶으면 기름지지 않고 고슬고슬합니다.'
        },
        {
          id: 'md8',
          name: '두부 스테이크 & 구운 채소·고구마',
          kcal: 520,
          protein: 28,
          carbs: 58,
          fat: 19,
          prepMin: 20,
          tags: ['채식지향', '깔끔'],
          items: ['두부 200g + 다진 채소 스테이크', '데리야끼 소스 소량', '찐 고구마 중 1개(130g)', '구운 브로콜리·방울토마토'],
          tip: '주 1~2회 식물성 단백질 위주의 저녁을 먹으면 속이 한결 가벼워집니다.'
        },
        {
          id: 'md9',
          name: '오징어 숙회 & 쌈채소·잡곡밥',
          kcal: 515,
          protein: 38,
          carbs: 58,
          fat: 12,
          prepMin: 15,
          tags: ['타우린', '저지방'],
          items: ['데친 오징어 1마리(160g)', '미나리·오이·초고추장 소량', '잡곡밥 2/3공기', '미역냉국 또는 장국'],
          tip: '오징어는 타우린이 풍부해 운동 후 피로 해소에 탁월한 저지방 고단백 식재료입니다.'
        },
        {
          id: 'md10',
          name: '소고기 미역국 & 두부부침 정식',
          kcal: 555,
          protein: 35,
          carbs: 56,
          fat: 20,
          prepMin: 20,
          tags: ['전통집밥', '든든함'],
          items: ['소고기 미역국(양지/사태 100g)', '들기름 두부부침 3조각', '현미밥 2/3공기', '김치·나물'],
          tip: '미역국을 넉넉히 끓여두면 다음 날 아침이나 저녁 식단 준비 시간이 크게 줄어듭니다.'
        }
      ]
    },

    bulk: {
      breakfast: [
        {
          id: 'bb1',
          name: '소고기 미역국 & 달걀후라이 2개 정식',
          kcal: 640,
          protein: 36,
          carbs: 78,
          fat: 20,
          prepMin: 15,
          tags: ['든든한식', '고단백'],
          items: ['현미잡곡밥 1공기(210g)', '소고기 듬뿍 미역국', '달걀후라이 2개', '구운 김·김치'],
          tip: '증량기에는 아침 식사를 거르지 않고 탄수화물과 단백질을 넉넉히 채우는 것이 핵심입니다.'
        },
        {
          id: 'bb2',
          name: '땅콩버터 바나나 토스트 & 프로틴 우유',
          kcal: 660,
          protein: 37,
          carbs: 76,
          fat: 23,
          prepMin: 7,
          tags: ['초간편벌크', '고에너지'],
          items: ['통밀 식빵 2장', '땅콩버터 1.5큰술 + 바나나 1개', '우유 250ml + 단백질 파우더 1스쿱'],
          tip: '아침에 밥 먹기 힘들 때 칼로리와 단백질을 가장 쉽고 맛있게 챙길 수 있는 조합입니다.'
        },
        {
          id: 'bb3',
          name: '닭가슴살 김치볶음밥 & 반숙 달걀',
          kcal: 650,
          protein: 42,
          carbs: 80,
          fat: 17,
          prepMin: 12,
          tags: ['고단백', '에너지충전'],
          items: ['현미밥 210g', '닭가슴살 130g', '잘게 썬 김치·양파', '달걀후라이 2개 + 두유 1팩'],
          tip: '볶음밥에 닭가슴살을 잘게 썰어 넣으면 퍽퍽함 없이 단백질을 40g 이상 섭취할 수 있어요.'
        },
        {
          id: 'bb4',
          name: '프로틴 오트밀 바나나 견과 볼',
          kcal: 630,
          protein: 38,
          carbs: 78,
          fat: 18,
          prepMin: 8,
          tags: ['운동인추천', '클린벌크'],
          items: ['오트밀 75g + 우유 250ml', '단백질 파우더 1스쿱', '바나나 1개', '아몬드·호두 20g + 꿀 1작은술'],
          tip: '오트밀을 식힌 뒤 프로틴 파우더를 섞으면 뭉치지 않고 크리미합니다.'
        },
        {
          id: 'bb5',
          name: '연어 아보카도 덮밥 & 미소장국',
          kcal: 670,
          protein: 35,
          carbs: 76,
          fat: 25,
          prepMin: 12,
          tags: ['고급단백', '건강지방'],
          items: ['현미밥 210g', '생연어 130g', '아보카도 1/2개·달걀 노른자', '간장 와사비·미소된장국'],
          tip: '양질의 지방과 탄수화물 조합으로 깔끔한 근육 증량에 이상적입니다.'
        },
        {
          id: 'bb6',
          name: '통밀 프로틴 팬케이크 & 그릭요거트',
          kcal: 620,
          protein: 34,
          carbs: 82,
          fat: 17,
          prepMin: 15,
          tags: ['주말추천', '맛보장'],
          items: ['귀리가루 70g + 달걀 2개 + 바나나 1개 반죽', '그릭요거트 100g', '블루베리·꿀 1큰술'],
          tip: '믹서기에 재료를 한 번에 갈아 팬에 구우면 10분 만에 건강 팬케이크가 완성됩니다.'
        },
        {
          id: 'bb7',
          name: '참치 계란 덮밥 & 우유',
          kcal: 655,
          protein: 40,
          carbs: 78,
          fat: 19,
          prepMin: 10,
          tags: ['초간편', '자취추천'],
          items: ['현미밥 210g', '참치 1캔(100g)', '스크램블 달걀 2개', '데리야끼 소스 약간 + 우유 200ml'],
          tip: '김가루와 다진 파를 듬뿍 얹으면 느끼하지 않고 계속 들어가는 맛이에요.'
        },
        {
          id: 'bb8',
          name: '돼지안심 장조림 덮밥 & 달걀 2개',
          kcal: 645,
          protein: 41,
          carbs: 79,
          fat: 17,
          prepMin: 8,
          tags: ['한식', '미리준비'],
          items: ['잡곡밥 210g', '돼지안심 장조림 120g', '달걀후라이 2개', '버터 소량·오이무침'],
          tip: '주말에 안심 장조림을 한 통 만들어두면 평일 아침 단백질 걱정이 사라집니다.'
        },
        {
          id: 'bb9',
          name: '소고기 야채죽(대) & 삶은 달걀 2개',
          kcal: 610,
          protein: 34,
          carbs: 82,
          fat: 15,
          prepMin: 15,
          tags: ['소화편함', '든든'],
          items: ['소고기 다짐육 100g 넣은 야채죽 1.5그릇', '삶은 달걀 2개', '참기름·김가루', '무가당 두유 1팩'],
          tip: '소화력이 약해 증량이 힘든 분께 특히 추천하는 흡수율 좋은 아침입니다.'
        },
        {
          id: 'bb10',
          name: '치킨 치즈 베이글 샌드위치 & 바나나',
          kcal: 665,
          protein: 39,
          carbs: 80,
          fat: 20,
          prepMin: 10,
          tags: ['브런치', '고단백'],
          items: ['통밀 베이글 1개', '닭가슴살 120g + 체다치즈 1장', '달걀후라이 1개·양상추', '바나나 1개'],
          tip: '아침 운동 전후 어느 때나 에너지 보충용으로 훌륭합니다.'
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
          tags: ['근성장최고', '고단백'],
          items: ['소고기 부채살/등심 180g', '현미밥 1공기(210g)', '구운 마늘·아스파라거스·양파', '쌈채소'],
          tip: '소고기의 크레아틴과 아연이 고강도 근력 운동 후 회복을 빠르게 돕습니다.'
        },
        {
          id: 'bd2',
          name: '닭다리살 데리야끼 덮밥 & 계란 노른자',
          kcal: 730,
          protein: 45,
          carbs: 86,
          fat: 21,
          prepMin: 18,
          tags: ['맛보장', '벌크업'],
          items: ['껍질 벗긴 닭다리살 180g', '현미밥 220g', '양파·파채 볶음', '달걀 1개·미소장국'],
          tip: '닭가슴살이 물릴 때 닭다리살(껍질 제거)을 활용하면 맛있게 단백질을 채울 수 있어요.'
        },
        {
          id: 'bd3',
          name: '연어 스테이크 & 고구마·시금치 볶음',
          kcal: 720,
          protein: 42,
          carbs: 76,
          fat: 28,
          prepMin: 20,
          tags: ['클린벌크', '오메가3'],
          items: ['생연어 180g', '구운 고구마 대 1개(220g)', '마늘 시금치 볶음', '그릭요거트 100g'],
          tip: '연어의 오메가3 지방산은 근력 운동 후 염증 완화에 도움을 줍니다.'
        },
        {
          id: 'bd4',
          name: '앞다리살 제육볶음 & 잡곡밥 한상',
          kcal: 760,
          protein: 44,
          carbs: 86,
          fat: 25,
          prepMin: 20,
          tags: ['한식최강', '든든'],
          items: ['돼지 앞다리살 제육 180g', '잡곡밥 1공기(220g)', '상추·깻잎 듬뿍', '두부 된장국'],
          tip: '삼겹살 대신 앞다리살을 사용하면 불필요한 포화지방은 줄이고 단백질은 늘릴 수 있어요.'
        },
        {
          id: 'bd5',
          name: '소고기 통밀 파스타 & 닭가슴살 샐러드',
          kcal: 750,
          protein: 49,
          carbs: 88,
          fat: 22,
          prepMin: 20,
          tags: ['고탄고단', '운동후저녁'],
          items: ['통밀 파스타면 100g(건면)', '다진 소고기 130g 토마토 라구 소스', '닭가슴살 80g 그린 샐러드'],
          tip: '근력 운동 직후 풍부한 탄수화물과 단백질이 근육 글리코겐을 빠르게 채워줍니다.'
        },
        {
          id: 'bd6',
          name: '고등어구이 & 소고기 뭇국·두부조림',
          kcal: 735,
          protein: 46,
          carbs: 78,
          fat: 26,
          prepMin: 22,
          tags: ['전통집밥', '영양만점'],
          items: ['고등어구이 1토막(150g)', '소고기 뭇국 1그릇', '두부조림 3조각', '현미밥 1공기(210g)'],
          tip: '생선과 소고기, 두부가 어우러져 다양한 아미노산을 골고루 섭취할 수 있습니다.'
        },
        {
          id: 'bd7',
          name: '닭가슴살 카레라이스 & 삶은 달걀 2개',
          kcal: 745,
          protein: 47,
          carbs: 92,
          fat: 19,
          prepMin: 20,
          tags: ['미리만들기', '고탄수'],
          items: ['현미밥 220g', '닭가슴살 160g·감자·당근·양파 카레', '삶은 달걀 2개', '김치'],
          tip: '카레의 강황(커큐민)은 운동 후 회복을 돕고 입맛을 돋워 증량에 좋습니다.'
        },
        {
          id: 'bd8',
          name: '돼지 목살 김치찌개 & 계란말이 정식',
          kcal: 755,
          protein: 43,
          carbs: 82,
          fat: 27,
          prepMin: 22,
          tags: ['집밥', '포만감'],
          items: ['돼지 목살(기름 손질) 150g + 두부 반 모 김치찌개', '달걀 2개 계란말이', '잡곡밥 1공기(220g)'],
          tip: '찌개에 두부를 넉넉히 넣으면 나트륨 부담은 줄이고 단백질 함량을 높일 수 있어요.'
        },
        {
          id: 'bd9',
          name: '삼치구이 & 현미밥·나물 정식',
          kcal: 710,
          protein: 44,
          carbs: 80,
          fat: 22,
          prepMin: 20,
          tags: ['담백함', '고단백'],
          items: ['삼치구이 180g', '현미밥 1공기(220g)', '계란찜 1그릇', '시금치·콩나물무침'],
          tip: '삼치는 단백질 함량이 높고 맛이 담백해 저녁에도 부담 없이 많이 먹을 수 있습니다.'
        },
        {
          id: 'bd10',
          name: '소고기 버섯 볶음밥 & 그릭요거트',
          kcal: 725,
          protein: 44,
          carbs: 84,
          fat: 22,
          prepMin: 18,
          tags: ['원팬', '든든'],
          items: ['현미밥 210g + 소고기 우둔살 150g + 표고버섯·달걀 1개 볶음밥', '그릭요거트 120g + 꿀'],
          tip: '식후 그릭요거트는 카제인 단백질이 풍부해 수면 중 근육 회복에 도움이 됩니다.'
        }
      ]
    }
  },

  // 홈트레이닝 요일별 루틴 템플릿 (기구 없이 집에서 수행 가능)
  // 각 목표/프로필별로 7일 기본 루틴 + 대체 변형 운동 제공
  workouts: {
    cut: [
      {
        dayIndex: 0,
        title: '전신 유산소 & 대사 부스트',
        category: '전신/유산소',
        durationMin: 30,
        estKcal: 260,
        intensity: '중상',
        exercises: [
          { name: '팔 벌려 높이 뛰기 (점핑잭)', target: '전신 유산소', prescription: '45초 × 3세트', restSec: 20, timerSec: 45, tip: '착지할 때 무릎을 부드럽게 굽혀 층간소음을 줄이세요.' },
          { name: '맨몸 스쿼트', target: '허벅지·둔근', prescription: '15회 × 3세트', restSec: 40, tip: '엉덩이를 뒤로 빼며 무릎이 발끝 방향을 향하게 앉습니다.' },
          { name: '마운틴 클라이머', target: '코어·심폐', prescription: '30초 × 3세트', restSec: 30, timerSec: 30, tip: '엉덩이가 너무 들리지 않게 플랭크 자세를 유지하며 무릎을 당기세요.' },
          { name: '인치웜 (손 짚고 엎드렸다 일어서기)', target: '전신·햄스트링', prescription: '10회 × 3세트', restSec: 40, tip: '배에 힘을 주고 허리가 꺾이지 않게 천천히 걸어 나갑니다.' },
          { name: '전신 쿨다운 스트레칭', target: '회복', prescription: '5분', restSec: 0, timerSec: 60, tip: '깊게 호흡하며 허벅지와 종아리 긴장을 풀어주세요.' }
        ]
      },
      {
        dayIndex: 1,
        title: '하체 집중 & 힙업 루틴',
        category: '하체 근력',
        durationMin: 30,
        estKcal: 230,
        intensity: '중',
        exercises: [
          { name: '와이드 스쿼트 (스모 스쿼트)', target: '허벅지 안쪽·둔근', prescription: '15회 × 4세트', restSec: 45, tip: '발끝을 45도 바깥으로 벌리고 올라올 때 엉덩이에 힘을 꽉 주세요.' },
          { name: '리버스 런지 (교대)', target: '대퇴사두·둔근', prescription: '좌우 각 10회 × 3세트', restSec: 45, tip: '앞쪽 무릎이 발끝보다 너무 앞으로 나가지 않게 뒤로 크게 내딛으세요.' },
          { name: '글루트 브릿지', target: '둔근·햄스트링', prescription: '15회 × 3세트', restSec: 35, tip: '허리가 아닌 엉덩이 힘으로 골반을 들어 올려 1초 정지합니다.' },
          { name: '카프 레이즈 (까치발 들기)', target: '종아리·혈액순환', prescription: '20회 × 3세트', restSec: 30, tip: '벽을 가볍게 짚고 최고점에서 1초 버틴 뒤 천천히 내려오세요.' }
        ]
      },
      {
        dayIndex: 2,
        title: '코어 탄력 & 액티브 리커버리',
        category: '코어/회복',
        durationMin: 25,
        estKcal: 140,
        intensity: '중하',
        exercises: [
          { name: '데드버그', target: '속코어', prescription: '좌우 각 10회 × 3세트', restSec: 30, tip: '허리가 바닥에서 뜨지 않도록 배꼽을 바닥 쪽으로 꾹 눌러주세요.' },
          { name: '포암 플랭크', target: '코어 전체', prescription: '45초 × 3세트', restSec: 30, timerSec: 45, tip: '머리부터 발뒤꿈치까지 일직선을 만들고 엉덩이에 힘을 주세요.' },
          { name: '버드독', target: '척추기립근·코어', prescription: '좌우 각 10회 × 3세트', restSec: 30, tip: '팔다리를 높이 들기보다 길게 뻗는다는 느낌으로 균형을 잡으세요.' },
          { name: '고양이-소 자세 & 아기 자세', target: '척추·골반 이완', prescription: '60초 × 2세트', restSec: 15, timerSec: 60, tip: '호흡에 맞춰 등을 천천히 말았다 펴며 피로를 풀어줍니다.' }
        ]
      },
      {
        dayIndex: 3,
        title: '상체 탄력 & 바른 자세',
        category: '상체 근력',
        durationMin: 30,
        estKcal: 210,
        intensity: '중',
        exercises: [
          { name: '무릎 대고 푸쉬업 (또는 기본 푸쉬업)', target: '가슴·어깨·팔', prescription: '12회 × 3세트', restSec: 45, tip: '팔꿈치가 옆으로 너무 벌어지지 않게 몸통과 45도 각도를 유지하세요.' },
          { name: '슈퍼맨 로우 (엎드려 등 당기기)', target: '등·어깨 후면', prescription: '12회 × 3세트', restSec: 40, tip: '날개뼈를 등 중앙으로 모은다는 느낌으로 팔꿈치를 당겨 2초 유지하세요.' },
          { name: '의자 트라이셉스 딥스', target: '팔뚝 뒤쪽(삼두)', prescription: '12회 × 3세트', restSec: 45, tip: '튼튼한 의자나 침대 끝을 짚고 어깨가 으쓱하지 않게 내려갔다 올라옵니다.' },
          { name: '숄더 탭 플랭크', target: '어깨·코어', prescription: '좌우 각 10회 × 3세트', restSec: 40, tip: '골반이 좌우로 흔들리지 않도록 발을 어깨너비보다 넓게 벌리세요.' }
        ]
      },
      {
        dayIndex: 4,
        title: '지방 연소 타바타 인터벌',
        category: '유산소/HIIT',
        durationMin: 25,
        estKcal: 270,
        intensity: '상',
        exercises: [
          { name: '스텝 버피 (무점프 버피)', target: '전신 심폐', prescription: '30초 × 4세트', restSec: 30, timerSec: 30, tip: '점프 대신 한 발씩 빠르게 뒤로 뻗었다 당겨오면 층간소음 없이 강도가 높아요.' },
          { name: '하이 니즈 마칭 (빠르게 무릎 들기)', target: '유산소·하복부', prescription: '40초 × 4세트', restSec: 20, timerSec: 40, tip: '팔을 힘차게 흔들며 무릎을 골반 높이까지 빠르게 올리세요.' },
          { name: '스쿼트 투 니업 (스쿼트 후 무릎 당기기)', target: '하체·복부', prescription: '14회 × 3세트', restSec: 40, tip: '스쿼트 후 일어나며 반대쪽 팔꿈치와 무릎을 가볍게 터치합니다.' },
          { name: '바이시클 크런치', target: '복직근·옆구리', prescription: '30초 × 3세트', restSec: 30, timerSec: 30, tip: '목을 손으로 당기지 말고 상체를 비틀며 복부 자극에 집중하세요.' }
        ]
      },
      {
        dayIndex: 5,
        title: '전신 순환 근력 서킷',
        category: '전신 서킷',
        durationMin: 35,
        estKcal: 260,
        intensity: '중상',
        exercises: [
          { name: '스플릿 스쿼트', target: '하체 전체', prescription: '좌우 각 12회 × 3세트', restSec: 45, tip: '상체를 곧게 세우고 수직으로 앉았다 일어나세요.' },
          { name: '인클라인 푸쉬업 (테이블/소파 짚고)', target: '가슴·팔', prescription: '14회 × 3세트', restSec: 40, tip: '가슴이 지지대에 가까워질 때까지 천천히 내려갔다가 밀어냅니다.' },
          { name: '사이드 플랭크', target: '옆구리·코어', prescription: '좌우 각 30초 × 2세트', restSec: 30, timerSec: 30, tip: '옆구리가 처지지 않도록 골반을 천장 쪽으로 끌어올리세요.' },
          { name: '싱글레그 글루트 브릿지', target: '둔근 집중', prescription: '좌우 각 10회 × 3세트', restSec: 35, tip: '한쪽 다리를 뻗어 엉덩이 자극을 두 배로 높입니다.' }
        ]
      },
      {
        dayIndex: 6,
        title: '전신 스트레칭 & 휴식',
        category: '휴식/스트레칭',
        durationMin: 20,
        estKcal: 85,
        intensity: '낮음',
        exercises: [
          { name: '목·어깨·흉추 열기 스트레칭', target: '상체 긴장 완화', prescription: '60초 × 2세트', restSec: 10, timerSec: 60, tip: '스마트폰·PC로 굽은 어깨를 활짝 펴주며 깊게 숨을 내쉬세요.' },
          { name: '비둘기 자세 (골반·둔근 이완)', target: '고관절·둔근', prescription: '좌우 각 45초 × 2세트', restSec: 15, timerSec: 45, tip: '통증이 없는 범위에서 상체를 천천히 숙여 엉덩이 근육을 늘립니다.' },
          { name: '햄스트링 & 종아리 스트레칭', target: '하체 뒷면', prescription: '좌우 각 45초 × 2세트', restSec: 15, timerSec: 45, tip: '반동을 주지 말고 천천히 호흡하며 뻐근한 지점에서 유지하세요.' },
          { name: '가벼운 산책 또는 폼롤러 마사지', target: '피로 회복', prescription: '15분 (선택)', restSec: 0, tip: '충분한 수면과 수분 섭취도 체중 감량의 중요한 일부입니다.' }
        ]
      }
    ],

    cut_low_impact: [
      {
        dayIndex: 0,
        title: '관절 보호 전신 순환 유산소',
        category: '저충격 유산소',
        durationMin: 25,
        estKcal: 210,
        intensity: '중',
        exercises: [
          { name: '스텝 터치 + 암 레이즈 (점프 없는 점핑잭)', target: '전신 유산소', prescription: '45초 × 4세트', restSec: 20, timerSec: 45, tip: '발을 좌우로 번갈아 내디디며 팔을 크게 들어 올려 무릎 부담 없이 심박수를 올립니다.' },
          { name: '체어 스쿼트 (의자 터치 스쿼트)', target: '허벅지·둔근', prescription: '12회 × 3세트', restSec: 45, tip: '뒤에 의자를 두고 엉덩이가 살짝 닿을 때까지만 앉으면 무릎에 안전해요.' },
          { name: '스탠딩 니업 (서서 무릎 당기기)', target: '코어·심폐', prescription: '40초 × 3세트', restSec: 25, timerSec: 40, tip: '배에 힘을 주며 무릎을 가슴 쪽으로 끌어올리고 팔을 당겨옵니다.' },
          { name: '월 푸쉬업 (벽 짚고 푸쉬업)', target: '가슴·팔·어깨', prescription: '15회 × 3세트', restSec: 40, tip: '벽에서 한 걸음 떨어져 몸을 일직선으로 유지하며 천천히 밀어내세요.' }
        ]
      },
      {
        dayIndex: 1,
        title: '무릎 편한 하체·둔근 강화',
        category: '하체 근력',
        durationMin: 25,
        estKcal: 180,
        intensity: '중',
        exercises: [
          { name: '글루트 브릿지', target: '둔근·허리 지지', prescription: '15회 × 4세트', restSec: 40, tip: '누워서 하는 최고의 하체 운동! 무릎 통증 없이 엉덩이 근육을 깨웁니다.' },
          { name: '클램쉘 (옆으로 누워 무릎 열기)', target: '중둔근·골반 안정', prescription: '좌우 각 15회 × 3세트', restSec: 30, tip: '발뒤꿈치를 붙인 채 위쪽 무릎만 열어 엉덩이 옆쪽에 집중하세요.' },
          { name: '월 싯 (벽에 기대어 버티기)', target: '허벅지 앞쪽', prescription: '30초 × 3세트', restSec: 45, timerSec: 30, tip: '무릎이 아프지 않은 각도(100~110도)로만 내려가 버텨도 효과가 충분합니다.' },
          { name: '스탠딩 카프 레이즈', target: '종아리 순환', prescription: '20회 × 3세트', restSec: 30, tip: '벽이나 의자 등받이를 잡고 천천히 뒤꿈치를 들어 올리세요.' }
        ]
      },
      {
        dayIndex: 2,
        title: '코어 안정 & 전신 스트레칭',
        category: '코어/회복',
        durationMin: 25,
        estKcal: 130,
        intensity: '중하',
        exercises: [
          { name: '데드버그 (무릎 굽힌 변형)', target: '속코어', prescription: '좌우 각 10회 × 3세트', restSec: 30, tip: '허리가 들뜨지 않게 복부를 바닥으로 지그시 누르며 발끝을 가볍게 터치하세요.' },
          { name: '인클라인 플랭크 (소파·의자 짚고)', target: '코어·상체 지지', prescription: '35초 × 3세트', restSec: 35, timerSec: 35, tip: '바닥 플랭크보다 손목과 허리 부담이 적어 바른 자세를 잡기 좋습니다.' },
          { name: '버드독', target: '척추·둔근', prescription: '좌우 각 8회 × 3세트', restSec: 30, tip: '흔들리지 않게 천천히 한 팔, 한 다리씩 뻗어 균형을 잡으세요.' },
          { name: '고양이-소 자세 스트레칭', target: '척추 유연성', prescription: '60초 × 2세트', restSec: 15, timerSec: 60, tip: '호흡을 길게 내쉬며 등과 허리의 뻣뻣함을 풀어줍니다.' }
        ]
      },
      {
        dayIndex: 3,
        title: '상체 근력 & 굽은 등 펴기',
        category: '상체 근력',
        durationMin: 25,
        estKcal: 175,
        intensity: '중',
        exercises: [
          { name: '인클라인 푸쉬업 (테이블/벽 짚고)', target: '가슴·팔', prescription: '12회 × 3세트', restSec: 45, tip: '어깨가 올라가지 않게 가슴을 열고 천천히 내려가세요.' },
          { name: '스탠딩 W-Y 레이즈 (등 조이기)', target: '등·어깨 후면', prescription: '15회 × 3세트', restSec: 30, tip: '팔을 W자로 당길 때 등 뒤 날개뼈가 꽉 모이는 느낌에 집중하세요.' },
          { name: '물병(500ml) 오버헤드 프레스', target: '어깨·팔', prescription: '15회 × 3세트', restSec: 40, tip: '생수병 두 개를 들고 허리가 꺾이지 않게 머리 위로 밀어 올립니다.' },
          { name: '암 서클 (팔 크게 돌리기)', target: '어깨 지구력', prescription: '앞뒤 각 30초 × 2세트', restSec: 25, timerSec: 30, tip: '어깨 높이를 유지하며 팔을 팽팽하게 펴서 돌려주세요.' }
        ]
      },
      {
        dayIndex: 4,
        title: '층간소음 Zero 저충격 유산소',
        category: '저충격 유산소',
        durationMin: 30,
        estKcal: 230,
        intensity: '중',
        exercises: [
          { name: '제자리 파워 워킹', target: '심폐 지구력', prescription: '60초 × 4세트', restSec: 20, timerSec: 60, tip: '팔꿈치를 90도로 굽혀 앞뒤로 힘차게 흔들며 빠르게 걸어주세요.' },
          { name: '사이드 스텝 스쿼트 (얕은 스쿼트)', target: '하체·유산소', prescription: '40초 × 3세트', restSec: 30, timerSec: 40, tip: '한 발씩 옆으로 이동하며 가볍게 엉덩이를 뒤로 뺐다가 올라옵니다.' },
          { name: '스탠딩 사이드 크런치', target: '옆구리·유산소', prescription: '좌우 각 15회 × 3세트', restSec: 25, tip: '옆구리를 접는다는 느낌으로 팔꿈치와 무릎을 옆으로 당겨주세요.' },
          { name: '복싱 펀치 (제자리 잽·크로스)', target: '상체 유산소', prescription: '45초 × 3세트', restSec: 25, timerSec: 45, tip: '몸통을 살짝 비틀며 빠르고 경쾌하게 펀치를 뻗어 땀을 냅니다.' }
        ]
      },
      {
        dayIndex: 5,
        title: '전신 기초 근력 다지기',
        category: '전신 근력',
        durationMin: 25,
        estKcal: 190,
        intensity: '중',
        exercises: [
          { name: '체어 스쿼트', target: '하체 전체', prescription: '15회 × 3세트', restSec: 45, tip: '발뒤꿈치로 바닥을 밀며 일어서세요.' },
          { name: '글루트 브릿지 홀드', target: '둔근·코어', prescription: '30초 × 3세트', restSec: 30, timerSec: 30, tip: '엉덩이를 올린 상태에서 호흡을 멈추지 말고 30초 버팁니다.' },
          { name: '월 푸쉬업', target: '가슴·팔', prescription: '15회 × 3세트', restSec: 40, tip: '익숙해지면 벽에서 발을 반 걸음 더 뒤로 빼 난이도를 올리세요.' },
          { name: '엎드려 등 들기 (하프 슈퍼맨)', target: '허리·등', prescription: '12회 × 3세트', restSec: 35, tip: '목을 과하게 젖히지 말고 바닥을 본 채 가슴만 살짝 띄웁니다.' }
        ]
      },
      {
        dayIndex: 6,
        title: '관절 이완 스트레칭 & 가벼운 산책',
        category: '휴식/스트레칭',
        durationMin: 20,
        estKcal: 85,
        intensity: '낮음',
        exercises: [
          { name: '누워서 무릎 가슴으로 당기기', target: '허리·둔근 이완', prescription: '45초 × 2세트', restSec: 15, timerSec: 45, tip: '허리 긴장을 풀고 좌우로 살살 흔들어 마사지해 주세요.' },
          { name: '종아리·발목 돌리기 및 벽 스트레칭', target: '하체 순환', prescription: '좌우 각 40초 × 2세트', restSec: 10, timerSec: 40, tip: '일주일간 수고한 발목과 종아리의 피로를 꼼꼼히 풀어줍니다.' },
          { name: '가슴·어깨 벽 스트레칭', target: '상체 이완', prescription: '좌우 각 40초 × 2세트', restSec: 10, timerSec: 40, tip: '벽에 팔을 대고 몸을 반대쪽으로 돌려 뭉친 가슴 근육을 늘리세요.' }
        ]
      }
    ],

    maintain: [
      {
        dayIndex: 0,
        title: '전신 밸런스 근력 스타트',
        category: '전신 근력',
        durationMin: 30,
        estKcal: 230,
        intensity: '중',
        exercises: [
          { name: '맨몸 스쿼트', target: '하체 전체', prescription: '15회 × 4세트', restSec: 45, tip: '내려갈 때 2초, 올라올 때 1초 리듬으로 자극을 느껴보세요.' },
          { name: '푸쉬업 (또는 무릎 푸쉬업)', target: '가슴·어깨·삼두', prescription: '12회 × 3세트', restSec: 45, tip: '몸통이 처지지 않도록 코어에 힘을 유지합니다.' },
          { name: '글루트 브릿지', target: '둔근·코어', prescription: '15회 × 3세트', restSec: 35, tip: '최고점에서 엉덩이를 1초 꽉 조여주세요.' },
          { name: '포암 플랭크', target: '코어', prescription: '45초 × 3세트', restSec: 30, timerSec: 45, tip: '호흡을 참지 말고 코로 마시고 입으로 길게 내쉽니다.' }
        ]
      },
      {
        dayIndex: 1,
        title: '심폐 활력 & 유산소 컨디셔닝',
        category: '유산소',
        durationMin: 25,
        estKcal: 240,
        intensity: '중상',
        exercises: [
          { name: '점핑잭 (또는 스텝잭)', target: '전신 워밍업', prescription: '45초 × 3세트', restSec: 20, timerSec: 45, tip: '리듬감 있게 팔을 머리 위까지 크게 뻗어주세요.' },
          { name: '마운틴 클라이머', target: '코어·심폐', prescription: '30초 × 4세트', restSec: 30, timerSec: 30, tip: '손목 위에 어깨가 오도록 자세를 잡으세요.' },
          { name: '스케이터 스텝 (좌우 스케이트 뛰기)', target: '하체·민첩성', prescription: '40초 × 3세트', restSec: 25, timerSec: 40, tip: '착지 시 엉덩이로 충격을 흡수하며 균형을 잡습니다.' },
          { name: '바이시클 크런치', target: '복부·옆구리', prescription: '35초 × 3세트', restSec: 25, timerSec: 35, tip: '빠르게 하기보다 복부가 비틀리는 느낌에 집중하세요.' }
        ]
      },
      {
        dayIndex: 2,
        title: '코어 & 자세 교정 모빌리티',
        category: '코어/회복',
        durationMin: 25,
        estKcal: 135,
        intensity: '중하',
        exercises: [
          { name: '데드버그', target: '속코어', prescription: '좌우 각 10회 × 3세트', restSec: 30, tip: '허리가 뜨지 않도록 복압을 유지하는 것이 핵심입니다.' },
          { name: '버드독', target: '척추·균형', prescription: '좌우 각 10회 × 3세트', restSec: 30, tip: '팔다리를 뻗은 채 2초 정지하면 코어 자극이 훨씬 좋아집니다.' },
          { name: '흉추 회전 스트레칭 (오픈 북)', target: '등·어깨 유연성', prescription: '좌우 각 10회 × 2세트', restSec: 15, tip: '옆으로 누워 무릎을 고정한 채 위쪽 팔을 활짝 열어주세요.' },
          { name: '고양이-소 자세', target: '척추 이완', prescription: '60초 × 2세트', restSec: 15, timerSec: 60, tip: '하루 종일 굳어있던 척추 마디마디를 부드럽게 움직여줍니다.' }
        ]
      },
      {
        dayIndex: 3,
        title: '하체 탄력 & 코어 강화',
        category: '하체 근력',
        durationMin: 30,
        estKcal: 235,
        intensity: '중',
        exercises: [
          { name: '리버스 런지', target: '허벅지·둔근', prescription: '좌우 각 12회 × 3세트', restSec: 45, tip: '일어날 때 앞발 뒤꿈치로 바닥을 밀어 올리세요.' },
          { name: '와이드 스쿼트', target: '내전근·둔근', prescription: '15회 × 3세트', restSec: 45, tip: '상체가 앞으로 숙여지지 않도록 가슴을 펴주세요.' },
          { name: '싱글레그 글루트 브릿지', target: '둔근 집중', prescription: '좌우 각 10회 × 3세트', restSec: 35, tip: '골반이 한쪽으로 기울지 않도록 수평을 유지합니다.' },
          { name: '레그 레이즈', target: '하복부', prescription: '12회 × 3세트', restSec: 35, tip: '다리를 내릴 때 허리가 뜬다면 무릎을 살짝 굽혀 진행하세요.' }
        ]
      },
      {
        dayIndex: 4,
        title: '상체 라인 & 등 탄력 루틴',
        category: '상체 근력',
        durationMin: 30,
        estKcal: 205,
        intensity: '중',
        exercises: [
          { name: '푸쉬업 변형 (와이드 또는 인클라인)', target: '가슴·어깨', prescription: '12회 × 4세트', restSec: 45, tip: '손 위치를 어깨보다 약간 넓게 두어 가슴 자극을 느껴보세요.' },
          { name: '슈퍼맨 로우', target: '등 전체', prescription: '14회 × 3세트', restSec: 35, tip: '팔꿈치를 옆구리 쪽으로 강하게 당겨 등을 조여줍니다.' },
          { name: '의자 트라이셉스 딥스', target: '팔 뒤쪽(삼두)', prescription: '12회 × 3세트', restSec: 40, tip: '엉덩이가 의자에서 너무 멀어지지 않게 수직으로 오르내립니다.' },
          { name: '파이크 푸쉬업 (엉덩이 높여 어깨 밀기)', target: '어깨 전면', prescription: '10회 × 3세트', restSec: 45, tip: '몸을 역V자로 만들고 정수리가 바닥을 향하도록 천천히 내려가세요.' }
        ]
      },
      {
        dayIndex: 5,
        title: '주말 활력 전신 서킷',
        category: '전신 서킷',
        durationMin: 30,
        estKcal: 265,
        intensity: '중상',
        exercises: [
          { name: '스쿼트 투 카프 레이즈', target: '하체·종아리', prescription: '15회 × 3세트', restSec: 40, tip: '스쿼트에서 일어나며 자연스럽게 까치발까지 연결합니다.' },
          { name: '인치웜 + 숄더 탭', target: '전신·코어', prescription: '10회 × 3세트', restSec: 45, tip: '엎드린 자세에서 양쪽 어깨를 한 번씩 터치하고 돌아옵니다.' },
          { name: '사이드 런지', target: '허벅지 안쪽·둔근', prescription: '좌우 각 10회 × 3세트', restSec: 40, tip: '옆으로 내디딘 쪽 엉덩이를 뒤로 빼며 무게중심을 실어주세요.' },
          { name: '사이드 플랭크', target: '옆구리 코어', prescription: '좌우 각 35초 × 2세트', restSec: 30, timerSec: 35, tip: '시선은 정면을 보고 어깨가 귀 쪽으로 솟지 않게 유지하세요.' }
        ]
      },
      {
        dayIndex: 6,
        title: '전신 스트레칭 & 완전 휴식',
        category: '휴식/스트레칭',
        durationMin: 20,
        estKcal: 80,
        intensity: '낮음',
        exercises: [
          { name: '전신 기지개 & 옆구리 늘리기', target: '전신 이완', prescription: '45초 × 2세트', restSec: 10, timerSec: 45, tip: '손을 깍지 끼고 천장 쪽으로 길게 뻗어 숨을 깊게 쉬세요.' },
          { name: '비둘기 자세 & 고관절 스트레칭', target: '골반·둔근', prescription: '좌우 각 45초 × 2세트', restSec: 15, timerSec: 45, tip: '오래 앉아있는 생활로 뭉친 고관절 앞뒤를 부드럽게 풀어줍니다.' },
          { name: '햄스트링 & 종아리 스트레칭', target: '하체 뒷면', prescription: '좌우 각 45초 × 2세트', restSec: 15, timerSec: 45, tip: '근육이 당기는 지점에서 15초 이상 편안하게 호흡하세요.' }
        ]
      }
    ],

    bulk: [
      {
        dayIndex: 0,
        title: '상체 밀기 (가슴·어깨·삼두) 근비대',
        category: '상체 근력',
        durationMin: 35,
        estKcal: 230,
        intensity: '상',
        exercises: [
          { name: '슬로우 템포 푸쉬업 (3초 하강)', target: '가슴 전체', prescription: '10~12회 × 4세트', restSec: 60, tip: '맨몸 운동으로 근육을 키울 때는 3초간 천천히 내려가는 긴장 유지가 핵심입니다.' },
          { name: '디클라인 푸쉬업 (발을 의자/침대에 올림)', target: '윗가슴·어깨', prescription: '10회 × 4세트', restSec: 60, tip: '발 높이를 올릴수록 상체 부하가 커집니다. 허리가 처지지 않게 주의하세요.' },
          { name: '파이크 푸쉬업', target: '어깨(삼각근)', prescription: '10회 × 3세트', restSec: 60, tip: '몸을 역V자로 유지하고 어깨 힘으로 천천히 밀어 올리세요.' },
          { name: '다이아몬드 푸쉬업 (또는 의자 딥스)', target: '삼두근', prescription: '10회 × 3세트', restSec: 50, tip: '양손을 가까이 모아 팔 뒤쪽에 강한 자극을 줍니다. 힘들면 무릎을 대고 진행하세요.' }
        ]
      },
      {
        dayIndex: 1,
        title: '하체 근력 집중 (대퇴·둔근)',
        category: '하체 근력',
        durationMin: 35,
        estKcal: 260,
        intensity: '상',
        exercises: [
          { name: '불가리안 스플릿 스쿼트 (뒷발 의자 올림)', target: '허벅지·둔근 최고봉', prescription: '좌우 각 10회 × 4세트', restSec: 60, tip: '집에서 할 수 있는 가장 강력한 하체 근비대 운동! 균형을 잡고 깊게 앉으세요.' },
          { name: '템포 스쿼트 (3초 하강 + 1초 정지)', target: '하체 전체', prescription: '15회 × 4세트', restSec: 60, tip: '맨 아래에서 반동 없이 1초 멈췄다가 힘차게 올라옵니다.' },
          { name: '싱글레그 힙 쓰러스트 (등 의자 기대기)', target: '둔근·햄스트링', prescription: '좌우 각 12회 × 3세트', restSec: 50, tip: '날개뼈 아래를 소파나 의자에 기대고 한 다리로 골반을 끝까지 밀어 올리세요.' },
          { name: '싱글레그 카프 레이즈', target: '종아리', prescription: '좌우 각 15회 × 3세트', restSec: 35, tip: '한 발씩 체중을 실어 끝까지 올렸다가 천천히 내려옵니다.' }
        ]
      },
      {
        dayIndex: 2,
        title: '근성장 휴식 & 코어 모빌리티',
        category: '회복/코어',
        durationMin: 20,
        estKcal: 110,
        intensity: '낮음',
        exercises: [
          { name: '할로우 바디 홀드 (또는 데드버그)', target: '강력한 코어', prescription: '30초 × 3세트', restSec: 40, timerSec: 30, tip: '허리를 바닥에 완벽히 밀착시키고 배에 단단히 힘을 줍니다.' },
          { name: '흉추·어깨 가동성 스트레칭', target: '관절 보호', prescription: '60초 × 2세트', restSec: 15, timerSec: 60, tip: '근육은 운동할 때 자극받고 휴식과 영양을 통해 자랍니다.' },
          { name: '고관절·햄스트링 스트레칭', target: '하체 회복', prescription: '좌우 각 45초 × 2세트', restSec: 15, timerSec: 45, tip: '어제 자극받은 하체 근육의 혈액순환을 도와 근육통을 줄입니다.' }
        ]
      },
      {
        dayIndex: 3,
        title: '등·후면 사슬 & 코어 강화',
        category: '등/코어',
        durationMin: 35,
        estKcal: 215,
        intensity: '중상',
        exercises: [
          { name: '타월 슬라이딩 랫풀다운 (엎드려 수건 당기기)', target: '광배근·등', prescription: '12회 × 4세트', restSec: 50, tip: '수건을 팽팽하게 양옆으로 당기며 가슴 쪽으로 끌어와 등을 강하게 수축하세요.' },
          { name: '도어프레임/백팩 로우 (가방 메고 원암 로우)', target: '등 중앙·이두', prescription: '좌우 각 12회 × 4세트', restSec: 50, tip: '책을 넣은 백팩을 손에 들고 한 팔씩 골반 쪽으로 당기면 훌륭한 덤벨 로우가 됩니다.' },
          { name: '리버스 스노우 엔젤 (엎드려 등 조이기)', target: '승모근 하부·어깨 후면', prescription: '12회 × 3세트', restSec: 45, tip: '손바닥을 바닥으로 향하게 하고 천천히 큰 원을 그리며 등 뒤를 조여주세요.' },
          { name: '행잉 대신 플로어 레그 레이즈', target: '하복부', prescription: '15회 × 3세트', restSec: 40, tip: '다리를 천천히 내리며 복부가 찢어지는 듯한 긴장을 유지합니다.' }
        ]
      },
      {
        dayIndex: 4,
        title: '상·하체 복합 근력 (파워 데이)',
        category: '전신 근력',
        durationMin: 35,
        estKcal: 255,
        intensity: '상',
        exercises: [
          { name: '점프 없는 익스플로시브 스쿼트 (빠르게 일어서기)', target: '하체 파워', prescription: '15회 × 4세트', restSec: 60, tip: '3초 천천히 앉았다가 발뒤꿈치로 폭발적으로 일어섭니다.' },
          { name: '아처 푸쉬업 준비 (좌우 체중 이동 푸쉬업)', target: '가슴·팔 편측 자극', prescription: '좌우 각 6회 × 3세트', restSec: 60, tip: '한쪽 팔에 체중을 더 실어 내려가면 맨몸으로도 강한 부하를 줄 수 있어요.' },
          { name: '워킹 런지 (또는 제자리 교대 런지)', target: '하체 지구력·근비대', prescription: '좌우 각 12회 × 3세트', restSec: 55, tip: '책을 넣은 백팩을 메고 하면 점진적 과부하에 아주 효과적입니다.' },
          { name: '플랭크 투 푸쉬업 (코만도 플랭크)', target: '어깨·삼두·코어', prescription: '12회 × 3세트', restSec: 50, tip: '팔꿈치와 손바닥을 번갈아 짚으며 몸통 흔들림을 최소화하세요.' }
        ]
      },
      {
        dayIndex: 5,
        title: '코어·팔·어깨 보강 & 가벼운 유산소',
        category: '보강 근력',
        durationMin: 30,
        estKcal: 200,
        intensity: '중',
        exercises: [
          { name: '백팩 바이셉스 컬 (가방 들고 이두 컬)', target: '팔 앞쪽(이두)', prescription: '12회 × 3세트', restSec: 45, tip: '팔꿈치를 옆구리에 고정하고 반동 없이 천천히 접었다 펴세요.' },
          { name: '의자 트라이셉스 딥스 (다리 펴고)', target: '팔 뒤쪽(삼두)', prescription: '12회 × 3세트', restSec: 45, tip: '다리를 길게 펼수록 삼두근에 실리는 무게가 늘어납니다.' },
          { name: '사이드 플랭크 힙 딥', target: '외복사근·코어', prescription: '좌우 각 12회 × 3세트', restSec: 35, tip: '골반을 바닥 가까이 내렸다 옆구리 힘으로 다시 밀어 올립니다.' },
          { name: '가벼운 10분 실내 걷기 또는 스트레칭', target: '심폐 유지', prescription: '10분', restSec: 0, timerSec: 60, tip: '증량기에도 주 1~2회 가벼운 유산소는 식욕과 회복력을 높여줍니다.' }
        ]
      },
      {
        dayIndex: 6,
        title: '완전 휴식 & 영양 충전',
        category: '완전 휴식',
        durationMin: 15,
        estKcal: 65,
        intensity: '낮음',
        exercises: [
          { name: '전신 릴랙스 스트레칭', target: '근육 회복', prescription: '10분', restSec: 0, timerSec: 60, tip: '일주일 동안 쌓인 피로를 풀고 단백질·탄수화물을 충분히 섭취하세요.' },
          { name: '깊은 복식호흡 & 수면 7~8시간', target: '성장호르몬 회복', prescription: '충분한 수면', restSec: 0, tip: '근육 합성은 깊은 수면 중에 가장 활발히 일어납니다.' }
        ]
      }
    ]
  },

  // 요일별 개별 운동 교체 시 사용할 대체 루틴 풀
  altWorkouts: {
    cut: [
      {
        title: '층간소음 없는 지방 연소 서킷',
        category: '전신/유산소',
        durationMin: 25,
        estKcal: 235,
        intensity: '중',
        exercises: [
          { name: '스텝 버피 (무점프)', target: '전신 유산소', prescription: '35초 × 4세트', restSec: 25, timerSec: 35, tip: '점프 대신 까치발로 쭉 뻗어주며 리듬을 유지하세요.' },
          { name: '스쿼트 펄스 (작게 3회 바운스 후 기립)', target: '허벅지·둔근', prescription: '12회 × 3세트', restSec: 45, tip: '허벅지가 타오르는 자극을 느끼며 상체를 세우세요.' },
          { name: '스탠딩 크로스 니업', target: '복부·심폐', prescription: '45초 × 3세트', restSec: 20, timerSec: 45, tip: '팔꿈치와 반대쪽 무릎이 만나도록 몸통을 시원하게 비틀어주세요.' },
          { name: '슬로우 마운틴 클라이머', target: '코어', prescription: '35초 × 3세트', restSec: 30, timerSec: 35, tip: '천천히 무릎을 가슴까지 당겨 복부 수축에 집중합니다.' }
        ]
      },
      {
        title: '15분 땀 폭발 코어·하체 콤보',
        category: '하체/코어',
        durationMin: 20,
        estKcal: 195,
        intensity: '중상',
        exercises: [
          { name: '리버스 런지 투 니업', target: '둔근·코어', prescription: '좌우 각 10회 × 3세트', restSec: 40, tip: '뒤로 런지 후 일어나며 무릎을 힘차게 차올립니다.' },
          { name: '플랭크 잭 (또는 발 교대 탭)', target: '코어·유산소', prescription: '30초 × 3세트', restSec: 30, timerSec: 30, tip: '엉덩이가 들썩이지 않게 복부를 단단히 고정하세요.' },
          { name: '브릿지 마치 (브릿지 자세서 제자리 걷기)', target: '둔근·햄스트링', prescription: '좌우 각 10회 × 3세트', restSec: 35, tip: '골반 높이가 떨어지지 않게 유지하며 한 발씩 떼어줍니다.' },
          { name: '러시안 트위스트', target: '옆구리', prescription: '30초 × 3세트', restSec: 25, timerSec: 30, tip: '등을 둥글게 말지 말고 가슴을 편 채 상체를 좌우로 돌리세요.' }
        ]
      }
    ],
    maintain: [
      {
        title: '25분 활력 전신 모빌리티 & 근력',
        category: '전신/균형',
        durationMin: 25,
        estKcal: 205,
        intensity: '중',
        exercises: [
          { name: '월드 그레이티스트 스트레칭 (런지+회전)', target: '전신 유연성', prescription: '좌우 각 6회 × 2세트', restSec: 20, tip: '고관절과 흉추를 동시에 열어주는 최고의 전신 워밍업입니다.' },
          { name: '고블릿 스쿼트 (물병/가방 들고)', target: '하체·코어', prescription: '15회 × 3세트', restSec: 45, tip: '가슴 앞에 무게를 들면 상체가 자연스럽게 세워져 자세가 좋아져요.' },
          { name: '푸쉬업 투 다운독', target: '가슴·어깨·햄스트링', prescription: '10회 × 3세트', restSec: 45, tip: '푸쉬업 1회 후 엉덩이를 높게 들어 뒷다리를 시원하게 늘려주세요.' },
          { name: '베어 크롤 홀드 (무릎 5cm 띄워 버티기)', target: '속코어·어깨', prescription: '30초 × 3세트', restSec: 30, timerSec: 30, tip: '네발기기 자세에서 무릎만 살짝 띄우고 등을 평평하게 유지합니다.' }
        ]
      }
    ],
    bulk: [
      {
        title: '맨몸 상·하체 고강도 드롭 서킷',
        category: '고강도 근력',
        durationMin: 35,
        estKcal: 255,
        intensity: '상',
        exercises: [
          { name: '피스톨 스쿼트 보조 (의자 앉기 한 발 스쿼트)', target: '하체 최고강도', prescription: '좌우 각 8회 × 4세트', restSec: 60, tip: '한 발로 천천히 의자에 앉았다 일어서는 동작으로 하체 근력을 극대화합니다.' },
          { name: '힌두 푸쉬업 (또는 슬로우 푸쉬업)', target: '가슴·어깨·삼두', prescription: '10회 × 4세트', restSec: 60, tip: '어깨와 가슴 전체를 부드럽고 강하게 자극하는 전통 근력 동작입니다.' },
          { name: '노르딕 햄스트링 컬 보조 (슬라이딩 레그 컬)', target: '햄스트링·둔근', prescription: '12회 × 3세트', restSec: 55, tip: '양말을 신고 브릿지 자세에서 발을 미끄러뜨려 폈다가 당겨오세요.' },
          { name: 'V-업 (또는 턱 크런치)', target: '복직근 전체', prescription: '15회 × 3세트', restSec: 45, tip: '상체와 하체를 동시에 접어 복부에 강한 수축을 줍니다.' }
        ]
      }
    ]
  }
};
