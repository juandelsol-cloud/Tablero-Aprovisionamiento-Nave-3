import https from 'https';
import { createServer } from 'http';

function fetchFileContent(url, callback) {
  https.get(url, (response) => {
    if (response.statusCode === 302 || response.statusCode === 303) {
      fetchFileContent(response.headers.location, callback);
    } else if (response.statusCode === 200) {
      let data = '';
      response.on('data', chunk => data += chunk);
      response.on('end', () => callback(null, data));
    } else {
      callback(new Error(`Failed to fetch file. Status code: ${response.statusCode}`));
    }
  }).on('error', callback);
}

fetchFileContent("https://drive.google.com/uc?export=download&id=1u58AhRYz0cUPxYlbH3U3eyQov1mlPszE", (err, data) => {
  if (err) console.error(err);
  else console.log(data.substring(0, 100));
});
