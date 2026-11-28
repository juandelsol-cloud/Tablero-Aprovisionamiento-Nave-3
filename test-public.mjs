import https from 'https';

function fetchUrl(url) {
  https.get(url, (res) => {
    if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
      if (res.headers.location.startsWith('/')) {
         fetchUrl('https://docs.google.com' + res.headers.location);
      } else {
         fetchUrl(res.headers.location);
      }
    } else {
      let data = '';
      res.on('data', d => data += d);
      res.on('end', () => console.log("Status:", res.statusCode, "\\n", data.substring(0, 100)));
    }
  });
}

fetchUrl('https://docs.google.com/spreadsheets/d/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms/export?format=csv');
