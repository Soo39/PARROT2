/* =========================================================
   앵무새 크기 체감 웹 — 데이터 & 로직
   순수 JavaScript (의존성 없음)
   ========================================================= */

/* ---------------------------------------------------------
   1) 앵무새 데이터
   length_cm : 부리 끝 ~ 꼬리 끝까지의 평균 몸길이(cm)
   palette   : SVG 일러스트 색상
   crest     : 머리 깃(볏) 유무
   --------------------------------------------------------- */
const PARROTS = [
  {
    id: "lovebird",
    name: "모란앵무",
    en: "Lovebird",
    length_cm: 15,
    crest: false,
    note: "손바닥에 쏙 들어오는 작은 앵무새. 짝과 꼭 붙어 지내요.",
    palette: { body: "#3fae5a", belly: "#9ad17f", wing: "#2e8b49", face: "#ef6a5a", beak: "#d9d9d9", tail: "#2e8b49", tailDark: "#236b39" }
  },
  {
    id: "cockatiel",
    name: "왕관앵무",
    en: "Cockatiel",
    length_cm: 32,
    crest: true,
    note: "노란 볏과 동그란 볼 무늬가 매력. 휘파람을 잘 따라 해요.",
    palette: { body: "#9a9a9a", belly: "#c9c9c9", wing: "#7d7d7d", face: "#f3d34a", beak: "#bdbdbd", tail: "#6f6f6f", tailDark: "#565656", cheek: "#f08a3c", crestColor: "#f3d34a" }
  },
  {
    id: "conure",
    name: "코뉴어앵무",
    en: "Conure",
    length_cm: 26,
    crest: false,
    note: "초록 몸에 회색 가슴과 붉은 꼬리가 매력인 작은 앵무새.",
    palette: { body: "#4a9e54", belly: "#aeb4b2", wing: "#357a3e", face: "#4a9e54", beak: "#3a3a3a", tail: "#7a3326", tailDark: "#5c2620" }
  },
  {
    id: "quaker",
    name: "퀘이커앵무",
    en: "Quaker Parrot",
    length_cm: 29,
    crest: false,
    note: "회색 이마와 가슴을 가진 영리하고 수다스러운 앵무새.",
    palette: { body: "#5aa85f", belly: "#c7cfcf", wing: "#3f8a45", face: "#cdd4d4", beak: "#caa15e", tail: "#3f8a45", tailDark: "#2f6b34" }
  },
  {
    id: "grey",
    name: "회색앵무",
    en: "African Grey",
    length_cm: 33,
    crest: false,
    note: "지능이 높기로 유명. 빨간 꼬리가 포인트예요.",
    palette: { body: "#a7a7a7", belly: "#cfcfcf", wing: "#8a8a8a", face: "#dcdcdc", beak: "#3a3a3a", tail: "#d2453a", tailDark: "#a8332b" }
  },
  {
    id: "sunconure",
    name: "태양앵무",
    en: "Sun Conure",
    length_cm: 30,
    crest: false,
    note: "노을빛 깃털이 화려해요. 목소리가 큰 편이랍니다.",
    palette: { body: "#f2a32c", belly: "#f4d23f", wing: "#e87a2a", face: "#f4d23f", beak: "#2b2b2b", tail: "#3f8f4f", tailDark: "#2f6b3a" }
  },
  {
    id: "ringneck",
    name: "인도목도리앵무",
    en: "Indian Ringneck",
    length_cm: 40,
    crest: false,
    note: "긴 꼬리와 목의 띠무늬가 우아해요.",
    palette: { body: "#46b14f", belly: "#83cf7f", wing: "#359040", face: "#5fc06a", beak: "#d24a4a", tail: "#2f7e3a", tailDark: "#235f2c" }
  },
  {
    id: "cockatoo",
    name: "코카투",
    en: "Cockatoo",
    length_cm: 45,
    crest: true,
    note: "노란 볏을 활짝 펼치는 새하얀 앵무새예요.",
    palette: { body: "#fbfbfb", belly: "#ffffff", wing: "#ededed", face: "#ffffff", beak: "#5b5b5b", tail: "#ececec", tailDark: "#d4d4d4", crestColor: "#f4d34a" }
  },
  {
    id: "amazon",
    name: "아마존앵무",
    en: "Amazon Parrot",
    length_cm: 38,
    crest: false,
    note: "통통한 초록 몸에 또렷한 이마 무늬가 있어요.",
    palette: { body: "#3da34a", belly: "#7bc06f", wing: "#2d8038", face: "#f0d84a", beak: "#9a9a9a", tail: "#2a7333", tailDark: "#1f5727" }
  },
  {
    id: "bluegold",
    name: "청금강앵무",
    en: "Blue-and-gold Macaw",
    length_cm: 85,
    crest: false,
    note: "팔 길이만큼 커다란 대형 앵무. 파랑·노랑이 선명해요.",
    palette: { body: "#2f7bd6", belly: "#f1c542", wing: "#2861ab", face: "#f4f4f4", beak: "#2b2b2b", tail: "#2861ab", tailDark: "#1d4a82" }
  }
];

