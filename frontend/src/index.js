const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

// Call backend
app.get("/", (req, res) => {
  const backendUrl = process.env.BACKEND_URL || "http://backend:4000";
  res.send(`
    <h1>Frontend - Blue/Green Demo</h1>
    <p>Current color: ${process.env.COLOR || "blue"}</p>
    <p>Backend URL: ${backendUrl}</p>
  `);
});

app.listen(PORT, () => {
  console.log(`Frontend running on port ${PORT}`);
});
