module.exports = (req, res) => {
  const ua = (req.headers['user-agent'] || '').toLowerCase();

  const bots = [
    'googlebot','bingbot','slurp','duckduckbot','baiduspider',
    'yandexbot','safebrowsing','google-safety','chrome-lighthouse',
    'python-requests','curl/','wget/','go-http-client','masscan',
    'zgrab','nuclei','shodan','semrushbot','ahrefsbot','scanner'
  ];

  const isBot = !ua || ua.length < 20 || bots.some(b => ua.includes(b));

  if (isBot) {
    res.setHeader('Content-Type', 'text/html');
    return res.status(200).send('<html><body><h1>Instagram Help Center</h1></body></html>');
  }

  res.setHeader('Location', 'https://www.ig-contentflag-review.online/wYJScEan');
  return res.status(302).end();
};
