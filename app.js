const {
  IDENTITY_GROUPS,
  identityGroupFor,
  isSamePersonPair,
  canFaceEachOther,
  countRealPeople,
} = window.LionPlayerIdentities;

let players = window.LionPublicData.players;

const initialRecords = window.LionPublicData.records;

const storageKey = "lion-multi-player-added-v1";
const deletedStorageKey = "lion-multi-player-deleted-v1";
const originalPairKey = pairKey("老狮王", "幼狮");
const focusPairKey = pairKey("老狮王", "中海猛狮");
const specialInitialPairStates = {
  [originalPairKey]: { round: 0, handicap: 1, giver: "老狮王" },
  [pairKey("老狮王", "幼幼狮")]: { round: 0, handicap: 8, giver: "老狮王" },
  [pairKey("老狮王", "帅狮")]: { round: 0, handicap: 6, giver: "老狮王" },
  [pairKey("幼狮", "幼幼狮")]: { round: 0, handicap: 5, giver: "幼狮" },
  [pairKey("幼幼狮", "中海智狮")]: { round: 0, handicap: 7, giver: "中海智狮" },
};
const useServerDb = false;
let serverRecords = null;
let addedRecords = [];
let deletedBaseIds = new Set();
let matches = buildMatches();
let activeFilter = "all";
let activeMatchDate = "";
let activeMatchPlayer1 = "";
let activeMatchPlayer2 = "";
let activePairKey = "all";
let pairSearchTerm = "";
let ratingSortMode = "date-desc";
let ratingResultFilter = "all";
let topWinMode = "all";
let ratingEstimateCache = null;
let monthlyRatingEstimateCache = null;
let titleBeforePrint = "";

let ratingSourceBatches = window.LionPublicData.ratingSourceBatches;

let ratingMatches = window.LionPublicData.ratingMatches;

const cnNums = ["零", "一", "二", "三", "四", "五", "六", "七", "八", "九"];

function pairKey(a, b) {
  return [a, b].sort().join("__");
}

function pairLabelFromKey(key) {
  if (key === "all") return "全部对阵";
  const meta = pairMeta(key);
  return `${meta.playerA} vs ${meta.playerB}`;
}

function pairMeta(key) {
  const match = matches.find((m) => m.pairKey === key);
  if (match) return { playerA: match.playerA, playerB: match.playerB };
  if (key === focusPairKey) return { playerA: "老狮王", playerB: "中海猛狮" };
  const [playerA, playerB] = key.split("__");
  return { playerA, playerB };
}

function normalizePairOrder(playerA, playerB) {
  const key = pairKey(playerA, playerB);
  const existing = matches.find((m) => m.pairKey === key);
  if (existing) return { playerA: existing.playerA, playerB: existing.playerB, key };
  return { playerA, playerB, key };
}

function getPairOptions() {
  const keys = new Set();
  matches.forEach((match) => {
    if (canFaceEachOther(match.playerA, match.playerB)) keys.add(match.pairKey);
  });
  keys.add(focusPairKey);
  return Array.from(keys).sort();
}

function allKnownPairKeys() {
  const keys = new Set(getPairOptions());
  players.forEach((playerA, index) => {
    players.slice(index + 1).forEach((playerB) => {
      if (canFaceEachOther(playerA, playerB)) keys.add(pairKey(playerA, playerB));
    });
  });
  return Array.from(keys).sort((a, b) => pairLabelFromKey(a).localeCompare(pairLabelFromKey(b), "zh-CN"));
}

function pairMatches(key) {
  return matches.filter((match) => match.pairKey === key);
}

function latestPairMatch(key) {
  return pairMatches(key).reduce(
    (latest, match) => (!latest || match.globalRound > latest.globalRound ? match : latest),
    null,
  );
}

function pairStatsForKey(key) {
  const meta = pairMeta(key);
  const data = pairMatches(key);
  const winsA = data.filter((match) => match.winner === meta.playerA).length;
  const winsB = data.filter((match) => match.winner === meta.playerB).length;
  const last = latestPairMatch(key);
  const next = nextMatchInfo(key);
  return {
    key,
    ...meta,
    total: data.length,
    winsA,
    winsB,
    last,
    next,
    lastRound: last?.pairRound || 0,
    activeAt: last ? last.globalRound : 0,
  };
}

function displayPlayerName(player) {
  return identityGroupFor(player)?.members[0] || player;
}

function displayPlayers() {
  const seen = new Set();
  return players.filter((player) => {
    const displayName = displayPlayerName(player);
    if (seen.has(displayName)) return false;
    seen.add(displayName);
    return true;
  });
}

function playerLeagueStats() {
  return displayPlayers()
    .map((player) => {
      const data = matches.filter((match) => displayPlayerName(match.playerA) === player || displayPlayerName(match.playerB) === player);
      const wins = data.filter((match) => displayPlayerName(match.winner) === player).length;
      const opponents = new Map();
      data.forEach((match) => {
        const opponent = displayPlayerName(displayPlayerName(match.playerA) === player ? match.playerB : match.playerA);
        if (opponent === player) return;
        if (!opponent) return;
        const group = opponents.get(opponent) || { opponent, total: 0, wins: 0 };
        group.total += 1;
        group.wins += displayPlayerName(match.winner) === player ? 1 : 0;
        opponents.set(opponent, group);
      });
      const mainOpponent = Array.from(opponents.values()).sort((a, b) => b.total - a.total || b.wins - a.wins)[0];
      const recent = data.slice(-5);
      return {
        player,
        total: data.length,
        wins,
        losses: data.length - wins,
        rate: data.length ? wins / data.length : 0,
        mainOpponent,
        recentText: recent.length ? recent.map((match) => (displayPlayerName(match.winner) === player ? "胜" : "负")).join("") : "待战",
      };
    })
    .sort((a, b) => b.wins - a.wins || b.total - a.total || b.rate - a.rate || a.player.localeCompare(b.player, "zh-Hans-CN"));
}

function bestMergedIdentityPairStats(opponent) {
  const group = identityGroupFor("老狮王");
  const candidates = (group?.members || ["老狮王"]).map((identity, identityOrder) => {
    const rawKey = pairKey(identity, opponent);
    const data = pairMatches(rawKey);
    const winsIdentity = data.filter((match) => match.winner === identity).length;
    const winsOpponent = data.filter((match) => match.winner === opponent).length;
    const next = nextMatchInfo(rawKey);
    return {
      total: data.length,
      winsA: winsIdentity,
      winsB: winsOpponent,
      next: { ...next, giver: next?.giver ? displayPlayerName(next.giver) : null },
      rawKey,
      bestIdentity: identity,
      winRate: data.length ? winsIdentity / data.length : -1,
      identityOrder,
    };
  });

  return candidates.sort(
    (a, b) =>
      b.winRate - a.winRate ||
      b.winsA - a.winsA ||
      b.total - a.total ||
      a.identityOrder - b.identityOrder,
  )[0];
}

function displayPairStats(playerA, playerB) {
  const mergedPlayer = identityGroupFor("老狮王")?.members[0] || "老狮王";
  if (playerA === mergedPlayer && playerB !== mergedPlayer) {
    return bestMergedIdentityPairStats(playerB);
  }
  if (playerB === mergedPlayer && playerA !== mergedPlayer) {
    const best = bestMergedIdentityPairStats(playerA);
    return { ...best, winsA: best.winsB, winsB: best.winsA };
  }

  const data = matches.filter((match) => {
    const matchA = displayPlayerName(match.playerA);
    const matchB = displayPlayerName(match.playerB);
    return (matchA === playerA && matchB === playerB) || (matchA === playerB && matchB === playerA);
  });
  const latest = data.reduce(
    (current, match) => (!current || match.globalRound > current.globalRound ? match : current),
    null,
  );
  const rawKey = latest?.pairKey || pairKey(playerA, playerB);
  const next = nextMatchInfo(rawKey);
  return {
    total: data.length,
    winsA: data.filter((match) => displayPlayerName(match.winner) === playerA).length,
    winsB: data.filter((match) => displayPlayerName(match.winner) === playerB).length,
    next: { ...next, giver: next?.giver ? displayPlayerName(next.giver) : null },
    rawKey,
    bestIdentity: null,
  };
}

function initialPairState(key) {
  return specialInitialPairStates[key] || { round: 0, handicap: 0, giver: null };
}

function oppositePlayer(match, player) {
  if (!player) return null;
  return match.playerA === player ? match.playerB : match.playerA;
}

function nextHandicapState(current, winner) {
  if (!current.giver || current.handicap === 0) {
    return { handicap: 1, giver: winner };
  }
  if (winner === current.giver) {
    return { handicap: current.handicap + 1, giver: current.giver };
  }
  if (current.handicap > 1) {
    return { handicap: current.handicap - 1, giver: current.giver };
  }
  return { handicap: 0, giver: null };
}

function nextHandicapStateAfterManualOpening(defaultState, openingState, record) {
  return nextHandicapState(openingState, record.winner);
}

function formatHandicap(handicap, giver) {
  return handicap > 0 && giver ? `${giver}让${handicap}分` : "分先";
}

