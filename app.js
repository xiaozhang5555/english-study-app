const EXERCISES = [
  {
    id: "cet6-reading-01", level: "cet6", type: "reading", title: "读懂“效率”的另一面",
    instruction: "阅读短文，根据作者的观点选择最恰当的答案。",
    passage: "When a city redesigned one of its busiest streets, officials expected faster traffic to be the clearest sign of success. Instead, the most noticeable change came from people who had not been counted in the original plan: residents began staying longer in small public spaces, and nearby shops reported more repeat visits. The project did not eliminate delays. It changed what the street was for. This suggests that a measure can be accurate and still be incomplete; what we choose to count often reflects the question we asked, not the value people actually experience.",
    question: "What is the main point of the passage?",
    options: [
      "A. City projects should always prioritize local shops over traffic.",
      "B. A familiar measure of success may miss benefits that matter to people.",
      "C. Faster traffic is impossible to achieve in crowded cities.",
      "D. Residents usually oppose changes to busy streets."
    ],
    answer: 1,
    explanation: "作者不是否定交通效率，而是指出单一指标无法涵盖人们实际感受到的价值。最后两句把街道改造的例子提升为对“衡量标准”的反思。",
    evidence: "“a measure can be accurate and still be incomplete”直接概括了中心观点；“what people actually experience”进一步说明被遗漏的是人的真实体验。",
    distractors: ["A 把“附近商店回头客增加”夸大成优先级建议。", "C 文中说改造没有消除延误，不等于拥堵不可改善。", "D 文中没有提到居民反对。"]
  },
  {
    id: "cet6-sentence-01", level: "cet6", type: "sentence", title: "长难句拆解：被忽略的因素",
    instruction: "先判断主句骨架，再提交你的选择；提交后查看从句、修饰关系与逻辑。",
    sentence: "What makes the result surprising is not that the team worked harder, but that it changed the way the problem was defined.",
    question: "这个句子的主句骨架是什么？",
    options: [
      "A. The result makes the team surprising.",
      "B. What makes the result surprising is not X, but Y.",
      "C. The team worked harder and changed the result.",
      "D. The problem was defined by the team."
    ],
    answer: 1,
    explanation: "主干是主语从句“What makes the result surprising” + 系动词“is” + 表语“not X, but Y”。not…but…表示对比与纠正预期。",
    breakdown: [
      "主语从句：What makes the result surprising（使结果令人意外的事情）",
      "系动词：is",
      "表语并列：not that the team worked harder / but that it changed the way…",
      "嵌套修饰：the way 后接省略 that 的定语从句 the problem was defined"
    ],
    reference: "真正令人意外的并不是团队更加努力了，而是他们改变了界定问题的方式。"
  },
  {
    id: "cet6-translation-01", level: "cet6", type: "translation", title: "翻译：给新想法留出空间",
    instruction: "把句子译成自然、完整的中文。意思相近的表达同样可以成立。",
    sentence: "People are more likely to notice a new possibility when they are not rushing to reach an immediate conclusion.",
    question: "请写出你的中文译文。",
    criteria: [
      { label: "表达“更容易注意到／发现”", keywords: ["更容易", "更有可能", "更可能", "容易注意到", "更容易发现"] },
      { label: "保留“新的可能性”这一含义", keywords: ["新的可能", "新可能", "新机会", "新的机会"] },
      { label: "表达“不急于／匆忙得出结论”的条件", keywords: ["不急于", "不急着", "不匆忙", "匆忙得出", "急于得出", "立即下结论", "马上下结论", "仓促"] }
    ],
    reference: "当人们不急于得出结论时，就更容易注意到新的可能性。",
    translationNotes: "“are more likely to”表达可能性增加，不是绝对保证；“when”引出条件。immediate 强调立刻、仓促作出判断。"
  },
  {
    id: "cet6-writing-01", level: "cet6", type: "writing", title: "写作：培养阅读习惯",
    instruction: "用英文写一段短文回应题目。这里不会给出唯一范文；提交后会按任务回应、结构和语言线索反馈。",
    question: "Some people read only when they need information. Do you think reading for pleasure is still important? Give reasons and an example.",
    rubric: [
      "是否明确表达你对“为兴趣而阅读”的立场？",
      "是否至少给出一个理由，并用例子或解释展开？",
      "是否使用清楚的衔接表达，让观点容易跟上？",
      "是否检查基本句子完整性、时态和用词？"
    ],
    keywords: ["read", "reading", "book", "story", "pleasure", "imagination", "habit", "relax", "learn"],
    transitions: ["first", "second", "because", "for example", "for instance", "however", "therefore", "also", "in addition", "finally", "moreover"],
    reference: "观点可以不同。一个可行的展开方式是：先表明阅读的价值，再说明它如何帮助放松或拓展视野，最后用个人经历或具体情境支撑理由。"
  },
  {
    id: "grad-reading-01", level: "grad", type: "reading", title: "阅读：知识如何进入公共讨论",
    instruction: "阅读短文，判断作者对专家参与公共决策的看法。",
    passage: "Experts are often asked to translate uncertainty into a single recommendation. Yet uncertainty is not simply a defect that better data will remove. In fields where evidence is incomplete and consequences are unevenly distributed, deciding which risks deserve attention is also a question of values. This does not make expertise irrelevant. It makes the expert's role more demanding: to clarify what is known, identify what remains contested, and explain how different choices distribute their costs. Public discussion can then address the decision itself rather than mistaking a technical forecast for a complete political answer.",
    question: "Which best describes the author's view of expert advice?",
    options: [
      "A. It should replace public discussion whenever evidence is incomplete.",
      "B. Its value lies partly in making uncertainty and value choices visible.",
      "C. It is useful only after all uncertainty has been removed.",
      "D. Experts should avoid explaining the consequences of different choices."
    ],
    answer: 1,
    explanation: "作者肯定专业知识，但认为专家不应把不确定性伪装成单一、完整的政治答案；他们应说明已知、争议与选择的成本分配。",
    evidence: "“clarify what is known, identify what remains contested”与“explain how different choices distribute their costs”明确描述专家应发挥的作用。",
    distractors: ["A 与最后一句相反：专业预测不应取代公共讨论。", "C 与“uncertainty is not simply a defect…will remove”相反。", "D 与作者要求解释成本分配的主张相反。"]
  },
  {
    id: "grad-sentence-01", level: "grad", type: "sentence", title: "长难句拆解：条件与让步",
    instruction: "识别主句主干；注意句首让步结构和嵌入的定语从句。",
    sentence: "Although the evidence on which the policy was based has since been challenged, the assumptions that shaped its original design continue to influence how its outcomes are judged.",
    question: "句子的主句骨架是哪一项？",
    options: [
      "A. The evidence has been challenged and the policy was based.",
      "B. Although the evidence was challenged, the assumptions continue to influence how outcomes are judged.",
      "C. The policy shaped the assumptions on which evidence was based.",
      "D. The outcomes continue to influence the original design."
    ],
    answer: 1,
    explanation: "Although 引导让步状语从句；主句主干是“the assumptions … continue to influence how…”。主句主语 assumptions 被定语从句 that shaped its original design 修饰。",
    breakdown: [
      "让步状语从句：Although the evidence … has since been challenged",
      "介词 + 关系代词：on which the policy was based 修饰 evidence",
      "主句主语：the assumptions；定语从句 that shaped its original design 修饰 assumptions",
      "谓语：continue to influence；宾语从句：how its outcomes are judged"
    ],
    reference: "尽管该政策所依据的证据后来受到了质疑，但塑造其最初设计的那些假设，仍在影响人们对其结果的评判方式。"
  },
  {
    id: "grad-translation-01", level: "grad", type: "translation", title: "翻译：证据与判断",
    instruction: "将句子译为准确、通顺的中文。完成后查看语义要点，不要求逐字对应。",
    sentence: "The fact that a decision can be defended on the available evidence does not mean that the values behind it should remain beyond public scrutiny.",
    question: "请写出你的中文译文。",
    criteria: [
      { label: "表达“依据现有证据可以为某决定辩护”", keywords: ["现有证据", "已有证据", "根据现有", "可以辩护", "能够辩护", "站得住脚", "有证据支持"] },
      { label: "体现“并不意味着”这一转折", keywords: ["并不意味着", "不代表", "并不表示", "不能说明", "不等于"] },
      { label: "保留“背后的价值观应接受公众审视”的意思", keywords: ["价值观", "价值取向", "公众审视", "公众监督", "公开审视", "接受审查", "公共讨论"] }
    ],
    reference: "一个决定能够依据现有证据得到辩护，并不意味着其背后的价值取向就不应接受公众审视。",
    translationNotes: "The fact that…作主语；does not mean that…表示“并不意味着”。beyond public scrutiny 是“免于／不受公众审视”，注意句中 should remain beyond 带有规范性语气。"
  },
  {
    id: "grad-writing-01", level: "grad", type: "writing", title: "写作：技术与独立判断",
    instruction: "用英文写一段论证回应题目。关注主张、推理与限制条件；反馈是诊断线索，不是唯一评分。",
    question: "Should universities encourage students to use AI tools in their studies? Discuss both a potential benefit and a risk, then state your position.",
    rubric: [
      "是否回应“大学是否应鼓励使用”并表达立场？",
      "是否讨论至少一个潜在好处和一个风险？",
      "是否解释两面的关系，而不只是罗列观点？",
      "是否检查连接、语法和词汇是否适合正式论述？"
    ],
    keywords: ["university", "student", "study", "learn", "education", "ai", "tool", "benefit", "risk", "critical", "think", "academic"],
    transitions: ["although", "however", "while", "because", "therefore", "for example", "for instance", "on the other hand", "in contrast", "moreover", "nevertheless", "ultimately"],
    reference: "没有唯一范文。一个较完整的论证可以承认 AI 有助于解释或反馈，同时分析依赖工具可能削弱独立判断，最后说明应以透明规则和学习目标为边界。"
  }
];

