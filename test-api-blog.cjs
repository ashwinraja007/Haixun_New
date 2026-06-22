const http = require('http');

http.get('http://127.0.0.1:5001/api/articles?lang=en', (res) => {
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  res.on('end', () => {
    console.log('Status Code:', res.statusCode);
    console.log('Response Body:', data.substring(0, 500) + '...');
    process.exit(0);
  });
}).on('error', (err) => {
  console.error('Error fetching API:', err.message);
  process.exit(1);
});
