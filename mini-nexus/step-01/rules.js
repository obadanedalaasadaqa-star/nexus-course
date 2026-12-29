// mini-Nexus, step 1: the rules you wrote in Chapter 1.

function pointsFor(total) {
  return Math.floor(total);
}

function canTalk(from, to) {
  const allowed = {
    app: ['backend'],
    pos: ['backend'],
    backend: ['database', 'claude', 'brevo', 'google'],
  };
  return (allowed[from] || []).includes(to);
}

function receive(request, db) {
  if (!db.sessions.includes(request.token)) return 401;

  const user = db.users[request.serial];
  if (!user) return 404;

  // use OUR prices, never the prices the till sends
  const total = request.lines.reduce((sum, line) => sum + line.qty * db.prices[line.item], 0);
  if (total !== request.totalFils) return 409;

  user.points += Math.floor(total / 1000);
  db.receipts.push(request);
  return 201;
}

function findRoute(url) {
  const routes = [
    ['/api/user/loyalty', 'loyalty.js'],
    ['/api/user', 'user.js'],
    ['/api/pos', 'pos.js'],
  ];
  const match = routes.find(([path]) => url.startsWith(path));
  return match ? match[1] : '404';
}

module.exports = { pointsFor, canTalk, receive, findRoute };
