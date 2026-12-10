// 词阶 · 接口配置
// 部署好 Cloudflare Worker 之后，把 apiBase 改成你的 Worker 地址（结尾不要带斜杠）。
// 例：apiBase: "https://ci-jie-api.xiaozhang.workers.dev"
// 留空时，题目工坊仍然可用，但只能复制“阅读版请求”，不能自动出题。
window.CI_JIE_CONFIG = {
  apiBase: "",
  // 如果 Worker 里设置了 APP_TOKEN，这里填同一个字符串；没设置就留空。
  appToken: ""
};
