const STATE_KEY = "lionBallMachineTraining.v3";
const REVIEW_KEY = "lionBallMachineReview.v1";
let activeSkill = "current";

const skillBlocks = [
  {
    id: "dang",
    title: "挡",
    subtitle: "反手长胶最基础的借力控制，先能把普通上旋挡稳、挡低、挡到位。",
    stage: "基础一",
    mastery: "能连续挡住弱上旋和中等上旋，拍面不乱变，回球不过高、不乱飞。",
    items: [
      ["反手长胶定点挡上旋", "反手半台定点：4组×120球", "弱上旋、中速、反手半台固定。长胶拍面微前倾约80-85度，手腕锁住，借来球力量向前轻挡，先练稳定过网和低弧线。", "single"],
      ["反手长胶挡中等上旋", "反手半台定点：4组×100球", "中等上旋、中快速、反手半台固定。拍面比弱上旋再前倾一点，重心压住，触球瞬间不要抬拍，目标是短促、低平。", "single"],
      ["挡后正手补位", "反手挡后正手轻攻：3组×循环70次", "弱上旋、中速、反手位↔正手位两点。1球反手长胶挡稳，拍面微前倾；2球到正手只做反胶轻攻或挡攻，重点是挡完立刻还原。", "combo"],
    ],
  },
  {
    id: "ke",
    title: "磕",
    subtitle: "反手长胶核心防守，先把上旋和弧圈压低、压短、压沉；正手只练磕后的还原与补位。",
    stage: "核心一",
    mastery: "连续 3 次训练大部分为完成，并且球能低平、不过高、不冒。",
    items: [
      ["反手长胶定点磕上旋", "反手半台定点：4组×120球", "弱上旋、中速、反手半台固定。长胶拍面微前倾约80度，手腕锁住，触球中上部，前臂向前略下压，借力把球磕低。", "single"],
      ["反手长胶磕弧圈", "反手半台防弧圈：4组×100球", "强上旋（弧圈）、中快速、反手半台固定。拍面前倾约70-80度，重心压住，触球瞬间不要后仰，目标是低弧线下沉。", "single"],
      ["磕后正手补位", "反手磕后正手轻攻：3组×循环70次", "弱上旋、中速、反手位↔正手位两点。1球反手长胶磕低，拍面微前倾；2球到正手只做反胶轻攻或挡攻，拍面前倾，重点是磕完立刻还原。", "combo"],
    ],
  },
  {
    id: "xue",
    title: "削",
    subtitle: "反手长胶防守下切能力，放在挡、磕之后练，形成被动防守时的兜底技术。",
    stage: "核心二",
    mastery: "能把上旋和弧圈削出下沉感，动作完整，球不过高，回球有长度。",
    items: [
      ["反手长胶定点削上旋", "反手半台到中台：4组×110球", "弱上旋、中速、反手位固定。长胶拍面略后仰约95度，前臂由后上向前下切，触球中下部，动作完整但不要甩腕。", "single"],
      ["反手长胶削弧圈", "反手中台防弧圈：4组×90球", "强上旋（弧圈）、中快速、反手中台固定。拍面略开，先引拍等球下降前期，向前下方切送，目标是削长、削低、削转。", "single"],
      ["削后正手过渡", "反手削后正手稳拉：3组×循环60次", "弱上旋、中速、反手中台↔正手半台两点。1球反手长胶削长，拍面略开下切；2球正手反胶稳拉或轻攻，拍面前倾，重点是削完回位。", "combo"],
    ],
  },
  {
    id: "gong",
    title: "拱",
    subtitle: "反手长胶处理下旋，练到能主动送深、顶住、变节奏；正手只放在拱出机会后的起下旋衔接。",
    stage: "核心三",
    mastery: "能把下旋稳定拱过网，线路有深浅，不再只会托高。",
    items: [
      ["反手长胶定点拱下旋", "反手半台定点：4组×120球", "弱下旋、中速、反手半台固定。长胶拍面略开约95-105度，前臂向前上方托送，触球中下部，板形稳定，球要向前走。", "single"],
      ["反手长胶拱长球", "反手位出台长下旋：4组×100球", "强下旋、中速、反手位出台。拍面略开但不能仰太多，先迎前再上送，目标落点压到底线附近，避免只往上抬。", "single"],
      ["拱后正手起下旋", "反手拱后正手拉起：3组×循环60次", "弱下旋、中速、反手位↔正手位两点。1球反手长胶拱深，拍面略开向前上送；2球正手反胶起下旋，拍面先略开再前压，先稳定过网。", "combo"],
    ],
  },
  {
    id: "gua",
    title: "刮",
    subtitle: "反手台内下旋短球处理，练细拍面、触球侧下部和短动作；正手只练刮短后的防下一板位置。",
    stage: "核心四",
    mastery: "能把台内强下旋刮低、刮短、刮到两侧，不给对方直接上手。",
    items: [
      ["反手长胶台内刮短", "近网短下旋：4组×100球", "强下旋、中速、反手台内近网短球。长胶拍面略开约100度，触球侧下部，前臂向侧前方轻刮，动作短，过网低。", "single"],
      ["反手长胶刮两侧", "近网短下旋两落点：4组×90球", "强下旋、中速、反手台内短球。刮到近网正手小三角和反手小三角，拍面角度保持，靠触球方向变落点。", "combo"],
      ["刮后正手保护", "刮短后正手位保护：3组×循环60次", "强下旋、中速、反手短球↔正手半台长球。1球反手长胶刮短，动作短；2球到正手只做反胶稳拉或轻攻，拍面先开后压，重点是刮完不站死。", "combo"],
    ],
  },
  {
    id: "pie",
    title: "撇",
    subtitle: "反手长胶变线和横向处理，练侧向触球；正手参与的是撇开角度后的下一板跟进。",
    stage: "变化一",
    mastery: "能把来球撇到大角度，动作短，线路突然，拍面不乱翻。",
    items: [
      ["反手长胶撇上旋", "反手位弱上旋：4组×100球", "弱上旋、中速、反手位固定。拍面微前倾，触球外侧中上部，前臂向侧前方短促带出，重点是变线，不是发大力。", "single"],
      ["反手长胶撇斜线", "反手位弱上旋斜线：3组×110球", "弱上旋、中速、反手位固定，回球优先撇到对方正手大角。拍面角度稳定，靠身体朝向和触球侧面制造角度。", "combo"],
      ["撇后正手跟进", "反手撇后正手攻：3组×循环70次", "弱上旋、中速、反手位↔正手位两点。1球反手长胶撇大角，拍面微前倾侧向带；2球正手反胶攻上旋，拍面前倾，先到位再出手。", "combo"],
    ],
  },
  {
    id: "da",
    title: "打",
    subtitle: "打分两层：先练反手长胶可打球的撞击，再练正手反胶对机会球的终结。",
    stage: "变化二",
    mastery: "能识别可打球，拍面不软，出手果断，失误主要不再来自犹豫。",
    items: [
      ["反手长胶打不转", "反手位不转半高球：4组×100球", "不转、中速、反手位半高球。长胶拍面略立，击球中部，向前撞击，动作短脆，不能托、不能蹭。", "single"],
      ["反手长胶打上旋", "反手位弱上旋半高球：3组×110球", "弱上旋、中速、反手位半高球。拍面微前倾，迎前撞击，击球点在上升后期到高点前，目标压到对方中路。", "single"],
      ["正手反胶打机会球", "正手位不转半高球：3组×120球", "不转、中快速、正手位半高球。反胶拍面略前倾，击球中上部，腰带手向前撞击，练终结意识，但不要影响前两项反手长胶打的主线。", "single"],
    ],
  },
  {
    id: "hengda",
    title: "直拍横打",
    subtitle: "等长胶核心稳定后，再练反手反胶横打，作为进攻补充。",
    stage: "补充一",
    mastery: "能稳定横打上旋和起下旋，不抢长胶主线，但能接上进攻。",
    items: [
      ["反手横打上旋定点", "反手位弱上旋：4组×110球", "弱上旋、中速、反手位固定。反胶拍面前倾约75-80度，肘部稳定，前臂向前上方发力，触球要厚。", "single"],
      ["反手横打起下旋", "反手位出台下旋：4组×90球", "强下旋、中速、反手位出台。反胶拍面先略开再前压，身体迎前，先拉稳弧线，再逐步加速度。", "single"],
      ["反手横打落点", "反手位弱上旋两落点：3组×120球", "弱上旋、中快速、反手位固定。横打到对方反手深区和中路，拍面前倾压弧线，肘部不要外飘。", "combo"],
    ],
  },
  {
    id: "dao-zhengshou",
    title: "倒板正手反胶",
    subtitle: "这是正手专项：倒板后用正手反胶进攻，作为前面长胶控制后的得分手段。",
    stage: "补充二",
    mastery: "倒板不慌，正手反胶能攻上旋、起下旋，衔接不丢节奏。",
    items: [
      ["正手反胶定点攻上旋", "正手半台弱上旋：4组×110球", "弱上旋、中速、正手半台固定。倒板后反胶拍面前倾约75-80度，击球点在上升后期，腰带手向前打厚。", "single"],
      ["正手反胶起下旋", "正手半台出台下旋：4组×90球", "强下旋、中速、正手半台固定。倒板后拍面先略开再前压，腿腰带手向前上方摩擦打厚，第一目标是稳定过网。", "single"],
      ["反手长胶控后正手反胶攻", "反手长胶挡上旋后正手攻：3组×循环70次", "弱上旋、中快速、反手位到正手位两点。1球反手长胶挡住，拍面微前倾；2球正手倒板反胶攻，拍面前倾迎前打厚。", "combo"],
    ],
  },
];

