import https from 'https';

https.get('https://drive.google.com/uc?export=download&id=1u58AhRYz0cUPxYlbH3U3eyQov1mlPszE', (res) => {
  let data = '';
  if (res.statusCode === 302 || res.statusCode === 303) {
    https.get(res.headers.location, (res2) => {
      res2.on('data', d => data += d);
      res2.on('end', () => console.log(data.substring(0, 200)));
    });
  } else {
    res.on('data', d => data += d);
    res.on('end', () => console.log(data.substring(0, 200)));
  }
}).on('error', console.error);
