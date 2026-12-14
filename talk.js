// 일본어 회화 페이지: 여행 회화 + 술집 대화 (듣기·크게 보기·즐겨찾기·검색). talk.html이 이 파일만 불러옴
const TALK = {
  travel: {
    label: "✈ 여행 회화",
    sections: [
      ["기본", [
        ["すみません", "스미마센", "저기요 / 죄송합니다"],
        ["ありがとうございます", "아리가토- 고자이마스", "감사합니다"],
        ["韓国から来ました", "칸코쿠카라 키마시타", "한국에서 왔어요"],
        ["日本語は少しだけ話せます", "니홍고와 스코시다케 하나세마스", "일본어는 조금만 할 수 있어요"],
        ["もう一度ゆっくりお願いします", "모- 이치도 윳쿠리 오네가이시마스", "한 번 더 천천히 말해 주세요"],
        ["英語のメニューはありますか", "에-고노 메뉴-와 아리마스카", "영어 메뉴 있어요?"]
      ]],
      ["식당·이자카야", [
        ["二人です", "후타리데스", "두 명이에요"],
        ["予約していないんですが、入れますか", "요야쿠 시테 이나인데스가, 하이레마스카", "예약 안 했는데 들어갈 수 있어요?"],
        ["おすすめは何ですか", "오스스메와 난데스카", "추천 메뉴가 뭐예요?"],
        ["これをください", "코레오 쿠다사이", "이거 주세요"],
        ["生ビールを二つください", "나마비-루오 후타츠 쿠다사이", "생맥주 두 잔 주세요"],
        ["お会計お願いします", "오카이케- 오네가이시마스", "계산해 주세요"],
        ["別々に払えますか", "베츠베츠니 하라에마스카", "따로 계산 돼요?"]
      ]],
      ["쇼핑·결제", [
        ["カードで払えますか", "카-도데 하라에마스카", "카드 돼요?"],
        ["免税できますか", "멘제- 데키마스카", "면세 되나요?"],
        ["袋はいりません", "후쿠로와 이리마센", "봉투 필요 없어요"],
        ["これのMサイズはありますか", "코레노 에무 사이즈와 아리마스카", "이거 M 사이즈 있어요?"]
      ]],
      ["교통·길찾기", [
        ["渋谷駅はどこですか", "시부야 에키와 도코데스카", "시부야역은 어디예요? (역 이름만 바꿔 쓰기)"],
        ["この電車は渋谷に行きますか", "코노 덴샤와 시부야니 이키마스카", "이 전철 시부야 가요?"],
        ["学芸大学駅までお願いします", "가쿠게-다이가쿠 에키마데 오네가이시마스", "(택시) 가쿠게이다이가쿠역까지 가 주세요"],
        ["終電は何時ですか", "슈-덴와 난지데스카", "막차 몇 시예요?"]
      ]],
      ["숙소·게하", [
        ["チェックインお願いします", "첵쿠인 오네가이시마스", "체크인 부탁해요"],
        ["荷物を預かってもらえますか", "니모츠오 아즈캇테 모라에마스카", "짐 맡아 줄 수 있어요?"],
        ["駐車場はありますか", "츄-샤조-와 아리마스카", "주차장 있어요?"]
      ]],
      ["스키장", [
        ["スノーボードのレンタルをお願いします", "스노-보-도노 렌타루오 오네가이시마스", "스노보드 렌탈 부탁해요"],
        ["初心者です", "쇼신샤데스", "초보예요"],
        ["靴のサイズは27センチです", "쿠츠노 사이즈와 니쥬-나나 센치데스", "신발 사이즈는 270이에요"],
        ["リフト券を二枚ください", "리후토켄오 니마이 쿠다사이", "리프트권 두 장 주세요"]
      ]],
      ["렌터카·주유소", [
        ["予約したキムです", "요야쿠시타 키무데스", "예약한 김OO입니다 (성만 바꿔 쓰기)"],
        ["スタッドレスタイヤですか", "스탓도레스 타이야데스카", "스노(겨울) 타이어예요?"],
        ["ETCカードは付いていますか", "이-티-시- 카-도와 츠이테 이마스카", "ETC 카드 달려 있어요?"],
        ["チェーン規制はありますか", "첸- 키세-와 아리마스카", "체인 규제 있어요?"],
        ["レギュラー満タンでお願いします", "레규라- 만탄데 오네가이시마스", "일반유 가득이요"]
      ]],
      ["긴급", [
        ["助けてください", "타스케테 쿠다사이", "도와주세요"],
        ["道に迷いました", "미치니 마요이마시타", "길을 잃었어요"],
        ["財布をなくしました", "사이후오 나쿠시마시타", "지갑을 잃어버렸어요"],
        ["病院はどこですか", "뵤-인와 도코데스카", "병원은 어디예요?"],
        ["警察を呼んでください", "케-사츠오 욘데 쿠다사이", "경찰을 불러 주세요"]
      ]]
    ]
  },
  bar: {
    label: "🍻 술집 대화",
    tip: "상대가 반응이 없거나 불편해 보이면 바로 '깔끔하게 빠지기' 멘트로 물러나기. 술 권하기·사진 찍기는 꼭 먼저 물어보기.",
    sections: [
      ["① 말 걸기", [
        ["乾杯してもいいですか？", "칸파이 시테모 이-데스카", "건배해도 돼요?"],
        ["隣、空いてますか？", "토나리, 아이테마스카", "옆자리 비었어요?"],
        ["何飲んでるんですか？美味しそう", "나니 논데룬데스카? 오이시소-", "뭐 마셔요? 맛있어 보여요"],
        ["ここ、よく来るんですか？", "코코, 요쿠 쿠룬데스카", "여기 자주 와요?"],
        ["よかったら一緒に飲みませんか？", "요캇타라 잇쇼니 노미마센카", "괜찮으면 같이 마실래요?"]
      ]],
      ["② 대화 이어가기", [
        ["お名前聞いてもいいですか？", "오나마에 키-테모 이-데스카", "이름 물어봐도 돼요?"],
        ["東京の人ですか？", "토-쿄-노 히토데스카", "도쿄 사람이에요?"],
        ["おすすめの居酒屋、教えてください", "오스스메노 이자카야, 오시에테 쿠다사이", "추천 이자카야 알려 주세요"],
        ["趣味は何ですか？", "슈미와 난데스카", "취미가 뭐예요?"],
        ["韓国に行ったことありますか？", "칸코쿠니 잇타 코토 아리마스카", "한국 가 본 적 있어요?"],
        ["好きな韓国ドラマありますか？", "스키나 칸코쿠 도라마 아리마스카", "좋아하는 한국 드라마 있어요?"]
      ]],
      ["③ 한국인 컨셉 유머", [
        ["日本語、まだレベル1です", "니홍고, 마다 레베루 이치데스", "일본어 아직 레벨 1이에요"],
        ["翻訳アプリが僕の親友です", "혼야쿠 아푸리가 보쿠노 신유-데스", "번역 앱이 제 절친이에요"],
        ["日本語が下手なのは、緊張してるからです", "니홍고가 헤타나노와, 킨쵸- 시테루카라데스", "일본어 못하는 건 긴장해서예요"],
        ["僕、BTSじゃないです。すみません", "보쿠, 비-티-에스쟈 나이데스. 스미마센", "저 BTS 아니에요. 죄송해요 (자기 디스)"],
        ["韓国ドラマみたいな出会いですね", "칸코쿠 도라마 미타이나 데아이데스네", "한국 드라마 같은 만남이네요"],
        ["ソジュ知ってますか？今度、飲み方教えます", "소쥬 싯테마스카? 콘도, 노미카타 오시에마스", "소주 알아요? 다음에 마시는 법 알려 줄게요"]
      ]],
      ["④ 칭찬·연락처", [
        ["笑顔が素敵ですね", "에가오가 스테키데스네", "웃는 얼굴이 멋져요"],
        ["話してて楽しいです", "하나시테테 타노시-데스", "얘기하는 게 즐거워요"],
        ["その服、似合ってますね", "소노 후쿠, 니앗테마스네", "그 옷 잘 어울리네요"],
        ["よかったらインスタ交換しませんか？", "요캇타라 인스타 코-칸 시마센카", "괜찮으면 인스타 교환할래요?"],
        ["LINE交換してもいいですか？", "라인 코-칸 시테모 이-데스카", "라인 교환해도 돼요?"],
        ["今度、おすすめのお店に連れて行ってください", "콘도, 오스스메노 오미세니 츠레테 잇테 쿠다사이", "다음에 추천 가게 데려가 주세요"]
      ]],
      ["⑤ 깔끔하게 빠지기", [
        ["邪魔してすみません、楽しんでください！", "쟈마 시테 스미마센, 타노신데 쿠다사이", "방해해서 미안해요, 즐거운 시간 보내요!"],
        ["話せてよかったです。ありがとう！", "하나세테 요캇타데스. 아리가토-", "얘기해서 좋았어요. 고마워요!"],
        ["じゃあ、また会えたら！", "쟈-, 마타 아에타라", "그럼, 또 만나면!"],
        ["大丈夫です、気にしないでください", "다이죠-부데스, 키니 시나이데 쿠다사이", "괜찮아요, 신경 쓰지 마세요"]
      ]]
    ]
  }
};

