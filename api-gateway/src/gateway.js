const express = require("express");
const { createProxyMiddleware } = require("http-proxy-middleware");

const app = express();
app.use(express.json());

app.use((req, res, next) => {
  console.log(`[Gateway] ${req.method} ${req.originalUrl}`);
  next();
});

app.get("/", (req, res) => {
  res.json({ ok: true, message: "API Gateway funcionando" });
});

app.use("/users", createProxyMiddleware({
  target: "http://localhost:3001",
  changeOrigin: true,
  onProxyReq: (proxyReq, req, res) => {
    console.log(`[Gateway] Proxying ${req.method} ${req.originalUrl} -> http://localhost:3001${req.originalUrl}`);
  }
}));

app.use("/orders", createProxyMiddleware({
  target: "http://localhost:3002",
  changeOrigin: true,
  onProxyReq: (proxyReq, req, res) => {
    console.log(`[Gateway] Proxying ${req.method} ${req.originalUrl} -> http://localhost:3002${req.originalUrl}`);
  }
}));

app.listen(3000, () => {
  console.log("🚨🚀 API FUNCIONANDO CORRECTAMENTE✔️ ‼️ -🚪Gateway en:🚪 http://localhost:3000 🚀");
});