var express = require('express');

var app = express();

// Root route
app.get('/', function (req, res) {
  res.send('changed not');
});

// Listen on port 3000
app.listen(process.env.PORT || 3000);

module.exports = app;
