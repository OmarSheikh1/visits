const express = require('express');
const redis = require('redis');

const app = express();

const client = redis.createClient({
  url: 'redis://redis-server:6379'
});

client.on('error', (err) => {
  console.error('Redis Client Error:', err);
});

app.get('/', async (req, res) => {
  const visits = (await client.incr('visits')) - 1;

  console.log('Current visits:', visits);

  if (visits >= 5) {
    res.on('finish', () => {
      console.log('Visit limit reached. Exiting process...');
      process.exit(1);
    });
  }

  res.send('Number of visits is ' + visits);
});

async function start() {
  await client.connect();
  console.log('Connected to Redis');

  await client.set('visits', 0);
  console.log('Visits initialized to 0');

  app.listen(5001, () => {
    console.log('Listening on port 8081');
  });
}

start().catch((err) => {
  console.error(err);
  process.exit(1);
});