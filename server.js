const express = require('express');
const app = express();
const port = process.env.PORT || 4000;

app.get('/api/metrics', (req, res) => {
  res.json({
    activeUsers: 120,
    salesToday: 3500,
    serverLoad: 67,
    errors: 2
  });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