/* ---------------------------------------------------------
   2) 앵무새 SVG 일러스트 생성
   - 측면에서 횃대에 앉은 모습 (부리는 왼쪽)
   - palette 색상으로 종마다 다른 느낌
   --------------------------------------------------------- */
/* 앵무새 본체 도형 (viewBox 0..220 x 0..240, 발 기준점 ≈ (100,196), 부리는 왼쪽) */
function parrotInner(p) {
  const c = p.palette;
  const crest = p.crest
    ? `
      <path d="M70 44 Q66 14 78 18 Q74 34 86 30 Q82 48 70 44 Z"
            fill="${c.crestColor || c.face}"/>
      <path d="M84 40 Q86 16 96 24 Q90 40 100 42 Q92 54 84 46 Z"
            fill="${c.crestColor || c.face}" opacity="0.85"/>`
    : "";
  const cheek = c.cheek
    ? `<circle cx="60" cy="84" r="9" fill="${c.cheek}"/>`
    : "";

  return `
      <!-- 꼬리 -->
      <path d="M122 150 L182 226 L158 230 L108 166 Z" fill="${c.tail}"/>
      <path d="M132 150 L156 232 L136 234 L100 172 Z" fill="${c.tailDark}"/>
      <!-- 몸통 -->
      <ellipse cx="104" cy="132" rx="50" ry="60" fill="${c.body}"/>
      <!-- 배 -->
      <ellipse cx="92" cy="144" rx="30" ry="44" fill="${c.belly}"/>
      <!-- 날개 -->
      <path d="M124 92 Q160 122 138 182 Q116 154 114 112 Z" fill="${c.wing}"/>
      <path d="M126 110 Q150 132 136 172" stroke="${c.tailDark}" stroke-width="2"
            fill="none" opacity="0.4"/>
      <!-- 발 -->
      <path d="M92 188 L92 200 M100 188 L100 200 M108 188 L108 200"
            stroke="#6f5230" stroke-width="4" stroke-linecap="round"/>
      ${crest}
      <!-- 머리 -->
      <circle cx="80" cy="78" r="35" fill="${c.body}"/>
      <!-- 얼굴 패치 -->
      <circle cx="70" cy="84" r="21" fill="${c.face}"/>
      ${cheek}
      <!-- 부리 (갈고리) -->
      <path d="M48 72 Q26 76 38 92 Q50 102 62 94 Q70 86 64 78 Q58 70 48 72 Z"
            fill="${c.beak}"/>
      <path d="M40 88 Q48 98 60 94" stroke="#00000022" stroke-width="2" fill="none"/>
      <!-- 눈 -->
      <circle cx="76" cy="68" r="6.5" fill="#26221f"/>
      <circle cx="78" cy="65.5" r="2" fill="#ffffff"/>`;
}