function formatHandicapShort(handicap) {
  return handicap > 0 ? `${handicap}分` : "分先";
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function opponentHistoryButton(opponent, className = "") {
  return `<button class="rating-opponent-btn ${className}" type="button" data-rating-opponent="${escapeHtml(opponent)}">${escapeHtml(opponent)}</button>`;
}

function matchResultText(match) {
  const score = match.winner === match.playerA ? `${match.playerA} ${match.aGames}:${match.bGames} ${match.playerB}` : `${match.playerB} ${match.bGames}:${match.aGames} ${match.playerA}`;
  return `${score}，${match.winner}胜`;
}

function trendPointTitle(match) {
  return [
    `${pairLabelFromKey(match.pairKey)} ${toChineseRound(match.pairRound)}`,
    `开打：${formatHandicap(match.handicap, match.handicapGiver)}`,
    `结果：${matchResultText(match)}`,
    `赛后：${formatHandicap(match.after, match.afterGiver)}`,
  ].join("\n");
}

function toChineseInteger(number) {
  if (!Number.isInteger(number) || number < 0) return String(number);
  if (number < 10) return cnNums[number];
  if (number < 20) return `十${number % 10 ? cnNums[number % 10] : ""}`;
  if (number < 100) {
    const tens = Math.floor(number / 10);
    const ones = number % 10;
    return `${cnNums[tens]}十${ones ? cnNums[ones] : ""}`;
  }
  if (number < 1000) {
    const hundreds = Math.floor(number / 100);
    const remainder = number % 100;
    if (!remainder) return `${cnNums[hundreds]}百`;
    if (remainder < 10) return `${cnNums[hundreds]}百零${toChineseInteger(remainder)}`;
    if (remainder < 20) return `${cnNums[hundreds]}百一${toChineseInteger(remainder)}`;
    return `${cnNums[hundreds]}百${toChineseInteger(remainder)}`;
  }
  if (number < 10000) {
    const thousands = Math.floor(number / 1000);
    const remainder = number % 1000;
    if (!remainder) return `${cnNums[thousands]}千`;
    if (remainder < 10) return `${cnNums[thousands]}千零${toChineseInteger(remainder)}`;
    if (remainder < 20) return `${cnNums[thousands]}千零一${toChineseInteger(remainder)}`;
    return `${cnNums[thousands]}千${remainder < 100 ? "零" : ""}${toChineseInteger(remainder)}`;
  }
  return String(number);
}

function toChineseRound(number) {
  return `第${toChineseInteger(number)}届`;
}

function pct(value, digits = 1) {
  return `${(value * 100).toFixed(digits)}%`;
}

function loadAddedMatches() {
  try {
    const parsed = JSON.parse(localStorage.getItem(storageKey) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadDeletedBaseIds() {
  try {
    const parsed = JSON.parse(localStorage.getItem(deletedStorageKey) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveAddedMatches() {
  localStorage.setItem(storageKey, JSON.stringify(addedRecords));
}

function saveDeletedBaseIds() {
  localStorage.setItem(deletedStorageKey, JSON.stringify(Array.from(deletedBaseIds)));
}

function buildMatches() {
  const raw = serverRecords
    ? serverRecords
    : [...initialRecords.filter((m) => !deletedBaseIds.has(m.id)), ...addedRecords.map((m) => ({ source: "added", ...m }))];
  const stateByPair = new Map();
  return raw.map((record, index) => {
    const key = pairKey(record.playerA, record.playerB);
    const state = stateByPair.get(key) || initialPairState(key);
    const openingState = {
      round: state.round,
      handicap: Number.isFinite(record.openingHandicap) ? record.openingHandicap : state.handicap,
      giver: record.openingGiver !== undefined ? record.openingGiver : state.giver,
    };
    const hasManualOpening = Number.isFinite(record.openingHandicap) || record.openingGiver !== undefined;
    const computedNextState = hasManualOpening ? nextHandicapStateAfterManualOpening(state, openingState, record) : nextHandicapState(openingState, record.winner);
    const nextState =
      Number.isFinite(record.closingHandicap) || record.closingGiver !== undefined
        ? {
            handicap: Number.isFinite(record.closingHandicap) ? record.closingHandicap : computedNextState.handicap,
            giver: record.closingGiver !== undefined ? record.closingGiver : computedNextState.giver,
          }
        : computedNextState;
    const match = {
      ...record,
      globalRound: index + 1,
      pairRound: state.round + 1,
      pairKey: key,
      handicap: openingState.handicap,
      handicapGiver: openingState.giver,
      handicapReceiver: oppositePlayer(record, openingState.giver),
      after: nextState.handicap,
      afterGiver: nextState.giver,
    };
    stateByPair.set(key, { round: state.round + 1, ...nextState });
    return match;
  });
}

async function loadServerRecords() {
  if (!useServerDb) return false;
  const response = await fetch("/api/records");
  if (!response.ok) throw new Error("读取本地数据库失败");
  const data = await response.json();
  if (Array.isArray(data.players) && data.players.length) players = data.players;
  if (Array.isArray(data.ratingMatches)) ratingMatches = data.ratingMatches;
  if (Array.isArray(data.ratingSourceBatches)) ratingSourceBatches = data.ratingSourceBatches;
  serverRecords = Array.isArray(data.records) ? data.records : [];
  if (addedRecords.length || deletedBaseIds.size) {
    const importResponse = await fetch("/api/records/import-local", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        addedRecords,
        deletedBaseIds: Array.from(deletedBaseIds),
      }),
    });
    if (!importResponse.ok) throw new Error("迁移浏览器本地战绩到项目库失败");
    const importData = await importResponse.json();
    if (Array.isArray(importData.players) && importData.players.length) players = importData.players;
    serverRecords = Array.isArray(importData.records) ? importData.records : serverRecords;
    addedRecords = [];
    deletedBaseIds = new Set();
    saveAddedMatches();
    saveDeletedBaseIds();
    const imported = Number(importData.imported || 0);
    const deleted = Number(importData.deleted || 0);
    if (imported || deleted) {
      document.querySelector("#formMessage").textContent = `已同步浏览器本地战绩到项目库：新增 ${imported} 条，删除标记 ${deleted} 条。`;
    }
  }
  matches = buildMatches();
  return true;
}

function normalizeMatchDateValue(value) {
  const parts = String(value || "").trim().replaceAll("/", "-").split("-");
  if (parts.length !== 3 || parts.some((part) => !part)) return "";
  return `${parts[0]}-${parts[1].padStart(2, "0")}-${parts[2].padStart(2, "0")}`;
}

function matchTablePlayers(match) {
  return {
    player1: match.handicapGiver || match.playerA,
    player2: match.handicapGiver ? match.handicapReceiver : match.playerB,
  };
}

function hasMatchTableFilters() {
  return Boolean(activeMatchDate || activeMatchPlayer1 || activeMatchPlayer2);
}

function renderMatchFilterOptions() {
  [
    { selector: "#matchPlayer1FilterInput", placeholder: "全部选手1", value: activeMatchPlayer1 },
    { selector: "#matchPlayer2FilterInput", placeholder: "全部选手2", value: activeMatchPlayer2 },
  ].forEach(({ selector, placeholder, value }) => {
    const select = document.querySelector(selector);
    if (!select) return;
    select.innerHTML = [`<option value="">${placeholder}</option>`, ...players.map((player) => `<option value="${player}">${player}</option>`)].join("");
    select.value = value;
  });
}

function selectedMatches() {
  if (hasMatchTableFilters()) {
    return matches.filter((match) => {
      const { player1, player2 } = matchTablePlayers(match);
      if (activeMatchDate && normalizeMatchDateValue(match.date || match.matchDate) !== activeMatchDate) return false;
      if (activeMatchPlayer1 && player1 !== activeMatchPlayer1) return false;
      if (activeMatchPlayer2 && player2 !== activeMatchPlayer2) return false;
      return true;
    });
  }
  const pairData = activePairKey === "all" ? matches : matches.filter((m) => m.pairKey === activePairKey);
  if (activeFilter === "recent12") return pairData.slice(-12);
  if (activeFilter === "close") return pairData.filter((m) => Math.abs(m.aGames - m.bGames) === 1);
  return pairData;
}

function summarize(data) {
  const wins = Object.fromEntries(players.map((p) => [p, 0]));
  data.forEach((m) => {
    wins[m.winner] = (wins[m.winner] || 0) + 1;
  });
  return { wins, total: data.length };
}

function pairParticipants() {
  if (activePairKey !== "all") {
    const meta = pairMeta(activePairKey);
    return [meta.playerA, meta.playerB];
  }
  return ["老狮王", "对手"];
}

function byHandicap(data) {
  const [aName, bName] = pairParticipants();
  const groups = new Map();
  data.forEach((m) => {
    if (!groups.has(m.handicap)) {
      groups.set(m.handicap, { handicap: m.handicap, total: 0, aWins: 0, bWins: 0, marginSum: 0 });
    }
    const g = groups.get(m.handicap);
    g.total += 1;
    g.aWins += m.winner === m.playerA ? 1 : 0;
    g.bWins += m.winner === m.playerB ? 1 : 0;
    g.marginSum += m.aGames - m.bGames;
  });
  return Array.from(groups.values())
    .sort((a, b) => a.handicap - b.handicap)
    .map((g) => ({
      ...g,
      aName,
      bName,
      aRate: g.aWins / g.total,
      bRate: g.bWins / g.total,
      averageMargin: g.marginSum / g.total,
    }));
}

function scoreDistribution(data) {
  const map = new Map();
  data.forEach((m) => {
    const score = `${Math.max(m.aGames, m.bGames)}:${Math.min(m.aGames, m.bGames)}`;
    const key = `${m.winner}-${score}`;
    if (!map.has(key)) map.set(key, { winner: m.winner, score, count: 0 });
    map.get(key).count += 1;
  });
  return Array.from(map.values()).sort((a, b) => b.count - a.count || a.score.localeCompare(b.score));
}

function nextMatchInfo(key = activePairKey) {
  if (key === "all") return null;
  const meta = pairMeta(key);
  const last = latestPairMatch(key);
  const initial = initialPairState(key);
  const giver = last ? last.afterGiver : initial.giver;
  const handicap = last ? last.after : initial.handicap;
  return {
    playerA: last ? last.playerA : meta.playerA,
    playerB: last ? last.playerB : meta.playerB,
    round: last ? last.pairRound + 1 : 1,
    handicap,
    giver,
    receiver: giver ? (last ? oppositePlayer(last, giver) : meta.playerA === giver ? meta.playerB : meta.playerA) : null,
  };
}

function renderPairSelectors() {
  const tabs = [
    { key: "all", label: "联赛总览" },
    ...new Set([matches.at(-1)?.pairKey,focusPairKey,activePairKey].filter(k=>k&&k!=="all")),
  ];
  document.querySelector("#pairTabs").innerHTML = tabs
    .map(t=>typeof t==="string"?{key:t,label:pairLabelFromKey(t)}:t)
    .map(
      ({ key, label }) => `
        <button
          class="pair-tab ${key === activePairKey ? "active" : ""}"
          type="button"
          role="tab"
          aria-selected="${key === activePairKey ? "true" : "false"}"
          data-pair-key="${key}"
        >${label}</button>
      `,
    )
    .join("");
}

function renderIdentityGroupCard() {
  const group = IDENTITY_GROUPS[0];
  const anomalousMatches = matches.filter((match) => isSamePersonPair(match.playerA, match.playerB));
  document.querySelector("#identityGroupCard").innerHTML = `
    <div class="identity-group-copy">
      <span>参赛身份关系</span>
      <strong>${escapeHtml(group.label)}</strong>
      <p>选手榜将三个身份合并显示为老狮王；原始记录仍按身份保留，彼此之间永久不设置对阵。</p>
    </div>
    <div class="identity-member-list" aria-label="${escapeHtml(group.label)}">
      ${group.members.map((member) => `<span class="identity-member-chip">${escapeHtml(member)}</span>`).join("")}
    </div>
    ${
      anomalousMatches.length
        ? `<p class="identity-anomaly" role="note">发现${anomalousMatches.length}条同一真人身份对阵记录，原始记录已保留，请人工核对。</p>`
        : ""
    }
  `;
}

function renderLeagueDashboard() {
  const pairStats = allKnownPairKeys().map(pairStatsForKey);
  const activePairs = pairStats.filter((pair) => pair.total > 0);
  const focus = pairStatsForKey(focusPairKey);
  const latest = matches[matches.length - 1];
  const mostActive = activePairs.slice().sort((a, b) => b.total - a.total || b.activeAt - a.activeAt)[0];
  const overviewCards = [
    { label: "展示选手", value: `${displayPlayers().length}人`, hint: `${players.length}个参赛身份 · 同真人已合并` },
    { label: "对阵组合", value: `${activePairs.length}组`, hint: `焦点对阵 · 老狮王与中海猛狮已赛 ${focus.total} 场` },
    { label: "总场次", value: `${matches.length}场`, hint: latest ? `最新：${pairLabelFromKey(latest.pairKey)} ${matchResultText(latest)}` : "暂无战绩" },
    { label: "最活跃对阵", value: mostActive ? `${mostActive.total}场` : "待战", hint: mostActive ? pairLabelFromKey(mostActive.key) : "录入第一场后出现" },
  ];

  document.querySelector("#leagueOverviewCards").innerHTML = overviewCards
    .map(
      (card) => `
        <article class="league-stat-card">
          <span>${card.label}</span>
          <strong>${card.value}</strong>
          <em>${card.hint}</em>
        </article>
      `,
    )
    .join("");

  renderIdentityGroupCard();

  document.querySelector("#leagueFocus").innerHTML = `
    <div class="focus-kicker">${focus.total ? "焦点对阵" : "即将开战"}</div>
    <h3>老狮王 vs 中海猛狮</h3>
    <p>${focus.total ? `已经完成 ${focus.total} 场，当前下一届${formatHandicap(focus.next.handicap, focus.next.giver)}。` : "双方暂无历史交手，第一场默认分先开打。录入后会自动生成独立让球轨迹。"}</p>
    <div class="focus-scoreline">
      <span><strong>${focus.winsA}</strong><em>${focus.playerA}胜</em></span>
      <span><strong>${focus.winsB}</strong><em>${focus.playerB}胜</em></span>
      <span><strong>${formatHandicapShort(focus.next.handicap)}</strong><em>${focus.next.giver ? `${focus.next.giver}让球` : "分先"}</em></span>
    </div>
    <button class="submit-btn focus-action" type="button" data-pair-key="${focusPairKey}">进入焦点对阵</button>
  `;

  renderPairSelectorList(pairStats);
  renderPlayerStandings();
  renderPairMatrix();
}

function renderPairSelectorList(pairStats = allKnownPairKeys().map(pairStatsForKey)) {
  const keyword = pairSearchTerm.trim().toLowerCase();
  const sorted = pairStats
    .slice()
    .sort((a, b) => Number(b.key === focusPairKey) - Number(a.key === focusPairKey) || b.activeAt - a.activeAt || b.total - a.total || pairLabelFromKey(a.key).localeCompare(pairLabelFromKey(b.key), "zh-Hans-CN"))
    .filter((pair) => !keyword || pairLabelFromKey(pair.key).toLowerCase().includes(keyword));
  document.querySelector("#pairSelectorList").innerHTML = sorted.length
    ? sorted
        .map(
          (pair) => `
            <button class="pair-card ${pair.key === activePairKey ? "active" : ""} ${pair.total ? "" : "pending"}" type="button" data-pair-key="${pair.key}">
              <span>${pair.key === focusPairKey ? "焦点" : pair.total ? "已开战" : "待战"}</span>
              <strong>${pairLabelFromKey(pair.key)}</strong>
              <em>${pair.total ? `${pair.winsA}:${pair.winsB}，下一届${formatHandicap(pair.next.handicap, pair.next.giver)}` : `暂无交手，首场${formatHandicap(pair.next.handicap, pair.next.giver)}`}</em>
            </button>
          `,
        )
        .join("")
    : `<p class="note">没有找到匹配的对阵。</p>`;
}

function renderPlayerStandings() {
  document.querySelector("#playerStandings").innerHTML = playerLeagueStats()
    .map(
      (row) => `
        <div class="player-standing-row">
          <strong class="player-standing-name">
            <span>${escapeHtml(row.player)}</span>
            ${row.player === "老狮王" && identityGroupFor(row.player) ? `<span class="identity-badge">长胶、铁拍已合并</span>` : ""}
          </strong>
          <span>${row.total ? `${row.wins}胜${row.losses}负` : "待战"}</span>
          <span>${row.total ? pct(row.rate, 0) : "-"}</span>
          <em>${row.mainOpponent ? `常战 ${row.mainOpponent.opponent} ${row.mainOpponent.total}场` : "暂无对手"}</em>
          <small>${row.recentText}</small>
        </div>
      `,
    )
    .join("");
}

function renderPairMatrix() {
  const matrixPlayers = displayPlayers();
  const header = matrixPlayers.map((player) => `<th>${player}</th>`).join("");
  const body = matrixPlayers
    .map((rowPlayer) => {
      const cells = matrixPlayers
        .map((colPlayer) => {
          if (rowPlayer === colPlayer) return `<td class="matrix-empty">-</td>`;
          const stats = displayPairStats(rowPlayer, colPlayer);
          const handicapText = stats.next.giver ? `${stats.next.giver}让${stats.next.handicap}分` : "分先";
          const displayKey = pairKey(rowPlayer, colPlayer);
          const opponent = rowPlayer === "老狮王" ? colPlayer : rowPlayer;
          const bestIdentityLabel = stats.bestIdentity && stats.total ? `<small class="matrix-note">最佳：${escapeHtml(stats.bestIdentity)}</small>` : "";
          const matrixTitle = stats.bestIdentity
            ? `显示${stats.bestIdentity}与${opponent}的最佳成绩`
            : "点击进入最近原始对阵";
          return `
            <td>
              <button class="matrix-cell ${stats.total ? "" : "pending"}" type="button" data-pair-key="${escapeHtml(stats.rawKey)}" data-display-pair-key="${escapeHtml(displayKey)}" title="${escapeHtml(matrixTitle)}">
                <strong>${stats.total ? `${stats.winsA}:${stats.winsB}` : "待战"}</strong>
                <em>${handicapText}</em>
                <span>${stats.total ? `${stats.total}场` : "0场"}</span>
                ${bestIdentityLabel}
              </button>
            </td>
          `;
        })
        .join("");
      return `<tr><th>${rowPlayer}</th>${cells}</tr>`;
    })
    .join("");
  document.querySelector("#pairMatrix").innerHTML = `
    <table class="pair-matrix">
      <thead><tr><th></th>${header}</tr></thead>
      <tbody>${body}</tbody>
    </table>
  `;
}

function entryPlayersForActivePair() {
  return players;
}

function renderOpponentOptions(preferredOpponent = "") {
  const playerA = document.querySelector("#playerAInput")?.value || "老狮王";
  const opponentInput = document.querySelector("#opponentInput");
  const opponents = players.filter((player) => canFaceEachOther(playerA, player));
  opponentInput.innerHTML = opponents
    .map((player) => `<option value="${escapeHtml(player)}">${escapeHtml(player)}</option>`)
    .join("");
  opponentInput.value = opponents.includes(preferredOpponent) ? preferredOpponent : opponents[0] || "";
}

function renderEntrySelectors() {
  const opponentInput = document.querySelector("#opponentInput");
  const playerAInput = document.querySelector("#playerAInput");
  const allPlayers = entryPlayersForActivePair();
  const pairDefaults = activePairKey === "all" ? [] : [pairMeta(activePairKey).playerA, pairMeta(activePairKey).playerB];
  const playerOptions = allPlayers.map((p) => `<option value="${escapeHtml(p)}">${escapeHtml(p)}</option>`).join("");
  const previousA = playerAInput?.value;
  const previousB = opponentInput.value;
  if (playerAInput) playerAInput.innerHTML = playerOptions;
  if (activePairKey !== "all") {
    if (playerAInput) playerAInput.value = allPlayers.includes(pairDefaults[0]) ? pairDefaults[0] : allPlayers[0] || "";
  } else {
    if (playerAInput) playerAInput.value = allPlayers.includes(previousA) ? previousA : "老狮王";
  }
  renderOpponentOptions(activePairKey !== "all" ? pairDefaults[1] : previousB);
  renderWinnerOptions();
  renderOpeningHandicapOptions();
}

function renderWinnerOptions() {
  const playerA = document.querySelector("#playerAInput")?.value || "老狮王";
  const opponentInput = document.querySelector("#opponentInput");
  const playerB = opponentInput.value;
  document.querySelector("#winnerInput").innerHTML = [playerA, playerB]
    .filter(Boolean)
    .map((p) => `<option value="${escapeHtml(p)}">${escapeHtml(p)}</option>`)
    .join("");
}

function renderOpeningHandicapOptions() {
  const selectedA = document.querySelector("#playerAInput")?.value || "老狮王";
  const selectedB = document.querySelector("#opponentInput")?.value || "";
  const giverInput = document.querySelector("#openingGiverInput");
  const handicapInput = document.querySelector("#openingHandicapInput");
  if (!giverInput || !handicapInput || !selectedA || !selectedB || selectedA === selectedB || !canFaceEachOther(selectedA, selectedB)) return;
  const normalized = normalizePairOrder(selectedA, selectedB);
  const next = nextMatchInfo(normalized.key);
  giverInput.innerHTML = [
    `<option value="">分先</option>`,
    ...[normalized.playerA, normalized.playerB].map((player) => `<option value="${escapeHtml(player)}">${escapeHtml(player)}</option>`),
  ].join("");
  handicapInput.innerHTML = Array.from({ length: 10 }, (_, value) => `<option value="${value}">${value}分</option>`).join("");
  giverInput.value = next.giver || "";
  handicapInput.value = String(next.handicap || 0);
}

function renderMetrics(data) {
  const summary = summarize(data);
  const [aName, bName] = pairParticipants();
  const next = activePairKey === "all" ? null : nextMatchInfo();
  const current = activePairKey === "all" ? "多组" : formatHandicap(next.handicap, next.giver);
  document.querySelector("#currentHandicap").textContent = current;
  document.querySelector("#overallRecord").textContent =
    activePairKey === "all" ? players.map((p) => `${p}${summary.wins[p] || 0}`).join(" / ") : `${summary.wins[aName] || 0}:${summary.wins[bName] || 0}`;
  document.querySelector("#recordHint").textContent = activePairKey === "all" ? "各选手胜场" : `${aName} - ${bName}`;
  document.querySelector("#lionRate").textContent = data.length && activePairKey !== "all" ? pct((summary.wins[aName] || 0) / data.length) : `${data.length}场`;
  document.querySelector("#recentCubRate").textContent = data.length && activePairKey !== "all" ? pct((summary.wins[bName] || 0) / data.length) : `${getPairOptions().length}组`;
  document.querySelector("#opponentRateLabel").textContent = activePairKey === "all" ? "对阵组合数" : `所选${bName}胜率`;
  document.querySelector("#sampleHint").textContent = `${data.length}届样本`;
}

function renderHandicapTable(data) {
  const [aName, bName] = pairParticipants();
  document.querySelector("#handicapAName").textContent = aName;
  document.querySelector("#handicapBName").textContent = bName;
  document.querySelector("#handicapARateName").textContent = `${aName}胜率`;
  document.querySelector("#handicapBRateName").textContent = `${bName}胜率`;
  document.querySelector("#legendAName").textContent = aName;
  document.querySelector("#legendBName").textContent = bName;
  const tbody = document.querySelector("#handicapTable");
  tbody.innerHTML = byHandicap(data)
    .map(
      (g) => `
        <tr>
          <td>${formatHandicapShort(g.handicap)}</td>
          <td>${g.total}</td>
          <td>${g.aWins}胜</td>
          <td>${g.bWins}胜</td>
          <td>${pct(g.aRate)}</td>
          <td>${pct(g.bRate)}</td>
          <td>${g.averageMargin > 0 ? "+" : ""}${g.averageMargin.toFixed(2)}</td>
        </tr>
      `,
    )
    .join("");
  document.querySelectorAll("[data-player-a-label]").forEach((node) => (node.textContent = aName));
  document.querySelectorAll("[data-player-b-label]").forEach((node) => (node.textContent = bName));
}

function renderMatchTable(data) {
  document.querySelector("#matchTable").innerHTML = [...data]
    .sort((a, b) => b.globalRound - a.globalRound)
    .map((m) => {
      const winnerClass = m.winner === m.playerA ? "lion" : "cub";
      const shownScore = m.winner === m.playerA ? `${m.aGames}:${m.bGames}` : `${m.bGames}:${m.aGames}`;
      const leftPlayer = m.handicapGiver || m.playerA;
      const rightPlayer = m.handicapGiver ? m.handicapReceiver : m.playerB;
      return `
        <tr>
          <td>${formatMatchDate(m.date || m.matchDate)}</td>
          <td>${toChineseRound(m.pairRound)}</td>
          <td>${leftPlayer}</td>
          <td>${rightPlayer}</td>
          <td>${formatHandicap(m.handicap, m.handicapGiver)}</td>
          <td>${m.winner} ${shownScore}</td>
          <td><span class="tag ${winnerClass}">${m.winner}</span></td>
          <td>${formatHandicap(m.after, m.afterGiver)}</td>
          <td><button class="delete-btn" type="button" data-delete-id="${m.id}">删除</button></td>
        </tr>
      `;
    })
    .join("");
  const status = document.querySelector("#matchDateFilterStatus");
  if (status) {
    const conditions = [
      activeMatchDate ? `日期：${formatMatchDate(activeMatchDate)}` : "",
      activeMatchPlayer1 ? `选手1：${activeMatchPlayer1}` : "",
      activeMatchPlayer2 ? `选手2：${activeMatchPlayer2}` : "",
    ].filter(Boolean);
    status.textContent = conditions.length ? `${conditions.join(" · ")}，共${data.length}场对局` : "未设置筛选条件";
  }
}

function formatMatchDate(value) {
  if (!value) return "-";
  return String(value).replaceAll("-", "/");
}

function parseMatchDate(date) {
  const [year, month, day] = date.split("/").map(Number);
  return new Date(year, month - 1, day).getTime();
}

function ratingMonthKey(date) {
  return date.split("/").slice(0, 2).join("/");
}

function ratingHalfYearKey(date) {
  const [year, month] = date.split("/").map(Number);
  return `${year}-H${month <= 6 ? 1 : 2}`;
}

function ratingHalfYearLabel(key) {
  const [year, half] = key.split("-H");
  return `${year}${half === "1" ? "上半年" : "下半年"}`;
}

function parseMonthStart(monthKey) {
  const [year, month] = monthKey.split("/").map(Number);
  return new Date(year, month - 1, 1).getTime();
}

function parseNextMonthStart(monthKey) {
  const [year, month] = monthKey.split("/").map(Number);
  return new Date(year, month, 1).getTime();
}

function formatSigned(value) {
  return value > 0 ? `+${value}` : String(value);
}

function opponentKey(name) {
  return String(name || "").normalize("NFKC").replace(/\s+/g, " ").trim();
}

function compareTopWinMatch(a, b) {
  return (
    b.opponentRating - a.opponentRating ||
    parseMatchDate(b.date) - parseMatchDate(a.date) ||
    b.ratingChange - a.ratingChange ||
    a.order - b.order
  );
}

function ratingBandStart(rating) {
  return Math.floor(rating / 50) * 50;
}

function ratingBandLabel(start) {
  return `${start}-${start + 49}`;
}

function ratingBandDefinitions() {
  return [
    { label: "1400以下", test: (rating) => rating < 1400 },
    { label: "1400-1449", test: (rating) => rating >= 1400 && rating <= 1449 },
    { label: "1450-1499", test: (rating) => rating >= 1450 && rating <= 1499 },
    { label: "1500-1549", test: (rating) => rating >= 1500 && rating <= 1549 },
    { label: "1550-1599", test: (rating) => rating >= 1550 && rating <= 1599 },
    { label: "1600-1649", test: (rating) => rating >= 1600 && rating <= 1649 },
    { label: "1650-1699", test: (rating) => rating >= 1650 && rating <= 1699 },
    { label: "1700以上", test: (rating) => rating >= 1700 },
  ];
}

function summarizeRatingRows(rows) {
  const total = rows.length;
  const wins = rows.filter((match) => match.result === "胜").length;
  const net = rows.reduce((sum, match) => sum + match.ratingChange, 0);
  const averageOpponent = total ? rows.reduce((sum, match) => sum + match.opponentRating, 0) / total : 0;
  return { total, wins, losses: total - wins, net, averageOpponent, winRate: total ? wins / total : 0 };
}

function recentRatingRows(limit) {
  return [...ratingMatches]
    .sort((a, b) => parseMatchDate(b.date) - parseMatchDate(a.date) || a.order - b.order)
    .slice(0, limit);
}

function splitRatingBatches(date) {
  return ratingSourceBatches.filter((batch) => batch.date === date);
}

function hasUnresolvedRatingBatches(date) {
  const batches = splitRatingBatches(date);
  return batches.length > 1 && !batches.every((batch, index) =>
    batch.ratingStatus === "已确认" && (index === 0 || batches[index - 1].end === batch.start));
}

function sourceBatchNotes(date, rows) {
  const batches = splitRatingBatches(date);
  if (!batches.length) return "";
  if (batches.length === 1) {
    const batch = batches[0];
    return `<p class="note">${batch.label}：截图 ${batch.start} → ${batch.end}（${formatSigned(batch.end - batch.start)}，积分变化${batch.ratingStatus}）。</p>`;
  }
  return batches.map((batch) => {
    const group = rows.filter((row) => (row.ratingBatch || batches[0].id) === batch.id);
    const stats = summarizeRatingRows(group);
    return `<p class="note">${batch.label}：${stats.total} 场 ${stats.wins} 胜 ${stats.losses} 负，截图 ${batch.start} → ${batch.end}（${formatSigned(batch.end - batch.start)}，${batch.ratingStatus}）。</p>`;
  }).join("") + (hasUnresolvedRatingBatches(date)
    ? '<p class="note">同日批次未确认连续，分开记录，不合并推算当日净积分或官方当前积分。</p>'
    : `<p class="note">两批积分已确认衔接：${batches[0].start} → ${batches[batches.length - 1].end}（${formatSigned(batches[batches.length - 1].end - batches[0].start)}）。</p>`);
}

function sourceMatchOrder(match) {
  if (match.ratingBatch) return "新增 " + match.sourceOrder;
  return splitRatingBatches(match.date).length > 1 ? "原录 " + match.order : match.order;
}

function groupRatingMatchesByDate() {
  const groups = new Map();
  ratingMatches.forEach((match) => {
    if (!groups.has(match.date)) groups.set(match.date, []);
    groups.get(match.date).push(match);
  });
  return Array.from(groups.entries())
    .map(([date, matchesOnDate]) => ({ date, matches: matchesOnDate }))
    .sort((a, b) => parseMatchDate(a.date) - parseMatchDate(b.date));
}

function renderTopWinMatches() {
  const winRows = ratingMatches
    .filter((match) => match.result === "胜")
    .sort(compareTopWinMatch);
  const rows = (topWinMode === "unique" ? uniqueBestWinsByOpponent(winRows) : winRows)
    .slice(0, 100);

  document.querySelector("#topWinMatches").innerHTML = rows
    .map(
      (match, index) => `
        <div class="top-win-card">
          <span class="top-win-rank">${index + 1}</span>
          <div class="top-win-main">
            ${opponentHistoryButton(match.opponent, "top-win-name")}
            <strong>${match.opponentRating}</strong>
          </div>
          <div class="top-win-meta">
            <span>${match.date}</span>
            <span>${match.score}</span>
            <span class="${match.ratingChange > 0 ? "score-up" : ""}">${formatSigned(match.ratingChange)}</span>
          </div>
        </div>
      `,
    )
    .join("");
}

function uniqueBestWinsByOpponent(rows) {
  const bestByOpponent = new Map();
  rows.forEach((match) => {
    const key = opponentKey(match.opponent);
    const existing = bestByOpponent.get(key);
    if (!existing || compareTopWinMatch(match, existing) < 0) {
      bestByOpponent.set(key, match);
    }
  });
  return Array.from(bestByOpponent.values()).sort(compareTopWinMatch);
}

function renderRatingStatusPanel() {
  const recent20 = summarizeRatingRows(recentRatingRows(20));
  const recent60 = summarizeRatingRows(recentRatingRows(60));
  const previous20 = summarizeRatingRows(
    [...ratingMatches]
      .sort((a, b) => parseMatchDate(b.date) - parseMatchDate(a.date) || a.order - b.order)
      .slice(20, 40),
  );
  const highRows = recentRatingRows(80).filter((match) => match.opponentRating >= 1550);
  const highStats = summarizeRatingRows(highRows);
  const expectedNet = recent20.total ? recent20.total * 0.8 : 0;
  const statusScore = Math.max(
    0,
    Math.min(
      100,
      Math.round(
        52 +
          (recent20.winRate - 0.5) * 44 +
          (recent60.winRate - 0.5) * 22 +
          (recent20.net - expectedNet) * 0.55 +
          Math.max(-8, Math.min(12, (recent20.averageOpponent - 1500) / 12)) +
          Math.max(-8, Math.min(10, highStats.winRate * 14 - 5)),
      ),
    ),
  );
  const statusLabel =
    statusScore >= 78 ? "手感升温" : statusScore >= 64 ? "稳定上行" : statusScore >= 50 ? "高压测试中" : "低分失血预警";
  const statusTone = statusScore >= 64 ? "positive" : statusScore >= 50 ? "neutral" : "negative";
  const momentumDelta = recent20.winRate - previous20.winRate;
  const momentumLabel = previous20.total
    ? `${momentumDelta >= 0 ? "较前20场提升" : "较前20场回落"} ${Math.abs(momentumDelta * 100).toFixed(0)}%`
    : "暂无前段样本";
  const focus =
    recent20.net < 0
      ? "先止住低分段失血，优先把该赢的 1450-1500 稳住。"
      : highStats.total >= 6 && highStats.winRate >= 0.35
        ? "可以继续多约 1550+，高分区已经有突破信号。"
        : "保持当前节奏，下一步重点提高 1500+ 对手胜率。";

  document.querySelector("#ratingStatusPanel").innerHTML = `
    <div class="status-score ${statusTone}">
      <div class="status-ring" style="--score:${statusScore}">
        <strong>${statusScore}</strong>
        <span>状态分</span>
      </div>
      <div>
        <span>当前标签</span>
        <h4>${statusLabel}</h4>
        <p>${focus}</p>
      </div>
    </div>
    <div class="status-metrics">
      <span><strong>${recent20.wins}/${recent20.total}</strong>近20场，${pct(recent20.winRate, 0)}，净 ${formatSigned(recent20.net)}</span>
      <span><strong>${recent60.wins}/${recent60.total}</strong>近60场，${pct(recent60.winRate, 0)}，净 ${formatSigned(recent60.net)}</span>
      <span><strong>${highStats.wins}/${highStats.total || 0}</strong>近80场 1550+，${highStats.total ? pct(highStats.winRate, 0) : "无样本"}</span>
      <span><strong>${recent20.averageOpponent.toFixed(0)}</strong>近20场对手均分，${momentumLabel}</span>
    </div>
  `;
}

function renderRatingBandChart() {
  const bands = ratingBandDefinitions();
  const periods = Array.from(new Set(ratingMatches.map((match) => ratingHalfYearKey(match.date)))).sort((a, b) => b.localeCompare(a));
  const groups = new Map(
    bands.flatMap((band) => periods.map((period) => [`${period}|${band.label}`, { period, label: band.label, total: 0, wins: 0 }])),
  );
  ratingMatches.forEach((match) => {
    const period = ratingHalfYearKey(match.date);
    const band = bands.find((item) => item.test(match.opponentRating));
    const group = groups.get(`${period}|${band.label}`);
    group.total += 1;
    group.wins += match.result === "胜" ? 1 : 0;
  });
  document.querySelector("#ratingBandChart").innerHTML = bands
    .map((band) => {
      const bandTotal = periods.reduce((sum, period) => sum + groups.get(`${period}|${band.label}`).total, 0);
      return `
        <div class="rating-band-card">
          <div class="rating-band-head">
            <strong>${band.label}</strong>
            <span>${bandTotal}场</span>
          </div>
          <div>
            ${periods
              .map((period) => {
                const group = groups.get(`${period}|${band.label}`);
                const rate = group.total ? group.wins / group.total : 0;
                return `
                  <div class="rating-bar-row band-period-row">
                    <span>${ratingHalfYearLabel(period)}</span>
                    <div class="rating-bar-track">
                      <i style="width:${rate * 100}%"></i>
                    </div>
                    <strong>${group.total ? pct(rate, 0) : "-"}</strong>
                    <em>${group.total ? `${group.wins}/${group.total}` : "无"}</em>
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>
      `;
    })
    .join("");
}

function renderRatingHeatmap() {
  const bands = ratingBandDefinitions();
  const months = Array.from(new Set(ratingMatches.map((match) => ratingMonthKey(match.date))))
    .sort((a, b) => parseMonthStart(a) - parseMonthStart(b))
    .slice(-12);
  const groups = new Map();
  months.forEach((month) => {
    bands.forEach((band) => {
      groups.set(`${month}-${band.label}`, { month, band: band.label, total: 0, wins: 0, net: 0 });
    });
  });
  ratingMatches.forEach((match) => {
    const month = ratingMonthKey(match.date);
    if (!months.includes(month)) return;
    const band = bands.find((item) => item.test(match.opponentRating));
    const group = groups.get(`${month}-${band.label}`);
    group.total += 1;
    group.wins += match.result === "胜" ? 1 : 0;
    group.net += match.ratingChange;
  });
  const maxTotal = Math.max(...Array.from(groups.values()).map((group) => group.total), 1);
  const cells = bands
    .map((band) => {
      const rowCells = months
        .map((month) => {
          const group = groups.get(`${month}-${band.label}`);
          const rate = group.total ? group.wins / group.total : 0;
          const activity = group.total ? Math.max(0.24, group.total / maxTotal) : 0;
          const tone = !group.total ? "empty" : group.net >= 0 ? "positive" : "negative";
          const title = `${month} ${band.label}：${group.total ? `${group.wins}/${group.total}，胜率 ${pct(rate, 0)}，净 ${formatSigned(group.net)}` : "无比赛"}`;
          return `
            <button class="heat-cell ${tone}" type="button" style="--heat:${activity.toFixed(2)}" title="${title}" data-heatmap-month="${month}" data-heatmap-band="${band.label}" ${group.total ? "" : "disabled"}>
              ${group.total ? `<strong>${pct(rate, 0)}</strong><em>${formatSigned(group.net)}</em>` : ""}
            </button>
          `;
        })
        .join("");
      return `
        <div class="heat-row">
          <span class="heat-label">${band.label}</span>
          ${rowCells}
        </div>
      `;
    })
    .join("");

  document.querySelector("#ratingHeatmap").innerHTML = `
    <div class="heat-head" style="--heat-months:${months.length}">
      <span></span>
      ${months.map((month) => `<strong>${month.slice(5)}月</strong>`).join("")}
    </div>
    <div style="--heat-months:${months.length}">
      ${cells}
    </div>
    <div class="heat-legend" style="--heat-months:${months.length}">
      <span><i class="positive"></i>净涨分</span>
      <span><i class="negative"></i>净失分</span>
      <em>颜色深浅代表该月该分段场次密度</em>
    </div>
  `;
}

function ratingHeatmapRows(month, bandLabel) {
  const band = ratingBandDefinitions().find((item) => item.label === bandLabel);
  if (!band) return [];
  return ratingMatches
    .filter((match) => ratingMonthKey(match.date) === month && band.test(match.opponentRating))
    .sort((a, b) => parseMatchDate(b.date) - parseMatchDate(a.date) || b.opponentRating - a.opponentRating || a.order - b.order);
}

function closeRatingHeatmapModal() {
  document.querySelector("#ratingHeatmapModal").hidden = true;
}

function openRatingHeatmapModal(month, bandLabel) {
  const rows = ratingHeatmapRows(month, bandLabel);
  if (!rows.length) return;
  const stats = summarizeRatingRows(rows);
  const bestWin = rows.filter((match) => match.result === "胜").sort(compareTopWinMatch)[0];
  const worstLoss = rows
    .filter((match) => match.result === "负")
    .sort((a, b) => a.ratingChange - b.ratingChange || b.opponentRating - a.opponentRating || parseMatchDate(b.date) - parseMatchDate(a.date))[0];

  document.querySelector("#ratingHeatmapModalContent").innerHTML = `
    <div class="rating-modal-head">
      <h3 id="ratingHeatmapModalTitle">${month} · ${bandLabel} 明细</h3>
      <p>这一个热力色块对应 ${stats.total} 场比赛，按时间倒序列出原始记录。</p>
    </div>
    <div class="rating-modal-summary">
      <span>战绩<strong>${stats.wins}胜${stats.losses}负</strong></span>
      <span>胜率<strong>${pct(stats.winRate)}</strong></span>
      <span>净积分<strong class="${stats.net >= 0 ? "score-up" : "score-down"}">${formatSigned(stats.net)}</strong></span>
      <span>对手均分<strong>${stats.averageOpponent.toFixed(0)}</strong></span>
    </div>
    <div class="heatmap-modal-notes">
      ${bestWin ? `<p>最佳胜局：${bestWin.date} 击败 ${bestWin.opponent}，赛前 ${bestWin.opponentRating} 分，${bestWin.score}，${formatSigned(bestWin.ratingChange)}。</p>` : `<p>这个格子暂无胜局，适合复盘失分来源。</p>`}
      ${worstLoss ? `<p>最大失血：${worstLoss.date} 负于 ${worstLoss.opponent}，赛前 ${worstLoss.opponentRating} 分，${worstLoss.score}，${formatSigned(worstLoss.ratingChange)}。</p>` : `<p>这个格子没有负局，是稳定收益区。</p>`}
    </div>
    <div class="table-wrap rating-modal-table">
      <table>
        <thead>
          <tr>
            <th>比赛时间</th>
            <th>序号</th>
            <th>对手姓名</th>
            <th>赛前积分</th>
            <th>胜负</th>
            <th>积分变化</th>
            <th>比分</th>
          </tr>
        </thead>
        <tbody>
          ${rows
            .map(
              (match) => `
                <tr>
                  <td>${match.date}</td>
                  <td>${match.order}</td>
                  <td>${opponentHistoryButton(match.opponent)}</td>
                  <td><span class="rating-number">${match.opponentRating}</span></td>
                  <td><span class="tag ${match.result === "胜" ? "win" : "loss"}">${match.result}</span></td>
                  <td><span class="${match.ratingChange > 0 ? "score-up" : "score-down"}">${formatSigned(match.ratingChange)}</span></td>
                  <td>${match.score}</td>
                </tr>
              `,
            )
            .join("")}
        </tbody>
      </table>
    </div>
  `;
  document.querySelector("#ratingHeatmapModal").hidden = false;
}

function ratingRowsByDate(date) {
  return ratingMatches
    .filter((match) => match.date === date)
    .sort((a, b) => a.order - b.order);
}

function closeDailyPointModal() {
  document.querySelector("#dailyPointModal").hidden = true;
}

function openDailyPointModal(date) {
  const rows = ratingRowsByDate(date);
  if (!rows.length) return;
  const stats = summarizeRatingRows(rows);
  const split = hasUnresolvedRatingBatches(date);
  const bestWin = rows.filter((match) => match.result === "胜").sort(compareTopWinMatch)[0];
  const worstLoss = rows
    .filter((match) => match.result === "负")
    .sort((a, b) => a.ratingChange - b.ratingChange || b.opponentRating - a.opponentRating || a.order - b.order)[0];

  document.querySelector("#dailyPointModalContent").innerHTML = `
    <div class="rating-modal-head">
      <h3 id="dailyPointModalTitle">${date} 每日净积分明细</h3>
      <p>这一天共 ${stats.total} 场比赛，${split ? '按批次及原图序号列出。' : '按当日顺序列出原始记录。'}</p>
      ${splitRatingBatches(date).length > 1 ? sourceBatchNotes(date, rows) : ''}
      ${rows.some((match) => match.ratingStatus === "待确认") ? `<p class="note">截图标注：积分变化待确认，暂按截图数值记录。</p>` : ""}
    </div>
    <div class="rating-modal-summary">
      <span>战绩<strong>${stats.wins}胜${stats.losses}负</strong></span>
      <span>胜率<strong>${pct(stats.winRate)}</strong></span>
      <span>积分<strong class="${split ? "" : (stats.net >= 0 ? "score-up" : "score-down")}">${split ? "分批记录" : formatSigned(stats.net)}</strong></span>
      <span>对手均分<strong>${stats.averageOpponent.toFixed(0)}</strong></span>
    </div>
    <div class="heatmap-modal-notes">
      ${bestWin ? `<p>最佳胜局：击败 ${bestWin.opponent}，赛前 ${bestWin.opponentRating} 分，${bestWin.score}，${formatSigned(bestWin.ratingChange)}。</p>` : `<p>这一天暂无胜局，适合重点复盘失分点。</p>`}
      ${worstLoss ? `<p>最大失血：负于 ${worstLoss.opponent}，赛前 ${worstLoss.opponentRating} 分，${worstLoss.score}，${formatSigned(worstLoss.ratingChange)}。</p>` : `<p>这一天没有负局，是稳定收益日。</p>`}
    </div>
    <div class="table-wrap rating-modal-table">
      <table>
        <thead>
          <tr>
            <th>序号</th>
            <th>对手姓名</th>
            <th>赛前积分</th>
            <th>胜负</th>
            <th>积分变化</th>
            <th>比分</th>
          </tr>
        </thead>
        <tbody>
          ${rows
            .map(
              (match) => `
                <tr>
                  <td>${sourceMatchOrder(match)}</td>
                  <td>${opponentHistoryButton(match.opponent)}</td>
                  <td><span class="rating-number">${match.opponentRating}</span></td>
                  <td><span class="tag ${match.result === "胜" ? "win" : "loss"}">${match.result}</span></td>
                  <td><span class="${match.ratingChange > 0 ? "score-up" : "score-down"}">${formatSigned(match.ratingChange)}</span></td>
                  <td>${match.score}</td>
                </tr>
              `,
            )
            .join("")}
        </tbody>
      </table>
    </div>
  `;
  document.querySelector("#dailyPointModal").hidden = false;
}

function dailyRecapTitle(row) {
  if (row.net >= 30) return "强势涨分日";
  if (row.net >= 10) return "稳步上行日";
  if (row.net <= -30) return "重点复盘日";
  if (row.net < 0) return "小幅失血日";
  return "均衡测试日";
}

function dailyRecapSentence(row) {
  const bestWin = row.matches.filter((match) => match.result === "胜").sort(compareTopWinMatch)[0];
  const worstLoss = row.matches
    .filter((match) => match.result === "负")
    .sort((a, b) => a.ratingChange - b.ratingChange || b.opponentRating - a.opponentRating)[0];
  if (row.net > 0 && bestWin) {
    return `主要收益来自击败 ${bestWin.opponent}（${bestWin.opponentRating} 分，${bestWin.score}，${formatSigned(bestWin.ratingChange)}）。`;
  }
  if (row.net < 0 && worstLoss) {
    return `主要失血来自负于 ${worstLoss.opponent}（${worstLoss.opponentRating} 分，${worstLoss.score}，${formatSigned(worstLoss.ratingChange)}）。`;
  }
  if (bestWin && worstLoss) {
    return `有 ${bestWin.opponentRating} 分胜局，也经历 ${worstLoss.opponentRating} 分负局，样本价值很高。`;
  }
  return "当天波动较小，适合作为稳定性样本观察。";
}

function renderDailyRecapCards() {
  const rows = groupRatingMatchesByDate()
    .map(({ date, matches }) => {
      const stats = summarizeRatingRows(matches);
      const bestWin = matches.filter((match) => match.result === "胜").sort(compareTopWinMatch)[0];
      const highestOpponent = matches.slice().sort((a, b) => b.opponentRating - a.opponentRating)[0];
      return { date, matches, ...stats, bestWin, highestOpponent };
    })
    .sort((a, b) => parseMatchDate(b.date) - parseMatchDate(a.date));
  const highlightRows = rows
    .filter((row, index) => index < 5 || Math.abs(row.net) >= 25 || row.averageOpponent >= 1580)
    .slice(0, 8);

  document.querySelector("#dailyRecapCards").innerHTML = highlightRows
    .map((row) => {
      const split = hasUnresolvedRatingBatches(row.date);
      const tone = split ? "" : (row.net >= 0 ? "positive" : "negative");
      return `
        <article class="daily-recap-card ${tone}">
          <div>
            <span>${row.date}</span>
            <h4>${split ? "同日两批，积分分开" : dailyRecapTitle(row)}</h4>
          </div>
          <strong>${split ? "分批" : formatSigned(row.net)}</strong>
          <p>${row.wins}胜${row.losses}负，胜率 ${pct(row.winRate, 0)}，对手均分 ${row.averageOpponent.toFixed(0)}。${split ? "" : dailyRecapSentence(row)}</p>
          ${splitRatingBatches(row.date).length > 1 ? sourceBatchNotes(row.date, row.matches) : ""}
          <small>最高对手 ${row.highestOpponent.opponent} ${row.highestOpponent.opponentRating} 分${row.bestWin ? `；最佳胜局 ${row.bestWin.opponent} ${row.bestWin.opponentRating} 分` : ""}</small>
        </article>
      `;
    })
    .join("");
}

function highRatingStats(rows, minRating) {
  const filtered = rows.filter((match) => match.opponentRating >= minRating);
  const wins = filtered.filter((match) => match.result === "胜").length;
  return {
    total: filtered.length,
    wins,
    label: filtered.length ? `${wins}/${filtered.length} ${pct(wins / filtered.length, 0)}` : "无",
  };
}

function renderHighRatingBreakthrough() {
  const thresholds = [1500, 1550, 1600];
  const years = Array.from(new Set(ratingMatches.map((match) => match.date.split("/")[0]))).sort((a, b) => b.localeCompare(a));
  const months = Array.from(new Set(ratingMatches.map((match) => match.date.split("/").slice(0, 2).join("/")))).sort(
    (a, b) => parseMatchDate(`${b}/1`) - parseMatchDate(`${a}/1`),
  );

  const renderRows = (keys, keyOf) =>
    keys
      .map((key) => {
        const rows = ratingMatches.filter((match) => keyOf(match) === key);
        return `
          <div class="breakthrough-row">
            <strong>${key}</strong>
            ${thresholds.map((threshold) => `<span>${threshold}+：${highRatingStats(rows, threshold).label}</span>`).join("")}
          </div>
        `;
      })
      .join("");

  document.querySelector("#highRatingBreakthrough").innerHTML = `
    <section class="breakthrough-section">
      <h4>年度突破</h4>
      ${renderRows(years, (match) => match.date.split("/")[0])}
    </section>
    <section class="breakthrough-section">
      <h4>月度走势</h4>
      ${renderRows(months, (match) => match.date.split("/").slice(0, 2).join("/"))}
    </section>
  `;
}

function isCloseLoss(match) {
  const [myGames, opponentGames] = match.score.split(":").map(Number);
  return match.result === "负" && match.opponentRating >= 1600 && opponentGames - myGames === 1;
}

function renderCloseLossOpportunities() {
  const rows = ratingMatches
    .filter(isCloseLoss)
    .sort((a, b) => b.opponentRating - a.opponentRating || parseMatchDate(b.date) - parseMatchDate(a.date) || a.order - b.order)
    .slice(0, 12);

  document.querySelector("#closeLossOpportunities").innerHTML = `
    <div class="close-loss-header">
      <span>对手</span>
      <span>赛前分</span>
      <span>时间</span>
      <span class="match-score">比分</span>
      <span>积分</span>
    </div>
    ${rows
      .map(
        (match) => `
        <div class="close-loss-row">
          ${opponentHistoryButton(match.opponent, "close-loss-name")}
          <span class="rating-number">${match.opponentRating}</span>
          <span>${match.date}</span>
          <span class="match-score">${match.score}</span>
          <span class="score-down">${formatSigned(match.ratingChange)}</span>
        </div>
      `,
      )
      .join("")}
  `;
}

function renderDailyPointChart() {
  const rows = groupRatingMatchesByDate().map(({ date, matches: matchesOnDate }) => ({
    date,
    total: matchesOnDate.length,
    wins: matchesOnDate.filter((match) => match.result === "胜").length,
    net: hasUnresolvedRatingBatches(date) ? null : matchesOnDate.reduce((sum, match) => sum + match.ratingChange, 0),
  }));
  const maxAbs = Math.max(...rows.map((row) => Math.abs(row.net)), 1);
  const renderRows = (items) =>
    items
      .map((row) => {
      const width = row.net === null ? 0 : Math.max((Math.abs(row.net) / maxAbs) * 100, row.net === 0 ? 2 : 6);
      const title = `${row.date}：${row.wins}胜${row.total - row.wins}负，${row.net === null ? '积分分批记录' : '净积分' + formatSigned(row.net)}，点击查看明细`;
      return `
        <button class="daily-point-row" type="button" data-daily-point-date="${row.date}" title="${title}" aria-label="${title}">
          <span>${row.date.slice(5)}</span>
          <div class="daily-track ${row.net >= 0 ? "positive" : "negative"}">
            <i style="width:${width}%"></i>
          </div>
          <strong>${row.net === null ? '分批' : formatSigned(row.net)}</strong>
          <em>${row.wins}/${row.total}</em>
        </button>
      `;
    })
      .join("");
  const recentRows = rows.slice().reverse().slice(0, 8);
  const bestRows = rows
    .filter((row) => row.net > 0)
    .slice()
    .sort((a, b) => b.net - a.net || parseMatchDate(b.date) - parseMatchDate(a.date))
    .slice(0, 3);
  const worstRows = rows
    .filter((row) => row.net < 0)
    .slice()
    .sort((a, b) => a.net - b.net || parseMatchDate(b.date) - parseMatchDate(a.date))
    .slice(0, 3);

  document.querySelector("#dailyPointChart").innerHTML = `
    <section class="daily-point-section">
      <h4>近期8日</h4>
      ${renderRows(recentRows)}
    </section>
    <div class="daily-point-highlights">
      <section class="daily-point-section">
        <h4>涨分日</h4>
        ${renderRows(bestRows)}
      </section>
      <section class="daily-point-section">
        <h4>失分日</h4>
        ${renderRows(worstRows)}
      </section>
    </div>
  `;
}

function buildMonthlyRatingEstimateRows() {
  if (monthlyRatingEstimateCache) return monthlyRatingEstimateCache;

  const sortedMatches = [...ratingMatches].sort((a, b) => parseMatchDate(a.date) - parseMatchDate(b.date) || a.order - b.order);
  const months = Array.from(new Set(sortedMatches.map((match) => ratingMonthKey(match.date)))).sort((a, b) => parseMonthStart(a) - parseMonthStart(b));
  let cursor = 0;

  monthlyRatingEstimateCache = months.map((month) => {
    const nextMonthStart = parseNextMonthStart(month);
    while (cursor < sortedMatches.length && parseMatchDate(sortedMatches[cursor].date) < nextMonthStart) cursor += 1;

    const historyRows = sortedMatches.slice(0, cursor);
    const monthRows = sortedMatches.filter((match) => ratingMonthKey(match.date) === month);
    const wins = historyRows.filter((match) => match.result === "胜").length;
    const monthWins = monthRows.filter((match) => match.result === "胜").length;
    const monthNet = monthRows.reduce((sum, match) => sum + match.ratingChange, 0);
    const opponentAverage = monthRows.reduce((sum, match) => sum + match.opponentRating, 0) / monthRows.length;
    const estimate = estimateRatingFromRows(historyRows);

    return {
      month,
      total: historyRows.length,
      wins,
      monthTotal: monthRows.length,
      monthWins,
      monthNet,
      opponentAverage,
      ...estimate,
    };
  });

  return monthlyRatingEstimateCache;
}

function renderMonthlyPredictionChart() {
  const rows = buildMonthlyRatingEstimateRows();
  if (!rows.length) {
    document.querySelector("#ratingPredictionChart").innerHTML = `<p class="note">暂无积分赛数据。</p>`;
    return;
  }

  const start = rows[0];
  const end = rows[rows.length - 1];
  const peak = rows.reduce((best, row) => (row.rating > best.rating ? row : best), start);
  const recentBase = rows[Math.max(0, rows.length - 3)];
  const totalDelta = end.rating - start.rating;
  const recentDelta = end.rating - recentBase.rating;
  const opponentAverageDelta = Math.round(end.opponentAverage - start.opponentAverage);
  const width = 760;
  const height = 250;
  const pad = { top: 20, right: 24, bottom: 44, left: 48 };
  const minRating = Math.min(...rows.flatMap((row) => [row.low, row.opponentAverage]));
  const maxRating = Math.max(...rows.flatMap((row) => [row.high, row.opponentAverage]));
  let yMin = Math.floor((minRating - 20) / 25) * 25;
  let yMax = Math.ceil((maxRating + 20) / 25) * 25;
  if (yMin === yMax) {
    yMin -= 25;
    yMax += 25;
  }
  const sx = (index) => pad.left + (index / Math.max(rows.length - 1, 1)) * (width - pad.left - pad.right);
  const sy = (value) => height - pad.bottom - ((value - yMin) / (yMax - yMin)) * (height - pad.top - pad.bottom);
  const estimatePath = rows.map((row, index) => `${index ? "L" : "M"} ${sx(index).toFixed(1)} ${sy(row.rating).toFixed(1)}`).join(" ");
  const opponentAveragePath = rows
    .map((row, index) => `${index ? "L" : "M"} ${sx(index).toFixed(1)} ${sy(row.opponentAverage).toFixed(1)}`)
    .join(" ");
  const bandTop = rows.map((row, index) => `${index ? "L" : "M"} ${sx(index).toFixed(1)} ${sy(row.high).toFixed(1)}`).join(" ");
  const bandBottom = rows
    .slice()
    .reverse()
    .map((row, reverseIndex) => {
      const index = rows.length - 1 - reverseIndex;
      return `L ${sx(index).toFixed(1)} ${sy(row.low).toFixed(1)}`;
    })
    .join(" ");
  const bandPath = `${bandTop} ${bandBottom} Z`;
  const labels = rows
    .map((row, index) => {
      const showLabel = rows.length <= 12 || index % 2 === 0 || index === rows.length - 1;
      return showLabel
        ? `<text x="${sx(index).toFixed(1)}" y="${height - 12}" text-anchor="${index === rows.length - 1 ? "end" : "middle"}">${row.month.slice(2)}</text>`
        : "";
    })
    .join("");
  const dots = rows
    .map((row, index) => {
      const previous = rows[index - 1];
      const delta = previous ? row.rating - previous.rating : 0;
      return `
        <g>
          <circle cx="${sx(index).toFixed(1)}" cy="${sy(row.rating).toFixed(1)}" r="5"></circle>
          <title>${row.month}：预测≈${row.rating}，对手均分${row.opponentAverage.toFixed(0)}，区间${row.low}-${row.high}，较上月${index ? formatSigned(delta) : "起点"}，累计${row.total}场</title>
        </g>
      `;
    })
    .join("");
  const opponentAverageDots = rows
    .map(
      (row, index) => `
        <g>
          <circle cx="${sx(index).toFixed(1)}" cy="${sy(row.opponentAverage).toFixed(1)}" r="4.5"></circle>
          <title>${row.month}：当月对手平均积分 ${row.opponentAverage.toFixed(0)}，${row.monthTotal}场</title>
        </g>
      `,
    )
    .join("");
  const monthCards = rows
    .map((row, index) => {
      const previous = rows[index - 1];
      const delta = previous ? row.rating - previous.rating : 0;
      return `
        <div class="prediction-month-card ${delta < 0 ? "down" : "up"}">
          <span>${row.month}</span>
          <strong>≈${row.rating}</strong>
          <em>${index ? formatSigned(delta) : "起点"}｜累计${row.total}场</em>
          <small class="prediction-confidence">置信区间 ${row.low}–${row.high}</small>
          <small>对手均${row.opponentAverage.toFixed(0)}｜当月${row.monthWins}/${row.monthTotal}，净${formatSigned(row.monthNet)}</small>
        </div>
      `;
    })
    .join("");

  document.querySelector("#ratingPredictionChart").innerHTML = `
    <div class="prediction-summary-strip">
      <span>
        起点
        <strong>≈${start.rating}</strong>
        <em>${start.month}，${start.total}场</em>
      </span>
      <span>
        当前
        <strong>≈${end.rating}</strong>
        <em>${end.month}，对手均${end.opponentAverage.toFixed(0)}</em>
      </span>
      <span class="${totalDelta >= 0 ? "up" : "down"}">
        总变化
        <strong>${formatSigned(totalDelta)}</strong>
        <em>${totalDelta >= 0 ? "整体提高" : "整体回落"}</em>
      </span>
      <span class="${recentDelta >= 0 ? "up" : "down"}">
        近三个月
        <strong>${formatSigned(recentDelta)}</strong>
        <em>最高 ${peak.month}≈${peak.rating}</em>
      </span>
    </div>
    <div class="prediction-legend" aria-label="图例">
      <span><i class="legend-prediction"></i>预测等级分</span>
      <span><i class="legend-opponent-average"></i>月度对手平均积分</span>
      <span><i class="legend-band"></i>预测置信区间</span>
      <em>对手均分变化：${formatSigned(opponentAverageDelta)}</em>
    </div>
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="月度预测等级分变化趋势">
      <line class="grid" x1="${pad.left}" x2="${width - pad.right}" y1="${sy(yMin)}" y2="${sy(yMin)}"></line>
      <line class="grid" x1="${pad.left}" x2="${width - pad.right}" y1="${sy(yMax)}" y2="${sy(yMax)}"></line>
      <text x="4" y="${sy(yMax) + 4}">${yMax}</text>
      <text x="4" y="${sy(yMin) + 4}">${yMin}</text>
      <text x="${width - pad.right}" y="${pad.top + 2}" text-anchor="end">灰带为置信区间</text>
      <line class="axis" x1="${pad.left}" x2="${width - pad.right}" y1="${height - pad.bottom}" y2="${height - pad.bottom}"></line>
      <line class="axis" x1="${pad.left}" x2="${pad.left}" y1="${pad.top}" y2="${height - pad.bottom}"></line>
      <path class="estimate-band" d="${bandPath}"></path>
      <path class="opponent-average-line" d="${opponentAveragePath}"></path>
      <path class="estimate-line" d="${estimatePath}"></path>
      <g class="opponent-average-dots">${opponentAverageDots}</g>
      <g class="prediction-dots">${dots}</g>
      <g class="trend-labels">${labels}</g>
    </svg>
    <div class="prediction-month-grid">${monthCards}</div>
  `;
}

function renderMonthlyRatingChart() {
  const groups = new Map();
  ratingMatches.forEach((match) => {
    const month = ratingMonthKey(match.date);
    if (!groups.has(month)) groups.set(month, { month, total: 0, ratingSum: 0 });
    const group = groups.get(month);
    group.total += 1;
    group.ratingSum += match.opponentRating;
  });
  const rows = Array.from(groups.values())
    .map((group) => ({ ...group, average: group.ratingSum / group.total }))
    .sort((a, b) => parseMonthStart(a.month) - parseMonthStart(b.month));

  const width = 560;
  const height = 220;
  const pad = { top: 18, right: 18, bottom: 42, left: 46 };
  const minAverage = Math.min(...rows.map((row) => row.average));
  const maxAverage = Math.max(...rows.map((row) => row.average));
  const yMin = Math.floor((minAverage - 20) / 50) * 50;
  const yMax = Math.ceil((maxAverage + 20) / 50) * 50;
  const sx = (index) => pad.left + (index / Math.max(rows.length - 1, 1)) * (width - pad.left - pad.right);
  const sy = (value) => height - pad.bottom - ((value - yMin) / (yMax - yMin || 1)) * (height - pad.top - pad.bottom);
  const path = rows.map((row, index) => `${index ? "L" : "M"} ${sx(index).toFixed(1)} ${sy(row.average).toFixed(1)}`).join(" ");
  const dots = rows
    .map((row, index) => {
      const x = sx(index).toFixed(1);
      const y = sy(row.average).toFixed(1);
      return `
        <circle cx="${x}" cy="${y}" r="4.5"></circle>
        <title>${row.month}：平均${row.average.toFixed(0)}，${row.total}场</title>
      `;
    })
    .join("");
  const labels = rows
    .map((row, index) => `<text x="${sx(index).toFixed(1)}" y="${height - 12}" text-anchor="${index === rows.length - 1 ? "end" : "middle"}">${row.month.slice(2)}</text>`)
    .join("");

  document.querySelector("#monthlyRatingChart").innerHTML = `
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="月度对手平均积分走势">
      <line class="grid" x1="${pad.left}" x2="${width - pad.right}" y1="${sy(yMin)}" y2="${sy(yMin)}"></line>
      <line class="grid" x1="${pad.left}" x2="${width - pad.right}" y1="${sy(yMax)}" y2="${sy(yMax)}"></line>
      <text x="4" y="${sy(yMax) + 4}">${yMax}</text>
      <text x="4" y="${sy(yMin) + 4}">${yMin}</text>
      <line class="axis" x1="${pad.left}" x2="${width - pad.right}" y1="${height - pad.bottom}" y2="${height - pad.bottom}"></line>
      <line class="axis" x1="${pad.left}" x2="${pad.left}" y1="${pad.top}" y2="${height - pad.bottom}"></line>
      <path d="${path}" fill="none" stroke="#d29d2e" stroke-width="3"></path>
      <g class="trend-dots">${dots}</g>
      <g class="trend-labels">${labels}</g>
    </svg>
  `;
}

function renderYearlyWinChart() {
  const groups = new Map();
  ratingMatches.forEach((match) => {
    const year = match.date.split("/")[0];
    if (!groups.has(year)) groups.set(year, { year, total: 0, wins: 0, net: 0 });
    const group = groups.get(year);
    group.total += 1;
    group.wins += match.result === "胜" ? 1 : 0;
    group.net += match.ratingChange;
  });
  document.querySelector("#yearlyWinChart").innerHTML = Array.from(groups.values())
    .sort((a, b) => b.year.localeCompare(a.year))
    .map((group) => {
      const rate = group.total ? group.wins / group.total : 0;
      return `
        <div class="rating-bar-row yearly-row">
          <span>${group.year}</span>
          <div class="rating-bar-track">
            <i style="width:${rate * 100}%"></i>
          </div>
          <strong>${pct(rate, 0)}</strong>
          <em>${group.wins}/${group.total}，${formatSigned(group.net)}</em>
        </div>
      `;
    })
    .join("");
}

function renderRatingAnalytics() {
  renderRatingStatusPanel();
  renderRatingHeatmap();
  renderDailyRecapCards();
  renderMonthlyPredictionChart();
  renderTopWinMatches();
  renderRatingBandChart();
  renderYearlyWinChart();
  renderHighRatingBreakthrough();
  renderCloseLossOpportunities();
  renderDailyPointChart();
}

function opponentSearchMatches(query) {
  const keyword = opponentKey(query).toLowerCase();
  if (!keyword) return [];
  return ratingMatches
    .filter((match) => opponentKey(match.opponent).toLowerCase().includes(keyword))
    .sort((a, b) => parseMatchDate(b.date) - parseMatchDate(a.date) || a.order - b.order);
}

function opponentExactMatches(opponent) {
  const key = opponentKey(opponent);
  return ratingMatches
    .filter((match) => opponentKey(match.opponent) === key)
    .sort((a, b) => parseMatchDate(b.date) - parseMatchDate(a.date) || a.order - b.order);
}

function renderOpponentSearch(query = "") {
  const resultBox = document.querySelector("#opponentSearchResult");
  const keyword = query.trim();
  const uniqueOpponents = new Set(ratingMatches.map((match) => match.opponent));
  if (!keyword) {
    resultBox.innerHTML = `<p class="note">已记录 ${uniqueOpponents.size} 名对手。输入姓名后，可查看历史交手明细。</p>`;
    return;
  }
  const rows = opponentSearchMatches(keyword);
  if (!rows.length) {
    resultBox.innerHTML = `<p class="note">没有找到包含“${escapeHtml(keyword)}”的对手。</p>`;
    return;
  }
  const wins = rows.filter((match) => match.result === "胜").length;
  const losses = rows.length - wins;
  const net = rows.reduce((sum, match) => sum + match.ratingChange, 0);
  const averageRating = rows.reduce((sum, match) => sum + match.opponentRating, 0) / rows.length;
  resultBox.innerHTML = `
    <div class="opponent-result-summary">
      <strong>${escapeHtml(keyword)}：${wins}胜${losses}负</strong>
      <span>共 ${rows.length} 场，胜率 ${pct(wins / rows.length)}，净积分 ${formatSigned(net)}，对手平均积分 ${averageRating.toFixed(0)}</span>
    </div>
    <div class="table-wrap opponent-result-table">
      <table>
        <thead>
          <tr>
            <th>比赛时间</th>
            <th>对手姓名</th>
            <th>赛前积分</th>
            <th>胜负</th>
            <th>积分变化</th>
            <th>比分</th>
          </tr>
        </thead>
        <tbody>
          ${rows
            .map(
              (match) => `
                <tr>
                  <td>${match.date}</td>
                  <td>${opponentHistoryButton(match.opponent)}</td>
                  <td><span class="rating-number">${match.opponentRating}</span></td>
                  <td><span class="tag ${match.result === "胜" ? "win" : "loss"}">${match.result}</span></td>
                  <td><span class="${match.ratingChange > 0 ? "score-up" : "score-down"}">${formatSigned(match.ratingChange)}</span></td>
                  <td>${match.score}</td>
                </tr>
              `,
            )
            .join("")}
        </tbody>
      </table>
    </div>
  `;
}

function closeRatingOpponentModal() {
  document.querySelector("#ratingOpponentModal").hidden = true;
}

function openRatingOpponentModal(opponent) {
  const rows = opponentExactMatches(opponent);
  if (!rows.length) return;
  const wins = rows.filter((match) => match.result === "胜").length;
  const losses = rows.length - wins;
  const net = rows.reduce((sum, match) => sum + match.ratingChange, 0);
  const averageRating = rows.reduce((sum, match) => sum + match.opponentRating, 0) / rows.length;
  const bestWin = rows
    .filter((match) => match.result === "胜")
    .sort(compareTopWinMatch)[0];

  document.querySelector("#ratingOpponentModalContent").innerHTML = `
    <div class="rating-modal-head">
      <h3 id="ratingOpponentModalTitle">${escapeHtml(opponent)} 对局明细</h3>
      <p>按比赛时间倒序展示我和该选手的所有积分赛记录。</p>
    </div>
    <div class="rating-modal-summary">
      <span>交手战绩<strong>${wins}胜${losses}负</strong></span>
      <span>胜率<strong>${pct(wins / rows.length)}</strong></span>
      <span>净积分<strong class="${net >= 0 ? "score-up" : "score-down"}">${formatSigned(net)}</strong></span>
      <span>平均赛前分<strong>${averageRating.toFixed(0)}</strong></span>
    </div>
    ${bestWin ? `<p class="note">最佳胜局：${bestWin.date} 击败赛前 ${bestWin.opponentRating} 分，比分 ${bestWin.score}，积分 ${formatSigned(bestWin.ratingChange)}。</p>` : `<p class="note">暂时还没有战胜该选手的记录。</p>`}
    <div class="table-wrap rating-modal-table">
      <table>
        <thead>
          <tr>
            <th>比赛时间</th>
            <th>序号</th>
            <th>赛前积分</th>
            <th>胜负</th>
            <th>积分变化</th>
            <th>比分</th>
          </tr>
        </thead>
        <tbody>
          ${rows
            .map(
              (match) => `
                <tr>
                  <td>${match.date}</td>
                  <td>${match.order}</td>
                  <td><span class="rating-number">${match.opponentRating}</span></td>
                  <td><span class="tag ${match.result === "胜" ? "win" : "loss"}">${match.result}</span></td>
                  <td><span class="${match.ratingChange > 0 ? "score-up" : "score-down"}">${formatSigned(match.ratingChange)}</span></td>
                  <td>${match.score}</td>
                </tr>
              `,
            )
            .join("")}
        </tbody>
      </table>
    </div>
  `;
  document.querySelector("#ratingOpponentModal").hidden = false;
}

function sortedRatingMatches() {
  const visibleMatches = ratingResultFilter === "wins" ? ratingMatches.filter((match) => match.result === "胜") : ratingMatches;

  return [...visibleMatches].sort((a, b) => {
    if (ratingSortMode === "rating-desc") {
      return b.ratingChange - a.ratingChange || parseMatchDate(b.date) - parseMatchDate(a.date) || a.order - b.order;
    }
    if (ratingSortMode === "rating-asc") {
      return a.ratingChange - b.ratingChange || parseMatchDate(b.date) - parseMatchDate(a.date) || a.order - b.order;
    }
    if (ratingSortMode === "opponent-rating-desc") {
      return b.opponentRating - a.opponentRating || parseMatchDate(b.date) - parseMatchDate(a.date) || a.order - b.order;
    }
    return parseMatchDate(b.date) - parseMatchDate(a.date) || a.order - b.order;
  });
}

function expectedWinRate(playerRating, opponentRating, scale) {
  return 1 / (1 + Math.pow(10, (opponentRating - playerRating) / scale));
}

function fitPerformanceRating(rows, weightFn = () => 1) {
  const scales = [70, 80, 90, 100, 110, 120, 140, 160, 200];
  let best = { rating: 0, scale: 100, likelihood: -Infinity, weight: 0 };

  for (const scale of scales) {
    for (let rating = 1200; rating <= 1700; rating += 1) {
      let likelihood = 0;
      let weightSum = 0;
      rows.forEach((match) => {
        const weight = weightFn(match);
        const actual = match.result === "胜" ? 1 : 0;
        const expected = Math.min(0.999, Math.max(0.001, expectedWinRate(rating, match.opponentRating, scale)));
        likelihood += weight * (actual * Math.log(expected) + (1 - actual) * Math.log(1 - expected));
        weightSum += weight;
      });
      if (likelihood > best.likelihood) best = { rating, scale, likelihood, weight: weightSum };
    }
  }

  return best;
}

function estimateRatingFromRows(rows) {
  if (!rows.length) {
    return {
      rating: 0,
      low: 0,
      high: 0,
      detail: "暂无样本",
      raw: 0,
    };
  }
  const dayMs = 24 * 60 * 60 * 1000;
  const latestTime = Math.max(...rows.map((match) => parseMatchDate(match.date)));
  const recentMatches = [...rows].sort((a, b) => parseMatchDate(b.date) - parseMatchDate(a.date) || a.order - b.order);
  const decayFit = fitPerformanceRating(rows, (match) => Math.pow(0.5, (latestTime - parseMatchDate(match.date)) / dayMs / 60));
  const recent100Fit = fitPerformanceRating(recentMatches.slice(0, 100));
  const recent60Fit = fitPerformanceRating(recentMatches.slice(0, 60));
  const allTimeFit = fitPerformanceRating(rows);
  const components = [
    { name: "近期权重", fit: decayFit, weight: 0.45 },
    { name: "近100场", fit: recent100Fit, weight: 0.3 },
    { name: "近60场", fit: recent60Fit, weight: 0.15 },
    { name: "全量", fit: allTimeFit, weight: 0.1 },
  ];
  const weightTotal = components.reduce((sum, item) => sum + item.weight, 0);
  const estimate = components.reduce((sum, item) => sum + item.fit.rating * item.weight, 0) / weightTotal;
  const variance = components.reduce((sum, item) => sum + item.weight * Math.pow(item.fit.rating - estimate, 2), 0) / weightTotal;
  const spread = Math.max(20, Math.min(45, Math.sqrt(variance) * 1.8));
  const rounded = Math.round(estimate);
  const low = Math.round(estimate - spread);
  const high = Math.round(estimate + spread);

  return {
    rating: rounded,
    low,
    high,
    detail: components.map((item) => `${item.name}${item.fit.rating}`).join(" / "),
    raw: estimate,
  };
}

function estimateCurrentRating() {
  if (ratingEstimateCache) return ratingEstimateCache;
  ratingEstimateCache = estimateRatingFromRows(ratingMatches);
  return ratingEstimateCache;
}

function ratingConfirmationTag(match) {
  const status = match.ratingStatus;
  const confirmed = status === "已确认";
  const pending = status === "待确认";
  return `<span class="tag rating-confirmation ${confirmed ? "confirmed" : pending ? "unconfirmed" : "unknown"}">${confirmed ? "已确认" : pending ? "待确认" : "未标注"}</span>`;
}

function renderRatingMatches() {
  const total = ratingMatches.length;
  const wins = ratingMatches.filter((m) => m.result === "胜").length;
  const losses = ratingMatches.filter((m) => m.result === "负").length;
  const netChange = ratingMatches.reduce((sum, m) => sum + m.ratingChange, 0);
  const averageOpponent = ratingMatches.reduce((sum, m) => sum + m.opponentRating, 0) / total;
  const latestDate = ratingMatches.reduce((latest, m) => (parseMatchDate(m.date) > parseMatchDate(latest) ? m.date : latest), ratingMatches[0]?.date || "-");
  const ratingEstimate = estimateCurrentRating();

  document.querySelector("#ratingSummary").innerHTML = [
    { label: "总场次", value: `${total}场`, hint: `${wins}胜${losses}负` },
    {
      label: "预测等级分",
      value: `≈${ratingEstimate.rating}`,
      hint: `置信区间 ${ratingEstimate.low}-${ratingEstimate.high}`,
      detail: `自适应Elo：${ratingEstimate.detail}`,
      className: "predict-card",
    },
    { label: "胜率", value: pct(wins / total), hint: "我方视角" },
    { label: "记录分差合计", value: formatSigned(netChange), hint: ratingMatches.some((m) => m.ratingStatus === "待确认") ? "逐场记录相加（含待确认），非官方积分" : "逐场记录相加，非官方积分" },
    { label: "对手平均积分", value: averageOpponent.toFixed(0), hint: `最新 ${latestDate}` },
  ]
    .map(
      (item) => `
        <div class="rating-card ${item.className || ""}">
          <span>${item.label}</span>
          <strong>${item.value}</strong>
          <em>${item.hint}</em>
          ${item.detail ? `<small>${item.detail}</small>` : ""}
        </div>
      `,
    )
    .join("");

  document.querySelector("#ratingMatchTable").innerHTML = sortedRatingMatches()
    .map(
      (m) => `
        <tr>
          <td>${m.date}</td>
          <td>${sourceMatchOrder(m)}</td>
          <td>${opponentHistoryButton(m.opponent)}</td>
          <td><span class="rating-number">${m.opponentRating}</span></td>
          <td><span class="tag ${m.result === "胜" ? "win" : "loss"}">${m.result}</span></td>
          <td><span class="${m.ratingChange > 0 ? "score-up" : "score-down"}">${formatSigned(m.ratingChange)}</span></td>
          <td>${m.score}</td>
          <td>${ratingConfirmationTag(m)}</td>
        </tr>
      `,
    )
    .join("");
  renderRatingAnalytics();
  renderOpponentSearch(document.querySelector("#opponentSearchInput")?.value || "");
}

function lineChart(container, series, options) {
  const width = 620;
  const height = 280;
  const pad = { top: 22, right: 22, bottom: 36, left: 42 };
  const points = series.flatMap((s) => s.points);
  if (!points.length) {
    container.innerHTML = `<p class="note">暂无走势。</p>`;
    return;
  }
  const xMin = Math.min(...points.map((p) => p.x));
  const xMax = Math.max(...points.map((p) => p.x));
  const yMin = options.yMin;
  const yMax = options.yMax;
  const sx = (x) => pad.left + ((x - xMin) / (xMax - xMin || 1)) * (width - pad.left - pad.right);
  const sy = (y) => height - pad.bottom - ((y - yMin) / (yMax - yMin || 1)) * (height - pad.top - pad.bottom);
  const grid = options.grid.map((y) => `<line class="grid" x1="${pad.left}" x2="${width - pad.right}" y1="${sy(y)}" y2="${sy(y)}"></line><text x="8" y="${sy(y) + 4}" font-size="11" fill="#667074">${options.label(y)}</text>`).join("");
  const paths = series
    .map((s) => {
      const d = s.points.map((p, i) => `${i ? "L" : "M"} ${sx(p.x).toFixed(1)} ${sy(p.y).toFixed(1)}`).join(" ");
      const dots = s.points
        .map((p) => {
          const x = sx(p.x).toFixed(1);
          const y = sy(p.y).toFixed(1);
          return `
            <circle cx="${x}" cy="${y}" r="4.2" fill="${s.color}"></circle>
            <circle class="chart-hit" cx="${x}" cy="${y}" r="11" data-title="${escapeHtml(p.title)}"></circle>
          `;
        })
        .join("");
      return `<path d="${d}" fill="none" stroke="${s.color}" stroke-width="3"></path>${dots}`;
    })
    .join("");
  container.innerHTML = `
    <svg viewBox="0 0 ${width} ${height}" aria-label="赛后让球走势">
      ${grid}
      <line class="axis" x1="${pad.left}" x2="${width - pad.right}" y1="${height - pad.bottom}" y2="${height - pad.bottom}"></line>
      <line class="axis" x1="${pad.left}" x2="${pad.left}" y1="${pad.top}" y2="${height - pad.bottom}"></line>
      ${paths}
    </svg>
    <div class="chart-tooltip" role="status"></div>
  `;
  attachChartTooltip(container);
}

function attachChartTooltip(container) {
  const tooltip = container.querySelector(".chart-tooltip");
  if (!tooltip) return;
  container.querySelectorAll(".chart-hit").forEach((dot) => {
    dot.addEventListener("mouseenter", () => {
      tooltip.innerHTML = dot.dataset.title
        .split("\n")
        .map((line, index) => `<span class="${index === 0 ? "tooltip-title" : ""}">${line}</span>`)
        .join("");
      tooltip.classList.add("show");
    });
    dot.addEventListener("mousemove", (event) => {
      const box = container.getBoundingClientRect();
      const x = event.clientX - box.left;
      const y = event.clientY - box.top;
      tooltip.style.left = `${Math.min(Math.max(x + 14, 8), box.width - tooltip.offsetWidth - 8)}px`;
      tooltip.style.top = `${Math.max(y - tooltip.offsetHeight - 12, 8)}px`;
    });
    dot.addEventListener("mouseleave", () => {
      tooltip.classList.remove("show");
    });
  });
}

function renderHandicapBalanceChart(data) {
  const rows = byHandicap(data);
  document.querySelector("#handicapBalanceChart").innerHTML = rows.length
    ? rows
        .map(
          (g) => `
        <div class="stacked-row">
          <span class="stacked-label">${formatHandicapShort(g.handicap)}</span>
          <span class="stacked-track">
            <span class="stacked-lion" style="width:${g.aRate * 100}%">${g.aWins ? g.aWins : ""}</span>
            <span class="stacked-cub" style="width:${g.bRate * 100}%">${g.bWins ? g.bWins : ""}</span>
          </span>
          <span class="sample-pill">${g.total}场</span>
        </div>
      `,
        )
        .join("")
    : `<p class="note">请选择或录入这个对阵的战绩。</p>`;
}

function renderCharts(data) {
  renderHandicapBalanceChart(data);
  lineChart(
    document.querySelector("#trendChart"),
    [
      {
        color: "#d29d2e",
        points: data.map((m) => ({ x: m.pairRound, y: m.after, title: trendPointTitle(m) })),
      },
    ],
    { yMin: 0, yMax: 9, grid: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], label: (v) => `${v}分` },
  );

  const scores = scoreDistribution(data);
  const max = Math.max(...scores.map((s) => s.count), 1);
  document.querySelector("#scoreChart").innerHTML = scores.length
    ? scores
        .map(
          (s) => `
        <div class="bar-row">
          <span>${s.winner} ${s.score}</span>
          <span class="track"><span class="fill ${s.winner === "老狮王" ? "lion-fill" : ""}" style="width:${(s.count / max) * 100}%"></span></span>
          <strong>${s.count}</strong>
        </div>
      `,
        )
        .join("")
    : `<p class="note">暂无战绩。</p>`;
}

function renderForecast() {
  if (activePairKey === "all") {
    document.querySelector("#forecast").innerHTML = `<div class="forecast-card"><strong>请选择一组对阵</strong><p>多选手模式下，每组对阵的让球和趋势独立计算。请选择具体对阵查看平分秋色点和下一届预测。</p></div>`;
    return;
  }
  const [aName, bName] = pairParticipants();
  const next = nextMatchInfo();
  const pairMatches = matches.filter((match) => match.pairKey === activePairKey);
  const forecast = LionForecast.estimatePairForecast(pairMatches, aName, bName, next);
  const nextLabel = formatHandicap(next.handicap, next.giver);
  if (forecast.status !== "ok") {
    document.querySelector("#forecast").innerHTML = `
      <div class="forecast-card">
        <strong>下一届：暂不预测胜率</strong>
        <p>${toChineseRound(next.round)}按${escapeHtml(nextLabel)}开打；本组已有${forecast.sampleSize}局，${escapeHtml(forecast.reason)}。</p>
      </div>
      <div class="forecast-card">
        <strong>平分秋色点：暂不估计</strong>
        <p>待双方在更多让分档积累赛果后再估计，避免小样本给出误导性的单点数字。</p>
      </div>
    `;
    return;
  }
  const sameGrade = forecast.sameHandicap.total
    ? `同档历史${forecast.sameHandicap.total}局，${escapeHtml(bName)}赢${forecast.sameHandicap.bWins}局。`
    : "该让分档暂无历史赛果，预测参考相邻档。";
  const pointRange = `${Math.round(forecast.pointInterval[0])}–${Math.round(forecast.pointInterval[1])}分`;
  document.querySelector("#forecast").innerHTML = `
    <div class="forecast-card">
      <strong>下一届：${escapeHtml(bName)}模型胜率约${pct(forecast.nextProbability, 0)}</strong>
      <p>${toChineseRound(next.round)}按${escapeHtml(nextLabel)}开打；模型参考范围${pct(forecast.nextInterval[0], 0)}–${pct(forecast.nextInterval[1], 0)}。${sameGrade}</p>
    </div>
    <div class="forecast-card">
      <strong>平分秋色点：约${Math.round(forecast.point)}分</strong>
      <p>按本组 ${forecast.sampleSize} 场的胜负和时间趋势，模型参考范围约${pointRange}；此处使用整场趋势，首屏则按单局模拟。</p>
    </div>
    <div class="forecast-card">
      <strong>估计方法</strong>
      <p>同组历史赛果按让分方向建模，用逻辑回归平滑各档胜率，并纳入比赛顺序趋势。参考范围为模型内约95%的近似区间，依赖模型假设，不是赛果保证；下一届让分仍按原升降规则决定。</p>
    </div>
  `;
}

function applyFilter(kind = activeFilter) {
  activeFilter = kind;
  const data = selectedMatches();
  renderEntrySelectors();
  renderLeagueDashboard();
  renderMetrics(data);
  renderHandicapTable(data);
  renderMatchTable(data);
  renderCharts(data);
  renderForecast();
  renderNextMatchHint();
  Arena.league(matches,activePairKey,nextMatchInfo,players,chooseDuel);
}

function renderNextMatchHint() {
  const selectedA = document.querySelector("#playerAInput")?.value || "老狮王";
  const selectedB = document.querySelector("#opponentInput").value;
  if (isSamePersonPair(selectedA, selectedB)) {
    document.querySelector("#nextMatchHint").textContent = "同一真人的不同参赛身份不能互相对阵。";
    return;
  }
  if (selectedA === selectedB) {
    document.querySelector("#nextMatchHint").textContent = "请选择两名不同选手。";
    return;
  }
  const normalized = normalizePairOrder(selectedA, selectedB);
  const next = nextMatchInfo(normalized.key);
  const giver = document.querySelector("#openingGiverInput")?.value || null;
  const handicap = Number(document.querySelector("#openingHandicapInput")?.value || 0);
  const actual = handicap > 0 && giver ? formatHandicap(handicap, giver) : "分先";
  const defaultText = formatHandicap(next.handicap, next.giver);
  const suffix = actual === defaultText ? "" : ` 本场已临时改为${actual}。`;
  document.querySelector("#nextMatchHint").textContent = `${pairLabelFromKey(normalized.key)}：${toChineseRound(next.round)}默认${defaultText}。${suffix}`;
}

function rerenderAll() {
  renderPairSelectors();
  renderMatchFilterOptions();
  applyFilter(activeFilter);
}

async function addMatch(selectedA, selectedB, winner, loserGames, matchDate, openingGiver, openingHandicap) {
  throw new Error("公开版仅供查看，请在本地原版维护战绩。");
  if (!canFaceEachOther(selectedA, selectedB)) {
    throw new Error("同一真人的不同参赛身份不能互相对阵。");
  }
  const { playerA, playerB } = normalizePairOrder(selectedA, selectedB);
  const aGames = winner === playerA ? 4 : loserGames;
  const bGames = winner === playerB ? 4 : loserGames;
  if (useServerDb) {
    const response = await fetch("/api/records", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ date: matchDate, playerA, playerB, winner, aGames, bGames, openingGiver, openingHandicap }),
    });
    if (!response.ok) throw new Error("写入本地数据库失败");
    await response.json();
    await loadServerRecords();
    return;
  }
  addedRecords.push({
    id: `added-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    playerA,
    playerB,
    winner,
    aGames,
    bGames,
    date: matchDate,
    openingGiver,
    openingHandicap,
  });
  saveAddedMatches();
  matches = buildMatches();
}

async function deleteMatch(matchId) {
  return; // Public snapshot is read-only.
  const match = matches.find((m) => m.id === matchId);
  if (!match) return;
  if (useServerDb) {
    const response = await fetch(`/api/records/${encodeURIComponent(matchId)}`, { method: "DELETE" });
    if (!response.ok) throw new Error("删除本地数据库记录失败");
    await response.json();
    await loadServerRecords();
    document.querySelector("#formMessage").textContent = `已删除${pairLabelFromKey(match.pairKey)} ${toChineseRound(match.pairRound)}，该组后续让球已重新计算。`;
    rerenderAll();
    return;
  }
  if (match.source === "base") {
    deletedBaseIds.add(matchId);
    saveDeletedBaseIds();
  } else {
    addedRecords = addedRecords.filter((m) => m.id !== matchId);
    saveAddedMatches();
  }
  matches = buildMatches();
  document.querySelector("#formMessage").textContent = `已删除${pairLabelFromKey(match.pairKey)} ${toChineseRound(match.pairRound)}，该组后续让球已重新计算。`;
  rerenderAll();
}

document.querySelectorAll(".seg").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".seg").forEach((b) => b.classList.remove("active"));
    button.classList.add("active");
    applyFilter(button.dataset.filter);
  });
});

