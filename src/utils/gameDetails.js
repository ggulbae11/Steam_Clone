import { getLanguage, localizeCategory, localizeReview, localizeTag, t } from "./i18n.js";

function makeSlug(title) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

export function getEffectivePrice(game) {
  if (game.price === 0) {
    return 0;
  }

  if (!game.discount) {
    return game.price;
  }

  return Number(((game.price * (100 - game.discount)) / 100).toFixed(2));
}

export function getLanguageSupport(game) {
  const supportsKorean = !["Sports", "Racing"].includes(game.category);

  return [
    { language: "English", interface: true, audio: true, subtitles: true },
    { language: "Korean", interface: supportsKorean, audio: game.category === "RPG", subtitles: supportsKorean },
    { language: "Japanese", interface: true, audio: game.category === "RPG" || game.category === "Action", subtitles: true },
  ];
}

export function getFeatureBadges(game) {
  const language = getLanguage();
  const features = [language === "ko" ? "싱글플레이" : "Single-player"];

  if (["Shooter", "Sports", "MOBA", "Survival"].includes(game.category)) {
    features.push(language === "ko" ? "온라인 PvP" : "Online PvP");
  }

  if (game.tags.some((tag) => ["Co-op", "Multiplayer", "MMO"].includes(tag))) {
    features.push(language === "ko" ? "온라인 협동" : "Online Co-op");
  }

  if (game.tags.some((tag) => ["Open World", "Story Rich", "Narrative"].includes(tag))) {
    features.push(language === "ko" ? "Steam 클라우드" : "Steam Cloud");
  }

  if (["Action", "RPG", "Adventure"].includes(game.category)) {
    features.push(language === "ko" ? "컨트롤러 지원" : "Controller Support");
  }

  features.push(language === "ko" ? "도전 과제" : "Achievements");
  return [...new Set(features)];
}

export function getSystemRequirements(game) {
  const demanding = ["RPG", "Action", "Shooter", "Adventure"].includes(game.category);

  return {
    minimum: [
      "OS: Windows 10 64-bit",
      `Processor: ${demanding ? "Intel Core i5-8400 / AMD Ryzen 5 2600" : "Intel Core i3-8100 / AMD Ryzen 3 1200"}`,
      `Memory: ${demanding ? "12 GB RAM" : "8 GB RAM"}`,
      `Graphics: ${demanding ? "NVIDIA GTX 1060 / AMD RX 580" : "NVIDIA GTX 970 / AMD RX 570"}`,
      `Storage: ${demanding ? "70 GB available space" : "30 GB available space"}`,
    ],
    recommended: [
      "OS: Windows 11 64-bit",
      `Processor: ${demanding ? "Intel Core i7-10700K / AMD Ryzen 7 5800X" : "Intel Core i5-10400 / AMD Ryzen 5 3600"}`,
      `Memory: ${demanding ? "16 GB RAM" : "12 GB RAM"}`,
      `Graphics: ${demanding ? "NVIDIA RTX 3070 / AMD RX 6800" : "NVIDIA RTX 2060 / AMD RX 6600 XT"}`,
      `Storage: ${demanding ? "SSD required" : "SSD recommended"}`,
    ],
  };
}

export function getEditions(game) {
  const basePrice = getEffectivePrice(game);

  return [
    {
      name: t("standard_edition"),
      description: t("standard_edition_desc"),
      price: basePrice,
    },
    {
      name: t("deluxe_edition"),
      description: t("deluxe_edition_desc"),
      price: Number((basePrice + 12.99).toFixed(2)),
    },
  ];
}

export function getDlcItems(game) {
  return [
    {
      title: `${game.title} - ${t("digital_artbook")}`,
      description: t("digital_artbook_desc"),
      price: 4.99,
    },
    {
      title: `${game.title} - ${t("soundtrack")}`,
      description: t("soundtrack_desc"),
      price: 6.99,
    },
  ];
}

export function getReviewBreakdown(game) {
  const total = Number(String(game.reviewCount).replaceAll(",", "")) || 0;
  const recentCount = Math.max(1200, Math.round(total * 0.08));
  const recentSummary =
    game.reviewSummary === "Mixed"
      ? "Mostly Positive"
      : game.reviewSummary === "Mostly Positive"
        ? "Very Positive"
        : game.reviewSummary;

  return {
    recentSummary: localizeReview(recentSummary),
    recentCount: recentCount.toLocaleString(),
    overallSummary: localizeReview(game.reviewSummary),
    overallCount: game.reviewCount,
  };
}

export function getNewsItems(game) {
  const slug = makeSlug(game.title);
  const isKo = getLanguage() === "ko";

  return [
    {
      title: isKo ? `${game.title} 커뮤니티 업데이트` : `${game.title} community update`,
      summary: isKo
        ? `${game.title}의 향후 개선 방향과 플레이어 요청 사항을 반영한 업데이트 계획이 공개되었습니다.`
        : `Developers shared a new roadmap for ${game.title}, including polish updates and player-requested improvements.`,
      linkText: isKo ? `${slug} 관련 소식 보기` : `Read more about ${slug}`,
    },
    {
      title: isKo ? `${game.title} 패치 하이라이트` : `${game.title} patch highlights`,
      summary: isKo
        ? "밸런스 조정, 안정성 개선, 품질 향상 업데이트가 적용되었습니다."
        : "Balance updates, stability fixes, and quality-of-life improvements are now live for players.",
      linkText: isKo ? "패치 노트 보기" : "Patch notes",
    },
  ];
}

export function getSocialProof(game) {
  const friendNames = ["Minseo", "Jiwon", "Hyun", "Alex", "Sora"];
  const seed = game.id % friendNames.length;
  const first = friendNames[seed];
  const second = friendNames[(seed + 1) % friendNames.length];
  const isKo = getLanguage() === "ko";

  return {
    friendActivity: isKo ? `${first}, ${second} 님이 최근 플레이했습니다` : `${first} and ${second} played recently`,
    queueReason: isKo
      ? `${localizeTag(game.tags[0])} 태그와 ${localizeCategory(game.category)} 장르를 자주 살펴봐서 추천합니다`
      : `Because you explored ${game.tags[0]} and ${game.category} games`,
  };
}
