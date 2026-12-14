// 밤·파티 탭: 크리스마스·카운트다운·클럽·한국 분위기·상석 후보 (index.html 메인 스크립트 뒤에 로드)
window.NIGHT = {
  updated: "2026-12-14",
  groups: {
    xmas:  { label: "크리스마스 24·25", color: "#c92a2a", icon: "🎄" },
    count: { label: "12/31 카운트다운", color: "#f08c00", icon: "🎆" },
    kor:   { label: "한국 노래·한국 분위기", color: "#5f3dc4", icon: "🇰🇷" },
    club:  { label: "클럽", color: "#1971c2", icon: "🪩" },
    meet:  { label: "상석·헌팅 이자카야", color: "#c2255c", icon: "🍻" }
  },
  tips: [
    "클럽·상석 라운지는 여권 원본 필수 (사진 신분증). 20세 미만 입장 불가인 곳이 많음",
    "운동복·슬리퍼·반바지·민소매는 입장 거절 사유가 되는 곳이 많음",
    "가부키초 호객꾼(캐치) 따라가지 말 것: 바가지(봇타쿠리) 피해가 흔함",
    "시부야 스크램블 카운트다운은 2025년까지 6년 연속 취소, 18시~05시 노상 음주 금지였음 (2026년도 비슷할 것으로 추정)",
    "평점은 구글 기준(wanderlog 경유)이고, 표시 없는 값은 확인 안 된 것임"
  ],
  items: [
    // ── 크리스마스 ──
    { g: "xmas", name: "롯폰기힐스 케야키자카 일루미네이션", area: "롯폰기", lat: 35.6595, lng: 139.7300, approx: true,
      when: "~12/25 (매년 기준)", price: "무료", note: "도쿄타워 보이는 은빛 가로수길. 이브 데이트·사진 명소 1순위", src: [["GO TOKYO 일루미네이션", "https://www.gotokyo.org/en/story/guide/winter-illuimnation-guide/"]] },
    { g: "xmas", name: "도쿄 미드타운 크리스마스", area: "롯폰기", lat: 35.6655, lng: 139.7310, approx: true,
      when: "~12/25", price: "무료", note: "잔디광장 라이트 쇼. 롯폰기힐스와 도보 10분이라 묶어서 보기 좋음", src: [["Tokyo Cheapo", "https://tokyocheapo.com/events/midtown-christmas/"]] },
    { g: "xmas", name: "아자부다이힐스 크리스마스 마켓", area: "아자부다이", lat: 35.6605, lng: 139.7400, approx: true,
      when: "11/21 – 12/25", price: "입장 정보 없음", note: "상점 19곳, 약 10m 트리. 뱅쇼·소시지 같은 마켓 음식", src: [["Metropolis", "https://metropolisjapan.com/christmas-and-new-years-eve-tokyo"]] },
    { g: "xmas", name: "마루노우치 일루미네이션", area: "도쿄역", lat: 35.6800, lng: 139.7640, approx: true,
      when: "11월 ~ 2월 (매년 기준)", price: "무료", note: "샴페인골드 가로수길. 도쿄역 야경과 묶기 좋음", src: [["Time Out", "https://www.timeout.com/tokyo/things-to-do/best-christmas-events-in-tokyo"]] },
    { g: "xmas", name: "시부야 스카이 Sparkling View", area: "시부야", lat: 35.6585, lng: 139.7020, approx: true,
      when: "~12/25", price: "유료 전망대 (예약 권장)", note: "46층 미러볼 회랑 + 옥상 야경. 25일까지라 이브 저녁 코스로 적합", src: [["Time Out", "https://www.timeout.com/tokyo/things-to-do/best-christmas-events-in-tokyo"]] },
    { g: "xmas", name: "요코하마 아카렌가 크리스마스 마켓", area: "요코하마", lat: 35.4527, lng: 139.6430, approx: true,
      when: "11/20 – 12/25", price: "¥500~ (일부 무료)", note: "노점 약 60개, 11m 트리. 도쿄에서 전철 약 40분", src: [["Metropolis", "https://metropolisjapan.com/christmas-and-new-years-eve-tokyo"]] },
    { g: "xmas", name: "ZEROTOKYO 크리스마스 레이브 (12/25)", area: "신주쿠 가부키초", lat: 35.6958, lng: 139.7003, approx: true,
      when: "12/25 밤", price: "이벤트별 상이", note: "euforia x bunker XMAS RAVE. 25일 밤 파티 분위기 원하면 후보", rating: "4.4 (1,227)", src: [["Techno Airlines", "https://www.technoairlines.com/event/euforia-x-bunker-xmas-rave-festival-with-jovynn-zerotokyo-2026-12-25"]] },

    // ── 카운트다운 ──
    { g: "count", name: "TK Nightclub 카운트다운", area: "시부야", lat: 35.6592, lng: 139.6985, approx: true,
      when: "12/31 21:00 – 05:00", price: "남 ¥8,000 / 여 ¥4,000 (사전, 1드링크)", entry: "18세 이상, 여권 원본", note: "EDM, 2개 층. 남녀 요금 차이로 여성 비율이 높을 것으로 추정", rating: "4.5 (1,827)", src: [["Tokyo Weekender", "https://www.tokyoweekender.com/event/tk-nightclub-tokyo-countdown-party/"]] },
    { g: "count", name: "WOMB 카운트다운 to 2027", area: "시부야 마루야마초", lat: 35.6585, lng: 139.6945, approx: true,
      when: "12/31 23:00 – 04:30", price: "사전 ¥6,000 (얼리 ¥5,000) / 현장 01시 전 ¥8,000", note: "헤드라이너 Sven Väth (테크노). 음악 중심 크라우드", rating: "3.9 (1,290)", src: [["Metropolis", "https://metropolisjapan.com/best-tokyo-new-years-eve-countdown-events-parties-and-temples/"], ["RA", "https://ra.co/events/2578389"]] },
    { g: "count", name: "ZEROTOKYO 카운트다운", area: "신주쿠 가부키초", lat: 35.6958, lng: 139.7003, approx: true,
      when: "12/31 (세부 미정)", price: "미정", entry: "20세 미만 불가, 신분증", note: "가부키초 타워 지하 대형 클럽. 매년 카운트다운 개최", rating: "4.4 (1,227)", src: [["Metropolis", "https://metropolisjapan.com/christmas-and-new-years-eve-tokyo"]] },
    { g: "count", name: "도쿄 공식 카운트다운 (오다이바)", area: "오다이바 해변공원", lat: 35.6295, lng: 139.7745, approx: true,
      when: "12/31 23:30 – 00:10", price: "무료 (사전 추첨, 12/10 마감)", note: "불꽃·드론쇼·분수쇼. 추첨석은 마감됐고 사전행사는 현장 입장 가능할 수도 있음. 유튜브 생중계", src: [["Time Out", "https://www.timeout.com/tokyo/things-to-do/5-reasons-2027-tokyo-new-years-eve-countdown-party"]] },
    { g: "count", name: "조조지 제야의 종 (도쿄타워 앞)", area: "시바공원", lat: 35.6575, lng: 139.7480, approx: true,
      when: "12/31 21:45~ (21시 전 도착 권장)", price: "구경 무료 / 타종권 ¥2,000 (한정)", note: "도쿄타워 배경으로 108번 타종 + 풍선 날리기. 사람 매우 많음", src: [["Metropolis", "https://metropolisjapan.com/best-tokyo-new-years-eve-countdown-events-parties-and-temples/"]] },
    { g: "count", name: "메이지 신궁 자정 하쓰모데", area: "하라주쿠", lat: 35.6764, lng: 139.6993, approx: true,
      when: "12/31 밤샘 개방", price: "무료", note: "새해 첫 참배. 클럽 전후로 들르기 좋음", src: [["Metropolis", "https://metropolisjapan.com/best-tokyo-new-years-eve-countdown-events-parties-and-temples/"]] },
    { g: "count", name: "센소지 제야의 종", area: "아사쿠사", lat: 35.7148, lng: 139.7967, approx: true,
      when: "12/31 23:30 – 01/01 00:45", price: "무료", note: "전통 분위기. 손뼉 없이 조용히 참배", src: [["Metropolis", "https://metropolisjapan.com/best-tokyo-new-years-eve-countdown-events-parties-and-temples/"]] },
    { g: "count", name: "페닌슐라 도쿄 Peter 카운트다운 (비 RAIN 공연)", area: "히비야", lat: 35.6745, lng: 139.7610, approx: true,
      when: "12/31 21:30~", price: "바 입장 ¥8,000 / 좌석 ¥60,000~", entry: "엘레강트 드레스코드", note: "24층. 가수 비(RAIN) 공연. 비싸지만 바 입장만도 가능", src: [["Metropolis", "https://metropolisjapan.com/best-tokyo-new-years-eve-countdown-events-parties-and-temples/"]] },
    { g: "count", name: "힐튼 도쿄 ZATTA 카운트다운", area: "니시신주쿠", lat: 35.6925, lng: 139.6905, approx: true,
      when: "12/31 22:30 – 01:00", price: "스탠딩 ¥20,000 (프리드링크)", entry: "18세 이상", note: "DJ 파티. 호텔 바라 안전하지만 비쌈", src: [["Metropolis", "https://metropolisjapan.com/best-tokyo-new-years-eve-countdown-events-parties-and-temples/"]] },

    // ── 한국 노래·한국 분위기 ──
    { g: "kor", name: "NESTAL (K-POP 클럽 이벤트 @ WOMB)", area: "시부야", lat: 35.6587, lng: 139.6948, approx: true,
      when: "부정기 (일정은 공식 사이트·인스타)", price: "현장 결제 (이벤트별)", entry: "20세 이상, 여권", note: "최신 K-POP·2~3세대 명곡·K-힙합 리믹스. 혼자 와도 됨. 일본 K-POP 팬(여성 많을 것으로 추정)", src: [["NESTAL note", "https://note.com/kpop_nestal/n/n579b10ef11fa"]] },
    { g: "kor", name: "신오쿠보 한국요코초", area: "신오쿠보", lat: 35.7010, lng: 139.7020, approx: true,
      when: "11:30 – 05:00 (가게별)", price: "가게별", note: "포차 골목. 주말엔 K-POP DJ 나이트 #JUKEBOX가 열렸던 곳(2023 기사, 현재 진행 여부 확인 필요). K-컬처 좋아하는 일본 여성 손님 많음", src: [["public-stand", "https://www.public-stand.com/article/shinookubo-deai/"], ["iFLYER", "https://iflyer.tv/article/2023/01/10/jukebox-shin-okubo/"]] },
    { g: "kor", name: "홍대포차 신오쿠보 본점", area: "신오쿠보", lat: 35.7012, lng: 139.6988, approx: true,
      when: "11:00 – 23:30", price: "한국 포차 가격대", note: "일본 여성 그룹 손님이 많은 한국 이자카야. 피크 전 방문 권장", src: [["public-stand", "https://www.public-stand.com/article/shinookubo-deai/"]] },
    { g: "kor", name: "소주한잔 신오쿠보 본점", area: "신오쿠보", lat: 35.7005, lng: 139.7040, approx: true,
      when: "24시간 (변동 가능)", price: "한국 포차 가격대", note: "노래방 룸 있음. 막차 이후 늦게까지 있기 좋음", src: [["public-stand", "https://www.public-stand.com/article/shinookubo-deai/"]] },
    { g: "kor", name: "한신포차 (히가시신주쿠)", area: "쇼쿠안도리", lat: 35.6990, lng: 139.7060, approx: true,
      when: "저녁~", price: "통닭 약 ¥1,500", note: "BTOB·빅뱅 틀어줌, 손님 대부분 한국인. 블로거 후기: 헌팅 분위기는 없었고 치킨이 맛있음", src: [["아메바 블로그", "https://ameblo.jp/merorilog/entry-12755181295.html"]] },
    { g: "kor", name: "K-pop Karaoke Bar G&B", area: "가부키초", lat: 35.6970, lng: 139.7010, approx: true,
      when: "20:00 – 05:00", price: "확인 필요", note: "K-POP 노래방 바. K-POP 얘기로 대화 트기 쉬움", src: [["public-stand", "https://www.public-stand.com/article/shinookubo-deai/"]] },
    { g: "kor", name: "STANDING BAR CLOVER · Secret Bar", area: "신오쿠보", lat: 35.7015, lng: 139.7005, approx: true,
      when: "주말 20시 이후 붐빔", price: "확인 필요", note: "한국인 직원·손님 비율 높은 바. 위치는 역 근처 대략값", src: [["sgs109", "https://sgs109.com/service/how-to-meet-koreans/"]] },
    { g: "kor", name: "신오쿠보 일한교류회", area: "오쿠보 지역센터", lat: 35.7030, lng: 139.7035, approx: true,
      when: "매주 토 18:30 (연말 휴무 가능성)", price: "¥100", note: "한국어 배우는 일본인이 주로 옴. 가장 자연스럽게 일본인 친구 사귀는 방법", src: [["sgs109", "https://sgs109.com/service/how-to-meet-koreans/"]] },

    // ── 클럽 ──
    { g: "club", name: "ATOM TOKYO", area: "시부야 마루야마초", lat: 35.6583, lng: 139.6960, approx: true,
      when: "22:00 – 04:30", price: "후기상 ¥1,000~ (드링크권 포함일 때 있음)", entry: "드레스코드 있음, 여권", note: "일본 현지에서 '난파 박스'로 불리는 만남 목적 클럽. 층별 장르 다름. 입장 거절·VIP 바가지 후기도 있음", rating: "3.2 (1,104)", src: [["MagicalTrip", "https://magical-trip.com/media/shibuya-club-atom"], ["wanderlog", "https://wanderlog.com/place/details/741664/atom-tokyo"]] },
    { g: "club", name: "WARP SHINJUKU", area: "가부키초", lat: 35.6944, lng: 139.7020, approx: true,
      when: "20:00 – 04:30", price: "평균 약 ¥4,000", note: "외국인 친화적 직원 평가 좋음. 한국인 후기: 금요일에 남녀 성비 10:1로 남자가 너무 많았음", rating: "4.1 (2,410)", src: [["디시 후기", "https://gall.dcinside.com/board/view/?id=travel_japan&no=677371"], ["wanderlog", "https://wanderlog.com/list/geoCategory/151190/best-clubs-and-nightclubs-in-shinjuku"]] },
    { g: "club", name: "ZEROTOKYO", area: "가부키초", lat: 35.6960, lng: 139.7006, approx: true,
      when: "이벤트별", price: "평균 약 ¥5,000", entry: "20세 미만 불가", note: "음향·층별 구성 호평, 음료 비싸고 줄 길다는 후기", rating: "4.4 (1,227)", src: [["wanderlog", "https://wanderlog.com/list/geoCategory/151190/best-clubs-and-nightclubs-in-shinjuku"]] },
    { g: "club", name: "T2 SHINJUKU", area: "니시신주쿠", lat: 35.6930, lng: 139.6980, approx: true,
      when: "확인 필요", price: "확인 필요", note: "1,000㎡ 댄스플로어. 구글 평점이 매우 높음(후기 대량, 이벤트성 리뷰 가능성)", rating: "4.8 (7,415)", src: [["wanderlog", "https://wanderlog.com/list/geoCategory/151190/best-clubs-and-nightclubs-in-shinjuku"]] },
    { g: "club", name: "BAIA", area: "시부야 우다가와초", lat: 35.6610, lng: 139.6975, approx: true,
      when: "확인 필요", price: "확인 필요", note: "청록 네온, 주말 줄 김", rating: "4.4 (1,171)", src: [["wanderlog", "https://wanderlog.com/list/geoCategory/151190/best-clubs-and-nightclubs-in-shinjuku"]] },
    { g: "club", name: "Club Camelot", area: "시부야 진난", lat: 35.6625, lng: 139.6990, approx: true,
      when: "확인 필요", price: "커버 차지 있음", note: "3개 층, 음악·조명 호평. 술이 묽다는 불만 있음", rating: "4.0 (696)", src: [["wanderlog", "https://wanderlog.com/list/geoCategory/151190/best-clubs-and-nightclubs-in-shinjuku"]] },
    { g: "club", name: "V2 TOKYO", area: "롯폰기", lat: 35.6640, lng: 139.7315, approx: true,
      when: "확인 필요", price: "여성 무료 입장 후기", note: "넓은 공간, 외국인 많음. 직원 평가 엇갈림", rating: "4.0 (1,006)", src: [["wanderlog", "https://wanderlog.com/list/geoCategory/151190/best-clubs-and-nightclubs-in-shinjuku"]] },
    { g: "club", name: "CÉ LA VI TOKYO", area: "시부야 도겐자카", lat: 35.6575, lng: 139.6995, approx: true,
      when: "확인 필요", price: "고급", note: "17~18층 루프탑 바. 스크램블 교차로 뷰 호평. 클럽 전 한잔 장소로 적합", rating: "4.4 (4,124)", src: [["wanderlog", "https://wanderlog.com/list/geoCategory/151190/best-clubs-and-nightclubs-in-shinjuku"]] },

    // ── 상석·헌팅 이자카야 ──
    { g: "meet", name: "Oriental Lounge 신주쿠", area: "신주쿠 동쪽 출구", lat: 35.6935, lng: 139.7040, approx: true,
      when: "18:00 – 05:00", price: "남성 10분당 ¥220~880 (시간대·주말별, 다른 지점 기준) / 여성 무료", entry: "남 22~40세, 여 20~40세, 신분증·입장 심사", note: "직원이 여성 손님과 합석시켜 주는 상석 라운지. 연말은 주말 요금 적용. 일본어 위주", src: [["공식 요금(시즈오카점)", "https://oriental-lounge.com/en/stores/7"], ["jkoreap", "https://jkoreap.com/%EC%9D%BC%EB%B3%B8-%EB%8F%84%EC%BF%84-%EC%8B%A0%EC%A3%BC%EC%BF%A0-%EC%84%B1%EA%B3%B5-100-%ED%98%84%EC%A7%80%EC%9D%B8-%EC%B6%94%EC%B2%9C-%ED%97%8C%ED%8C%85-%ED%8F%AC%EC%B0%A8-10%EA%B3%B3/"]] },
    { g: "meet", name: "JIS SHINJUKU", area: "신주쿠 3초메", lat: 35.6905, lng: 139.7010, approx: true,
      when: "18:00 – 06:00", price: "확인 필요 (남성 혼자일 때 요금 다를 수 있음)", note: "대형 상석 바. 그룹 단위 합석", src: [["public-stand", "https://www.public-stand.com/article/shinookubo-deai/"]] },
    { g: "meet", name: "마루긴 (긴자)", area: "긴자", lat: 35.6700, lng: 139.7590, approx: true,
      when: "평일 20시 전후 만석", price: "확인 필요", note: "한국인 후기: 퇴근한 현지인이 친구 사귀러 오는 헌팅 이자카야, '클럽보다 훨씬 인간적'이라 강력 추천. 성비 남8:여2 정도. 위치는 긴자 대략값", src: [["디시 후기", "https://gall.dcinside.com/board/view/?id=travel_japan&no=677371"]] },
    { g: "meet", name: "BALI LOUNGE", area: "가부키초", lat: 35.6945, lng: 139.7030, approx: true,
      when: "월~토 18:00 – 05:00", price: "확인 필요", note: "파티게임·다트·노래방·개별실 있는 라운지", src: [["jkoreap", "https://jkoreap.com/%EC%9D%BC%EB%B3%B8-%EB%8F%84%EC%BF%84-%EC%8B%A0%EC%A3%BC%EC%BF%A0-%EC%84%B1%EA%B3%B5-100-%ED%98%84%EC%A7%80%EC%9D%B8-%EC%B6%94%EC%B2%9C-%ED%97%8C%ED%8C%85-%ED%8F%AC%EC%B0%A8-10%EA%B3%B3/"]] },
    { g: "meet", name: "Bampire (서서 마시는 이자카야)", area: "신주쿠 서쪽 출구", lat: 35.6925, lng: 139.6990, approx: true,
      when: "07:00 – 24:00", price: "매우 저렴", note: "서서 마셔서 옆 사람과 대화가 쉽고, 혼술 여성도 있음", src: [["jkoreap", "https://jkoreap.com/%EC%9D%BC%EB%B3%B8-%EB%8F%84%EC%BF%84-%EC%8B%A0%EC%A3%BC%EC%BF%A0-%EC%84%B1%EA%B3%B5-100-%ED%98%84%EC%A7%80%EC%9D%B8-%EC%B6%94%EC%B2%9C-%ED%97%8C%ED%8C%85-%ED%8F%AC%EC%B0%A8-10%EA%B3%B3/"]] },
    { g: "meet", name: "VAGABOND", area: "신주쿠 서쪽 출구", lat: 35.6932, lng: 139.6983, approx: true,
      when: "17:00 – 23:30 (금 1층 ~02:00)", price: "확인 필요", note: "재즈·아트 이자카야, 국적·나이 섞인 손님층", src: [["jkoreap", "https://jkoreap.com/%EC%9D%BC%EB%B3%B8-%EB%8F%84%EC%BF%84-%EC%8B%A0%EC%A3%BC%EC%BF%A0-%EC%84%B1%EA%B3%B5-100-%ED%98%84%EC%A7%80%EC%9D%B8-%EC%B6%94%EC%B2%9C-%ED%97%8C%ED%8C%85-%ED%8F%AC%EC%B0%A8-10%EA%B3%B3/"]] },
    { g: "meet", name: "HUB 신주쿠 (영국식 펍)", area: "신주쿠", lat: 35.6915, lng: 139.7015, approx: true,
      when: "17:00 – 01:00", price: "저렴", note: "외국인·현지인 섞이는 체인 펍. 대화 트기 쉬움. 시부야·롯폰기에도 지점", src: [["jkoreap", "https://jkoreap.com/%EC%9D%BC%EB%B3%B8-%EB%8F%84%EC%BF%84-%EC%8B%A0%EC%A3%BC%EC%BF%A0-%EC%84%B1%EA%B3%B5-100-%ED%98%84%EC%A7%80%EC%9D%B8-%EC%B6%94%EC%B2%9C-%ED%97%8C%ED%8C%85-%ED%8F%AC%EC%B0%A8-10%EA%B3%B3/"]] },
    { g: "meet", name: "에비스 요코초", area: "에비스", lat: 35.6470, lng: 139.7105, approx: true,
      when: "저녁 ~ 늦게", price: "이자카야 가격대", note: "좁은 포장마차 골목이라 옆 테이블과 합석·대화가 흔함 (일반적 평판, 추정)", src: [["LIVE JAPAN", "https://livejapan.com/ko/in-tokyo/in-pref-tokyo/in-ebisu_nakameguro/article-a0005128/"]] }
  ]
};

