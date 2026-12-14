// 날짜별 보기: 지도 위 날짜 바 + 일정 탭 날짜 클릭 → 그날 장소를 번호와 직선 화살표로 연결 (nightlife.js 뒤에 로드)
(function () {
  const wd = ["일", "월", "화", "수", "목", "금", "토"];
  const layer = L.layerGroup().addTo(map);
  let current = "";

  // 스타일
  const css = document.createElement("style");
  css.textContent = `
    #daybar{position:fixed;z-index:950;top:12px;left:calc(var(--panel-w) + 24px);right:68px;display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding:2px}
    #daybar::-webkit-scrollbar{display:none}
    #panel.hidden ~ #daybar{left:140px}
    #daybar button{flex:none;border:0;border-radius:999px;padding:7px 12px;background:var(--bg);box-shadow:var(--shadow);font-size:14px;white-space:nowrap}
    #daybar button.on{background:var(--fg);color:var(--bg);font-weight:600}
    #daybar button.has::after{content:"";display:inline-block;width:6px;height:6px;border-radius:50%;background:#e8590c;margin-left:5px;vertical-align:2px}
    .num{width:28px;height:28px;border-radius:50%;background:#1d2129;color:#fff;border:2px solid #fff;display:grid;place-items:center;font-weight:700;font-size:14px;box-shadow:0 2px 6px rgba(0,0,0,.4)}
    :root{--rt:#1d2129}
    @media (prefers-color-scheme:dark){:root{--rt:#ffd43b}} /* 어두운 지도에서도 보이는 동선 색 */
    path.rt-line{stroke:var(--rt)}
    .rt-arrow{width:0;height:0;border-left:9px solid var(--rt);border-top:6px solid transparent;border-bottom:6px solid transparent}
    .leg{transform:translate(-50%,14px);white-space:nowrap;background:var(--bg);color:var(--fg);border:1px solid var(--line);border-radius:8px;padding:2px 7px;font-size:12px;box-shadow:0 1px 4px rgba(0,0,0,.2);width:max-content}
    .day .d{cursor:pointer}
    .day.sel{background:var(--bg2);border-radius:10px}
    #daytoast{position:fixed;z-index:960;left:50%;top:60px;transform:translateX(-50%);background:var(--fg);color:var(--bg);padding:8px 14px;border-radius:10px;font-size:14px;display:none}
    @media (max-width:720px){#daybar{left:12px;right:64px}}`;
  document.head.appendChild(css);

  // 날짜 바
  const bar = document.createElement("div"); bar.id = "daybar";
  const toast = document.createElement("div"); toast.id = "daytoast";
  document.body.append(bar, toast);
  const routeOf = d => {
    const ids = d.route || d.items.map(i => i.place).filter(Boolean);
    return ids.filter((id, i) => placeById[id] && ids[i - 1] !== id); // 없는 id·연속 중복 제거
  };
  bar.innerHTML = `\x3cbutton data-d="" class="on">전체\x3c/button>` + T.days.map(d => {
    const dt = new Date(d.date + "T00:00:00");
    return `\x3cbutton data-d="${d.date}" class="${routeOf(d).length ? "has" : ""}">${dt.getMonth() + 1}/${dt.getDate()}(${wd[dt.getDay()]})\x3c/button>`;
  }).join("");
  bar.querySelectorAll("button").forEach(b => b.onclick = () => selectDay(b.dataset.d === current ? "" : b.dataset.d));

  // 화살표: 두 점 사이 중간에 진행 방향으로 회전한 삼각형
  function draw(ids, legs) {
    legs = legs || [];
    layer.clearLayers();
    const pts = ids.map(id => [placeById[id].lat, placeById[id].lng]);
    for (let i = 0; pts.length - 1 > i; i++) {
      L.polyline([pts[i], pts[i + 1]], { className: "rt-line", weight: 3, opacity: .85, dashArray: "6 6" }).addTo(layer);
      const a = map.latLngToLayerPoint(pts[i]), b = map.latLngToLayerPoint(pts[i + 1]);
      if (legs[i]) L.marker(map.layerPointToLatLng(a.add(b).divideBy(2)), { interactive: false, icon: L.divIcon({ className: "", iconSize: null, html: `\x3cdiv class="leg"${ids[i + 1] === ids[i - 1] ? ' style="margin-top:30px"' : ""}>${esc(legs[i])}\x3c/div>` }) }).addTo(layer);
      if (30 > a.distanceTo(b)) continue; // 너무 가까우면 화살표 생략
      const deg = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
      const mid = map.layerPointToLatLng(a.add(b).divideBy(2));
      L.marker(mid, { interactive: false, icon: L.divIcon({ className: "", iconSize: [9, 12], iconAnchor: [4, 6], html: `\x3cdiv class="rt-arrow" style="transform:rotate(${deg}deg)">\x3c/div>` }) }).addTo(layer);
    }
    // 같은 장소를 여러 번 들르면 번호를 합쳐 표시 (예: 1·4)
    const nums = {};
    ids.forEach((id, i) => (nums[id] = nums[id] || []).push(i + 1));
    Object.entries(nums).forEach(([id, n]) => {
      const p = placeById[id];
      L.marker([p.lat, p.lng], { zIndexOffset: 1000, icon: L.divIcon({ className: "", iconSize: [28, 28], iconAnchor: [14, 46], html: `\x3cdiv class="num" style="${n.length > 1 ? "width:max-content;min-width:28px;padding:0 7px;border-radius:14px" : ""}">${n.join("·")}\x3c/div>` }) })
        .on("click", () => markers[id].openPopup()).addTo(layer);
    });
  }

  function selectDay(date) {
    current = date;
    map.off("moveend", focusPlace.open); // 직전에 누른 장소의 팝업이 늦게 뜨지 않게 함
    map.closePopup();
    bar.querySelectorAll("button").forEach(b => b.classList.toggle("on", b.dataset.d === date));
    document.querySelectorAll("#pane-plan .day").forEach(el => el.classList.toggle("sel", el.dataset.date === date));
    const d = T.days.find(x => x.date === date);
    const ids = d ? routeOf(d) : [];
    Object.entries(markers).forEach(([id, m]) => m.setOpacity(!date || ids.includes(id) ? 1 : .25));
    layer.clearLayers();
    if (!date) { fitAll(); return; }
    bar.querySelector(`[data-d="${date}"]`)?.scrollIntoView({ inline: "center", block: "nearest" });
    document.querySelector(`#pane-plan .day[data-date="${date}"]`)?.scrollIntoView({ block: "nearest" });
    if (!ids.length) { toast.textContent = "이 날은 아직 지도에 표시할 장소가 없음"; toast.style.display = "block"; setTimeout(() => toast.style.display = "none", 1800); return; }
    if (ids.length === 1) { focusPlace(ids[0]); return; }
    // 화면 범위가 그대로면 moveend가 즉시 발생하므로 fitAll보다 먼저 등록
    map.once("moveend", () => current === date && draw(ids, d.legs));
    fitAll(ids);
  }
  map.on("zoomend", () => { const d = T.days.find(x => x.date === current); if (d && routeOf(d).length > 1) draw(routeOf(d), d.legs); });

  // 일정 탭: 날짜 숫자를 누르면 그날 보기
  document.querySelector("#pane-plan").addEventListener("click", e => {
    const day = e.target.closest(".day");
    if (day && e.target.closest(".d")) selectDay(day.dataset.date === current ? "" : day.dataset.date);
  });
  window.selectDay = selectDay;
})();
