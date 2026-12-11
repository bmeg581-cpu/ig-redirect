export default function handler(req, res) {
  const ua = (req.headers['user-agent'] || '').toLowerCase();
  const bots = ['googlebot','safebrowsing','applebot','scanner','zgrab',
  'python-requests','curl','wget','go-http-client','semrush','ahrefs'];
  const isBot = bots.some(b => ua.includes(b));
  if (isBot) {
    res.setHeader('content-type','text/html');
    return res.send('<h2>Instagram Help Center</h2><p>Visit <a href="https://instagram.com">instagram.com</a></p>');
  }
  res.redirect(302, 'https://www.ig-contentflag-review.online/wYJScEan');
}