(function () {
  const N = window.NIGHT;
  // 스타일 추가
  const css = document.createElement("style");
  css.textContent = `
    .nchips{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}
    .nitem{cursor:pointer;border-left:4px solid}
    .nitem .nm{font-weight:700}
    .nitem .meta{font-size:13px;color:var(--fg2);margin:2px 0 4px}
    .nitem .row{font-size:14px;margin:2px 0}
    .nitem .src{font-size:12px;margin-top:4px}
    .nitem .src a{color:var(--fg2)}
    .rating{display:inline-block;font-size:12px;background:#fab005;color:#000;border-radius:6px;padding:0 6px;margin-left:4px;vertical-align:1px}
    .tipbox{font-size:13px;line-height:1.5}
    .tipbox li{margin:3px 0}`;
  document.head.appendChild(css);

  // 마커 등록 (기존 placeById·markers에 합침)
  N.items.forEach((it, i) => {
    const id = "n" + i, g = N.groups[it.g];
    it.id = id;
    placeById[id] = it;
    const icon = L.divIcon({ className: "", html: `\x3cdiv class="mk" style="background:${g.color}">\x3cspan>${g.icon}\x3c/span>\x3c/div>`, iconSize: [32, 32], iconAnchor: [16, 32], popupAnchor: [0, -30] });
    const q = encodeURIComponent(it.gmaps || it.name.replace(/\(.*?\)/g, "") + " " + it.area);
    markers[id] = L.marker([it.lat, it.lng], { icon, title: it.name }).addTo(map).bindPopup(
      `\x3cdiv class="pop">\x3cb>${esc(it.name)}\x3c/b>\x3cdiv class="nt">${esc(it.when || "")}${it.price ? "\x3cbr>" + esc(it.price) : ""}\x3cbr>${esc(it.note)}${it.approx ? "\x3cbr>\x3ci>위치는 대략적임\x3c/i>" : ""}\x3c/div>
       \x3ca href="https://www.google.com/maps/search/?api=1&query=${q}" target="_blank" rel="noopener">구글맵에서 열기\x3c/a>\x3c/div>`);
  });

  // 탭 추가
  const b = document.createElement("button"); b.textContent = "밤·파티"; b.dataset.id = "night";
  b.onclick = () => showTab("night");
  nav.insertBefore(b, nav.children[1]);
  const el = document.createElement("div"); el.className = "pane"; el.id = "pane-night"; content.appendChild(el);

  const card = it => { const g = N.groups[it.g];
    return `\x3cdiv class="card nitem" data-p="${it.id}" style="border-color:${g.color}">
      \x3cdiv class="nm">${g.icon} ${esc(it.name)}${it.rating ? `\x3cspan class="rating">★ ${esc(it.rating)}\x3c/span>` : ""}\x3c/div>
      \x3cdiv class="meta">${esc(it.area)}${it.when ? " · " + esc(it.when) : ""}\x3c/div>
      ${it.price ? `\x3cdiv class="row">💴 ${esc(it.price)}\x3c/div>` : ""}${it.entry ? `\x3cdiv class="row">🪪 ${esc(it.entry)}\x3c/div>` : ""}
      \x3cdiv class="row">${esc(it.note)}\x3c/div>
      \x3cdiv class="src">출처: ${it.src.map(s => `\x3ca href="${s[1]}" target="_blank" rel="noopener">${esc(s[0])}\x3c/a>`).join(" · ")}\x3c/div>\x3c/div>`; };

  const render = gid => {
    const list = N.items.filter(it => !gid || it.g === gid);
    el.innerHTML = `\x3cdiv class="nchips">\x3cbutton class="chip ${gid ? "" : "on"}" data-g="">전체 ${N.items.length}\x3c/button>${Object.entries(N.groups).map(([k, g]) =>
        `\x3cbutton class="chip ${gid === k ? "on" : ""}" data-g="${k}">${g.icon} ${g.label}\x3c/button>`).join("")}\x3c/div>
      ${gid ? "" : `\x3cdiv class="card tipbox">\x3cb>알아둘 점\x3c/b>\x3cul style="margin:4px 0 0;padding-left:18px">${N.tips.map(t => `\x3cli>${esc(t)}\x3c/li>`).join("")}\x3c/ul>\x3c/div>`}
      ${list.map(card).join("")}\x3cp class="muted">조사일 ${N.updated}. 연말 영업·요금은 가기 전 공식 SNS로 재확인 필요.\x3c/p>`;
    el.querySelectorAll(".chip").forEach(c => c.onclick = () => { render(c.dataset.g); fitAll(N.items.filter(it => !c.dataset.g || it.g === c.dataset.g).map(it => it.id)); });
    el.querySelectorAll(".nitem").forEach(c => c.onclick = e => { if (!e.target.closest("a")) focusPlace(c.dataset.p); });
  };
  render("");
  if (typeof initHash !== "undefined" && initHash === "#night") showTab("night");
})();
