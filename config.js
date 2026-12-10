// 词阶 · 接口配置
// 部署好 Cloudflare Worker 之后，把 apiBase 改成你的 Worker 地址（结尾不要带斜杠）。
// 例：apiBase: "https://ci-jie-api.xiaozhang.workers.dev"
// 留空时使用浏览器直连：在“题目工坊 → AI 连接”里保存自己的 DeepSeek 密钥，
// 密钥只存在本机浏览器，请求直接发往 api.deepseek.com。
// 填了 Worker 地址则改走后端，密钥保存在 Worker 的 Secret 里。
window.CI_JIE_CONFIG = {
  apiBase: "",
  // 如果 Worker 里设置了 APP_TOKEN，这里填同一个字符串；没设置就留空。
  appToken: ""
};