function buildParrotSVG(p, includePerch = true, grain = true) {
  const perch = includePerch
    ? `
      <rect x="34" y="196" width="152" height="11" rx="5.5" fill="#8a6a44"/>
      <rect x="34" y="196" width="152" height="4"  rx="2"   fill="#a07f55"/>`
    : "";

  return `
  <svg class="parrot" viewBox="0 0 220 240" xmlns="http://www.w3.org/2000/svg"
       role="img" aria-label="${p.name} 일러스트">
    <defs>
      <filter id="grain-${p.id}">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" result="n"/>
        <feColorMatrix in="n" type="matrix"
          values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.06 0"/>
        <feComposite operator="in" in2="SourceGraphic"/>
      </filter>
      <clipPath id="clip-${p.id}"><rect width="220" height="240"/></clipPath>
    </defs>
    <g clip-path="url(#clip-${p.id})">
      ${perch}
      ${parrotInner(p)}
      ${grain ? `<rect width="220" height="240" filter="url(#grain-${p.id})" opacity="0.5"/>` : ""}
    </g>
  </svg>`;
}

/* ---------------------------------------------------------
   2-b) 비교 장면 — 흰 배경 + 횃대 + 사람(165cm) + 앵무새들
   좌표 단위 = cm (y는 위에서 아래로). 앵무새는 클릭 가능.
   --------------------------------------------------------- */
const SCENE = {
  TOP_PAD: 14, LABEL_H: 12,
  HUMAN_H: 165, HUMAN_CX: 30,
  PERCH_FROM_GROUND: 88,   // 횃대 높이(바닥에서 cm)
  FIRST_X: 66,             // 첫 앵무새 시작 x (사람 오른쪽)
  GAP: 20, SIDE_PAD: 8
};

/* 사람 픽토그램 (키 165cm, 앞치마 착용) — 회색 톤으로 통일 */
function humanFigure(cx, g) {
  const top = g - SCENE.HUMAN_H;
  const body = "#868b87", apron = "#575c59";     // 모두 회색 계열
  const legH = SCENE.HUMAN_H - 90;
  return `
    <g fill="${body}">
      <circle cx="${cx}" cy="${top+10}" r="10"/>
      <rect x="${cx-18}" y="${top+24}" width="36" height="20" rx="10"/>
      <rect x="${cx-11}" y="${top+34}" width="22" height="64" rx="9"/>
      <rect x="${cx-21}" y="${top+30}" width="8.5" height="52" rx="4.25"/>
      <rect x="${cx+12.5}" y="${top+30}" width="8.5" height="52" rx="4.25"/>
      <rect x="${cx-10}" y="${top+90}" width="8.5" height="${legH}" rx="4.25"/>
      <rect x="${cx+1.5}" y="${top+90}" width="8.5" height="${legH}" rx="4.25"/>
    </g>
    <!-- 앞치마 (같은 회색 톤, 약간 진하게) -->
    <g fill="${apron}">
      <path d="M${cx-7} ${top+39} L${cx-11} ${top+24}" stroke="${apron}" stroke-width="3.4" stroke-linecap="round" fill="none"/>
      <path d="M${cx+7} ${top+39} L${cx+11} ${top+24}" stroke="${apron}" stroke-width="3.4" stroke-linecap="round" fill="none"/>
      <path d="M${cx-8} ${top+38} L${cx+8} ${top+38}
               L${cx+9} ${top+56} L${cx+13} ${top+70}
               L${cx+13} ${top+118} L${cx-13} ${top+118}
               L${cx-13} ${top+70} L${cx-9} ${top+56} Z"/>
      <rect x="${cx-13}" y="${top+69}" width="26" height="3.6" rx="0.6"/>
    </g>
    <text x="${cx}" y="${top - 5}" text-anchor="middle" font-size="6" fill="#6a766d" font-weight="700">사람 165cm</text>`;
}