const flatItems = skillBlocks.flatMap((skill, skillIndex) =>
  skill.items.map(([module, content, setting, type], index) => ({
    id: `${skill.id}-${index}`,
    skillId: skill.id,
    skillIndex,
    skillTitle: skill.title,
    skillStage: skill.stage,
    module,
    content,
    setting,
    type,
  })),
);

function todayValue() {
  const now = new Date();
  const month = `${now.getMonth() + 1}`.padStart(2, "0");
  const day = `${now.getDate()}`.padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

function readJson(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function defaultState() {
  return { sessions: [], currentSkillIndex: 0, mastered: [], draft: { date: todayValue(), feel: "", items: {} } };
}

function state() {
  const value = readJson(STATE_KEY, defaultState());
  return {
    sessions: Array.isArray(value.sessions) ? value.sessions : [],
    currentSkillIndex: Number.isInteger(value.currentSkillIndex) ? Math.min(Math.max(value.currentSkillIndex, 0), skillBlocks.length - 1) : 0,
    mastered: Array.isArray(value.mastered) ? value.mastered : [],
    draft: value.draft || { date: todayValue(), feel: "", items: {} },
  };
}

function saveState(next) {
  writeJson(STATE_KEY, next);
}

function currentPlan() {
  const next = state();
  const skillIndex = Math.min(Math.max(next.currentSkillIndex, 0), skillBlocks.length - 1);
  const skill = skillBlocks[skillIndex];
  const skillSessions = next.sessions.filter((session) => session.skillId === skill.id).length;
  return {
    nextIndex: next.sessions.length + 1,
    skillIndex,
    skill,
    skillSessions,
    progressText: `第 ${skillIndex + 1} 个知识点`,
  };
}

function pressureLabel() {
  const { skillSessions } = currentPlan();
  if (skillSessions <= 0) return "熟悉动作";
  if (skillSessions <= 2) return "稳定重复";
  if (skillSessions <= 5) return "加落点";
  return "接近实战";
}

function targetLabel() {
  return currentPlan().skill.title;
}

function speedHint() {
  const plan = currentPlan();
  const count = plan.skillSessions;
  const focus = count <= 0 ? "先慢速定拍面" : count <= 2 ? "保持同一动作重复" : count <= 5 ? "增加落点变化" : "提高频率和质量";
  return `${plan.skill.title}专项第 ${count + 1} 次：${focus}；未连续稳定完成前，不进入下一个知识点。`;
}

function visibleItems() {
  if (activeSkill === "current") return flatItems.filter((item) => item.skillIndex === currentPlan().skillIndex);
  if (activeSkill === "all") return flatItems;
  return flatItems.filter((item) => item.skillId === activeSkill);
}

function draftRow(item) {
  return state().draft.items?.[item.id] || {};
}

function updateDraft(patch) {
  const next = state();
  next.draft = { ...next.draft, ...patch };
  saveState(next);
}

function updateDraftItem(id, patch) {
  const next = state();
  next.draft.items = next.draft.items || {};
  next.draft.items[id] = { ...(next.draft.items[id] || {}), ...patch };
  saveState(next);
  renderProgress();
}

function statusClass(status) {
  if (status === "done") return "ok";
  if (status === "partial") return "warn";
  if (status === "missed") return "bad";
  return "";
}

function updateRowStatus(row, status) {
  row.classList.remove("ok", "warn", "bad");
  const className = statusClass(status);
  if (className) row.classList.add(className);
  row.querySelectorAll("[data-status-value]").forEach((button) => {
    button.classList.toggle("active", button.dataset.statusValue === status);
  });
}

function statusButtons(status) {
  const options = [
    ["done", "完成"],
    ["partial", "部分"],
    ["missed", "未完成"],
  ];
  return `
    <div class="status-buttons" role="group" aria-label="完成情况">
      ${options
        .map(
          ([value, label]) =>
            `<button class="${status === value ? "active" : ""}" type="button" data-status-value="${value}">${label}</button>`,
        )
        .join("")}
    </div>
  `;
}

function sessionRowsFromDraft() {
  const plan = currentPlan();
  return flatItems
    .filter((item) => item.skillIndex === plan.skillIndex)
    .map((item) => ({ ...item, ...(state().draft.items?.[item.id] || {}) }));
}

function submissionContext() {
  const plan = currentPlan();
  const next = state();
  const draftItems = next.draft.items || {};
  if (activeSkill === "all") {
    const touchedRows = flatItems
      .map((item) => ({ ...item, ...(draftItems[item.id] || {}) }))
      .filter((row) => row.status || row.issue);
    const skillIds = Array.from(new Set(touchedRows.map((row) => row.skillId)));
    const title = skillIds.length === 1 ? touchedRows[0]?.skillTitle || "训练专项" : `混合复盘：${skillIds.length}个知识点`;
    return {
      skill: skillIds.length === 1 ? skillBlocks.find((item) => item.id === skillIds[0]) || plan.skill : plan.skill,
      skillIndex: skillIds.length === 1 ? touchedRows[0].skillIndex : plan.skillIndex,
      title,
      rows: touchedRows,
    };
  }
  const skill = activeSkill === "current" ? plan.skill : skillBlocks.find((item) => item.id === activeSkill) || plan.skill;
  const rows = flatItems
    .filter((item) => item.skillId === skill.id)
    .map((item) => ({ ...item, ...(draftItems[item.id] || {}) }));
  return {
    skill,
    skillIndex: skillBlocks.findIndex((item) => item.id === skill.id),
    title: skill.title,
    rows,
  };
}

function summarizeRows(rows) {
  const done = rows.filter((row) => row.status === "done").length;
  const partial = rows.filter((row) => row.status === "partial").length;
  const missed = rows.filter((row) => row.status === "missed").length;
  const touched = rows.filter((row) => row.status || row.issue).length;
  return {
    done,
    partial,
    missed,
    touched,
    total: rows.length,
  };
}

function renderSkillTabs() {
  const mastered = new Set(state().mastered);
  document.querySelector("#dayTabs").innerHTML = [
    `<button class="${activeSkill === "current" ? "active" : ""}" type="button" data-skill-filter="current">当前知识点</button>`,
    `<button class="${activeSkill === "all" ? "active" : ""}" type="button" data-skill-filter="all">完整路径</button>`,
    ...skillBlocks.map(
      (skill, index) =>
        `<button class="${activeSkill === skill.id ? "active" : ""}" type="button" data-skill-filter="${skill.id}">${mastered.has(skill.id) ? "✓ " : ""}${index + 1}.${skill.title}</button>`,
    ),
  ].join("");
}

function renderHeader() {
  const plan = currentPlan();
  const next = state();
  const rows = submissionContext().rows;
  const summary = summarizeRows(rows);
  document.querySelector("#pressureValue").textContent = pressureLabel();
  document.querySelector("#targetValue").textContent = targetLabel();
  document.querySelector("#cycleValue").textContent = plan.progressText;
  document.querySelector("#cycleHint").textContent = `当前专项已练 ${plan.skillSessions} 次`;
  document.querySelector("#sessionDateInput").value = next.draft.date || todayValue();
  document.querySelector("#sessionFeelInput").value = next.draft.feel || "";
  document.querySelector("#currentSessionInfo").textContent =
    `当前知识点：${plan.skill.stage}「${plan.skill.title}」。${plan.skill.subtitle} 熟练标准：${plan.skill.mastery}`;
  document.querySelector("#trainingPanelTitle").textContent =
    activeSkill === "current" ? `当前知识点：${plan.skill.title}` : activeSkill === "all" ? "完整训练路径" : `${skillBlocks.find((skill) => skill.id === activeSkill)?.title || ""}专项`;
  document.querySelector("#progressCard").innerHTML = `
    <span>累计打卡</span>
    <strong>${next.sessions.length}次</strong>
    <em>当前已填 ${summary.touched}/${summary.total} 项</em>
    <small>完成 ${summary.done}，部分 ${summary.partial}，未完成 ${summary.missed}</small>
  `;
}

function typeLabel(type) {
  return type === "combo" ? "组合训练" : "单项训练";
}

function renderTable() {
  const visible = visibleItems();
  let lastSkill = "";
  document.querySelector("#trainingTableBody").innerHTML = visible
    .map((item) => {
      const row = draftRow(item);
      const status = row.status || "";
      const showSkill = lastSkill !== item.skillId;
      lastSkill = item.skillId;
      return `
        <tr data-item-id="${item.id}" class="${statusClass(status)}">
          <td class="day-cell">${showSkill ? `${item.skillIndex + 1}.${item.skillTitle}<br><strong>${item.skillStage}</strong>` : ""}</td>
          <td><strong>${item.module}</strong><small>${typeLabel(item.type)}</small></td>
          <td>${item.content}</td>
          <td>${item.setting}<small>${speedHint()}</small></td>
          <td>${statusButtons(status)}</td>
          <td><input data-field="issue" type="text" value="${row.issue ?? ""}" placeholder="核心失误" aria-label="${item.module} 核心问题" /></td>
        </tr>
      `;
    })
    .join("");
}

function renderProgress() {
  renderHeader();
}

function renderHistory() {
  const sessions = state().sessions.slice().reverse();
  document.querySelector("#historyList").innerHTML = sessions.length
    ? sessions
        .map((session) => {
          const rows = session.items || [];
          const summary = summarizeRows(rows);
          const weak = rows
            .filter((row) => row.status === "partial" || row.status === "missed" || row.issue)
            .slice(0, 2)
            .map((row) => `${row.module}${row.issue ? `：${row.issue}` : ""}`)
            .join("；");
          return `
            <article class="history-card ${summary.missed ? "bad" : summary.partial ? "warn" : "ok"}">
              <div>
                <span>${session.date || "-"} · 第${session.index}次</span>
                <h3>${session.skillTitle || session.dayTitle || "训练专项"}</h3>
              </div>
              <strong>${summary.done}/${rows.length}</strong>
              <p>完成 ${summary.done}，部分 ${summary.partial}，未完成 ${summary.missed}；体感：${feelLabel(session.feel)}。</p>
              <small>${weak ? `关注项：${weak}` : "本次没有特别记录的问题"}</small>
            </article>
          `;
        })
        .join("")
    : `<p class="note">还没有历史打卡。完成本次训练后，会在这里生成一条记录。</p>`;
}

function feelLabel(value) {
  return value === "good" ? "状态好" : value === "normal" ? "正常" : value === "tired" ? "偏疲劳" : "未填";
}

function completeSession() {
  const plan = currentPlan();
  const context = submissionContext();
  const rows = context.rows;
  const hasAny = rows.some((row) => row.status || row.issue);
  if (!hasAny) {
    alert("还没有填写任何训练内容。请先点击某一项的完成 / 部分 / 未完成。");
    return;
  }
  const next = state();
  next.sessions.push({
    id: `s-${Date.now()}`,
    index: plan.nextIndex,
    skillId: context.skill.id,
    skillIndex: context.skillIndex,
    skillTitle: context.title,
    date: next.draft.date || todayValue(),
    feel: next.draft.feel || "",
    items: rows,
  });
  next.draft = { date: todayValue(), feel: "", items: {} };
  saveState(next);
  activeSkill = "current";
  renderAll();
}

function masterCurrentSkill() {
  const next = state();
  const plan = currentPlan();
  if (!next.mastered.includes(plan.skill.id)) next.mastered.push(plan.skill.id);
  if (plan.skillIndex < skillBlocks.length - 1) next.currentSkillIndex = plan.skillIndex + 1;
  next.draft = { date: todayValue(), feel: next.draft.feel || "", items: {} };
  saveState(next);
  activeSkill = "current";
  renderAll();
}

function clearDraft() {
  const next = state();
  next.draft = { date: todayValue(), feel: "", items: {} };
  saveState(next);
  renderAll();
}

function bindEvents() {
  document.querySelector("#dayTabs").addEventListener("click", (event) => {
    const button = event.target.closest("[data-skill-filter]");
    if (!button) return;
    activeSkill = button.dataset.skillFilter;
    renderSkillTabs();
    renderHeader();
    renderTable();
  });

  document.querySelector("#trainingTableBody").addEventListener("input", (event) => {
    const field = event.target.dataset.field;
    if (field !== "issue") return;
    const id = event.target.closest("[data-item-id]").dataset.itemId;
    updateDraftItem(id, { [field]: event.target.value });
  });

  document.querySelector("#trainingTableBody").addEventListener("click", (event) => {
    const button = event.target.closest("[data-status-value]");
    if (!button) return;
    const row = button.closest("[data-item-id]");
    const id = row.dataset.itemId;
    const nextStatus = button.classList.contains("active") ? "" : button.dataset.statusValue;
    updateDraftItem(id, { status: nextStatus });
    updateRowStatus(row, nextStatus);
  });

  document.querySelector("#sessionDateInput").addEventListener("change", (event) => updateDraft({ date: event.target.value }));
  document.querySelector("#sessionFeelInput").addEventListener("change", (event) => updateDraft({ feel: event.target.value }));
  document.querySelector("#completeSessionButton").addEventListener("click", completeSession);
  document.querySelector("#masterSkillButton").addEventListener("click", masterCurrentSkill);
  document.querySelector("#clearDraftButton").addEventListener("click", clearDraft);
  document.querySelector("#printButton").addEventListener("click", () => window.print());

  document.querySelector("#resetButton").addEventListener("click", () => {
    if (!confirm("确定清空本页所有打卡历史、草稿和复盘内容吗？")) return;
    localStorage.removeItem(STATE_KEY);
    localStorage.removeItem(REVIEW_KEY);
    document.querySelectorAll("[data-review-key]").forEach((field) => {
      field.value = "";
    });
    renderAll();
  });

  document.querySelectorAll("[data-review-key]").forEach((field) => {
    const review = readJson(REVIEW_KEY, {});
    field.value = review[field.dataset.reviewKey] || "";
    field.addEventListener("input", () => {
      const next = readJson(REVIEW_KEY, {});
      next[field.dataset.reviewKey] = field.value;
      writeJson(REVIEW_KEY, next);
    });
  });
}

function renderAll() {
  renderSkillTabs();
  renderHeader();
  renderTable();
  renderHistory();
}

renderAll();
bindEvents();