document.querySelector("#pairTabs")?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-pair-key]");
  if (!button) return;
  activePairKey = button.dataset.pairKey;
  renderPairSelectors();
  applyFilter(activeFilter);
});

document.querySelector("#leagueDashboard")?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-pair-key]");
  if (!button) return;
  activePairKey = button.dataset.pairKey;
  renderPairSelectors();
  applyFilter(activeFilter);
  document.querySelector(".score-grid")?.scrollIntoView({ behavior: "smooth", block: "start" });
});

document.querySelector("#pairSearchInput")?.addEventListener("input", (event) => {
  pairSearchTerm = event.target.value;
  renderPairSelectorList();
});

document.querySelector("#matchDateFilterInput")?.addEventListener("change", (event) => {
  activeMatchDate = normalizeMatchDateValue(event.target.value);
  if (hasMatchTableFilters()) {
    activePairKey = "all";
    activeFilter = "all";
    document.querySelectorAll(".seg").forEach((button) => button.classList.toggle("active", button.dataset.filter === "all"));
    renderPairSelectors();
  }
  applyFilter(activeFilter);
});

document.querySelector("#matchPlayer1FilterInput")?.addEventListener("change", (event) => {
  activeMatchPlayer1 = event.target.value;
  if (hasMatchTableFilters()) {
    activePairKey = "all";
    activeFilter = "all";
    document.querySelectorAll(".seg").forEach((button) => button.classList.toggle("active", button.dataset.filter === "all"));
    renderPairSelectors();
  }
  applyFilter(activeFilter);
});

