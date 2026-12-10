import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = path.resolve(fileURLToPath(new URL("..", import.meta.url)));
const APP = path.join(root, "app.js");
const WORKER = path.join(root, "worker", "src", "index.js");

const results = [];
const check = (name, cond, extra) => results.push({ name, pass: !!cond, extra: extra === undefined ? "" : String(extra) });

/* ---------- 1. 最小 DOM 桩，跑 app.js ---------- */
function makeEl(selector) {
  return {
    __selector: selector,
    innerHTML: "",
    textContent: "",
    value: "",
    dataset: {},
    classList: { add() {}, remove() {}, toggle() {}, contains: () => false },
    focus() {},
    select() {},
    setAttribute() {},
    appendChild() {},
    querySelector: () => null,
    querySelectorAll: () => []
  };
}
const elements = new Map();
const appEl = makeEl("#app");
const toastEl = makeEl("#toast");
elements.set("#app", appEl);
elements.set("#toast", toastEl);
["#builder-format", "#builder-go", "#builder-status", "#builder-source", "#builder-file-name", "#builder-result", "#builder-prompt", "#nav-error-count"]
  .forEach((selector) => elements.set(selector, makeEl(selector)));

const documentStub = {
  querySelector(selector) {
    if (!elements.has(selector)) elements.set(selector, makeEl(selector));
    return elements.get(selector);
  },
  querySelectorAll: () => [],
  addEventListener() {},
  createElement: (tag) => makeEl(tag)
};
const storage = new Map();
const sandbox = {
  console,
  document: documentStub,
  window: { CI_JIE_CONFIG: { apiBase: "", appToken: "" }, storageWarning: false, scrollTo() {} },
  localStorage: {
    getItem: (key) => (storage.has(key) ? storage.get(key) : null),
    setItem: (key, value) => storage.set(key, String(value)),
    removeItem: (key) => storage.delete(key)
  },
  navigator: {},
  setTimeout,
  clearTimeout,
  Date,
  Math,
  JSON,
  Number,
  String,
  Array,
  Object,
  RegExp,
  Error,
  Promise
};
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(APP, "utf8"), sandbox, { filename: "app.js" });

const run = (code) => vm.runInContext(code, sandbox);

/* ---------- 2. 工坊界面 ---------- */
run("renderBuilder()");
const builderHtml = appEl.innerHTML;
check("工坊含输出格式下拉", builderHtml.includes('name="format"') && builderHtml.includes('id="builder-format"'));
check("两档格式都存在", builderHtml.includes('value="structured"') && builderHtml.includes('value="markdown"'));
check("复制按钮改为阅读版请求", builderHtml.includes("复制阅读版请求"));
check("页面说明区分两种模式", builderHtml.includes("阅读版不核对依据"));

elements.get("#builder-format").value = "markdown";
check("currentFormat 识别 markdown", run("currentFormat()") === "markdown");
run("setBuilderBusy(false)");
check("按钮文案跟随格式", elements.get("#builder-go").textContent.trim() === "生成阅读版 →", elements.get("#builder-go").textContent);
elements.get("#builder-format").value = "structured";
run("setBuilderBusy(false)");
check("切回结构化文案恢复", elements.get("#builder-go").textContent.trim() === "分析出题 →", elements.get("#builder-go").textContent);

/* ---------- 3. 复制的阅读版提示词 ---------- */
run(`
  var __form = {
    elements: {
      source: { value: "Some English material about cities and measures. ".repeat(4) },
      level: { value: "cet6" },
      type: { value: "all" }
    }
  };
  var __prompt = buildAnalysisPrompt(__form);
  var __empty = buildAnalysisPrompt({ elements: { source: { value: "" }, level: { value: "cet6" }, type: { value: "all" } } });
`);
const prompt = run("__prompt");
const emptyPrompt = run("__empty");
check("提示词含参数区", prompt.includes("【本次参数】"));
check("提示词含输出格式区", prompt.includes("【输出格式】"));
check("提示词含答案区", prompt.includes("## 三、答案与解析"));
check("提示词含材料", prompt.includes("Some English material about cities"));
check("提示词以材料块收尾", prompt.trim().endsWith("</SOURCE_TEXT>"));
check("提示词禁止 JSON 输出", prompt.includes("不要 JSON"));
check("空材料时返回空串", emptyPrompt === "");
check("空材料时提示先上传", elements.get("#builder-status").textContent.includes("请先上传或粘贴英文材料"), elements.get("#builder-status").textContent);

/* ---------- 4. 阅读版结果渲染与转义 ---------- */
run(`
  builderState = { status: "markdown", markdown: "## 一、材料分析\\n\\n<script>window.__xss = 1</script>\\n\\n## 三、答案与解析", meta: {} };
  var __mdHtml = renderBuilderResult();
`);
const mdHtml = run("__mdHtml");
check("阅读版面板渲染", mdHtml.includes("markdown-preview"));
check("阅读版内容被转义", mdHtml.includes("&lt;script&gt;") && !mdHtml.includes("<script>"));
check("阅读版面板带复制按钮", mdHtml.includes('data-action="copy-markdown"'));
check("阅读版面板声明不入库", mdHtml.includes("不入练习库"));

