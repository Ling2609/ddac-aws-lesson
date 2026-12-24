/* The video player. filmPlayer(box, [station ids], { onStart, onEnd }) acts out films.js in time with the recorded voices. */
let filmStop = null;
{
const plain = l => l.slice(2).replace(/\[\[|\]\]/g, ""), list = c => [].concat(c);
/* every step of a station as [time, line, change], in order */
const stepsOf = r => {
  const F = FILMS[r], T = STORY_T[r]; if (F.steps) return F.steps;
  F.steps = F.s.flatMap((L, i) => { const t = plain(ST[r].story[i]), [a, b] = T[i]; return Object.keys(L).map(k => { const at = t.indexOf(k); return [a + (b - a) * at / t.length * .97 - .1, i, L[k]]; }); }).sort((a, b) => a[0] - b[0]);
  /* the keywords of each line, with the moment they are said */
  F.keys = ST[r].story.map((l, i) => { const [a, b] = T[i], n = plain(l).length; let gone = 0; return [...l.slice(2).matchAll(/\[\[(.+?)\]\]/g)].map(m => { const at = m.index - gone; gone += 4; return [a + (b - a) * at / n * .97 - .1, m[1]]; }); });
  return F.steps;
};
/* how every actor looks after n steps, worked out from the start so that moving back always works */
const stateAt = (r, n) => {
  const F = FILMS[r], S = {}, st = stepsOf(r);
  for (const id in F.a) { const [k, , x, y, s = 1, t = ""] = F.a[id]; S[id] = k === "l" ? { x: 0, y: 0, s: 1, r: 0, o: 0 } : { x, y, s, r: 0, o: 0, t }; }
  for (let i = 0; i < n; i++) for (const c of list(st[i][2])) {
    if (typeof c === "string") c.split(" ").forEach(w => { if (w === "*") for (const id in S) S[id].o = 0; else if (w) S[w.slice(1)].o = w[0] === "+" ? 1 : 0; });
    else for (const id in c) Object.assign(S[id], Array.isArray(c[id]) ? { x: c[id][0], y: c[id][1] } : c[id]);
  }
  return S;
};
const draw = (d, t) => d[0] === "w" ? `<g class="idle"><g transform="translate(-100 -275)">${WHO[d[1]]()}</g></g>` : PROP[d[1]](t, d[6]);
const line = d => { const [, a, b, c, e, col, dash] = d, g = Math.atan2(e - b, c - a) * 180 / Math.PI; return `<path class="${dash ? "" : "ln"}" pathLength="1" d="M${a} ${b}L${c} ${e}" fill="none" stroke="${col}" stroke-width="6" ${dash ? 'stroke-dasharray=".05 .035"' : ""}/><path d="M4 0l-18-11v22z" fill="${col}" transform="translate(${c} ${e}) rotate(${g})"/>`; };
const host = k => `<g class="hst" data-h="${k}" transform="translate(${HOST[k][0]} 452) scale(${HOST[k][1]})"><g class="hop"><g transform="translate(-100 -275)">${WHO[k]()}</g></g></g>`;
const mmss = s => `${s / 60 | 0}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

function filmPlayer(box, ids, on = {}) {
  const au = new Audio(); au.preload = "none"; let m = 0, r = ids[0], shown = "", film = "", playing = false, started = false, raf = 0, t = 0, want = 0;
  box.classList.add("film"); box.tabIndex = 0; box.setAttribute("role", "group"); box.setAttribute("aria-label", "Station video");
  box.innerHTML = `<div class="scr"><svg viewBox="0 0 800 450" role="img"></svg><div class="keys" aria-hidden="true"></div><div class="card" hidden></div><button class="bigp go">Play the video</button></div><p class="cap"><b></b> <span></span></p><input class="seek" type="range" min="0" step=".1" value="0" aria-label="Position"><div class="row ctl"><button class="go pl">Play</button><button class="bk" aria-label="Previous line">Back</button><button class="nx" aria-label="Next line">Next</button><label class="note">Speed <select class="sp"><option value=".8">0.8×</option><option value="1" selected>1×</option><option value="1.2">1.2×</option><option value="1.5">1.5×</option></select></label><button class="fs">Full screen</button><span class="note tm"></span></div>`;
  const q = s => box.querySelector(s), svg = q("svg"), len = () => { const T = STORY_T[r]; return T[T.length - 1][1] + .5; };
  const lineAt = x => { const T = STORY_T[r]; let i = 0; while (i < T.length - 1 && x >= T[i + 1][0] - .08) i++; return i; };
  function paint(x) {
    const F = FILMS[r], T = STORY_T[r], st = stepsOf(r), i = lineAt(x), N = ST[r].story.length, end = i >= N; let n = 0; while (n < st.length && st[n][0] <= x) n++;
    if (film !== r) {
      film = r; shown = ""; const back = (a, b) => (F.a[b][0] === "l" ? 0 : /room|yard/.test(F.a[b][1]) || F.a[b][1] === "stage" ? 1 : 0) - (F.a[a][0] === "l" ? 0 : /room|yard/.test(F.a[a][1]) || F.a[a][1] === "stage" ? 1 : 0);
      svg.setAttribute("aria-label", `Cartoon: ${ST[r].t}. The words are in the caption below.`);
      svg.innerHTML = `<path d="M-900-900h2600v1290h-2600z" fill="${F.bg[0]}"/><path d="M-900 390h2600v900h-2600z" fill="${F.bg[1]}"/><path d="M-900 386h2600v6h-2600z" fill="#10243e" opacity=".5"/>${Object.keys(F.a).sort(back).map(id => `<g class="act" data-id="${id}" data-t="${esc(F.a[id][5] || "")}">${F.a[id][0] === "l" ? line(F.a[id]) : draw(F.a[id], F.a[id][5])}</g>`).join("")}${host("M")}${host("A")}`;
      const c = q(".card"), k = ST[r].kj, e = EN[r]; c.innerHTML = `<p class="kjt"><span class="ren">${esc(e.t)}</span><span class="rzh zh" lang="zh">${esc(k.t)}</span></p>` + k.l.map((l, j) => `<p class="rl"><span class="ren">${esc(e.l[j])}</span><span class="rzh zh" lang="zh">${esc(l[0])}</span></p>`).join("");
    }
    const key = n + "|" + i; if (key !== shown) {
      shown = key; const S = stateAt(r, end ? 0 : n);
      svg.querySelectorAll(".act").forEach(g => { const s = S[g.dataset.id], d = F.a[g.dataset.id]; if (d[0] !== "l" && g.dataset.t !== String(s.t)) { g.dataset.t = s.t; g.innerHTML = draw(d, s.t); } g.style.transform = d[0] === "l" ? "" : `translate(${s.x}px,${s.y}px) rotate(${s.r}deg) scale(${s.o ? s.s : s.s * .6})`; g.style.opacity = s.o; g.classList.toggle("on", s.o > 0); });
      const who = end ? "M" : ST[r].story[i][0]; svg.querySelectorAll(".hst").forEach(h => h.classList.toggle("talk", h.dataset.h === who));
      q(".cap b").textContent = who === "M" ? "Mei:" : "Aina:"; if (end) q(".cap span").innerHTML = "Say it with me."; else q(".cap span").textContent = plain(ST[r].story[i]);
      q(".card").hidden = !end; q(".keys").innerHTML = end ? "" : F.keys[i].map(k => `<span>${esc(k[1])}</span>`).join("");
    }
    if (!end) { const on = F.keys[i].filter(k => k[0] <= x).length; q(".keys").childNodes.forEach((e, j) => { e.className = j < on ? (j < on - 3 ? "on old" : "on") : ""; }); }
    else { const L = box.querySelectorAll(".rl"), W = EN[r].l.map(l => l.length + 6), sum = W.reduce((a, b) => a + b, 14), f = (x - T[N][0]) / (T[N][1] - T[N][0]); let c = 14; L.forEach((e, j) => { e.classList.toggle("on", f >= c / sum); c += W[j]; }); }
    au.muted = end && document.documentElement.classList.contains("zhr");
    const sk = q(".seek"); sk.max = len(); if (document.activeElement !== sk || playing) sk.value = x; sk.setAttribute("aria-valuetext", `${ST[r].t}, ${mmss(x)} of ${mmss(len())}`); q(".tm").textContent = `${ids.length > 1 ? ST[r].t + "  " : ""}${mmss(x)} / ${mmss(len())}`;
  }
  const label = () => { q(".pl").textContent = playing ? "Pause" : "Play"; q(".bigp").hidden = started; box.classList.toggle("on", playing); };
  const loop = () => { if (!playing) return; if (!box.isConnected) { stop(); return; } if (!au.seeking && au.readyState > 0) t = au.currentTime; paint(t); raf = requestAnimationFrame(loop); };
  const src = () => { const u = `audio/s-${r}.mp3`; if (au.getAttribute("src") !== u) { au.src = u; au.playbackRate = au.defaultPlaybackRate = +q(".sp").value; } };
  const stop = () => { playing = false; au.pause(); cancelAnimationFrame(raf); label(); };
  function play() { window.quietAll?.(); filmStop = stop; if (t >= len() - .6) { t = 0; } src(); started = playing = true; label(); if (Math.abs(au.currentTime - t) > .05) au.currentTime = t; au.play().catch(e => { if (e.name === "AbortError") return; stop(); q(".cap span").textContent = "The sound couldn't start. Press Play again, and check that the audio folder is next to the page."; }); on.onStart?.(m, r); raf = requestAnimationFrame(loop); }
  const seek = x => { t = Math.max(0, Math.min(len() - .2, x)); started = true; if (au.getAttribute("src")) au.currentTime = t; paint(t); label(); };
  au.onended = () => { on.onEnd?.(m, r); if (m < ids.length - 1) { m++; r = ids[m]; t = 0; src(); play(); } else { stop(); t = len(); q(".bigp").textContent = "Watch again"; q(".bigp").hidden = false; } };
  au.onerror = () => { if (playing) { stop(); q(".cap span").textContent = "The sound file wasn't found. Keep the audio folder next to the page."; } };
  const go = d => { const T = STORY_T[r], i = lineAt(t); seek(d < 0 && t - T[i][0] > 1.5 ? T[i][0] : (T[Math.max(0, Math.min(T.length - 1, i + d))][0])); };
  q(".pl").onclick = q(".bigp").onclick = () => playing ? stop() : play(); q(".scr").onclick = e => { if (!e.target.closest("button")) playing ? stop() : play(); };
  q(".bk").onclick = () => go(-1); q(".nx").onclick = () => go(1); q(".seek").oninput = e => seek(+e.target.value); q(".sp").onchange = e => { au.playbackRate = au.defaultPlaybackRate = +e.target.value; };
  const fs = q(".fs"); fs.hidden = !box.requestFullscreen; fs.onclick = () => { (document.fullscreenElement ? document.exitFullscreen() : box.requestFullscreen())?.catch?.(() => { fs.hidden = true; }); }; box.onfullscreenchange = () => { fs.textContent = document.fullscreenElement ? "Exit full screen" : "Full screen"; };
  box.onkeydown = e => { if (/INPUT|SELECT|BUTTON/.test(e.target.tagName)) return; if (e.key === " ") { e.preventDefault(); playing ? stop() : play(); } if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); go(e.key === "ArrowRight" ? 1 : -1); } };
  /* before it starts, show the first line finished as a poster */
  const pose = () => { paint(STORY_T[r][0][1] - .1); q(".seek").value = 0; q(".tm").textContent = `${ids.length > 1 ? ST[r].t + "  " : ""}0:00 / ${mmss(len())}`; };
  pose(); label();
  return { chapter(i) { stop(); m = i; r = ids[i]; t = 0; play(); }, seek, get time() { return t; }, steps: () => stepsOf(r) };
}
globalThis.filmPlayer = filmPlayer;
}