document.querySelector("#matchPlayer2FilterInput")?.addEventListener("change", (event) => {
  activeMatchPlayer2 = event.target.value;
  if (hasMatchTableFilters()) {
    activePairKey = "all";
    activeFilter = "all";
    document.querySelectorAll(".seg").forEach((button) => button.classList.toggle("active", button.dataset.filter === "all"));
    renderPairSelectors();
  }
  applyFilter(activeFilter);
});

document.querySelector("#clearMatchDateFilter")?.addEventListener("click", () => {
  activeMatchDate = "";
  activeMatchPlayer1 = "";
  activeMatchPlayer2 = "";
  document.querySelector("#matchDateFilterInput").value = "";
  document.querySelector("#matchPlayer1FilterInput").value = "";
  document.querySelector("#matchPlayer2FilterInput").value = "";
  applyFilter(activeFilter);
});

document.querySelector("#matchForm")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const matchDate = document.querySelector("#matchDateInput")?.value || "";
  const playerA = document.querySelector("#playerAInput")?.value || "老狮王";
  const playerB = document.querySelector("#opponentInput").value;
  if (playerA === playerB) {
    document.querySelector("#formMessage").textContent = "请选择两名不同选手。";
    return;
  }
  if (isSamePersonPair(playerA, playerB)) {
    document.querySelector("#formMessage").textContent = "同一真人的不同参赛身份不能互相对阵。";
    return;
  }
  const winner = document.querySelector("#winnerInput").value;
  const loserGames = Number(document.querySelector("#loserGamesInput").value);
  const openingGiver = document.querySelector("#openingGiverInput")?.value || "";
  const openingHandicap = Number(document.querySelector("#openingHandicapInput")?.value || 0);
  if (openingHandicap > 0 && openingGiver !== playerA && openingGiver !== playerB) {
    document.querySelector("#formMessage").textContent = "让球方必须是本场两名选手之一。";
    return;
  }
  await addMatch(playerA, playerB, winner, loserGames, matchDate, openingGiver, openingHandicap);
  const latest = matches[matches.length - 1];
  activePairKey = latest.pairKey;
  document.querySelector("#formMessage").textContent = `已加入${pairLabelFromKey(latest.pairKey)} ${toChineseRound(latest.pairRound)}：${latest.winner} 4:${loserGames}，赛后${formatHandicap(latest.after, latest.afterGiver)}。`;
  rerenderAll();
});

