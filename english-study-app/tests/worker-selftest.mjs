import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = path.resolve(fileURLToPath(new URL("..", import.meta.url)));
const target = path.join(root, "worker", "src", "index.js");
const source = fs.readFileSync(target, "utf8");
const body = source.replace("export default {", "const __workerDefault = {");
if (body === source) throw new Error("export default not found");
const sandbox = { console, Response, fetch: (...args) => sandbox.fetchImpl(...args), Request, URL, crypto: globalThis.crypto, Error, JSON, String, Number, Array, Set, Date };
sandbox.fetchImpl = async () => {
  throw new Error("fetch not configured");
};
vm.createContext(sandbox);
const api = vm.runInContext(
  `${body}
  ;({ isVerbatim, normalizeForMatch, stripWrappingQuotes, reviewQuestions, buildSystemPrompt, buildMarkdownSystemPrompt, buildMarkdownUserPrompt, buildUserPrompt, normalizeMarkdown, TYPE_TEXT, LIMITS, __workerDefault })`,
  sandbox
);

const passage = [
  "When a city redesigned one of its busiest streets, officials expected faster traffic.",
  "A measure can be accurate and still be incomplete; what we choose to count often reflects the question we asked."
].join(" ");
const normalizedSource = api.normalizeForMatch(passage);

const cases = [];
function check(name, actual, expected) {
  const pass = actual === expected;
  cases.push({ name, pass, actual, expected });
}

check("裸原文可核验", api.isVerbatim("A measure can be accurate and still be incomplete", normalizedSource), true);
check("双引号包裹可核验", api.isVerbatim('"A measure can be accurate and still be incomplete"', normalizedSource), true);
check("中文引号包裹可核验", api.isVerbatim("“A measure can be accurate and still be incomplete”", normalizedSource), true);
check("书名号包裹可核验", api.isVerbatim("「A measure can be accurate and still be incomplete」", normalizedSource), true);
check("过短依据拒绝", api.isVerbatim("incomplete", normalizedSource), false);
check("改写依据拒绝", api.isVerbatim("A measure may be accurate yet incomplete", normalizedSource), false);
check("混入中文拒绝", api.isVerbatim("A measure can be accurate 一个衡量标准", normalizedSource), false);
check("省略号分段仍接受", api.isVerbatim("When a city redesigned one of its busiest streets … A measure can be accurate", normalizedSource), true);
check("短分段不算数", api.isVerbatim("one … two", normalizedSource), false);
check("去引号函数", api.stripWrappingQuotes(" “quote text” "), "quote text");

const payload = {
  summary: "材料分析",
  questions: [
    {
      type: "reading",
      level: "cet6",
      title: "引号依据",
      instruction: "选一个",
      question: "What does the author suggest?",
      passage,
      options: ["A. one", "B. two", "C. three", "D. four"],
      answer: 1,
      explanation: "因为原文这么写",
      evidence: '"A measure can be accurate and still be incomplete"',
      distractors: ["A 无据", "C 矛盾", "D 过度推断"]
    },
    {
      type: "reading",
      level: "cet6",
      title: "中文依据",
      instruction: "选一个",
      question: "What is counted?",
      passage,
      options: ["A. one", "B. two", "C. three", "D. four"],
      answer: 0,
      explanation: "解析",
      evidence: "what we choose to count 反映问题",
      distractors: ["A 无据", "B 无据", "C 无据"]
    },
    {
      type: "sentence",
      level: "grad",
      title: "长句",
      instruction: "选主干",
      question: "主干是什么？",
      sentence: "When a city redesigned one of its busiest streets, officials expected faster traffic.",
      options: ["A. officials expected traffic", "B. city redesigned", "C. one", "D. two"],
      answer: 0,
      explanation: "主句",
      breakdown: ["主干：officials expected faster traffic", "从句：When a city redesigned…"],
      reference: "当城市改造街道时，官员期待更快的交通。"
    }
  ]
};
const reviewed = api.reviewQuestions(payload, { source: passage, level: "cet6", type: "all" });
check("保留题数", reviewed.questions.length, 3);
check("引号依据判为已核验", reviewed.questions[0].verification, "verified");
check("中文依据判为待检查", reviewed.questions[1].verification, "unverified");
check("中文依据给出具体原因", (reviewed.questions[1].issues || []).join("|").includes("混入了中文"), true);

const typePrompt = api.buildUserPrompt({ source: "x".repeat(200), title: "t", level: "auto", type: "reading", requestId: "abc" });
check("题型用中文标签", typePrompt.includes("题型：阅读理解"), true);
check("自动难度提示进入 summary", typePrompt.includes("并在 summary 里说明依据"), true);

const mdPrompt = api.buildMarkdownSystemPrompt();
check("阅读版含材料分析", mdPrompt.includes("## 一、材料分析"), true);
check("阅读版含答案区", mdPrompt.includes("## 三、答案与解析"), true);
check("阅读版禁止 JSON", mdPrompt.includes("不要 JSON"), true);
check("阅读版最大题量来自 LIMITS", mdPrompt.includes(`最多 ${api.LIMITS.maxQuestions} 道`), true);
check("阅读版不含 JSON 结构", mdPrompt.includes('"questions"'), false);
check("结构化提示词禁止 evidence 加引号", api.buildSystemPrompt().includes("不加引号"), true);
check("结构化提示词禁止中文依据", api.buildSystemPrompt().includes("evidence 里不要出现中文"), true);
check("Markdown 去围栏", api.normalizeMarkdown("```markdown\n## 一、材料分析\n内容\n```"), "## 一、材料分析\n内容");

