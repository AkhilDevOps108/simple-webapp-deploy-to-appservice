const express = require("express");
const app = express();
const port = process.env.PORT || 3000;

// Serve static HTML
app.get("/", (req, res) => {
  res.send(`
    <html>
      <head><title>Azure Node App</title></head>
      <body>
        <h1>🎉 Hello from Azure Web App!</h1>
        <p>This is running on Node.js in Azure.</p>
      </body>
    </html>
  `);
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