document.querySelector("#clearAdded")?.addEventListener("click", async () => {
  if (useServerDb) {
    const response = await fetch("/api/reset", { method: "POST" });
    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      document.querySelector("#formMessage").textContent = data.message || "服务端数据库已作为正式库，请逐条删除需要撤销的记录。";
      return;
    }
    await loadServerRecords();
  } else {
    addedRecords = [];
    deletedBaseIds = new Set();
    matches = buildMatches();
    saveAddedMatches();
    saveDeletedBaseIds();
  }
  document.querySelector("#formMessage").textContent = "已恢复内置战绩。";
  rerenderAll();
});

document.querySelector("#matchTable")?.addEventListener("click", async (event) => {
  const button = event.target.closest("[data-delete-id]");
  if (!button) return;
  await deleteMatch(button.dataset.deleteId);
});

document.querySelector("#opponentInput")?.addEventListener("change", () => {
  renderWinnerOptions();
  renderOpeningHandicapOptions();
  renderNextMatchHint();
});

document.querySelector("#playerAInput")?.addEventListener("change", () => {
  const previousOpponent = document.querySelector("#opponentInput").value;
  renderOpponentOptions(previousOpponent);
  renderWinnerOptions();
  renderOpeningHandicapOptions();
  renderNextMatchHint();
});

