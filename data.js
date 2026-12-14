// 여행 데이터: 이 파일만 고치면 페이지 내용이 바뀜 (좌표는 [위도, 경도], "approx": true는 대략 위치)
window.TRIP = {
  title: "도쿄 연말 여행",
  subtitle: "2026.12.23 – 2027.01.05 · 2인",
  center: [35.68, 139.2],
  zoom: 8,

  // 카테고리별 마커 색·아이콘
  categories: {
    airport: { label: "공항", color: "#5b6b7f", icon: "✈" },
    stay:    { label: "숙소", color: "#7c4dff", icon: "🏠" },
    sight:   { label: "사진·명소", color: "#e8590c", icon: "📷" },
    ski:     { label: "스키", color: "#1c7ed6", icon: "⛷" },
    food:    { label: "식당", color: "#d6336c", icon: "🍜" },
    onsen:   { label: "온천", color: "#0ca678", icon: "♨" },
    car:     { label: "렌터카", color: "#495057", icon: "🚗" }
  },

  // 근교 코스 (12/28~31 렌터카, 일정은 A 코스 기준)
  courses: [
    {
      id: "A", name: "후지산·가와구치코", color: "#e8590c", tag: "사진 중심 + 가벼운 스키",
      summary: "도쿄에서 차로 약 2시간. 겨울 공기가 맑아 후지산 뷰가 가장 잘 나오는 시기임. 렌터카 톨비 합계 약 ¥3,800 (경차 ETC, 일부 추정).",
      pros: ["눈길 운전 부담이 셋 중 가장 적은 편(추정)", "사진 명소가 촘촘히 모여 있음"],
      cons: ["스키장은 인공설·초중급 위주"],
      dinner: "호토(야마나시 향토 우동), 요시다 우동"
    },
    {
      id: "B", name: "미나카미·유자와", color: "#1c7ed6", tag: "스키 중심",
      summary: "간에쓰 고속도로로 약 2~2.5시간. 설질은 셋 중 최고임.",
      pros: ["나에바·가구라 파우더", "설국 온천 마을 풍경"],
      cons: ["폭설 구간이라 스노타이어 필수, 체인 규제 가능성", "4WD 고려"],
      dinner: "헤기소바, 니가타 쌀·사케"
    },
    {
      id: "C", name: "가루이자와·구사쓰", color: "#0ca678", tag: "스키 + 온천 반반",
      summary: "가루이자와 스키·아웃렛과 구사쓰 온천 야경을 섞는 코스임.",
      pros: ["유바타케 야경은 사진 명소로 유명함", "온천"],
      cons: ["구사쓰 진입로가 산길이라 겨울 운전 난도가 있음"],
      dinner: "구사쓰 온천가 식당"
    }
  ],

  // 장소 목록: course가 있으면 해당 코스 소속, gmaps는 구글맵 검색어
  places: [
    { id: "hnd", name: "하네다공항 T3", cat: "airport", lat: 35.5443, lng: 139.7680, note: "도착 01:00, 귀국 05:00 출발. 심야 이동 수단 확인 필요.", gmaps: "Haneda Airport Terminal 3" },
    { id: "base", name: "동환이 집", cat: "stay", lat: 35.6293806, lng: 139.6924843, note: "도쿄 베이스캠프. 가쿠게이다이가쿠역(도큐 도요코선) 근처", gmaps: "https://maps.app.goo.gl/EbranLFpe2FsMvueA" },
    { id: "rentacar", name: "닛폰렌터카 가쿠게이다이점", cat: "car", lat: 35.63077, lng: 139.68356, note: "07~22시, 경차 데이즈 후보. 고혼기 3-25-18, 역 도보 5분", gmaps: "ニッポンレンタカー 学芸大学駅前営業所" },
    { id: "azito", course: "A", name: "GuestHouse Azito (하코네유모토)", cat: "stay", lat: 35.22948, lng: 139.10179, note: "12/30 1박. 하코네유모토역에서 버스 약 3분.차는 역 주변 유료주차", gmaps: "GuestHouse Azito Hakone" },

    { id: "chureito", course: "A", name: "츄레이토 오층탑", cat: "sight", lat: 35.50129, lng: 138.80136, note: "계단 약 400개. 해 뜰 무렵이 사진 명당.", gmaps: "Chureito Pagoda" },
    { id: "oishi", course: "A", name: "오이시 공원", cat: "sight", lat: 35.52329, lng: 138.74654, note: "가와구치코 호수 건너 후지산 정면 뷰.", gmaps: "Oishi Park Fujikawaguchiko" },
    { id: "oshino", course: "A", name: "오시노핫카이", cat: "sight", lat: 35.46024, lng: 138.83270, note: "용천 연못 마을.", gmaps: "Oshino Hakkai" },
    { id: "yamanaka", course: "A", name: "야마나카코", cat: "sight", lat: 35.4170, lng: 138.8750, approx: true, note: "호수 너머 후지산, 겨울 백조.", gmaps: "Lake Yamanaka" },
    { id: "fujiten", course: "A", name: "후지텐 스키장", cat: "ski", lat: 35.43677, lng: 138.68790, note: "인공설, 초중급. 1일권 약 ¥5,800~7,300 (예약 전 재확인).", gmaps: "Fujiten Snow Resort" },
    { id: "hoto", course: "A", name: "호토 후도 (호토 우동)", cat: "food", lat: 35.52261, lng: 138.77399, note: "야마나시 향토 요리 호토. 지점 여러 곳이고 핀은 본점 기준.", gmaps: "ほうとう不動 本店 富士河口湖町河口707" },
    { id: "kshouse", course: "A", name: "K's House Mt.Fuji", cat: "stay", lat: 35.50575, lng: 138.76061, note: "외국인 배낭여행자 많은 체인 호스텔. 12/28~30 2박 후보, 무료 주차(자리 한정).", gmaps: "K's House Mt.Fuji" },

    { id: "naeba", course: "B", name: "나에바 스키장", cat: "ski", lat: 36.79502, lng: 138.77876, note: "1일권 약 ¥9,800 (예약 전 재확인).", gmaps: "Naeba Ski Resort" },
    { id: "kagura", course: "B", name: "가구라 스키장", cat: "ski", lat: 36.8290, lng: 138.7650, approx: true, note: "파우더 좋기로 유명.", gmaps: "Kagura Ski Resort" },
    { id: "gala", course: "B", name: "GALA 유자와", cat: "ski", lat: 36.95025, lng: 138.79955, note: "신칸센역 직결 스키장.", gmaps: "GALA Yuzawa" },
    { id: "tanigawa", course: "B", name: "다니가와다케 로프웨이", cat: "sight", lat: 36.82728, lng: 138.95582, note: "설경 사진.", gmaps: "Tanigawadake Ropeway" },
    { id: "ponshu", course: "B", name: "에치고유자와역 사케 시음", cat: "food", lat: 36.93588, lng: 138.80942, note: "역 안 사케 시음 코너(폰슈칸).", gmaps: "Ponshukan Echigo Yuzawa" },
    { id: "alpine", course: "B", name: "Alpine Lodge 미나카미", cat: "stay", lat: 36.80112, lng: 138.98688, note: "유비소 지역 호스텔. 미나카미역에서 직선 약 3km.", gmaps: "Alpine Lodge Minakami" },
    { id: "sansan", course: "B", name: "Sansan Yuzawa Backpackers", cat: "stay", lat: 36.93723, lng: 138.81291, approx: true, note: "유자와 게스트하우스.", gmaps: "Sansan Yuzawa" },

    { id: "kprince", course: "C", name: "가루이자와 프린스 스키장", cat: "ski", lat: 36.33641, lng: 138.64337, note: "초중급.", gmaps: "Karuizawa Prince Hotel Ski Resort" },
    { id: "koutlet", course: "C", name: "가루이자와 프린스 쇼핑플라자", cat: "sight", lat: 36.33916, lng: 138.63311, note: "아웃렛.", gmaps: "Karuizawa Prince Shopping Plaza" },
    { id: "yubatake", course: "C", name: "구사쓰 유바타케", cat: "onsen", lat: 36.62294, lng: 138.59673, note: "야경 사진 명소 + 온천.", gmaps: "Kusatsu Yubatake" }
  ],

  // 일정: place는 places의 id (클릭하면 지도로 이동)
  days: [
    { date: "2026-12-23", title: "출국", items: [
      { time: "19:20", text: "김해공항 도착" },
      { time: "22:20", text: "TW273 김해 → 하네다" } ] },
    // route: 지도에 이을 순서, legs: 구간별 라벨
    { date: "2026-12-24", title: "도쿄 도착", route: ["hnd", "base"], legs: ["심야 이동 (수단 미정)"], items: [
      { time: "01:00", text: "하네다 도착 → 동환이 집 (심야 수단 미정)", place: "base" } ] },
    { date: "2026-12-25", title: "도쿄", items: [] },
    { date: "2026-12-26", title: "도쿄", items: [] },
    { date: "2026-12-27", title: "도쿄 · 렌트 준비", items: [
      { text: "렌터카 픽업 준비 (국제운전면허증·스터드리스 타이어 확인)" } ] },
    { date: "2026-12-28", title: "가와구치코 · 렌터카 출발", route: ["base", "rentacar", "oishi", "kshouse"], legs: ["도보 약 12분 (추정)", "주오도 약 2시간 · 톨 약 ¥2,100", "약 10분"], items: [
      { text: "닛폰렌터카 픽업 후 아침 일찍 출발 (귀성 피크)", place: "rentacar" },
      { text: "오이시 공원 일몰 (16:30 전후, 추정)", place: "oishi" },
      { text: "K's House Mt.Fuji 체크인 (후보)", place: "kshouse" } ] },
    { date: "2026-12-29", title: "후지텐 스노보드", route: ["kshouse", "fujiten", "kshouse"], legs: ["국도 25~30분 · 톨 0엔", "25~30분 · 톨 0엔"], items: [
      { text: "후지텐 종일 보드 (둘 다 초보, 장비 현장 렌탈)", place: "fujiten" },
      { text: "저녁: 호토 (선택)", place: "hoto" } ] },
    { date: "2026-12-30", title: "후지 사진 명소 → 하코네", route: ["kshouse", "chureito", "oshino", "azito"], legs: ["약 15분 (추정)", "약 25분 (추정)", "138번 국도 약 1.5시간 · 톨 0엔"], items: [
      { text: "아침 츄레이토 오층탑", place: "chureito" },
      { text: "오시노핫카이", place: "oshino" },
      { text: "하코네유모토 GuestHouse Azito 체크인", place: "azito" } ] },
    { date: "2026-12-31", title: "하코네 → 도쿄 복귀", route: ["azito", "rentacar", "base"], legs: ["오다와라아쓰기·도메이 1.5~2시간 · 톨 약 ¥1,700 (추정)", "도보 약 12분 (추정)"], items: [
      { text: "하코네 오전 관광 + 점심" },
      { time: "15~16시", text: "렌터카 반납", place: "rentacar" },
      { text: "개인 식당 휴무 많음: 저녁은 체인점·편의점 위주" } ] },
    { date: "2027-01-01", title: "새해 · 도쿄", items: [] },
    { date: "2027-01-02", title: "도쿄", items: [] },
    { date: "2027-01-03", title: "도쿄", items: [] },
    { date: "2027-01-04", title: "마지막 날", route: ["base", "hnd"], legs: ["밤 이동 (수단 미정)"], items: [ { text: "밤에 하네다로 미리 이동", place: "hnd" } ] },
    { date: "2027-01-05", title: "귀국", items: [
      { time: "02:00", text: "하네다 T3 도착", place: "hnd" },
      { time: "05:00", text: "TW274 하네다 → 김해 (07:30 도착)" } ] }
  ],

  flights: [
    { dir: "가는편", no: "TW273", from: "김해 PUS", to: "하네다 HND", dep: "12/23(수) 22:20", arr: "12/24(목) 01:00" },
    { dir: "오는편", no: "TW274", from: "하네다 HND T3", to: "김해 PUS", dep: "1/5(화) 05:00", arr: "1/5(화) 07:30" }
  ],
  flightNotes: [
    "트리니티항공 · 분리발권 (변경·취소는 편별로 따로)",
    "위탁 15kg · 기내 개인짐 포함 합계 10kg · 기내식 없음",
    "하네다 도착 01:00은 전철이 끊긴 시간: 택시·심야버스·공항 대기 중 선택",
    "귀국편 05:00 출발이라 1/4 밤에 공항으로 이동"
  ],

  // 도쿄 식당 (자유롭게 추가)
  restaurants: [],

  stays: [
    // place를 넣으면 카드를 눌렀을 때 지도로 이동
    { name: "동환이 집", period: "12/24 – 12/28, 12/31 – 1/4", note: "도쿄 베이스캠프. 가쿠게이다이가쿠역(도큐 도요코선) 근처", place: "base" },
    { name: "K's House Mt.Fuji (후보)", period: "12/28 – 12/30 (2박)", note: "가와구치코 호스텔. 무료 주차(자리 한정)", place: "kshouse" },
    { name: "GuestHouse Azito (하코네유모토)", period: "12/30 – 12/31 (1박)", note: "하코네유모토역에서 버스 약 3분. 차는 역 주변 유료주차", place: "azito" }
  ],

  checklist: [
    "국제운전면허증 발급 (한국 면허만으로는 운전 불가)",
    "렌트 예약 시 스터드리스(겨울) 타이어 옵션 선택",
    "리프트권·게하 가격은 예약 전 재확인",
    "하네다 심야 도착 이동 수단 결정"
  ]
};
