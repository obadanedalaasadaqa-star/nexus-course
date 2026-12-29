// Run it with: node --test
const test = require('node:test');
const assert = require('node:assert/strict');
const rules = require('./rules');

const cases = [
  [
    "pointsFor",
    [
      45.5
    ],
    45
  ],
  [
    "pointsFor",
    [
      0.99
    ],
    0
  ],
  [
    "pointsFor",
    [
      12
    ],
    12
  ],
  [
    "pointsFor",
    [
      287.999
    ],
    287
  ],
  [
    "canTalk",
    [
      "app",
      "backend"
    ],
    true
  ],
  [
    "canTalk",
    [
      "pos",
      "backend"
    ],
    true
  ],
  [
    "canTalk",
    [
      "backend",
      "database"
    ],
    true
  ],
  [
    "canTalk",
    [
      "backend",
      "claude"
    ],
    true
  ],
  [
    "canTalk",
    [
      "app",
      "database"
    ],
    false
  ],
  [
    "canTalk",
    [
      "pos",
      "brevo"
    ],
    false
  ],
  [
    "findRoute",
    [
      "/api/user/loyalty"
    ],
    "loyalty.js"
  ],
  [
    "findRoute",
    [
      "/api/user/me"
    ],
    "user.js"
  ],
  [
    "findRoute",
    [
      "/api/pos/bills"
    ],
    "pos.js"
  ],
  [
    "findRoute",
    [
      "/api/pizza"
    ],
    "404"
  ]
];
for (const [fn, args, want] of cases) {
  test(`${fn}(${args.join(', ')}) gives ${want}`, () => assert.equal(rules[fn](...args), want));
}

const db = () => ({ sessions: ['sami-signed-in'], prices: { eggs: 2100, milk: 1250 }, users: { 'NXS-1A2B3-C4D5E': { points: 10 } }, receipts: [] });
const request = { token: 'sami-signed-in', serial: 'NXS-1A2B3-C4D5E', lines: [{ item: 'eggs', qty: 2 }, { item: 'milk', qty: 1 }], totalFils: 5450 };
for (const [change, want] of [[{ token: 'nobody' }, 401], [{ serial: 'NXS-00000-00000' }, 404], [{ totalFils: 1000 }, 409]]) {
  test(`receive refuses with ${want} and saves nothing`, () => {
    const d = db();
    assert.equal(rules.receive({ ...request, ...change }, d), want);
    assert.equal(d.receipts.length, 0);
  });
}
test('receive saves a good receipt and adds the points', () => {
  const d = db();
  assert.equal(rules.receive(request, d), 201);
  assert.equal(d.receipts.length, 1);
  assert.equal(d.users[request.serial].points, 15);
});