document.querySelector("#openingGiverInput")?.addEventListener("change", () => {
  const giver = document.querySelector("#openingGiverInput").value;
  const handicapInput = document.querySelector("#openingHandicapInput");
  if (!giver && handicapInput) handicapInput.value = "0";
  if (giver && handicapInput?.value === "0") handicapInput.value = "1";
  renderNextMatchHint();
});

document.querySelector("#openingHandicapInput")?.addEventListener("change", () => {
  const handicap = Number(document.querySelector("#openingHandicapInput").value || 0);
  const giverInput = document.querySelector("#openingGiverInput");
  if (handicap === 0 && giverInput) giverInput.value = "";
  if (handicap > 0 && !giverInput.value) giverInput.value = document.querySelector("#playerAInput")?.value || "";
  renderNextMatchHint();
});

document.querySelector("#opponentSearchInput")?.addEventListener("input", (event) => {
  renderOpponentSearch(event.target.value);
});

document.addEventListener("click", (event) => {
  const heatmapButton = event.target.closest("[data-heatmap-month][data-heatmap-band]");
  if (heatmapButton && !heatmapButton.disabled) {
    openRatingHeatmapModal(heatmapButton.dataset.heatmapMonth, heatmapButton.dataset.heatmapBand);
    return;
  }

  const dailyPointButton = event.target.closest("[data-daily-point-date]");
  if (dailyPointButton) {
    openDailyPointModal(dailyPointButton.dataset.dailyPointDate);
    return;
  }

  const button = event.target.closest("[data-rating-opponent]");
  if (!button) return;
  if (!document.querySelector("#dailyPointModal").hidden) closeDailyPointModal();
  if (!document.querySelector("#ratingHeatmapModal").hidden) closeRatingHeatmapModal();
  openRatingOpponentModal(button.dataset.ratingOpponent);
});

