const $ = (id) => document.getElementById(id);
const jd = (fils) => `${(fils / 1000).toFixed(3)} JD`;
let key = '', products = [], bill = new Map(), clientId = crypto.randomUUID();

async function call(path, options = {}) {
  const res = await fetch(`/api/till${path}`, { ...options, headers: { 'content-type': 'application/json', 'x-store-key': key } });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error);
  return data;
}

const total = () => [...bill].reduce((sum, [id, qty]) => sum + qty * products.find((p) => p.id === id).price_fils, 0);

// Draw the whole bill again after every change. React does the same job in the real till.
function draw() {
  $('products').replaceChildren(...products.map((p) => {
    const b = document.createElement('button');
    b.textContent = `${p.name} ${jd(p.price_fils)} (${p.stock} left)`;
    b.disabled = (bill.get(p.id) ?? 0) >= p.stock;
    b.onclick = () => { bill.set(p.id, (bill.get(p.id) ?? 0) + 1); draw(); };
    return b;
  }));
  $('bill').replaceChildren(...[...bill].map(([id, qty]) => {
    const li = document.createElement('li');
    li.textContent = `${qty} x ${products.find((p) => p.id === id).name}`;
    return li;
  }));
  $('pay').textContent = `Pay ${jd(total())}`;
  $('pay').disabled = bill.size === 0;
}

async function load() {
  const data = await call('/products');
  products = data.products;
  $('store').textContent = data.store;
  draw();
}

$('open').onsubmit = async (e) => {
  e.preventDefault();
  key = $('key').value.trim();
  try {
    await load();
    $('open').hidden = true; $('sell').hidden = false; $('message').textContent = '';
  } catch (err) { $('message').textContent = err.message; }
};

$('pay').onclick = async () => {
  $('pay').disabled = true;
  const serial = $('serial').value.trim();
  const body = { clientId, totalFils: total(), lines: [...bill].map(([productId, qty]) => ({ productId, qty })), ...(serial && { serial }) };
  try {
    await call('/sales', { method: 'POST', body: JSON.stringify(body) });
    // a new id only after success, so a second press of Pay can never sell twice
    clientId = crypto.randomUUID(); bill = new Map(); $('serial').value = '';
    $('message').textContent = serial ? 'Paid. The receipt is on the phone.' : 'Paid.';
    await load();
  } catch (err) {
    $('message').textContent = err.message;
    $('pay').disabled = false;
  }
};