/* 횃대(나뭇가지) — 가로로 가로지름 */
function perchBranch(x1, x2, y) {
  return `
    <rect x="${x1}" y="${(y - 2.6).toFixed(2)}" width="${(x2 - x1).toFixed(2)}" height="5.2" rx="2.6" fill="#8a6a44"/>
    <rect x="${x1}" y="${(y - 2.6).toFixed(2)}" width="${(x2 - x1).toFixed(2)}" height="1.8" rx="0.9" fill="#a07f55"/>`;
}

/* 앵무새: 발(100,196)을 횃대 (cx, perchY)에 맞춤. 클릭 가능. */
function parrotOnPerch(p, cx, perchY) {
  const s = p.length_cm / 240;
  const tx = cx - 100 * s;
  const ty = perchY - 196 * s;
  return `
    <g class="bird" data-id="${p.id}" tabindex="0" role="button" aria-label="${p.name} 정보 보기"
       transform="translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${s.toFixed(4)})">
      <rect class="bird-hit" x="8" y="6" width="204" height="236" rx="22"/>
      ${parrotInner(p)}
    </g>`;
}

/* 비교 장면 SVG 생성 (parrots: 앵무새 객체 배열) */
function buildPerchScene(parrots) {
  const S = SCENE;
  const g = S.TOP_PAD + S.HUMAN_H;          // 바닥선 y
  const perchY = g - S.PERCH_FROM_GROUND;   // 횃대 y

  let x = S.FIRST_X;
  const placed = parrots.map(p => {
    const w = (220 * p.length_cm / 240) + S.GAP;
    const cx = x + w / 2;
    x += w;
    return { p, cx };
  });
  const W = Math.max(x + S.SIDE_PAD, 96);
  const H = g + S.LABEL_H;

  const birds = placed.map(it => parrotOnPerch(it.p, it.cx, perchY)).join("");
  const names = placed.map(it =>
    `<text x="${it.cx.toFixed(1)}" y="${g + 8}" text-anchor="middle" font-size="5" fill="#2c3a30" font-weight="700">${it.p.name}</text>`
  ).join("");

  return `
  <svg class="scene-svg perch-svg" viewBox="0 0 ${W.toFixed(1)} ${H.toFixed(1)}"
       data-w="${W.toFixed(2)}" data-h="${H.toFixed(2)}"
       xmlns="http://www.w3.org/2000/svg" role="img" aria-label="앵무새 크기 비교 장면">
    <line x1="0" y1="${g}" x2="${W}" y2="${g}" stroke="#eef2ed" stroke-width="1"/>
    ${humanFigure(S.HUMAN_CX, g)}
    ${perchBranch(4, W - 4, perchY)}
    ${birds}
    ${names}
  </svg>`;
}

/* ---------------------------------------------------------
   3) 갤러리(첫 페이지) 렌더링
   --------------------------------------------------------- */
function renderGallery() {
  const grid = document.getElementById("gallery");
  grid.innerHTML = PARROTS.map(p => `
    <button class="card" data-id="${p.id}" aria-pressed="false" aria-label="${p.name} 선택">
      <span class="card__check" aria-hidden="true">✓</span>
      <div class="card__art">${buildParrotSVG(p)}</div>
      <div class="card__meta">
        <span class="card__name">${p.name}</span>
        <span class="card__size">약 ${p.length_cm} cm</span>
      </div>
    </button>
  `).join("");

  grid.querySelectorAll(".card").forEach(btn => {
    btn.addEventListener("click", () => toggleSelect(btn.dataset.id));
  });
  updateSelectionUI();
}

/* ---------------------------------------------------------
   4) 1페이지: 앵무새 선택 (최대 3개)
   --------------------------------------------------------- */
const MAX_SELECT = 3;
let selectedIds = [];

function toggleSelect(id) {
  const i = selectedIds.indexOf(id);
  if (i >= 0) {
    selectedIds.splice(i, 1);
  } else {
    if (selectedIds.length >= MAX_SELECT) { flashLimit(); return; }
    selectedIds.push(id);
  }
  updateSelectionUI();
}

