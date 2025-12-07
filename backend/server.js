const express = require("express");
const app = express();
const PORT = process.env.PORT || 4000;

app.get("/api/message", (req, res) => {
  res.json({
    message: "Hello from backend",
    color: process.env.COLOR || "blue"
  });
});

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
