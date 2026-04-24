const express = require("express");
const routes = require("./routes/userRoutes");

const app = express();
app.use(express.json());

app.use((req, res, next) => {
  console.log(`---> 🚀 [User Service] ${req.method} ${req.originalUrl} ✅🚀`);
  next();
});

app.use("/users", routes);

app.listen(3001, () => {
  console.log("-->📝✅🚀 User Service se ejecuta correctamente en: http://localhost:3001 🚀‼️");
});