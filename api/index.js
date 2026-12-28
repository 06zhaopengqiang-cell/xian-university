// Vercel serverless 入口：vercel.json 把全部路由 rewrite 到这里，
// 实际处理逻辑在 ../server.js 导出的 handler（本地 node server.js 走同一个 handler）。
module.exports = require('../server.js');