const TYPE_META = {
  reading: { label: "阅读理解", icon: "◉", description: "抓观点、找证据，拆穿干扰项" },
  sentence: { label: "长难句", icon: "⌘", description: "识别主干、从句与逻辑关系" },
  translation: { label: "翻译练习", icon: "文", description: "兼顾语义、结构与自然表达" },
  writing: { label: "写作训练", icon: "✎", description: "按任务、结构和语言进行自检" }
};
const LEVEL_META = { cet6: { label: "英语六级", badge: "CET-6" }, grad: { label: "考研英语一", badge: "POSTGRAD I" } };
const SOURCE_CATALOG = [
  {
    level: "英语六级",
    organization: "中国教育考试网 · 全国大学英语四、六级考试",
    description: "官方历年考试动态、考试大纲与考核内容入口。",
    links: [
      { label: "CET 官方入口", url: "https://cet.neea.edu.cn/" },
      { label: "历年考试动态", url: "https://cet.neea.edu.cn/html1/category/16093/1124-1.htm" },
      { label: "考试大纲", url: "https://cet.neea.edu.cn/html1/folder/16113/1588-1.htm" },
      { label: "考核内容", url: "https://cet.neea.edu.cn/html1/category/16123/192-1.htm" }
    ]
  },
  {
    level: "考研英语一",
    organization: "中国研究生招生信息网 · 研招网",
    description: "官方历年研考资讯与教育部政策入口；未确认有公开的英语一试题全文归档。",
    links: [
      { label: "研招网官方入口", url: "https://yz.chsi.com.cn/" },
      { label: "历年研考动态", url: "https://yz.chsi.com.cn/kyzx/kydt/" },
      { label: "考研资讯", url: "https://yz.chsi.com.cn/kyzx/" },
      { label: "教育部政策", url: "https://yz.chsi.com.cn/kyzx/jybzc/" }
    ]
  }
];
const STORAGE_KEY = "ci-jie-study-v1";
const app = document.querySelector("#app");
const toast = document.querySelector("#toast");
let state = loadState();
let activeView = "home";
let selectedLevel = "cet6";
let queue = [];
let queueIndex = 0;
let toastTimer;