/* ---------- 5. 结构化结果与 XSS ---------- */
run(`
  var __raw = {
    type: "reading", level: "cet6", title: "测试题", instruction: "选一个",
    question: "Which option is supported? <img src=x onerror=alert(1)>",
    options: ["one", "two", "three", "four"],
    answer: 1, explanation: "解析", passage: "Passage text", evidence: "Passage text",
    distractors: ["A 无据", "C 矛盾", "D 过度推断"],
    verification: "verified"
  };
  var __ex = normalizeGenerated(__raw, { level: "cet6", type: "reading", title: "材料" });
  builderState = { status: "done", summary: "摘要", questions: [__ex], meta: {} };
  var __doneHtml = renderBuilderResult();
`);
const exercise = run("__ex");
check("选项自动补 A/B/C/D", exercise.options[0] === "A. one", exercise.options[0]);
check("题干 HTML 被转义", !exercise.question.includes("<img"), exercise.question);
check("依据保留", exercise.evidence === "Passage text", exercise.evidence);
check("结构化结果列出已核对", run("__doneHtml").includes("依据已核对"));
check("结构化结果可开始练习", run("__doneHtml").includes("开始练习这 1 题"));

/* ---------- 6. 三处提示词一致性 ---------- */
const workerSource = fs.readFileSync(WORKER, "utf8").replace("export default {", "const __workerDefault = {");
const workerSandbox = { console };
vm.createContext(workerSandbox);
const workerApi = vm.runInContext(
  `${workerSource}
  ;({ buildMarkdownSystemPrompt, buildSystemPrompt })`,
  workerSandbox
);
const mdSystem = workerApi.buildMarkdownSystemPrompt();
const structuredSystem = workerApi.buildSystemPrompt();

const promptLines = prompt.split("\n");
const ruleLines = promptLines.filter((line) => /^\d+\. /.test(line));
check("阅读版规则 9 条齐全", ruleLines.length === 9, ruleLines.length);
const missingRules = ruleLines.filter((line) => !mdSystem.includes(line));
check("9 条规则与后端逐字一致", missingRules.length === 0, missingRules[0]);

const formatLines = ["## 一、材料分析", "## 二、题目", "### 第 1 题 · 阅读理解", "### 第 2 题 · 长难句拆解", "### 第 3 题 · 翻译", "### 第 4 题 · 写作", "## 三、答案与解析", "语义要点：1. …… 2. …… 3. ……", "评分维度：1. …… 2. …… 3. ……"];
const missingFormat = formatLines.filter((line) => !prompt.includes(line) || !mdSystem.includes(line));
check("输出格式模板三处一致", missingFormat.length === 0, missingFormat[0]);

const checkLines = ["【输出前自查，做不到就删题，不要降低标准】", "只输出上面这份 Markdown 正文：不要 JSON，不要代码块围栏，不要开场白和结尾总结。"];
const missingCheck = checkLines.filter((line) => !prompt.includes(line) || !mdSystem.includes(line));
check("自查与收束语三处一致", missingCheck.length === 0, missingCheck[0]);

check("结构化提示词要求依据不加引号", structuredSystem.includes("不加引号"));
check("结构化提示词要求依据不混中文", structuredSystem.includes("evidence 里不要出现中文"));

/* ---------- 7. 文档与后端提示词一致 ---------- */
const doc = fs.readFileSync(path.join(root, "提示词", "出题-阅读版.md"), "utf8");
const fenced = doc.split("```")[1] || "";
const docRules = fenced.split("\n").map((line) => line.trim()).filter((line) => /^\d+\. /.test(line));
const missingDocRules = docRules.filter((line) => !mdSystem.includes(line));
check("阅读版文档 9 条规则与后端一致", docRules.length === 9 && missingDocRules.length === 0, missingDocRules[0] || `count=${docRules.length}`);
check("阅读版文档含输出收束语", fenced.includes("只输出上面这份 Markdown 正文：不要 JSON，不要代码块围栏，不要开场白和结尾总结。"));
check("阅读版文档声明不核验", doc.includes("阅读版**不核对原文依据**"));
check("阅读版文档指向 worker 与 app.js", doc.includes("buildMarkdownSystemPrompt") && doc.includes("buildAnalysisPrompt"));

/* ---------- 7. 汇总 ---------- */
for (const item of results) {
  console.log(`${item.pass ? "PASS" : "FAIL"}  ${item.name}${item.pass ? "" : `  (${item.extra})`}`);
}
const failed = results.filter((item) => !item.pass);
console.log(`\n${results.length - failed.length}/${results.length} passed`);
process.exitCode = failed.length ? 1 : 0;