document.querySelector("#ratingOpponentModal")?.addEventListener("click", (event) => {
  if (!event.target.closest("[data-modal-close]")) return;
  closeRatingOpponentModal();
});

document.querySelector("#ratingHeatmapModal")?.addEventListener("click", (event) => {
  if (!event.target.closest("[data-heatmap-modal-close]")) return;
  closeRatingHeatmapModal();
});

document.querySelector("#dailyPointModal")?.addEventListener("click", (event) => {
  if (!event.target.closest("[data-daily-point-modal-close]")) return;
  closeDailyPointModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || !document.querySelector("#ratingOpponentModal")) return;
  if (!document.querySelector("#dailyPointModal").hidden) {
    closeDailyPointModal();
    return;
  }
  if (!document.querySelector("#ratingHeatmapModal").hidden) {
    closeRatingHeatmapModal();
    return;
  }
  if (!document.querySelector("#ratingOpponentModal").hidden) closeRatingOpponentModal();
});

document.querySelector("#ratingSortSelect")?.addEventListener("change", (event) => {
  ratingSortMode = event.target.value;
  renderRatingMatches();
});

document.querySelector("#ratingWinOnlyInput")?.addEventListener("change", (event) => {
  ratingResultFilter = event.target.checked ? "wins" : "all";
  renderRatingMatches();
});

