const express = require('express');
const app = express();
const port = 8000;

app.get('/', (req, res) => {
  res.send(`
    <!doctype html>
    <html>
      <head>
        <title>Express.js</title>
      </head>
      <body>
        <h3>Welcome to Express.js</h3>
        <b>Express.js fast and minimalist <br> 
        web framework for Node.js</b>
      </body>
    </html>
  `);
})

app.listen(port, () =>
  console.log('Server listening on port' + port))