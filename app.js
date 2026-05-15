const express = require('express');
const app = express();
app.use(express.json());

app.use(require('./Routes/HelloRoute'));
app.use(require('./Routes/StudRoute'));
app.use(require('./Routes/UserRoute'));

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});