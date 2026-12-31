/* The Nexus course. Plain script on purpose: it must work when index.html is opened by double-click. */
(() => {
  const { chapters, soon } = window.COURSE;
  const lessons = chapters.flatMap((c) => c.lessons.map((l) => ({ ...l, chapter: c })));
  const STEPS = [['watch', 'Watch', 10], ['read', 'Read', 5], ['play', 'Play', 15], ['build', 'Build', 30], ['quiz', 'Quiz', 15], ['explain', 'Explain', 25]];
  const main = document.getElementById('main');

  // ── Saved progress (stays in this browser) ──
  const KEY = 'nexus-course-1';
  let state = { done: {}, code: {}, room: {} };
  try { state = { ...state, ...JSON.parse(localStorage.getItem(KEY)) }; } catch { /* first visit, or storage blocked */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* storage blocked */ } };
  const isDone = (l, s) => !!state.done[`${l.id}/${s}`];
  const points = () => lessons.reduce((n, l) => n + STEPS.reduce((m, [s, , p]) => m + (isDone(l, s) ? p : 0), 0), 0);
  const showPoints = () => { document.getElementById('points').textContent = `${points()} pts`; };

  // ── Small helpers ──
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const say = (box, text, ok) => { box.innerHTML = `<div class="note pop ${ok ? 'ok' : 'no'}">${text}</div>`; };
  let cleanup = () => {}; // stops timers and the microphone when you leave a page

  function finish(l, step) {
    if (!isDone(l, step)) { state.done[`${l.id}/${step}`] = 1; save(); showPoints(); }
    main.querySelector(`.tabs a[data-step="${step}"]`)?.classList.add('done');
    const next = main.querySelector('#next');
    if (next) next.hidden = false;
  }

  // ── Home ──
  function home() {
    const all = lessons.length * STEPS.length;
    const got = lessons.reduce((n, l) => n + STEPS.filter(([s]) => isDone(l, s)).length, 0);
    const next = lessons.find((l) => STEPS.some(([s]) => !isDone(l, s)));
    main.innerHTML = `
      <section class="card heroCard"><h1>Learn Nexus. Build it. Explain it.</h1>
        <p>Every lesson has six steps: watch, read, play, build, quiz and explain. By the end you can build a small Nexus on your own, and answer your instructors with confidence.</p>
        <div class="row">${next ? `<a class="btn go" href="#/${next.id}">${got ? 'Continue' : 'Start'}: ${esc(next.title)}</a>` : '<a class="btn go" href="#/room">All done! Practise in the discussion room</a>'}
        <span class="mono">${got} of ${all} steps done</span></div></section>
      ${chapters.map((c) => `<section class="card"><h2>${c.id}. ${esc(c.title)}</h2><ul class="lessons">${c.lessons.map((l) => `
        <li><a href="#/${l.id}"><span>${esc(l.title)}</span><span class="stamps" role="img" aria-label="${STEPS.filter(([s]) => isDone(l, s)).length} of ${STEPS.length} steps done">${STEPS.map(([s]) => `<i class="${isDone(l, s) ? 'on' : ''}"></i>`).join('')}</span></a></li>`).join('')}</ul></section>`).join('')}
      ${soon.length ? '<h2>Coming next</h2>' : ''}${soon.map(([n, t, b]) => `<section class="card soon"><h3>${n}. ${esc(t)}</h3><p>You will build: ${esc(b)}</p></section>`).join('')}`;
  }

  // ── Lesson ──
  function lesson(l, step) {
    const i = STEPS.findIndex(([s]) => s === step);
    const after = STEPS[i + 1];
    const nextLesson = lessons[lessons.findIndex((x) => x.id === l.id) + 1];
    main.innerHTML = `
      <p class="mono"><a href="#/">Chapter ${l.chapter.id}</a> · Lesson ${l.id.replace('-', '.')}</p>
      <h1>${esc(l.title)}</h1><p>Goal: ${esc(l.goal)}</p>
      <nav class="tabs" aria-label="Lesson steps">${STEPS.map(([s, t]) => `<a href="#/${l.id}/${s}" data-step="${s}" class="${isDone(l, s) ? 'done' : ''}" ${s === step ? 'aria-current="step"' : ''}>${t}</a>`).join('')}</nav>
      <section class="card" id="step"></section>
      <a id="next" class="btn go" ${isDone(l, step) ? '' : 'hidden'} href="#/${after ? `${l.id}/${after[0]}` : nextLesson ? nextLesson.id : 'room'}">${after ? `Next: ${after[1]}` : nextLesson ? `Next lesson: ${esc(nextLesson.title)}` : 'Go to the discussion room'}</a>`;
    main.querySelector('.tabs [aria-current]').scrollIntoView({ block: 'nearest', inline: 'center' });
    ({ watch, read, play, build, quiz, explain })[step](l, main.querySelector('#step'));
  }

  function watch(l, box) {
    box.innerHTML = `<video controls preload="metadata" playsinline src="videos/${l.id}.mp4" poster="videos/${l.id}.jpg"></video>
      <div class="row caps" role="group" aria-label="Captions"><span>Captions</span>
        <button data-cc="en">English</button><button data-cc="ar" lang="ar">العربية</button><button data-cc="off">Off</button></div>
      <button id="ok">I watched it</button>
      <details><summary></summary><div id="words"></div></details>`;
    const video = box.querySelector('video');
    video.onended = () => finish(l, 'watch');
    // built in script, not with <track>, because browsers block caption files when the page is opened by double-click
    const tracks = [['en', 'English'], ['ar', 'العربية']].map(([lang, name]) => {
      const track = video.addTextTrack('captions', name, lang);
      // the invisible mark makes a line that starts with an English word still read right to left
      for (const [from, to, text] of l.cues[lang]) track.addCue(new VTTCue(from, to, (lang === 'ar' ? '\u200F' : '') + text));
      return [lang, track];
    });
    const choose = (cc) => {
      state.cc = cc; save();
      for (const [lang, track] of tracks) track.mode = lang === cc ? 'showing' : 'disabled';
      box.querySelectorAll('[data-cc]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.cc === cc));
      const ar = cc === 'ar', words = box.querySelector('#words');
      box.querySelector('summary').textContent = ar ? 'اقرأ كلام الفيديو' : 'Read the words of the video';
      words.lang = ar ? 'ar' : 'en'; words.dir = ar ? 'rtl' : 'ltr';
      words.innerHTML = l.script[ar ? 'ar' : 'en'].map((s) => `<p>${esc(s)}</p>`).join('');
    };
    box.querySelectorAll('[data-cc]').forEach((b) => { b.onclick = () => choose(b.dataset.cc); });
    choose(state.cc ?? 'en');
    box.querySelector('#ok').onclick = () => finish(l, 'watch');
  }

  function read(l, box) {
    box.innerHTML = `${l.read.map((b) => (b.h ? `<h3>${b.h}</h3>` : '') + (b.p ? `<p>${b.p}</p>` : '')
      + (b.list ? `<ul>${b.list.map((x) => `<li>${x}</li>`).join('')}</ul>` : '')
      + (b.code ? `<pre><small>${b.mini ? 'mini-nexus/' : ''}${esc(b.file)}</small>${esc(b.code)}</pre><dl class="parts">${b.parts.map(([k, v]) => `<dt><code>${esc(k)}</code></dt><dd>${v}</dd>`).join('')}</dl>` : '')
      + (b.img ? `<a class="pic" href="img/${b.img}" target="_blank"><img loading="lazy" src="img/${b.img}" alt="${esc(b.alt)}"><small>Tap to open it large</small></a>` : '')
      + (b.warn ? `<div class="warn"><b>Careful.</b> ${b.warn}</div>` : '')).join('')}<button id="ok">I understand this</button>`;
    box.querySelector('#ok').onclick = () => finish(l, 'read');
  }

  // ── Play ──
  function play(l, box) {
    const g = l.play;
    box.innerHTML = `<h2>${esc(g.title)}</h2><p>${esc(g.intro)}</p><div id="game"></div><div id="msg" aria-live="polite"></div>`;
    const game = box.querySelector('#game'), msg = box.querySelector('#msg');
    const win = (t) => { say(msg, t, true); finish(l, 'play'); };
    ({ sort, order, map: missions, hunt: missions })[g.type](g, game, msg, win);
  }

  function sort(g, game, msg, win) {
    let picked = null, left = g.cards.length;
    const bins = g.cards.some((c) => c[1] === -1) ? [...g.bins, 'Nobody'] : g.bins;
    game.innerHTML = `<div class="chips"></div><div class="bins" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr))">${bins.map((b) => `<div><button>${b}</button></div>`).join('')}</div>`;
    const chips = game.querySelector('.chips');
    shuffle(g.cards).forEach((c) => {
      const b = el(`<button aria-pressed="false">${esc(c[0])}</button>`);
      b.onclick = () => {
        chips.querySelectorAll('button').forEach((x) => { x.classList.remove('sel'); x.setAttribute('aria-pressed', 'false'); });
        b.classList.add('sel'); b.setAttribute('aria-pressed', 'true'); picked = [c, b];
      };
      chips.append(b);
    });
    game.querySelectorAll('.bins button').forEach((b, i) => {
      b.onclick = () => {
        if (!picked) return say(msg, 'First tap a card.', false);
        const [c, chip] = picked, want = c[1] === -1 ? bins.length - 1 : c[1];
        if (i !== want) return say(msg, g.wrong ?? 'Not quite. Try another place.', false);
        b.parentElement.append(el(`<small>${esc(c[0])}</small>`)); chip.remove(); picked = null; left--;
        if (left) say(msg, c[2], true); else win(`${c[2]} You sorted them all!`);
      };
    });
  }

  function order(g, game, msg, win) {
    let at = 0;
    game.innerHTML = '<div class="chips"></div><ol class="done"></ol>';
    shuffle(g.steps).forEach((s) => {
      const b = el(`<button>${esc(s)}</button>`);
      b.onclick = () => {
        if (s !== g.steps[at]) return say(msg, at ? `Something else happens right after “${esc(g.steps[at - 1])}”.` : 'Something else happens first.', false);
        game.querySelector('ol').append(el(`<li class="pop">${esc(s)}</li>`)); b.remove(); msg.innerHTML = ''; at++;
        if (at === g.steps.length) win(g.done);
      };
      game.querySelector('.chips').append(b);
    });
  }

  // "map" and "hunt": answer each mission by tapping the right place
  function missions(g, game, msg, win) {
    let at = 0;
    const isMap = g.type === 'map';
    const pos = isMap && Object.fromEntries(g.nodes.map((n) => [n.id, n]));
    game.innerHTML = `<h3 id="m" aria-live="polite"></h3>` + (isMap
      ? `<div class="map"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${g.links.map(([a, b]) => `<line x1="${pos[a].x}" y1="${pos[a].y}" x2="${pos[b].x}" y2="${pos[b].y}" stroke="#242649" stroke-width="2" stroke-dasharray="6 5" vector-effect="non-scaling-stroke"/>`).join('')}</svg>${g.nodes.map((n) => `<button data-v="${n.id}" style="left:${n.x}%;top:${n.y}%">${esc(n.label)}</button>`).join('')}</div>`
      : `<div class="files">${g.files.map((f, i) => `<button data-v="${i}">${esc(f)}</button>`).join('')}</div>`);
    const show = () => { game.querySelector('#m').textContent = `${at + 1} of ${g.missions.length}: ${g.missions[at][0]}`; };
    game.querySelectorAll('[data-v]').forEach((b) => {
      b.onclick = () => {
        if (at === g.missions.length) return;
        const m = g.missions[at];
        if (b.dataset.v !== String(m[1])) return say(msg, 'Not there. Try another one.', false);
        at++;
        if (at === g.missions.length) { game.querySelector('#m').textContent = 'All missions done'; win(m[2]); } else { say(msg, m[2], true); show(); }
      };
    });
    show();
  }

  // ── Build: the student's code runs in a worker, so an endless loop can't freeze the page ──
  const RUNNER = `onmessage = (e) => {
    const { code, fn, tests, receipt } = e.data, out = [];
    let f;
    try { f = new Function(code + '\\nreturn ' + fn + ';')(); } catch (err) { return postMessage({ error: String(err) }); }
    const show = (v) => v === undefined ? 'nothing (undefined)' : JSON.stringify(v);
    const run = (name, go) => { try { const [ok, got] = go(); out.push({ name, ok, got }); } catch (err) { out.push({ name, ok: false, got: String(err) }); } };
    if (receipt) {
      const db = () => ({ sessions: ['sami-signed-in'], prices: { bread: 500, eggs: 2100, milk: 1250 }, users: { 'NXS-1A2B3-C4D5E': { points: 10 } }, receipts: [] });
      const req = (x) => ({ token: 'sami-signed-in', serial: 'NXS-1A2B3-C4D5E', lines: [{ item: 'eggs', qty: 2 }, { item: 'milk', qty: 1 }], totalFils: 5450, ...x });
      const reply = (name, x, want) => run(name + ' replies ' + want, () => { const d = db(), r = f(req(x), d); return [r === want && (want === 201 || (d.receipts.length === 0 && d.users['NXS-1A2B3-C4D5E'].points === 10)), 'reply ' + show(r) + ', receipts saved: ' + d.receipts.length]; });
      reply('Cashier not signed in', { token: 'nobody' }, 401);
      reply('Unknown customer', { serial: 'NXS-00000-00000' }, 404);
      reply('Wrong total', { totalFils: 1000 }, 409);
      reply('Good bill', {}, 201);
      run('Good bill is saved once', () => { const d = db(); f(req({}), d); return [d.receipts.length === 1, d.receipts.length + ' saved']; });
      run('5.450 JD adds 5 points (10 to 15)', () => { const d = db(); f(req({}), d); return [d.users['NXS-1A2B3-C4D5E'].points === 15, d.users['NXS-1A2B3-C4D5E'].points + ' points']; });
    } else for (const t of tests) run(fn + '(' + t.args.map(show).join(', ') + ') gives ' + show(t.want), () => { const r = f(...t.args); return [show(r) === show(t.want), show(r)]; });
    postMessage({ out });
  };`;

  function runCode(job) {
    return new Promise((resolve) => {
      const url = URL.createObjectURL(new Blob([RUNNER], { type: 'text/javascript' }));
      let w;
      const end = (r) => { clearTimeout(timer); w?.terminate(); URL.revokeObjectURL(url); resolve(r); };
      const timer = setTimeout(() => end({ error: 'Your code did not stop after 3 seconds. Is there an endless loop?' }), 3000);
      try {
        w = new Worker(url);
        w.onmessage = (e) => end(e.data);
        w.onerror = () => end({ error: 'This browser blocked the code runner. Open the course in Chrome.' });
        w.postMessage(job);
      } catch { end({ error: 'This browser blocked the code runner. Open the course in Chrome.' }); }
    });
  }

  // The same idea in the real project on the student's own computer.
  function onComputer(l) {
    const block = (label, text) => `<div class="cmd">${label ? `<small>${label}</small>` : ''}<pre>${esc(text)}</pre><button data-copy>Copy</button></div>`;
    const step = l.chapter.step;
    return `<section class="pc"><h2>Now on your computer</h2><p>${l.pc.intro}</p>
      ${step ? `<p>Stuck? Compare with the finished step: <a href="mini-nexus/${step}.zip" download>download ${step}.zip</a> or <a href="https://github.com/obadanedalaasadaqa-star/nexus-course/tree/main/mini-nexus/${step}" target="_blank" rel="noopener">read it on GitHub</a>.</p>` : ''}
      <ol>${l.pc.steps.map((s) => `<li><p>${s.t}</p>${s.hide ? '<details><summary>Show the solution (try first!)</summary>' : ''}${s.win ? block('macOS or Linux', s.cmd) + block('Windows (PowerShell)', s.win) : s.cmd ? block('', s.cmd) : ''}${s.hide ? '</details>' : ''}${s.see ? `<p class="see">You should see: ${s.see}</p>` : ''}${s.img ? `<img src="img/${s.img}" alt="A picture of what you should see" loading="lazy">` : ''}</li>`).join('')}</ol>
      <label class="row"><input type="checkbox" id="pc"> It works on my computer</label></section>`;
  }

  function build(l, box) {
    const b = l.build;
    box.innerHTML = `<h2>${esc(b.title)}</h2><p>${b.why}</p><p><b>Your task.</b> ${b.task}</p>
      <textarea spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Your code"></textarea>
      <div class="row" style="margin-top:14px"><button class="go" id="run">Run my code</button><button id="reset">Start again</button></div>
      <div aria-live="polite" id="out"></div>
      <details><summary>Give me a hint</summary><p>${b.hint}</p></details>
      <details><summary>Show a solution (try first!)</summary><pre>${esc(b.solution)}</pre></details>${l.pc ? onComputer(l) : ''}`;
    box.querySelectorAll('[data-copy]').forEach((c) => { c.onclick = async () => { try { await navigator.clipboard.writeText(c.previousElementSibling.textContent); c.textContent = 'Copied'; } catch { c.textContent = 'Select the text to copy it'; } }; });
    const pc = box.querySelector('#pc');
    if (pc) { pc.checked = !!state.pc?.[l.id]; pc.onchange = () => { state.pc = { ...state.pc, [l.id]: pc.checked }; save(); }; }
    const ta = box.querySelector('textarea'), out = box.querySelector('#out'), run = box.querySelector('#run');
    ta.value = state.code[l.id] ?? b.starter;
    ta.oninput = () => { state.code[l.id] = ta.value; save(); };
    box.querySelector('#reset').onclick = () => { ta.value = b.starter; delete state.code[l.id]; save(); out.innerHTML = ''; };
    run.onclick = async () => {
      run.disabled = true;
      const r = await runCode({ code: ta.value, fn: b.fn, tests: b.tests, receipt: b.receipt });
      run.disabled = false;
      if (r.error) return say(out, esc(r.error), false);
      const ok = r.out.every((t) => t.ok);
      out.innerHTML = `<ul class="tests">${r.out.map((t) => `<li class="${t.ok ? 'ok' : 'no'}">${t.ok ? '✓' : '✗'} ${esc(t.name)}${t.ok ? '' : `<br>You gave: ${esc(t.got)}`}</li>`).join('')}</ul>${ok ? '<div class="note ok pop">Every check passes. You wrote a real piece of Nexus.</div>' : ''}`;
      if (ok) finish(l, 'build');
    };
  }

  // ── Quiz: a wrong answer explains nothing away, you try again ──
  function quiz(l, box) {
    let at = 0;
    const ask = () => {
      const q = l.quiz[at];
      box.innerHTML = `<p class="mono">Question ${at + 1} of ${l.quiz.length}</p><h2>${esc(q.q)}</h2><div class="opts"></div><div id="msg" aria-live="polite"></div>`;
      const msg = box.querySelector('#msg');
      shuffle(q.options.map((o, i) => [o, i])).forEach(([o, i]) => {
        const b = el(`<button>${esc(o)}</button>`);
        b.onclick = () => {
          if (i !== q.a) { b.classList.add('wrong'); b.disabled = true; return say(msg, 'Not that one. Try again.', false); }
          b.classList.add('right');
          box.querySelectorAll('.opts button').forEach((x) => { x.disabled = true; });
          say(msg, esc(q.why), true);
          at++;
          if (at === l.quiz.length) return finish(l, 'quiz');
          const n = el('<button class="go">Next question</button>'); n.onclick = ask; msg.append(n); n.focus();
        };
        box.querySelector('.opts').append(b);
      });
    };
    ask();
  }

  // ── Explain ──
  function speaker(box, seconds) {
    box.innerHTML = `<div class="row"><span class="clock">${seconds}</span><button class="go" id="talk">Start talking</button><label><input type="checkbox" id="mic"> Record me</label></div><div id="rec"></div>`;
    const btn = box.querySelector('#talk'), clock = box.querySelector('.clock'), out = box.querySelector('#rec');
    let timer = null, rec = null, stream = null;
    const stop = () => {
      clearInterval(timer); timer = null; btn.textContent = 'Start again';
      if (rec?.state === 'recording') rec.stop();
      stream?.getTracks().forEach((t) => t.stop()); stream = null;
    };
    cleanup = stop;
    btn.onclick = async () => {
      if (timer) return stop();
      out.innerHTML = '';
      if (box.querySelector('#mic').checked) {
        try {
          btn.disabled = true;
          stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          if (!box.isConnected) return stop();
          const parts = [];
          rec = new MediaRecorder(stream);
          rec.ondataavailable = (e) => parts.push(e.data);
          rec.onstop = () => { const a = el('<audio controls></audio>'); a.src = URL.createObjectURL(new Blob(parts, { type: rec.mimeType })); out.replaceChildren(a, el('<p>Listen to yourself. The recording stays on this page and is never uploaded.</p>')); };
          rec.start();
        } catch { stream = null; out.textContent = 'The microphone is not available here, so I will only run the timer.'; } finally { btn.disabled = false; }
      }
      let left = seconds; clock.textContent = left; btn.textContent = 'Stop';
      timer = setInterval(() => { left--; clock.textContent = left; if (left <= 0) stop(); }, 1000);
    };
  }

  const answer = (q) => `<p>${esc(q.a)}</p><p>Open this file to prove it: <code>${esc(q.proof)}</code></p>`;

  function explain(l, box) {
    const x = l.explain;
    box.innerHTML = `<h2>Explain it out loud</h2><p>${esc(x.prompt)}</p><p>You have 60 seconds. Use your own words.</p><div id="sp"></div>
      <h3 style="margin-top:22px">Did you say all of this?</h3><div class="check">${x.points.map((p) => `<label><input type="checkbox"> <span>${esc(p)}</span></label>`).join('')}</div>
      <details><summary>Read a strong answer</summary><p>${esc(x.model)}</p></details>
      <h3 style="margin-top:22px">They may ask you next</h3>${x.questions.map((q) => `<details><summary>${esc(q.q)}</summary>${answer(q)}</details>`).join('')}`;
    speaker(box.querySelector('#sp'), 60);
    const checks = [...box.querySelectorAll('.check input')];
    checks.forEach((c) => { c.onchange = () => { if (checks.every((y) => y.checked)) finish(l, 'explain'); }; });
  }

  // ── Discussion room: random instructor questions, weak ones come back first ──
  function room() {
    const qs = lessons.flatMap((l) => l.explain.questions.map((q, i) => ({ ...q, key: `${l.id}/${i}`, l })));
    let last = null;
    const ask = () => {
      cleanup();
      const known = qs.filter((q) => state.room[q.key] === 1).length;
      const pool = qs.filter((q) => state.room[q.key] !== 1 && q.key !== last);
      const q = shuffle(pool.length ? pool : qs.filter((y) => y.key !== last))[0];
      last = q.key;
      main.innerHTML = `<h1>Discussion room</h1><p>Imagine the instructor in front of you. Answer out loud, then check yourself. You are confident with ${known} of ${qs.length} questions.</p>
        <section class="card"><p class="mono">From lesson ${q.l.id.replace('-', '.')}</p><h2>“${esc(q.q)}”</h2><div id="sp"></div><button id="show" style="margin-top:16px">Show the answer</button><div id="ans" aria-live="polite"></div></section>`;
      speaker(main.querySelector('#sp'), 45);
      main.querySelector('#show').onclick = (e) => {
        e.target.remove();
        const box = main.querySelector('#ans');
        box.innerHTML = `${answer(q)}<div class="row"><button class="go" id="y">I said that</button><button id="n">Ask me again later</button></div>`;
        const mark = (v) => () => { state.room[q.key] = v; save(); ask(); };
        box.querySelector('#y').onclick = mark(1); box.querySelector('#n').onclick = mark(0);
      };
    };
    ask();
  }

  function route() {
    cleanup(); cleanup = () => {};
    const [id, step] = location.hash.replace(/^#\/?/, '').split('/');
    const l = lessons.find((x) => x.id === id);
    if (id === 'room') room();
    else if (l) lesson(l, STEPS.some(([s]) => s === step) ? step : (STEPS.find(([s]) => !isDone(l, s)) ?? STEPS[0])[0]);
    else home();
    showPoints(); window.scrollTo(0, 0); main.focus({ preventScroll: true });
  }
  window.addEventListener('hashchange', route);
  route();
})();
