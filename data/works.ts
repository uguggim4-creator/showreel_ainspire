export interface Work {
  id: string;
  title: string;
  client: string;
  category: string;
  year: number;
  duration: string;
  description: string;
  thumbnail: string;
  thumbnailColor: string;
  videoUrl?: string;
  youtubeId?: string;
  pinned?: boolean;
}

const yt = (id: string) => `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;

const workList: Work[] = [
  // ── 히어로 영상 (맨 앞) ──
  {
    id: "marcels-heart",
    title: "마르셀의 심장",
    client: "AInspire × Bokun Sim / Yuri Oh",
    category: "AI Short Film",
    year: 2026,
    duration: "15:39",
    description:
      "마르셀의 심장은 몸 밖에 있습니다. 엑소카르디아 환자인 그의 심장은 그를 사랑하는 누군가의 손에서만 제대로 뜁니다. 영화는 그가 심장을 담은 상자를 잃어버리는 순간 시작됩니다. 오스카 퀄리파잉 영화제 AI 부문을 비롯해 10개 영화제에서 수상한 감독과 공동 협업한 15분 AI 단편영화 — 남프랑스의 오래된 마을을 AI로 해체하고 재건해 지도에 없는 마을 하나를 새로 세웠습니다.",
    youtubeId: "R4VIwBSSQrQ",
    thumbnail: yt("R4VIwBSSQrQ"),
    thumbnailColor: "from-amber-900 via-orange-800 to-stone-900",
    pinned: true,
  },
  {
    id: "what-the-water-held",
    title: "구조 — WHAT THE WATER HELD",
    client: "AInspire Original",
    category: "AI Short Film",
    year: 2026,
    duration: "03:44",
    description:
      "수영장 바닥의 의자에 한 남자가 묶여 있습니다. 물 위에서는 여자가 연인에게 칼을 달라고 합니다. 구하려는 걸까요, 끝내려는 걸까요. 같은 손이 한 번은 막고, 한 번은 구합니다 — 파리 Artefact AI Film Festival 선정작, 3분 44초 4K AI 서스펜스 단편. 이미지는 Higgsfield Soul과 Seedream 5.5, 영상은 Seedance 2.5와 Kling 4.0으로 만들었습니다.",
    youtubeId: "wBR6puRitfQ",
    thumbnail: yt("wBR6puRitfQ"),
    thumbnailColor: "from-slate-900 via-cyan-900 to-blue-900",
  },
  {
    id: "as-if",
    title: "AS IF",
    client: "AInspire Original",
    category: "AI Short Film",
    year: 2026,
    duration: "05:32",
    description:
      "데이비드의 머릿속에는 AI 링크가 있습니다. 링크는 비어 있는 것을 채우고, 그에게 비어 있는 것은 그녀입니다. 눈을 감을 때마다 그는 그녀와 함께하는 삶으로 돌아갑니다 — 물 위로 솟구치는 고래, 소금 거울 위의 엉성한 춤, 얼음 위의 오로라. 전부 진짜가 아니고, 그도 압니다. 링크는 그를 죽이고 있지만 그는 남고 싶어 합니다. Higgsfield Talent Contest 출품작으로, 이미지와 영상을 모두 Higgsfield로 만든 AI 단편영화.",
    youtubeId: "KE2ycYEEIMM",
    thumbnail: yt("KE2ycYEEIMM"),
    thumbnailColor: "from-indigo-900 via-sky-800 to-slate-900",
  },
  {
    id: "hanji-korean-paper",
    title: "한지 — Traditional Korean Paper",
    client: "AInspire Original",
    category: "Concept Film",
    year: 2026,
    duration: "02:00",
    description:
      "'비단은 오백 년, 한지는 천 년.' 닥나무 껍질을 벗기고, 삶고, 씻고, 두드리고, 물에 풀어 한 장씩 떠서 햇볕에 말리기까지 — 사람의 손과 물과 바람과 빛을 차례로 거쳐 완성되는 한지 한 장의 과정을 순서대로 담은 4K AI 재현 영상. 한지의 전통 제작 방식과 한국의 문화를 세계에 알리기 위해 제작했습니다.",
    youtubeId: "HodidIfzD_g",
    thumbnail: yt("HodidIfzD_g"),
    thumbnailColor: "from-stone-900 via-amber-800 to-neutral-900",
  },
  {
    id: "ghost-last-train",
    title: "귀신 전용 막차",
    client: "AInspire Original",
    category: "AI Short Film",
    year: 2026,
    duration: "03:00",
    description:
      "할로윈 밤, 귀신 전용 막차에 마녀 한 명이 올라탑니다. 귀신 친구 도토, 호박등, 은행나무 길까지 — Newtake로 만든 3분 4K AI 웹드라마.",
    youtubeId: "5Go5LlCY6kg",
    thumbnail: yt("5Go5LlCY6kg"),
    thumbnailColor: "from-orange-900 via-purple-900 to-slate-900",
  },
  {
    id: "romeo-juliet-ai-musical",
    title: "로미오와 줄리엣 — AI 뮤지컬",
    client: "AInspire Original",
    category: "Music Video",
    year: 2026,
    duration: "01:32",
    description:
      "로미오와 줄리엣을 오리지널 곡 뮤지컬로 만들었습니다. 발코니의 첫 만남부터 지하 묘실의 마지막까지 1분 32초에 담은 4K AI 뮤지컬 — GPT Astra가 Artlist MCP로 연출하고 이미지와 영상은 Artlist 영상 모델로 제작, 곡은 직접 작곡한 오리지널입니다.",
    youtubeId: "69CSMX7f8hw",
    thumbnail: yt("69CSMX7f8hw"),
    thumbnailColor: "from-rose-900 via-red-800 to-indigo-900",
  },
  {
    id: "climate-who-heated-it",
    title: "누가 데운 걸까 — 기후 위기 필름",
    client: "AInspire Original",
    category: "Concept Film",
    year: 2026,
    duration: "01:40",
    description:
      "누가 데운 걸까. 재난을 거꾸로 되감으면 끝에 무엇이 있을까요? 클립 세 개를 거꾸로 이어 재난 현장에서 거실까지 거슬러 올라가는 4K 기후 위기 필름. Newtake로 제작했습니다.",
    youtubeId: "iYHnoeunk10",
    thumbnail: yt("iYHnoeunk10"),
    thumbnailColor: "from-orange-900 via-red-800 to-sky-900",
  },
  {
    id: "lumina-cathedral-one-take",
    title: "세 거장이 한 성당을 짓다 — AI 원테이크",
    client: "AInspire Original",
    category: "Concept Film",
    year: 2026,
    duration: "00:44",
    description:
      "깎는다. 견딘다. 하나의 캔버스. 미켈란젤로, 샤갈, 다빈치를 닮은 세 거장이 서로 다른 시대에서 한 성당을 함께 짓습니다. Lumina Canvas로 만든, 컷 없이 이어지는 43초 AI 원테이크 영상.",
    youtubeId: "72YAZOK6QMA",
    thumbnail: yt("72YAZOK6QMA"),
    thumbnailColor: "from-stone-900 via-amber-800 to-blue-900",
  },
  {
    id: "mother-of-pearl-bird",
    title: "자개 새의 마지막 날개",
    client: "AInspire Original",
    category: "AI Short Film",
    year: 2026,
    duration: "01:19",
    description:
      "제주의 바다는 조개껍데기에 빛의 결을 남깁니다. 날개 한 조각이 비어 있는 자개 새, 두 장인이 그 자리를 채웁니다. 이미지와 영상을 Artlist로 만든 1분 18초 AI 단편.",
    youtubeId: "u6691UL1aUk",
    thumbnail: yt("u6691UL1aUk"),
    thumbnailColor: "from-teal-900 via-emerald-800 to-indigo-900",
  },
  {
    id: "dragon-eye-last-stitch",
    title: "용의 눈, 마지막 한 땀",
    client: "AInspire Original",
    category: "AI Short Film",
    year: 2026,
    duration: "01:21",
    description:
      "금실이 부족해진 순간, 자수장은 무엇을 선택할까요. 눈 하나만 남겨 둔 곤룡포의 용 — 마지막 한 땀이 그 눈을 뜨게 합니다. 이미지와 영상을 Artlist로 만든 1분 20초 궁중 자수 AI 단편.",
    youtubeId: "vcyuBjXve2A",
    thumbnail: yt("vcyuBjXve2A"),
    thumbnailColor: "from-red-900 via-amber-700 to-stone-900",
  },
  {
    id: "dahoe-silk-braiding",
    title: "다회 — The Art of Korean Silk Braiding",
    client: "AInspire Original",
    category: "Concept Film",
    year: 2026,
    duration: "02:05",
    description:
      "1425년 조선의 기록에도 등장하는 한국 전통 끈 공예 '다회'. 명주실 한 올을 고르는 손끝에서 하나의 끈이 완성되기까지를 영화처럼 담아낸 4K AI 시네마틱 필름입니다. 인물과 공간의 기준을 먼저 세우고 장면마다 손의 동작과 카메라 무빙을 다시 설계한 제작 과정까지 함께 공개합니다.",
    youtubeId: "VOtkCf-DQMs",
    thumbnail: yt("VOtkCf-DQMs"),
    thumbnailColor: "from-teal-900 via-cyan-800 to-slate-900",
  },
  {
    id: "clockwork-library",
    title: "판타지 — 태엽 도서관",
    client: "AInspire Original Series",
    category: "AI Short Film",
    year: 2026,
    duration: "02:45",
    description:
      "매일 책을 닦지만 단 한 번도 펼치지 않는 노인. 그가 평생 지켜온 태엽 도서관의 비밀을 그린 4K AI 단편영화.",
    youtubeId: "LJbj1wu1R3s",
    thumbnail: yt("LJbj1wu1R3s"),
    thumbnailColor: "from-stone-900 via-amber-800 to-yellow-900",
  },
  {
    id: "robot-film",
    title: "로봇 SF — 제로",
    client: "AInspire Original Series",
    category: "AI Short Film",
    year: 2026,
    duration: "09:09",
    description:
      "AI에게 '수백억짜리 로봇 영화를 만들어줘'라고 하면 벌어지는 일. 격납고의 거대 메카, 콕핏, 도시 전투까지 — 블록버스터급 로봇 SF를 AI만으로 구현한 4K 오리지널 숏필름.",
    youtubeId: "fojJZDRei-U",
    thumbnail: yt("fojJZDRei-U"),
    thumbnailColor: "from-slate-900 via-cyan-800 to-blue-900",
  },
  {
    id: "occult-thriller",
    title: "오컬트 스릴러 — 예언판매자",
    client: "AInspire Original Series",
    category: "AI Short Film",
    year: 2026,
    duration: "08:40",
    description:
      "스타 무당 백도현은 20년간 신내림을 대행 판매해 사업을 키웠지만, 그는 신을 받은 적이 없다. 무속과 욕망이 교차하는 4K AI 오컬트 스릴러.",
    youtubeId: "ocFtASnkZCE",
    thumbnail: yt("ocFtASnkZCE"),
    thumbnailColor: "from-red-900 via-rose-800 to-slate-900",
  },
  {
    id: "yellow-ep01",
    title: "Yellow Ep01",
    client: "AInspire Original Series",
    category: "AI Short Film",
    year: 2025,
    duration: "01:00",
    description:
      "AInspire 오리지널 시리즈 Yellow 첫 번째 에피소드. 평범한 직장인이 동료를 잡아먹는 충격적 설정을 AI 영상으로 풀어낸 실험적 숏필름.",
    youtubeId: "yMTES7fYTQo",
    thumbnail: yt("yMTES7fYTQo"),
    thumbnailColor: "from-yellow-900 via-amber-800 to-orange-900",
  },
  {
    id: "yellow-ep02",
    title: "Yellow Ep02",
    client: "AInspire Original Series",
    category: "AI Short Film",
    year: 2025,
    duration: "01:00",
    description:
      "AInspire 오리지널 시리즈 Yellow 두 번째 에피소드. 오타쿠 BJ가 갑자기 관심을 받으면서 욕망이 부르는 역대급 악마 변신을 그린 AI 숏필름.",
    youtubeId: "CS48Fx5q8iE",
    thumbnail: yt("CS48Fx5q8iE"),
    thumbnailColor: "from-yellow-900 via-orange-800 to-red-900",
  },
  {
    id: "ai-six-assistant-directors",
    title: "AI 조연출 6명 동시에 부리기",
    client: "AInspire Original",
    category: "Brand Film",
    year: 2025,
    duration: "01:00",
    description:
      "AI 조연출 6명을 동시에 부려 영상을 제작하는 워크플로우. 한 명이 아니라 여러 AI 에이전트를 병렬로 운용해 라인워크와 피부 질감 디테일까지 끌어올리는 AInspire의 실전 제작 방식을 공개합니다.",
    youtubeId: "diUPZxd2x2w",
    thumbnail: yt("diUPZxd2x2w"),
    thumbnailColor: "from-slate-900 via-indigo-800 to-purple-900",
  },
  {
    id: "fintech-lipsync-ai-ad",
    title: "핀테크 립싱크 AI 광고",
    client: "Spec Project",
    category: "Spec Commercial",
    year: 2025,
    duration: "00:30",
    description:
      "완벽한 립싱크와 연기까지 가능해진 4K AI 핀테크 광고. 실사 촬영 없이 AI만으로 인물의 입모양·표정·연기를 정교하게 구현한 워크 — 확대해서 봐도 자연스러운 디테일을 담았습니다.",
    youtubeId: "2rO2vcior1I",
    thumbnail: yt("2rO2vcior1I"),
    thumbnailColor: "from-blue-900 via-sky-800 to-cyan-900",
  },
  {
    id: "advanced-ai-agent-workflow",
    title: "고도화된 AI 에이전트 워크플로우",
    client: "AInspire Original",
    category: "Brand Film",
    year: 2025,
    duration: "01:00",
    description:
      "더 고도화된 AI 에이전트로 퀄리티를 한 단계 끌어올린 4K 워크플로우. 영상 제작은 이제 완전 자동이 아니라 '반자동' — 판단은 사람이, 반복은 코드가 맡습니다. AInspire가 실전에서 쓰는 에이전트 기반 제작 방식을 공개합니다.",
    youtubeId: "YOOC7e5Brcg",
    thumbnail: yt("YOOC7e5Brcg"),
    thumbnailColor: "from-sky-900 via-indigo-800 to-violet-900",
  },
  {
    id: "semi-auto-ai-workflow",
    title: "반자동 AI 영상 워크플로우",
    client: "AInspire Original",
    category: "Brand Film",
    year: 2025,
    duration: "01:00",
    description:
      "AI 영상은 이제 완전 자동이 아니라 '반자동'. 판단은 사람이, 반복은 코드가 맡는 4K 워크플로우를 공개합니다. 효율과 퀄리티를 동시에 잡는 AInspire의 실전 제작 방식.",
    youtubeId: "itzKTHsMSxk",
    thumbnail: yt("itzKTHsMSxk"),
    thumbnailColor: "from-indigo-900 via-blue-800 to-cyan-900",
  },
  {
    id: "selective-brand-film",
    title: "Selective Brand Film",
    client: "Selective",
    category: "Brand Film",
    year: 2025,
    duration: "01:00",
    description:
      "셀렉티브 브랜드 필름. 8K 고해상도로 제작된 프리미엄 브랜드 영상으로, AI를 활용해 브랜드의 정체성과 감성을 시네마틱하게 담아냈습니다.",
    youtubeId: "IL8gLvTAPvQ",
    thumbnail: yt("IL8gLvTAPvQ"),
    thumbnailColor: "from-zinc-900 via-stone-800 to-neutral-900",
  },
  {
    id: "hyundai-play-the-city",
    title: "현대건설 — Play the City",
    client: "현대건설",
    category: "Brand Film",
    year: 2025,
    duration: "00:30",
    description:
      "현대건설 미래 에너지 도시 캠페인 영상. 도시를 'Play'한다는 컨셉으로 미래형 스마트 시티 비전을 AI 영상으로 구현했습니다.",
    youtubeId: "EnCTtPnHpzg",
    thumbnail: yt("EnCTtPnHpzg"),
    thumbnailColor: "from-blue-900 via-cyan-800 to-teal-900",
  },
  {
    id: "ikea-green-sanctuary",
    title: "IKEA — Green Sanctuary",
    client: "IKEA (Spec Ad)",
    category: "Spec Commercial",
    year: 2025,
    duration: "00:30",
    description:
      "이케아 AI 가상 광고 시리즈. 숲을 품은 내추럴 거실 — 자연 소재와 따뜻한 조명이 어우러진 공간을 4K AI 영상으로 완성했습니다.",
    youtubeId: "8-MPqdavaO4",
    thumbnail: yt("8-MPqdavaO4"),
    thumbnailColor: "from-green-900 via-emerald-800 to-teal-900",
  },
  {
    id: "ikea-vivid-kitsch",
    title: "IKEA — Vivid Kitsch",
    client: "IKEA (Spec Ad)",
    category: "Spec Commercial",
    year: 2025,
    duration: "00:30",
    description:
      "이케아 AI 가상 광고 시리즈. 도파민이 터지는 키치한 놀이터 — 대담한 색감과 팝아트 감성의 인테리어를 4K AI 영상으로 구현했습니다.",
    youtubeId: "IP2DcE_CJqg",
    thumbnail: yt("IP2DcE_CJqg"),
    thumbnailColor: "from-fuchsia-900 via-pink-800 to-rose-900",
  },
  {
    id: "kling-21-ai-ad",
    title: "Kling 2.1 AI 광고",
    client: "AInspire Original",
    category: "Spec Commercial",
    year: 2025,
    duration: "00:30",
    description:
      "Kling 2.1 성능 테스트. 클링 단일 모델만으로 AI 광고를 제작하면 어디까지 가능한지 실험한 워크.",
    youtubeId: "UrSZirS15yk",
    thumbnail: yt("UrSZirS15yk"),
    thumbnailColor: "from-cyan-900 via-blue-800 to-indigo-900",
  },
  // ── 기존 작품 ──
  {
    id: "hercules-vs-zeus",
    title: "헤라클레스 vs 제우스",
    client: "AInspire Original",
    category: "Cinematic Scene",
    year: 2025,
    duration: "00:45",
    description:
      "Seedance 2.0 기반 4K AI 시네마틱 시퀀스. 헤라클레스가 제우스를 꺾는 신화적 장면을 AI 영상으로 구현한 워크 — 신화 IP와 AI 비디오 모델의 결합 가능성을 탐구합니다.",
    youtubeId: "OL3uQbpAbpw",
    thumbnail: yt("OL3uQbpAbpw"),
    thumbnailColor: "from-cyan-900 via-teal-800 to-emerald-900",
  },
  {
    id: "versailles-korean-women",
    title: "베르사유의 세 한국 여인",
    client: "AInspire Original",
    category: "Concept Film",
    year: 2025,
    duration: "00:30",
    description:
      "18세기 베르사유 궁전에 한국 여인 셋을 데려다 놓으면 어떤 일이 벌어질까? 시대와 문화를 비틀어 AI로 재구성한 시각 실험 — 의상, 공간, 표정의 디테일을 AI로 정교하게 빚어낸 컨셉 필름.",
    youtubeId: "Ju4wFVfbtzY",
    thumbnail: yt("Ju4wFVfbtzY"),
    thumbnailColor: "from-green-900 via-emerald-800 to-teal-900",
  },
  {
    id: "ainspire-showreel-2025",
    title: "2025 AInspire Showreel",
    client: "AInspire",
    category: "Showreel",
    year: 2025,
    duration: "02:00",
    description:
      "2025 AInspire 쇼릴. 한 해 동안 제작한 AI 크리에이티브 작업물을 4K로 집대성한 포트폴리오 영상입니다.",
    youtubeId: "V5RPVnDvN7M",
    thumbnail: yt("V5RPVnDvN7M"),
    thumbnailColor: "from-yellow-900 via-amber-800 to-orange-900",
  },
  {
    id: "ballerina-ai-shortfilm",
    title: "발레리나",
    client: "AInspire Original",
    category: "AI Short Film",
    year: 2025,
    duration: "01:00",
    description:
      "이미지 생성 없이 반자동화 파이프라인으로 만든 1분 AI 숏필름. 무용수의 동작과 감정을 AI 비디오 모델만으로 표현하는 실험적 작업이며, 제작 프롬프트와 워크플로우를 전면 공개해 AI 영상 제작 방법론을 공유합니다.",
    youtubeId: "bOesUv8ea9o",
    thumbnail: yt("bOesUv8ea9o"),
    thumbnailColor: "from-violet-900 via-purple-800 to-indigo-900",
  },
  {
    id: "cherry-blossom-last-train",
    title: "벚꽃 막차",
    client: "AInspire Original",
    category: "AI Short Film",
    year: 2025,
    duration: "01:00",
    description:
      "올해 벚꽃을 모니터 앞에서 보낸 사람들을 위한 감성 AI 숏필름. 봄의 기억, 놓친 순간, 그리고 다시 찾아온 계절의 감정을 AI 영상으로 재구성한 한 장의 시청각 엽서.",
    youtubeId: "gSSdj40AunE",
    thumbnail: yt("gSSdj40AunE"),
    thumbnailColor: "from-rose-900 via-pink-800 to-orange-900",
  },
  {
    id: "warmest-video-cold-ai",
    title: "차가운 AI로 만든 가장 따뜻한 영상",
    client: "AInspire",
    category: "Brand Film",
    year: 2025,
    duration: "00:30",
    description:
      "AInspire 연말 브랜드 필름 티저. \"차가운 기술로 가장 따뜻한 이야기를\"이라는 메시지로, AI라는 기술이 인간의 감정과 연결될 수 있음을 보여주는 한 해 마감 감사 영상.",
    youtubeId: "4yLFIKUCbUg",
    thumbnail: yt("4yLFIKUCbUg"),
    thumbnailColor: "from-amber-900 via-orange-800 to-red-900",
  },
  {
    id: "attack-on-titan-ai",
    title: "진격의 거인 AI 실사",
    client: "AInspire Original",
    category: "Cinematic Scene",
    year: 2025,
    duration: "01:00",
    description:
      "진격의 거인을 AI 실사로 구현한 시네마틱 무비. 클링·Veo3 없이 미드저니만으로 완성한 4K 팬메이드 영상 — 팬이라면 무조건 봐야 할 퀄리티.",
    youtubeId: "3CeEVv3bUr4",
    thumbnail: yt("3CeEVv3bUr4"),
    thumbnailColor: "from-red-900 via-orange-800 to-yellow-900",
  },
  {
    id: "yi-sun-sin-vs-hideyoshi",
    title: "이순신 vs 도요토미 — 임진왜란",
    client: "AInspire Original",
    category: "Cinematic Scene",
    year: 2025,
    duration: "01:00",
    description:
      "클링·Veo3 없이 미드저니만으로 만든 이순신 vs 도요토미 히데요시 시네마틱 임진왜란. 4K AI 영상으로 역사적 전투를 재현한 실험작.",
    youtubeId: "Bk1yy0_UNa8",
    thumbnail: yt("Bk1yy0_UNa8"),
    thumbnailColor: "from-slate-900 via-gray-800 to-zinc-900",
  },
  {
    id: "nano-banana-brand-film",
    title: "달콤한 영감의 순간",
    client: "Nano Banana Pro × AInspire",
    category: "Brand Film",
    year: 2025,
    duration: "01:30",
    description:
      "Nano Banana Pro와 함께한 AI 브랜드 필름의 비하인드 신. 제품의 세계관을 \"달콤한 영감\"이라는 키워드로 풀어낸 톤앤매너, 그리고 AI 기반 비주얼 빌드 과정을 공개합니다.",
    youtubeId: "UEwB32Ajkww",
    thumbnail: yt("UEwB32Ajkww"),
    thumbnailColor: "from-blue-900 via-indigo-800 to-purple-900",
  },
  {
    id: "honda-motorcycle-spec",
    title: "Honda Motorcycle — Spec Commercial",
    client: "Honda (Fan-made Spec)",
    category: "Spec Commercial",
    year: 2025,
    duration: "00:60",
    description:
      "Honda 모터사이클 가상 광고. 4K AI 패러디 숏필름 형식의 팬메이드 트리뷰트로, 실사 촬영 없이 AI만으로 모터사이클 광고 특유의 속도감, 거친 질감, 시네마틱 컬러를 구현했습니다.",
    youtubeId: "wO6YQaqZSAc",
    thumbnail: yt("wO6YQaqZSAc"),
    thumbnailColor: "from-yellow-900 via-amber-800 to-orange-900",
  },
  {
    id: "cosmetic-spec-ad",
    title: "가상 화장품 광고 공모전",
    client: "Spec Project",
    category: "Spec Commercial",
    year: 2025,
    duration: "00:45",
    description:
      "Veo3 / Kling 없이 LUMA · Higgsfield · Midjourney만으로 가상의 화장품 광고 공모전에 출품한다면? 한정된 AI 툴 조합으로 럭셔리 코스메틱 광고의 결을 완성한 실전 케이스 스터디.",
    youtubeId: "0pLx_2B3uyA",
    thumbnail: yt("0pLx_2B3uyA"),
    thumbnailColor: "from-fuchsia-900 via-pink-800 to-rose-900",
  },
  {
    id: "retro-music-video-ai",
    title: "AI Retro Music Video",
    client: "AInspire Original",
    category: "Music Video",
    year: 2025,
    duration: "03:00",
    description:
      "Midjourney v7 + Higgsfield + LUMA 조합으로 만든 레트로 뮤직비디오. 캐릭터 일관성을 어디까지 끌고 갈 수 있는지 한계를 시험한 워크로, AI 영상의 \"같은 사람 같은 장면\" 문제에 대한 실전 솔루션을 담았습니다.",
    youtubeId: "zmvhv-SHL_Q",
    thumbnail: yt("zmvhv-SHL_Q"),
    thumbnailColor: "from-slate-900 via-zinc-800 to-stone-900",
  },
  {
    id: "restaurant-ai-commercial",
    title: "AI Restaurant Commercial",
    client: "AInspire Original",
    category: "Spec Commercial",
    year: 2025,
    duration: "00:30",
    description:
      "21년 경력 전문가가 AI로 완성한 레스토랑 광고. Reve, LUMA, Gen4, Kling 등 멀티 AI 툴을 조합해 고급 레스토랑의 분위기와 요리를 시네마틱하게 담아냈습니다.",
    youtubeId: "cC8UYuRQt2c",
    thumbnail: yt("cC8UYuRQt2c"),
    thumbnailColor: "from-red-900 via-rose-800 to-pink-900",
  },
  {
    id: "summer-retro-ad-2025",
    title: "2025 Summer Retro Ad",
    client: "AInspire Original",
    category: "Spec Commercial",
    year: 2025,
    duration: "00:30",
    description:
      "Reve · Kling AI · Midjourney · Premiere Pro를 조합해 만든 레트로 감성 여름 광고. 빈티지 색감과 AI 비주얼의 만남으로 새로운 광고 미학을 실험합니다.",
    youtubeId: "zBcp3xItXC8",
    thumbnail: yt("zBcp3xItXC8"),
    thumbnailColor: "from-orange-900 via-yellow-800 to-amber-900",
  },
];

// pinned 작품은 배열 내 위치와 상관없이 항상 맨 앞에 고정
export const works: Work[] = [
  ...workList.filter((w) => w.pinned),
  ...workList.filter((w) => !w.pinned),
];

interface HeroSlide {
  id: number;
  headline: string;
  subline: string;
  description: string;
  videoSrc?: string;
  youtubeId?: string;
}

export const heroSlides: HeroSlide[] = [
  {
    id: 1,
    headline: "Marcel's Heart",
    subline: "AInspire 오리지널 — 15분 AI 단편영화",
    description: "심장이 몸 밖에 있는 남자, 그 상자를 잃어버리다",
    videoSrc: "/videos/hero-marcel.mp4",
  },
  {
    id: 2,
    headline: "DAHOE",
    subline: "AInspire 오리지널 — 한국 전통 끈 공예 '다회'",
    description: "명주실 한 올에서 시작되는 600년의 손끝",
    videoSrc: "/videos/hero-dahoe.mp4",
  },
  {
    id: 3,
    headline: "Robot Film",
    subline: "AInspire 오리지널 — 수백억짜리 로봇 영화를 AI로",
    description: "AI에게 '로봇 영화 만들어줘'라고 하면 벌어지는 일",
    videoSrc: "/videos/hero-robot-film.mp4",
  },
  {
    id: 4,
    headline: "Occult Thriller",
    subline: "AInspire 오리지널 — 스타 무당 백도현",
    description: "20년간 신내림을 팔았지만, 그는 신을 받은 적이 없다",
    videoSrc: "/videos/hero-occult-thriller.mp4",
  },
  {
    id: 5,
    headline: "Yellow",
    subline: "AInspire Original Series — Ep01",
    description: "평범한 직장인이 동료를 잡아먹었습니다",
    videoSrc: "/videos/hero-yellow-web.mp4",
  },
  {
    id: 6,
    headline: "Green Sanctuary",
    subline: "IKEA AI Spec Ad — 숲을 품은 내추럴 거실",
    description: "AI가 그린 공간, 자연을 닮은 인테리어",
    videoSrc: "/videos/hero-green-sanctuary.mp4",
  },
  {
    id: 7,
    headline: "Vivid Kitsch",
    subline: "이케아 AI 가상 광고 — 도파민이 터지는 키치한 놀이터",
    description: "색감으로 말하는 AI 크리에이티브",
    videoSrc: "/videos/hero-vivid-kitsch.mp4",
  },
  {
    id: 8,
    headline: "Dior",
    subline: "AI Spec Commercial — Luxury Reimagined",
    description: "AI로 재해석한 럭셔리 브랜드의 세계관",
    videoSrc: "/videos/hero-dior.mp4",
  },
  {
    id: 9,
    headline: "6 AI Directors",
    subline: "AI 조연출 6명을 동시에 부리는 제작 워크플로우",
    description: "여러 AI 에이전트를 병렬로 — 영상 제작의 새로운 방식",
    videoSrc: "/videos/hero-ai-directors.mp4",
  },
  {
    id: 10,
    headline: "Play the City",
    subline: "현대건설 — 미래 에너지 도시 캠페인",
    description: "도시를 Play하다, 미래 스마트 시티 비전",
    videoSrc: "/videos/hero-play-the-city.mp4",
  },
];