(function () {
  const A = String.fromCharCode(38); // 엔티티 문자 앰퍼샌드
  const esc = s => String(s ?? "").replace(/[&\x3c>"]/g, c => A + ({ "&": "amp", "\x3c": "lt", ">": "gt", '"': "quot" }[c]) + ";");
  const favKey = "tokyo-talk-fav";
  let favs = JSON.parse(localStorage.getItem(favKey) || "[]");
  let mode = location.hash === "#bar" ? "bar" : "travel", query = "", onlyFav = false;

  // 스타일
  const css = document.createElement("style");
  css.textContent = `
    :root{--bg:#fff;--bg2:#f4f5f7;--fg:#1d2129;--fg2:#5f6672;--line:#e3e5e9;--accent:#e03131}
    @media (prefers-color-scheme:dark){:root{--bg:#1b1e24;--bg2:#252932;--fg:#eceef2;--fg2:#a3a9b4;--line:#333844}}
    *{box-sizing:border-box} body{margin:0;background:var(--bg);color:var(--fg);font:18px/1.5 -apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans KR",sans-serif}
    button{font:inherit;color:inherit;cursor:pointer}
    .top{position:sticky;top:0;z-index:5;background:var(--bg);border-bottom:1px solid var(--line);padding:12px 16px 10px}
    .wrap{max-width:820px;margin:0 auto}
    .row1{display:flex;align-items:center;gap:10px}
    .row1 h1{font-size:23px;font-weight:800;margin:0;flex:1}
    .row1 a{font-size:15px;color:var(--fg2);text-decoration:none;font-weight:600}
    .modes{display:flex;gap:8px;margin:10px 0 8px}
    .modes button{flex:1;border:0;border-radius:12px;padding:10px;background:var(--bg2);font-weight:700;font-size:17px}
    .modes button.on{background:var(--fg);color:var(--bg)}
    .tools{display:flex;gap:8px}
    .tools input{flex:1;min-width:0;font:inherit;font-size:16px;padding:9px 12px;border:1px solid var(--line);border-radius:10px;background:var(--bg);color:var(--fg)}
    .tools button{border:1px solid var(--line);background:var(--bg);border-radius:10px;padding:0 12px;font-size:16px;font-weight:600;white-space:nowrap}
    .tools button.on{background:#fab005;color:#000;border-color:#fab005}
    .chips{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin-top:10px}
    .chips::-webkit-scrollbar{display:none}
    .chips button{flex:none;border:0;border-radius:999px;padding:6px 12px;background:var(--bg2);font-size:15px;font-weight:600}
    main{padding:8px 16px 40px}
    h2{font-size:19px;font-weight:800;margin:22px 0 8px}
    .tip{background:var(--bg2);border-radius:12px;padding:10px 14px;font-size:15px;margin-top:14px}
    .card{background:var(--bg2);border-radius:14px;padding:12px 14px 10px;margin-bottom:10px}
    .card .t{flex:1;min-width:0}
    .ja{font-size:21px;font-weight:800;line-height:1.35}
    :root{--pr:#1864ab} @media (prefers-color-scheme:dark){:root{--pr:#74c0fc}}
    .pr{font-size:16px;color:var(--pr);font-weight:600;margin-top:2px}
    .mn{font-size:16px;color:var(--fg2);margin-top:2px}
    .btns{display:flex;gap:6px;justify-content:flex-end;margin-top:6px}
    .btns button{width:44px;height:38px;border:0;border-radius:10px;background:var(--bg);font-size:18px}
    .btns button.fav.on{background:#fab005}
    .empty{color:var(--fg2);text-align:center;padding:40px 0}
    #big{position:fixed;inset:0;z-index:20;background:#000;color:#fff;display:none;flex-direction:column;justify-content:center;align-items:center;padding:24px;text-align:center}
    #big.on{display:flex}
    #big .ja{font-size:clamp(34px,9vw,72px);line-height:1.3}
    #big .pr{font-size:22px;color:#74c0fc;margin-top:16px}
    #big .mn{font-size:20px;color:#adb5bd}
    .from{display:inline-block;font-size:13px;font-weight:700;color:var(--fg2);border:1px solid var(--line);border-radius:999px;padding:1px 9px;margin-bottom:4px}
    #bigSay{margin-top:28px;border:0;border-radius:14px;padding:12px 26px;background:#fff;color:#000;font-size:20px;font-weight:700}
    #big .hint{position:absolute;bottom:20px;font-size:14px;color:#868e96}`;
  document.head.appendChild(css);

  document.body.innerHTML = `
    \x3cdiv class="top">\x3cdiv class="wrap">
      \x3cdiv class="row1">\x3ch1>🗣 일본어 회화\x3c/h1>\x3ca href="./">← 지도로\x3c/a>\x3c/div>
      \x3cdiv class="modes">\x3cbutton data-m="travel">\x3c/button>\x3cbutton data-m="bar">\x3c/button>\x3c/div>
      \x3cdiv class="tools">\x3cinput id="q" type="search" placeholder="검색 (한국어·일본어·발음)">\x3cbutton id="favBtn">★ 즐겨찾기\x3c/button>\x3c/div>
      \x3cdiv class="chips" id="chips">\x3c/div>
    \x3c/div>\x3c/div>
    \x3cmain>\x3cdiv class="wrap" id="list">\x3c/div>\x3c/main>
    \x3cdiv id="big">\x3cdiv class="ja">\x3c/div>\x3cdiv class="pr">\x3c/div>\x3cdiv class="mn">\x3c/div>\x3cbutton id="bigSay">🔊 다시 듣기\x3c/button>\x3cdiv class="hint">화면을 누르거나 Esc를 누르면 닫힘\x3c/div>\x3c/div>`;
  document.querySelectorAll(".modes button").forEach(b => { b.textContent = TALK[b.dataset.m].label; b.onclick = () => { // 모드를 고르면 검색·즐겨찾기 필터를 풀고 그 모드 전체를 보여줌
    mode = b.dataset.m; query = ""; onlyFav = false;
    document.getElementById("q").value = ""; document.getElementById("favBtn").classList.remove("on");
    history.replaceState(null, "", "#" + mode); render(); scrollTo(0, 0); }; });
  document.getElementById("q").oninput = e => { query = e.target.value.trim().toLowerCase(); render(); };
  document.getElementById("favBtn").onclick = e => { onlyFav = !onlyFav; e.target.classList.toggle("on", onlyFav); render(); };
  const big = document.getElementById("big");
  const closeBig = () => { big.classList.remove("on"); if ("speechSynthesis" in window) speechSynthesis.cancel(); };
  big.onclick = closeBig;
  document.getElementById("bigSay").onclick = e => { e.stopPropagation(); speak(big.children[0].textContent); };
  addEventListener("keydown", e => { if (e.key === "Escape" && big.classList.contains("on")) closeBig(); });

  // 일본어 음성 (기기 내장 음성 사용)
  function speak(text) {
    if (!("speechSynthesis" in window)) { alert("이 브라우저는 음성 재생을 지원하지 않음"); return; }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "ja-JP"; u.rate = 0.9;
    const v = speechSynthesis.getVoices().find(v => v.lang && v.lang.startsWith("ja"));
    if (v) u.voice = v;
    speechSynthesis.speak(u);
  }

  function render() {
    const all = !!query || onlyFav; // 검색·즐겨찾기는 두 모드 전체에서 찾음
    document.querySelectorAll(".modes button").forEach(b => b.classList.toggle("on", !all && b.dataset.m === mode));
    const M = TALK[mode];
    const match = p => (!query || p.join(" ").toLowerCase().includes(query)) && (!onlyFav || favs.includes(p[0]));
    const secs = (all ? Object.keys(TALK) : [mode]).flatMap(m => TALK[m].sections.map(([name, ps]) => [name, ps.filter(match), TALK[m].label])).filter(([, ps]) => ps.length);
    document.getElementById("chips").innerHTML = secs.map(([n], i) => `\x3cbutton data-i="${i}">${esc(n)}\x3c/button>`).join("");
    document.querySelectorAll("#chips button").forEach(b => b.onclick = () => { // 고정 헤더에 제목이 가리지 않게 헤더 높이만큼 덜 내림
      const h = document.getElementById("s" + b.dataset.i);
      scrollTo({ top: h.getBoundingClientRect().top + scrollY - document.querySelector(".top").offsetHeight - 12, behavior: "smooth" });
    });
    const list = document.getElementById("list");
    list.innerHTML = (M.tip && !all ? `\x3cdiv class="tip">💡 ${esc(M.tip)}\x3c/div>` : "") + (secs.length ? secs.map(([name, ps, label], i) =>
      `\x3ch2 id="s${i}">${esc(name)}\x3c/h2>` + ps.map(p => `\x3cdiv class="card">\x3cdiv class="t">${all ? `\x3cdiv class="from">${esc(label)}\x3c/div>` : ""}\x3cdiv class="ja">${esc(p[0])}\x3c/div>\x3cdiv class="pr">${esc(p[1])}\x3c/div>\x3cdiv class="mn">${esc(p[2])}\x3c/div>\x3c/div>
        \x3cdiv class="btns">\x3cbutton class="say" data-ja="${esc(p[0])}" title="듣기">🔊\x3c/button>\x3cbutton class="show" data-ja="${esc(p[0])}" title="크게 보여주기">⛶\x3c/button>\x3cbutton class="fav ${favs.includes(p[0]) ? "on" : ""}" data-ja="${esc(p[0])}" title="즐겨찾기">★\x3c/button>\x3c/div>\x3c/div>`).join("")).join("")
      : `\x3cdiv class="empty">${onlyFav && !query ? "즐겨찾기한 문장이 없음. ★를 눌러 모아두면 됨" : "검색 결과 없음"}\x3c/div>`);
    const find = ja => secs.flatMap(s => s[1]).find(p => p[0] === ja);
    list.querySelectorAll(".say").forEach(b => b.onclick = () => speak(b.dataset.ja));
    list.querySelectorAll(".show").forEach(b => b.onclick = () => { const p = find(b.dataset.ja); big.children[0].textContent = p[0]; big.children[1].textContent = p[1]; big.children[2].textContent = p[2]; big.classList.add("on"); speak(p[0]); });
    list.querySelectorAll(".fav").forEach(b => b.onclick = () => {
      const ja = b.dataset.ja;
      favs = favs.includes(ja) ? favs.filter(x => x !== ja) : favs.concat(ja);
      localStorage.setItem(favKey, JSON.stringify(favs));
      b.classList.toggle("on");
      if (onlyFav) render();
    });
  }
  render();
})();