function updateSelectionUI() {
  document.querySelectorAll(".card").forEach(c => {
    const on = selectedIds.includes(c.dataset.id);
    c.classList.toggle("card--selected", on);
    c.setAttribute("aria-pressed", on ? "true" : "false");
  });
  const n = selectedIds.length;
  const btn = document.getElementById("go-compare-btn");
  btn.disabled = n === 0;
  btn.textContent = n === 0 ? "앵무새 보러가기 →" : `앵무새 보러가기 (${n}/${MAX_SELECT}) →`;
  const hint = document.getElementById("select-hint");
  hint.classList.remove("select-hint--warn");
  hint.textContent = `비교할 앵무새를 최대 ${MAX_SELECT}개까지 선택하세요`;
}

function flashLimit() {
  const hint = document.getElementById("select-hint");
  hint.textContent = `최대 ${MAX_SELECT}개까지 선택할 수 있어요`;
  hint.classList.add("select-hint--warn");
}

/* ‘앵무새 보러가기’ — 선택한 앵무새 id를 들고 비교 페이지로 이동 */
function goToCompare() {
  if (selectedIds.length === 0) return;
  window.location.href = "compare.html?ids=" + encodeURIComponent(selectedIds.join(","));
}

/* ---------------------------------------------------------
   5) 2페이지: 횃대 비교 장면 + 앵무새 정보
   --------------------------------------------------------- */
let comparedParrots = [];

function renderPerchScene() {
  document.getElementById("scene").innerHTML = buildPerchScene(comparedParrots);
  layoutScene();
}

/* 장면 전체가 한 화면에 보이도록 축척 */
function layoutScene() {
  const svg = document.querySelector("#scene svg");
  if (!svg) return;
  const W = parseFloat(svg.dataset.w), H = parseFloat(svg.dataset.h);
  const stage = svg.closest(".perch-stage");
  const availW = (stage ? stage.clientWidth : window.innerWidth) - 12;
  const availH = Math.max(window.innerHeight - 360, 280);
  const scale = Math.min(availW / W, availH / H);
  svg.style.width = (W * scale) + "px";
  svg.style.height = (H * scale) + "px";
}

/* 클릭한 앵무새 정보 표시 */
function showBirdInfo(id) {
  const p = PARROTS.find(x => x.id === id);
  if (!p) return;
  document.querySelectorAll("#scene .bird").forEach(b =>
    b.classList.toggle("bird--active", b.dataset.id === id));
  document.getElementById("bird-info").innerHTML = `
    <div class="info-head">
      <span class="info-name">${p.name}</span>
      <span class="info-en">${p.en}</span>
      <span class="info-size">약 ${p.length_cm} cm</span>
    </div>
    <p class="info-note">${p.note}</p>`;
}

/* 비교 페이지 초기화: URL ?ids=a,b,c 의 앵무새를 횃대에 올림 */
function initComparePage() {
  const params = new URLSearchParams(window.location.search);
  comparedParrots = (params.get("ids") || "")
    .split(",")
    .map(s => s.trim())
    .map(id => PARROTS.find(p => p.id === id))
    .filter(Boolean)
    .slice(0, MAX_SELECT);

  renderPerchScene();

  const scene = document.getElementById("scene");
  scene.addEventListener("click", (e) => {
    const g = e.target.closest(".bird");
    if (g) showBirdInfo(g.dataset.id);
  });
  scene.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const g = e.target.closest(".bird");
      if (g) { e.preventDefault(); showBirdInfo(g.dataset.id); }
    }
  });
  window.addEventListener("resize", layoutScene);
}

/* ---------------------------------------------------------
   6) 초기화 / 이벤트 바인딩 (페이지별)
   --------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("gallery")) {
    // 1페이지: 도감 + 선택
    renderGallery();
    document.getElementById("go-compare-btn").addEventListener("click", goToCompare);
  }
  if (document.getElementById("scene")) {
    // 2페이지: 비교 차트
    initComparePage();
  }
});