function freshState() {
  return { attempts: {}, errors: [], lastStudyDate: null, streak: 0 };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return freshState();
    const saved = JSON.parse(raw);
    if (!saved || typeof saved !== "object" || !saved.attempts || !Array.isArray(saved.errors)) {
      throw new Error("Saved progress has an unexpected shape.");
    }
    return { ...freshState(), ...saved, attempts: saved.attempts, errors: saved.errors };
  } catch (error) {
    console.error("Unable to load saved study progress.", error);
    window.storageWarning = true;
    return freshState();
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    window.storageWarning = false;
  } catch (error) {
    console.error("Unable to save study progress.", error);
    window.storageWarning = true;
  }
}

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function levelLabel(level) {
  return LEVEL_META[level].label;
}

function countAttempts(exercises = EXERCISES) {
  return exercises.reduce((total, exercise) => total + (state.attempts[exercise.id]?.submitted ? 1 : 0), 0);
}

function accuracyFor(exercises) {
  const completed = exercises.filter((exercise) => state.attempts[exercise.id]?.submitted);
  if (!completed.length) return 0;
  return Math.round(completed.filter((exercise) => state.attempts[exercise.id].correct).length / completed.length * 100);
}

function getStreak() {
  if (!state.lastStudyDate) return 0;
  const today = localDateKey(new Date());
  const diff = Math.round((new Date(`${today}T00:00:00`).getTime() - new Date(`${state.lastStudyDate}T00:00:00`).getTime()) / 86400000);
  return diff <= 1 ? state.streak : 0;
}

function localDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function storageNotice() {
  return window.storageWarning
    ? '<div class="storage-warning" role="alert">当前浏览器无法读取或保存练习记录，本次进度可能无法保留。请检查浏览器存储设置。</div>'
    : "";
}

function updateNav() {
  document.querySelectorAll(".nav-link").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.action === activeView);
  });
  document.querySelector("#nav-error-count").textContent = state.errors.length;
}

function render() {
  updateNav();
  if (activeView === "practice") renderPractice();
  else if (activeView === "review") renderReview();
  else if (activeView === "progress") renderProgress();
  else if (activeView === "resources") renderResources();
  else renderHome();
}

function renderHome() {
  const done = countAttempts();
  const accuracy = accuracyFor(EXERCISES);
  const categories = Object.keys(TYPE_META);
  app.innerHTML = `${storageNotice()}
    <section class="home-intro">
      <div>
        <div class="eyebrow">YOUR DAILY PRACTICE</div>
        <h1>今天，拆解一点点。</h1>
        <p>不急着看答案，先相信自己的判断。</p>
      </div>
      <div class="streak-pill"><span>✦</span> 连续学习 <b>${getStreak()}</b> 天</div>
    </section>
    <section class="hero">
      <div class="hero-copy">
        <div class="eyebrow">A LITTLE EVERY DAY</div>
        <h2>读进去，想明白，再表达。</h2>
        <p>从六级到考研英语一，围绕阅读、长难句、翻译和写作，建立可复盘的练习节奏。</p>
        <button class="button button-light" data-action="start-all">开始今日练习 <span aria-hidden="true">→</span></button>
      </div>
      <div class="hero-art" aria-hidden="true"><span class="hero-quote">“</span><div class="hero-book">A</div></div>
    </section>
    <section class="section-heading">
      <div><h2>选择练习方向</h2><p>先选难度，再挑今天想练的能力</p></div>
      <div class="difficulty-switch" role="group" aria-label="选择英语难度">
        <button class="difficulty-option ${selectedLevel === "cet6" ? "is-selected" : ""}" data-action="set-level" data-level="cet6">英语六级</button>
        <button class="difficulty-option ${selectedLevel === "grad" ? "is-selected" : ""}" data-action="set-level" data-level="grad">考研英语一</button>
      </div>
    </section>
    <section class="type-grid" aria-label="练习类型">
      ${categories.map((type) => {
        const meta = TYPE_META[type];
        const exercises = EXERCISES.filter((item) => item.type === type && item.level === selectedLevel);
        const complete = exercises.filter((item) => state.attempts[item.id]?.submitted).length;
        return `<button class="type-card" data-action="start-type" data-type="${type}">
          <span class="type-icon" aria-hidden="true">${meta.icon}</span>
          <h3>${meta.label}</h3><p>${meta.description}</p>
          <span class="card-meta"><span>${complete ? "已完成 " + complete : "今日一题"} · ${levelLabel(selectedLevel)}</span><span class="card-arrow" aria-hidden="true">↗</span></span>
        </button>`;
      }).join("")}
    </section>
    <section class="dashboard-grid">
      <div class="panel">
        <div class="panel-heading"><h3>练习概览</h3><span>全部难度</span></div>
        <div class="stat-row">
          <div class="stat"><strong>${done}</strong><small>已完成练习</small></div>
          <div class="stat"><strong>${accuracy}%</strong><small>练习达标率*</small></div>
          <div class="stat"><strong>${state.errors.length}</strong><small>待回顾错题</small></div>
        </div>
      </div>
      <div class="panel">
        <div class="panel-heading"><h3>能力分布</h3><span>已完成题目</span></div>
        ${categories.map((type) => {
          const items = EXERCISES.filter((exercise) => exercise.type === type && state.attempts[exercise.id]?.submitted);
          const percent = items.length ? Math.round(items.filter((exercise) => state.attempts[exercise.id].correct).length / items.length * 100) : 0;
          return `<div class="skill-row"><span>${TYPE_META[type].label}</span><div class="progress-track"><div class="progress-fill" style="width:${percent}%"></div></div><b>${items.length ? percent + "%" : "—"}</b></div>`;
        }).join("")}
      </div>
    </section>`;
}

