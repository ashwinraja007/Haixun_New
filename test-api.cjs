const http = require('http');

http.get('http://127.0.0.1:5001/api/about-page?lang=zh-CN', (res) => {
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  res.on('end', () => {
    console.log('Status Code:', res.statusCode);
    console.log('Headers:', res.headers['content-type']);
    console.log('Response Body:', data);
    process.exit(0);
  });
}).on('error', (err) => {
  console.error('Error fetching API:', err.message);
  process.exit(1);
});
