// src/setupProxy.js
const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function(app) {
  console.log('✅ Настраиваем прокси для /api -> http://localhost:5000');
  
  app.use(
    '/api',
    createProxyMiddleware({
      target: 'http://localhost:5000',
      changeOrigin: true,
      secure: false,
      logLevel: 'debug',
      onProxyReq: (proxyReq, req, res) => {
        console.log(`🔄 Проксируем: ${req.method} ${req.url} -> ${proxyReq.path}`);
      },
      onProxyRes: (proxyRes, req, res) => {
        console.log(`✅ Ответ прокси: ${proxyRes.statusCode} ${req.url}`);
      },
      onError: (err, req, res) => {
        console.error('❌ Ошибка прокси:', err.message);
      }
    })
  );
};