/* ---------- 端到端：直接调用 Worker 的 fetch ---------- */
const sourceText = "When a city redesigned one of its busiest streets, officials expected faster traffic to be the clearest sign of success. Instead, residents stayed longer in small public spaces, and nearby shops reported more repeat visits. A measure can be accurate and still be incomplete.";
const env = {
  AI_API_KEY: "test-key",
  AI_PROVIDER: "openai",
  AI_MODEL: "test-model",
  ALLOWED_ORIGINS: "https://app.test",
  RATE_LIMIT_PER_MINUTE: "50"
};
const calls = [];
const markdownReply = `## 一、材料分析

材料讨论城市改造中“效率”与“体验”的张力。作者先写官方期待交通提速，再转向居民停留时间与店铺回头客，最后把话题提升到衡量标准的局限。这段材料适合出主旨题与依据定位题，命题时优先考作者对“可量化指标”的反思，避免考细节记忆。

## 二、题目

### 第 1 题 · 阅读理解
题干：What does the author suggest about measures of success?
A. Faster traffic always means success.
B. A common measure can miss what people value.
C. Shops care more about traffic than residents.
D. Cities should stop redesigning streets.

## 三、答案与解析

### 第 1 题
答案：B
原文依据："A measure can be accurate and still be incomplete"
解析：作者不否认指标本身，而是指出单一指标会漏掉人们真实体验到的价值。
其他选项：A 与原文相反；C 原文无据；D 偷换范围。`;
const structuredReply = JSON.stringify({
  summary: "材料分析",
  questions: [{
    type: "reading", level: "cet6", title: "衡量标准", instruction: "选一个",
    question: "What is the main point?",
    passage: sourceText,
    options: ["A. faster traffic", "B. incomplete measures", "C. shops", "D. residents"],
    answer: 1,
    explanation: "解析",
    evidence: "A measure can be accurate and still be incomplete",
    distractors: ["A 无据", "C 无据", "D 过度推断"]
  }]
});
sandbox.fetchImpl = async (url, init) => {
  const payload = JSON.parse(init.body);
  calls.push(payload);
  const content = payload.response_format ? structuredReply : markdownReply;
  return new Response(JSON.stringify({ choices: [{ message: { content } }] }), { status: 200, headers: { "Content-Type": "application/json" } });
};

const makeRequest = (body) => new Request("https://worker.test/api/generate", {
  method: "POST",
  headers: { Origin: "https://app.test", "Content-Type": "application/json" },
  body: JSON.stringify(body)
});

const mdResponse = await api.__workerDefault.fetch(makeRequest({ source: sourceText, title: "t", level: "cet6", type: "all", format: "markdown" }), env);
const mdBody = await mdResponse.json();
check("阅读版接口 200", mdResponse.status, 200);
check("阅读版返回 format", mdBody.format, "markdown");
check("阅读版返回正文", String(mdBody.markdown).startsWith("## 一、材料分析"), true);
check("阅读版不要求 JSON 模式", calls[0].response_format, undefined);
check("阅读版输出上限提高", calls[0].max_tokens, api.LIMITS.markdownMaxTokens);
check("阅读版 meta 带字符数", !!(mdBody.meta && mdBody.meta.chars > 100), true);

const savedFetch = sandbox.fetchImpl;
sandbox.fetchImpl = async () => new Response(
  JSON.stringify({ choices: [{ message: { content: "## 一、材料分析\n\n太短，说明模型被截断了。" } }] }),
  { status: 200, headers: { "Content-Type": "application/json" } }
);
const truncated = await api.__workerDefault.fetch(makeRequest({ source: sourceText, format: "markdown" }), env);
check("阅读版被截断时返回 502", truncated.status, 502);
sandbox.fetchImpl = savedFetch;

const stResponse = await api.__workerDefault.fetch(makeRequest({ source: sourceText, title: "t", level: "cet6", type: "all" }), env);
const stBody = await stResponse.json();
check("结构化接口 200", stResponse.status, 200);
check("结构化要求 JSON 模式", (calls.find((call) => call.response_format) || {}).response_format?.type, "json_object");
check("结构化返回一道题", stBody.questions && stBody.questions.length, 1);
check("结构化依据已核验", stBody.questions[0].verification, "verified");
check("结构化 meta 统计已核对", stBody.meta && stBody.meta.verified, 1);

const shortResponse = await api.__workerDefault.fetch(makeRequest({ source: "too short", format: "markdown" }), env);
check("短材料 400", shortResponse.status, 400);

const badOrigin = await api.__workerDefault.fetch(
  new Request("https://worker.test/api/generate", {
    method: "POST",
    headers: { Origin: "https://evil.test", "Content-Type": "application/json" },
    body: JSON.stringify({ source: sourceText })
  }),
  env
);
check("非白名单来源 403", badOrigin.status, 403);

for (const item of cases) {
  console.log(`${item.pass ? "PASS" : "FAIL"}  ${item.name}${item.pass ? "" : `  (actual=${JSON.stringify(item.actual)})`}`);
}
const failed = cases.filter((item) => !item.pass);
console.log(`\n${cases.length - failed.length}/${cases.length} passed`);
process.exitCode = failed.length ? 1 : 0;
