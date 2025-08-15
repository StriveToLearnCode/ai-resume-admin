const path = require('path');
const fs = require('fs');
module.exports = [
  'strapi::logger',
  'strapi::errors',
  'strapi::security',
  {
    name: 'strapi::cors',
    config: {
      origin: [
        'https://ai-resume-builder-2x95.onrender.com', // 你的前端域名
        'http://localhost:5173',                       // 开发环境可选
      ],
      headers: ['Content-Type', 'Authorization'], // 允许前端发送的请求头
      credentials: true, // 允许发送 cookie
    },
  },
  'strapi::poweredBy',
  'strapi::query',
  'strapi::body',
  'strapi::session',
  'strapi::favicon',
  'strapi::public',
  async (ctx, next) => {
    await next();
    if (ctx.status === 404 && ctx.method === 'GET') {
      ctx.type = 'html';
      ctx.body = fs.createReadStream(path.resolve(__dirname, '../public/index.html'));
    }
  }
];
