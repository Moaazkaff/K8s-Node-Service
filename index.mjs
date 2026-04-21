import express from 'express';
import os from 'os';

const app = express();
const PORT = 3000;


app.get('/', (req, res) => {
  res.send(`Hello from ${os.hostname()}: Version 1.2.0!`);
});

app.listen(PORT, () => {

  console.log(`Server is running on port ${PORT}`);
  console.log(`Hostname: ${os.hostname()}`);
});