function startPractice(exerciseIds) {
  queue = exerciseIds;
  queueIndex = 0;
  activeView = "practice";
  render();
  app.focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function typeQueue(type) {
  return EXERCISES.filter((exercise) => exercise.type === type && exercise.level === selectedLevel).map((exercise) => exercise.id);
}

function renderPractice() {
  const exercise = EXERCISES.find((item) => item.id === queue[queueIndex]);
  if (!exercise) {
    activeView = "home";
    renderHome();
    return;
  }
  const meta = TYPE_META[exercise.type];
  const previous = state.attempts[exercise.id];
  app.innerHTML = `${storageNotice()}
    <div class="practice-layout">
      <section class="practice-main">
        <button class="back-link" data-action="home">← 返回今日练习</button>
        <form class="exercise-card" id="practice-form" novalidate>
          <div class="exercise-top">
            <span class="badge ${exercise.level === "grad" ? "badge-orange" : ""}">${levelLabel(exercise.level)} · ${meta.label}</span>
            <span class="question-count">第 ${queueIndex + 1} / ${queue.length} 题</span>
          </div>
          <h1>${exercise.title}</h1>
          <p class="exercise-instruction">${exercise.instruction}</p>
          ${exercise.passage ? `<div class="passage">${exercise.passage}</div>` : ""}
          ${exercise.sentence ? `<div class="sentence-source">${exercise.sentence}</div>` : ""}
          <p class="question-prompt">${exercise.question}</p>
          ${renderAnswerInput(exercise, previous)}
          <p class="form-error" id="form-error" role="alert"></p>
          <div class="form-actions">
            <small>答案会在提交后显示 · 认真判断再揭晓</small>
            <button type="submit" class="button">提交并查看反馈 <span aria-hidden="true">→</span></button>
          </div>
          ${previous?.submitted ? renderFeedback(exercise, previous) : ""}
        </form>
      </section>
      <aside class="practice-aside">
        <h3>这组练习</h3>
        <p>${levelLabel(exercise.level)} · ${meta.label}</p>
        <div class="aside-divider"></div>
        <div class="aside-meta"><span>本组进度</span><b>${queueIndex + 1} / ${queue.length}</b></div>
        <div class="progress-track"><div class="progress-fill" style="width:${Math.round((queueIndex + 1) / queue.length * 100)}%"></div></div>
        <div class="aside-meta"><span>本题状态</span><b>${previous?.submitted ? (previous.correct ? "已掌握" : "待巩固") : "未提交"}</b></div>
        <div class="tip-box">${exercise.type === "writing" || exercise.type === "translation" ? "开放题会按语义要点与写作标准给反馈。参考答案是对照思路，不是唯一表达。" : "先独立作答，再查看依据。错题会进入回顾列表，答对后可从列表移除。"}</div>
        ${queue.length > 1 ? `<div class="form-actions"><button type="button" class="button button-quiet button-small" data-action="previous" ${queueIndex === 0 ? "disabled" : ""}>上一题</button><button type="button" class="button button-quiet button-small" data-action="next" ${queueIndex === queue.length - 1 ? "disabled" : ""}>下一题</button></div>` : ""}
      </aside>
    </div>`;
}

function renderAnswerInput(exercise, previous) {
  if (exercise.options) {
    return `<div class="option-list">${exercise.options.map((option, index) => `
      <label class="option"><input type="radio" name="answer" value="${index}" ${previous?.response === index ? "checked" : ""}><span>${option}</span></label>
    `).join("")}</div>`;
  }
  const placeholder = exercise.type === "writing" ? "Write your response in English…" : "在这里写下你的译文…";
  const help = exercise.type === "writing" ? "建议写 50 词以上 · 不需要追求复杂句" : "请用自己的表达 · 不必逐字对应";
  const previousResponse = previous?.response || "";
  const answerCount = exercise.type === "writing"
    ? (previousResponse.match(/\b[\w'-]+\b/g) || []).length + " words"
    : previousResponse.length + " 字";
  return `<textarea class="answer-area" id="answer-text" name="answer" placeholder="${placeholder}">${escapeHtml(previousResponse)}</textarea>
    <div class="answer-help"><span>${help}</span><span id="word-count">${answerCount}</span></div>`;
}

function evaluate(exercise, response) {
  if (exercise.type === "reading" || exercise.type === "sentence") {
    return { correct: Number(response) === exercise.answer, response };
  }
  const text = String(response).trim();
  if (exercise.type === "translation") {
    const checks = exercise.criteria.map((criterion) => ({
      label: criterion.label,
      passed: criterion.keywords.some((keyword) => text.toLowerCase().includes(keyword.toLowerCase()))
    }));
    const passed = checks.filter((check) => check.passed).length;
    return { correct: passed === checks.length, partial: passed, total: checks.length, checks, response: text };
  }
  const words = text.match(/\b[\w'-]+\b/g) || [];
  const normalized = text.toLowerCase();
  const relevant = exercise.keywords.some((word) => normalized.includes(word));
  const transitions = exercise.transitions.filter((word) => normalized.includes(word)).length;
  const longEnough = words.length >= 35;
  const checks = [
    { label: "篇幅是否足以展开完整观点（约 35 词以上）", passed: longEnough },
    { label: "是否回应题目中的核心主题", passed: relevant },
    { label: "是否使用衔接词体现观点之间的关系", passed: transitions > 0 }
  ];
  return {
    correct: checks.every((check) => check.passed),
    checks,
    response: text,
    words: words.length,
    transitions
  };
}

function renderFeedback(exercise, attempt) {
  const correct = attempt.correct;
  let contents = "";
  if (exercise.type === "reading") {
    contents = `<h4>正确答案</h4><div class="reference-answer">${exercise.options[exercise.answer]}</div>
      <h4>原文依据</h4><div class="evidence">${exercise.evidence}</div>
      <h4>其他选项为什么不合适</h4><ul>${exercise.distractors.map((item) => `<li>${item}</li>`).join("")}</ul>`;
  } else if (exercise.type === "sentence") {
    contents = `<h4>正确答案</h4><div class="reference-answer">${exercise.options[exercise.answer]}</div>
      <h4>句子骨架与结构</h4><ul>${exercise.breakdown.map((item) => `<li>${item}</li>`).join("")}</ul>
      <h4>参考译文</h4><div class="reference-answer">${exercise.reference}</div>`;
  } else if (exercise.type === "translation") {
    contents = `<h4>语义要点评估（${attempt.partial}/${attempt.total}）</h4>
      <ul>${attempt.checks.map((check) => `<li>${check.passed ? "✓" : "△"} ${check.label}</li>`).join("")}</ul>
      <p>${exercise.translationNotes}</p><h4>参考译文 · 仅供对照</h4><div class="reference-answer">${exercise.reference}</div>
      <p>自动检查会漏掉同义表达，请结合原句判断意思是否完整、语法关系是否准确、中文是否自然。</p>`;
  } else {
    contents = `<h4>本次写作线索（${attempt.words} 词）</h4><ul>
      ${attempt.checks.map((check) => `<li>${check.passed ? "✓" : "△"} ${check.label}${check.passed ? "" : "：可以补充完善"}</li>`).join("")}
      </ul><h4>写后自检</h4><div class="reflect-list">${exercise.rubric.map((item, index) => `<label class="reflect-item"><input type="checkbox" name="reflection-${index}"><span>${item}</span></label>`).join("")}</div>
      <h4>一种展开思路 · 并非唯一范文</h4><div class="reference-answer">${exercise.reference}</div>
      <p>规则检查只能提供线索，无法代替对论证质量、语法和表达自然度的完整评价。</p>`;
  }
  return `<section class="feedback ${correct ? "" : "is-incorrect"}" aria-live="polite">
    <div class="feedback-head"><span class="feedback-mark">${correct ? "✓" : "~"}</span><span>${feedbackTitle(exercise, attempt)}</span></div>
    <p>${feedbackSummary(exercise, attempt)}</p>${contents}
  </section>`;
}

function feedbackTitle(exercise, attempt) {
  if (exercise.type === "writing") return attempt.correct ? "结构线索比较完整" : "写作草稿还可以继续打磨";
  if (exercise.type === "translation") {
    if (attempt.correct) return "主要语义要点齐全";
    return attempt.partial ? "译文捕捉到部分语义" : "建议重新对照语义要点";
  }
  return attempt.correct ? "判断正确" : "再看一眼句子依据";
}

function feedbackSummary(exercise, attempt) {
  if (exercise.type === "writing") return "写作没有唯一标准答案。请结合下方线索与自检问题完善论证，再自行检查句子准确度和表达自然度。";
  if (exercise.type === "translation") return "按译文关键词做了初步核对；若你使用了不同的同义表达，自动结果可能不完整，请参考要点自行判断。";
  return exercise.explanation;
}

function recordStudyDay() {
  const today = localDateKey(new Date());
  if (state.lastStudyDate === today) return;
  const yesterday = localDateKey(new Date(Date.now() - 86400000));
  state.streak = state.lastStudyDate === yesterday ? state.streak + 1 : 1;
  state.lastStudyDate = today;
}

function submitPractice(form) {
  const exercise = EXERCISES.find((item) => item.id === queue[queueIndex]);
  let response;
  if (exercise.options) {
    const selected = form.querySelector('input[name="answer"]:checked');
    response = selected ? Number(selected.value) : null;
  } else {
    response = form.querySelector("#answer-text").value.trim();
  }
  const error = form.querySelector("#form-error");
  if (response === null || response === "") {
    error.textContent = exercise.options ? "先选择一个答案，再查看解析。" : "先写下你的译文或观点，再查看反馈。";
    error.classList.add("is-visible");
    return;
  }
  const attempt = { ...evaluate(exercise, response), submitted: true, submittedAt: new Date().toISOString() };
  state.attempts[exercise.id] = attempt;
  if (!attempt.correct && !state.errors.includes(exercise.id)) state.errors.push(exercise.id);
  if (attempt.correct) state.errors = state.errors.filter((id) => id !== exercise.id);
  recordStudyDay();
  saveState();
  render();
  document.querySelector(".feedback")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function renderReview() {
  const exercises = state.errors.map((id) => EXERCISES.find((exercise) => exercise.id === id)).filter(Boolean);
  app.innerHTML = `${storageNotice()}
    <div class="eyebrow">YOUR REVIEW DESK</div>
    <h1 class="page-title">错题回顾</h1>
    <p class="page-subtitle">再试一次，不只是记住答案，也要看清为什么。</p>
    ${exercises.length ? `<div class="review-list">${exercises.map((exercise) => {
      const meta = TYPE_META[exercise.type];
      const attempt = state.attempts[exercise.id];
      return `<article class="review-card">
        <div><h3>${exercise.title}</h3><div class="review-meta"><span>${levelLabel(exercise.level)}</span><span>·</span><span>${meta.label}</span><span>·</span><span>${new Date(attempt.submittedAt).toLocaleDateString("zh-CN")}</span></div></div>
        <p>${exercise.type === "reading" || exercise.type === "sentence" ? "回看你的判断与依据，重新建立解题路径。" : `我的回答：${escapeHtml(attempt.response).slice(0, 100)}${attempt.response.length > 100 ? "…" : ""}`}</p>
        <div class="review-actions"><button class="button button-small" data-action="review-question" data-id="${exercise.id}">重新练习</button><button class="button button-danger button-small" data-action="remove-error" data-id="${exercise.id}">移出列表</button></div>
      </article>`;
    }).join("")}</div>` : `<div class="empty-state"><div class="empty-symbol">✦</div><h2>这里暂时没有错题</h2><p>提交后的练习会自动整理到这里，答对后也会从列表中移除。</p></div>`}`;
}

function renderProgress() {
  const completed = EXERCISES.filter((exercise) => state.attempts[exercise.id]?.submitted);
  const accuracy = accuracyFor(EXERCISES);
  const skills = Object.keys(TYPE_META).map((type) => {
    const items = completed.filter((exercise) => exercise.type === type);
    const correct = items.filter((exercise) => state.attempts[exercise.id].correct).length;
    return { type, total: items.length, correct, percent: items.length ? Math.round(correct / items.length * 100) : 0 };
  });
  const levels = ["cet6", "grad"].map((level) => {
    const items = completed.filter((exercise) => exercise.level === level);
    return { level, total: items.length, accuracy: items.length ? Math.round(items.filter((exercise) => state.attempts[exercise.id].correct).length / items.length * 100) : 0 };
  });
  app.innerHTML = `${storageNotice()}
    <div class="eyebrow">YOUR LEARNING JOURNAL</div>
    <h1 class="page-title">学习进度</h1>
    <p class="page-subtitle">看见练习的积累，也找到下一步可以加强的地方。</p>
    <section class="progress-hero">
      <div class="progress-score"><span>练习达标率 · 开放题按启发式要点记录</span><strong>${accuracy}%</strong><p>基于 ${completed.length} 道已提交练习 · 连续学习 ${getStreak()} 天</p></div>
      <div class="progress-stat-grid">
        <div class="stat"><strong>${completed.length} <small>/ ${EXERCISES.length}</small></strong><small>已完成练习</small></div>
        <div class="stat"><strong>${state.errors.length}</strong><small>待回顾错题</small></div>
      </div>
    </section>
    <section class="two-panels">
      <div class="panel"><div class="panel-heading"><h3>能力概览</h3><span>按已提交题目计算</span></div>
        ${skills.map((item) => `<div class="skill-detail"><span>${TYPE_META[item.type].label}</span><div class="progress-track"><div class="progress-fill" style="width:${item.percent}%"></div></div><strong>${item.total ? item.percent + "%" : "未练习"}</strong></div>`).join("")}
      </div>
      <div class="panel"><div class="panel-heading"><h3>难度进度</h3><span>分层练习</span></div>
        <table class="level-table"><thead><tr><th>难度</th><th>完成</th><th>正确率*</th></tr></thead><tbody>
          ${levels.map((item) => `<tr><td>${levelLabel(item.level)}</td><td>${item.total} 题</td><td>${item.total ? item.accuracy + "%" : "—"}</td></tr>`).join("")}
        </tbody></table>
        <p class="muted" style="font-size:9px;line-height:1.6;margin:11px 0 0">* 翻译与写作采用要点启发式自评，不等同于人工评分。</p>
      </div>
    </section>`;
}

function renderResources() {
  app.innerHTML = `${storageNotice()}
    <div class="eyebrow">OFFICIAL SOURCE DIRECTORY</div>
    <h1 class="page-title">历年资料来源</h1>
    <p class="page-subtitle">整理目前可核实的全部年份官方信息入口，不限每日条数，也不在本站转载整套试题原文。</p>
    <div class="source-notice">
      <strong>关于历年真题全文</strong>
      <p>教育考试院与研招网提供考试动态、考试大纲及政策信息；目前无法确认它们公开收录了全部年份的英语试题全文。完整历年试题请通过正规出版社或授权渠道获取。本页只链接至官方信息入口，不托管试卷内容；新增来源会在核验后加入，不设每日数量上限。</p>
    </div>
    <section class="source-grid" aria-label="官方考试信息来源">
      ${SOURCE_CATALOG.map((source) => `<article class="source-card">
        <span class="badge">${source.level}</span>
        <h2>${source.organization}</h2>
        <p>${source.description}</p>
        <div class="source-links">${source.links.map((link) => `<a href="${link.url}" target="_blank" rel="noopener noreferrer">${link.label}<span aria-hidden="true">↗</span></a>`).join("")}</div>
      </article>`).join("")}
    </section>
    <p class="source-footnote">外部链接会在新标签页打开。来源网站的内容和可用性由其运营方负责。</p>`;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2200);
}

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const { action } = button.dataset;
  if (action === "home") {
    activeView = "home";
    render();
    return;
  }
  if (action === "set-level") {
    selectedLevel = button.dataset.level;
    renderHome();
    updateNav();
    return;
  }
  if (action === "start-type") {
    startPractice(typeQueue(button.dataset.type));
    return;
  }
  if (action === "start-all") {
    startPractice(EXERCISES.filter((exercise) => exercise.level === selectedLevel).map((exercise) => exercise.id));
    return;
  }
  if (action === "review") {
    activeView = "review";
    renderReview();
    updateNav();
    return;
  }
  if (action === "progress") {
    activeView = "progress";
    renderProgress();
    updateNav();
    return;
  }
  if (action === "resources") {
    activeView = "resources";
    renderResources();
    updateNav();
    return;
  }
  if (action === "previous" && queueIndex > 0) {
    queueIndex -= 1;
    renderPractice();
    return;
  }
  if (action === "next" && queueIndex < queue.length - 1) {
    queueIndex += 1;
    renderPractice();
    return;
  }
  if (action === "review-question") {
    startPractice([button.dataset.id]);
    return;
  }
  if (action === "remove-error") {
    state.errors = state.errors.filter((id) => id !== button.dataset.id);
    saveState();
    renderReview();
    showToast("已从错题列表移除");
  }
});

document.addEventListener("submit", (event) => {
  if (event.target.id !== "practice-form") return;
  event.preventDefault();
  submitPractice(event.target);
});

document.addEventListener("input", (event) => {
  if (event.target.id !== "answer-text") return;
  const exercise = EXERCISES.find((item) => item.id === queue[queueIndex]);
  const count = exercise.type === "writing"
    ? (event.target.value.match(/\b[\w'-]+\b/g) || []).length + " words"
    : event.target.value.length + " 字";
  const target = document.querySelector("#word-count");
  if (target) target.textContent = count;
});

render();
