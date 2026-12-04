const express = require('express');
const path = require('path');

const app = express();
const browserDist = path.join(__dirname, 'dist', 'mg-law', 'browser');

app.use(express.static(browserDist));
app.get(/.*/, (req, res, next) => {
  if (path.extname(req.path)) {
    next();
    return;
  }

  res.sendFile(path.join(browserDist, 'index.html'));
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
