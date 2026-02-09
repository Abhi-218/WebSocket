import express from "express";

const app = express();
app.use(express.json());
// app.c
app.get("/", (req, res) => {
  console.log("[HOME] \n");
  return res.json({ page: "home" });
});

app.listen(process.env.PORT, () => {
  console.log("[SYSTEM]  server running on http://localhost:3000");
});