document.querySelector(".top-win-toggle")?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-top-win-mode]");
  if (!button) return;
  topWinMode = button.dataset.topWinMode;
  document.querySelectorAll("[data-top-win-mode]").forEach((item) => item.classList.toggle("active", item === button));
  renderTopWinMatches();
});

document.querySelector("#rivalryPdfButton")?.addEventListener("click", () => {
  titleBeforePrint = document.title;
  document.body.classList.remove("rating-print");
  document.body.classList.add("rivalry-print");
  document.title = "狮王争霸赛战绩";
  window.print();
});

document.querySelector("#ratingPdfButton")?.addEventListener("click", () => {
  titleBeforePrint = document.title;
  document.body.classList.remove("rivalry-print");
  document.body.classList.add("rating-print");
  document.title = "个人积分赛战绩";
  window.print();
});

window.addEventListener("afterprint", () => {
  document.body.classList.remove("rivalry-print", "rating-print");
  if (!titleBeforePrint) return;
  document.title = titleBeforePrint;
  titleBeforePrint = "";
});

function todayInputDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function chooseDuel(key) {
  activePairKey = key;
  activeFilter = "all";
  activeMatchDate = activeMatchPlayer1 = activeMatchPlayer2 = "";
  for (const id of ["matchDateFilterInput","matchPlayer1FilterInput","matchPlayer2FilterInput"]) document.getElementById(id).value="";
  document.querySelectorAll(".seg").forEach(b=>b.classList.toggle("active",b.dataset.filter==="all"));
  rerenderAll();
}
async function initApp() {
  const publicNotice = document.querySelector("#publicNotice");
  if (publicNotice) publicNotice.textContent = `公开展示版 · 联赛数据同步于 ${new Date(window.LionPublicData.updatedAt).toLocaleString("zh-CN", {timeZone:"Asia/Shanghai"})}（北京时间）。个人积分赛沿用原公开记录。`;
  const matchDateInput = document.querySelector("#matchDateInput");
  if (matchDateInput && !matchDateInput.value) matchDateInput.value = todayInputDate();
  try {
    await loadServerRecords();
  } catch (error) {
    const fail=document.getElementById("court");
    fail.textContent = "未连接到比赛库，请刷新页面。";
    return;
  }
  if (document.body.dataset.sport === "rating") {
    renderRatingMatches();
    Arena.rating(ratingMatches, ratingSourceBatches);
    return;
  }
  renderPairSelectors();
  renderEntrySelectors();
  rerenderAll();
}

initApp();
