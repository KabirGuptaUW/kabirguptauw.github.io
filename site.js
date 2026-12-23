/* Builds the pages from content.js. You shouldn't need to edit this file. */
{
  const S = window.SITE;
  const app = document.getElementById("app");
  const esc = t => String(t ?? "").replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
  const rich = t => esc(t).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  const each = (list, fn) => (list || []).filter(x => x && !x.hide).map(fn).join("");
  const maybe = (v, fn) => (v && (!Array.isArray(v) || v.length) ? fn(v) : "");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const video = p => `<div class="vid"><video ${still ? "" : "autoplay"} muted loop playsinline controls preload="metadata" poster="${esc(p.videoPoster)}" aria-label="${esc(p.videoCaption || p.title)}"${p.videoShape ? ` style="aspect-ratio:${esc(p.videoShape)}"` : ""}><source src="${esc(p.video)}" type="video/mp4"></video>${p.videoSound ? `<button type="button" class="sound">Play with sound</button>` : ""}</div>`;
  const url = p => "project.html?p=" + encodeURIComponent(p.id);
  const buttons = () => `
    <a class="button main" href="${esc(S.resume)}" target="_blank" rel="noopener">View resume</a>
    <a class="button" href="mailto:${esc(S.email)}">Email me</a>
    <a class="button" href="${esc(S.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>`;

  const frame = inner => `
    <a class="skip" href="#main">Skip to content</a>
    <header><div class="wrap">
      <a class="brand" href="index.html">${esc(S.name)}</a>
      <nav aria-label="Main">
        <a href="index.html#projects">Projects</a>
        <a href="index.html#experience">Experience</a>
        <a class="opt" href="index.html#about">About</a>
        <a href="#contact">Contact</a>
      </nav>
    </div></header>
    <main id="main">${inner}</main>
    <section class="contact" id="contact"><div class="wrap">
      <h2>${esc(S.contactTitle)}</h2>
      <p>${esc(S.contactText)}</p>
      <div class="actions">
        <a class="button main" href="mailto:${esc(S.email)}">${esc(S.email)}</a>
        <a class="button" href="${esc(S.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>
        <a class="button" href="${esc(S.resume)}" target="_blank" rel="noopener">Resume</a>
      </div>
    </div></section>
    <footer><div class="wrap">© ${new Date().getFullYear()} ${esc(S.name)}</div></footer>`;

  /* ---------- Home page ---------- */
  const home = () => {
    const all = S.projects.filter(p => !p.hide), big = p => p === all[0] || p.feature, wip = all.filter(p => p.inProgress);
    const rest = all.filter(p => !big(p) && !p.inProgress);
    return `
    <div class="wrap hero">
      <div class="hero-text">
        <h1>${esc(S.headline)}</h1>
        <p>${esc(S.intro)}</p>
        <div class="actions">${buttons()}</div>
      </div>
      <div class="photo-cell"><img class="hero-photo" src="${esc(S.portrait)}" alt="Portrait of ${esc(S.name)}"></div>
    </div>
    <div id="projects">${each(all.filter(big), (p) => `
    <section class="lead"><div class="wrap">
      ${p.video ? video(p) : `<img class="lead-img" src="${esc(p.cover)}" alt="${esc(p.title)}">`}
      <div>
        <h2>${esc(p.title)}</h2>
        <p>${esc(p.summary)}</p>
        ${maybe(p.result, r => `<p class="result">${esc(r)}</p>`)}
        <a class="button" href="${url(p)}">See how it works</a>
      </div>
    </div></section>`)}</div>
    ${maybe(wip, l => `<section class="works"><div class="wrap">
      <h2>In the works</h2>
      ${each(l, p => `<div class="wip">
        <a href="${url(p)}" tabindex="-1" aria-hidden="true"><img src="${esc(p.cover)}" alt=""></a>
        <div>
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.summary)}</p>
          ${maybe(p.result, r => `<p class="result">${esc(r)}</p>`)}
          <a class="button" href="${url(p)}">See progress so far</a>
        </div>
      </div>`)}
    </div></section>`)}
    <section><div class="wrap">
      <h2>More projects</h2>
      <div class="grid ${rest.length === 3 ? "three" : ""}">${each(rest, p => `
        <a class="card" href="${url(p)}">
          <div class="frame"><img src="${esc(p.cover)}" alt="" loading="lazy"></div>
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.summary)}</p>
        </a>`)}</div>
    </div></section>
    <section class="panel" id="experience"><div class="wrap">
      <h2>Experience</h2>
      ${each(S.experience, j => `
        <article class="job">
          <div>
            <h3>${esc(j.role)}</h3>
            <p class="where">${j.link ? `<a href="${esc(j.link)}" target="_blank" rel="noopener">${esc(j.place)}</a>` : esc(j.place)}</p>
            <p class="date">${esc(j.date)}</p>
          </div>
          <div class="body"><p>${esc(j.text)}</p>${maybe(j.points, l => `<ul>${each(l, x => `<li>${esc(x)}</li>`)}</ul>`)}</div>
        </article>`)}
    </div></section>
    <section id="about"><div class="wrap">
      <h2>About me</h2>
      <div class="about">
        <div class="story">${each(S.about, t => `<p>${rich(t)}</p>`)}</div>
        <div>
          <h3>Education</h3>
          <dl class="facts-list">${each(S.education, e => `<div><dt>${esc(e.title)}</dt><dd>${esc(e.place)}, ${esc(e.date)}</dd>${maybe(e.note, n => `<dd>${esc(n)}</dd>`)}</div>`)}</dl>
          <h3>Skills</h3>
          <dl class="facts-list">${each(S.skills, k => `<div><dt>${esc(k.group)}</dt><dd>${esc(k.items)}</dd></div>`)}</dl>
        </div>
      </div>
    </div></section>`;
  };

  /* ---------- Project page ---------- */
  const barChart = b => {
    const max = Math.max(...b.items.map(i => i.value));
    return `<figure class="bars">${each(b.items, i => `<div><span>${esc(i.label)}</span><span class="track"><span class="bar ${i.highlight ? "hi" : ""}" style="width:${i.value / max * 78}%"></span><b>${esc(i.value)} ${esc(b.unit)}</b></span></div>`)}<figcaption>${esc(b.caption)}</figcaption></figure>`;
  };
  const schedule = s => {
    const day = d => Date.parse(d) / 864e5, a = day(s.start), span = day(s.end) - a;
    const nice = d => new Date(d + "T12:00").toLocaleDateString("en-CA", { month: "short", day: "numeric" });
    return `<div class="sched">${each(s.items, i => `<div><span>${esc(i.label)}</span><span class="lane" role="img" aria-label="${nice(i.from)} to ${nice(i.to)}"><span class="bar ${i.highlight ? "hi" : ""}" style="left:${(day(i.from) - a) / span * 100}%;width:${(day(i.to) - day(i.from)) / span * 100}%"></span></span></div>`)}<div class="ends"><span></span><span><span>${nice(s.start)}</span><span>${nice(s.end)}</span></span></div></div>`;
  };
  const decisions = d => `<table><thead><tr><th>Question</th><th>We chose</th><th>Instead of</th><th>Because</th></tr></thead><tbody>${each(d, r => `<tr><th scope="row">${esc(r.question)}</th><td class="pick" data-l="We chose">${esc(r.chose)}</td><td data-l="Instead of">${esc(r.over)}</td><td data-l="Because">${esc(r.why)}</td></tr>`)}</tbody></table>`;
  const shots = (l, s = {}) => `<div class="shots ${s.uncropped ? "uncropped " : ""}${{ 1: "one", 4: "four" }[l.length] || ""}">${each(l, i => `<figure><div class="${i.wide ? "wide" : ""}"><img src="${esc(i.src)}" alt="${esc(i.caption)}" loading="lazy"></div><figcaption>${esc(i.caption)}</figcaption></figure>`)}</div>`;

  const project = id => {
    const list = S.projects.filter(p => !p.hide);
    const n = list.findIndex(p => p.id === id);
    if (n < 0) return `<div class="oops"><h1>That project isn't here</h1><p><a class="text-link" href="index.html#projects">See all projects</a></p></div>`;
    const p = list[n], next = list[(n + 1) % list.length];
    document.title = p.title.replace(/\.$/, "") + " | " + S.name;
    /* The cover isn't repeated when the first section already shows it */
    const shown = (p.sections || []).some(s => (s.images || []).some(i => i.src === p.cover));
    return `
    <div class="wrap p-head">
      <a class="text-link" href="index.html#projects">All projects</a>
      <h1>${esc(p.title)}</h1>
      <p class="sum">${esc(p.summary)}</p>
      <div class="meta">${[p.role, p.date, p.result].filter(Boolean).map(t => `<span>${esc(t)}</span>`).join("")}</div>
    </div>
    <div class="wrap p-hero">${p.video ? `<figure>${video(p)}<figcaption>${esc(p.videoCaption)}</figcaption></figure>` : shown ? "" : `<img src="${esc(p.cover)}" alt="${esc(p.title)}">`}</div>
    ${maybe(p.facts, f => `<div class="wrap nums">${each(f, x => `<div><b>${esc(x.value)}</b><span>${esc(x.label)}</span></div>`)}</div>`)}
    <div class="wrap">${each(p.sections, s => `
      <div class="p-sec"><h2>${esc(s.title)}</h2><div class="body">
        ${maybe(s.text, t => `<p>${esc(t)}</p>`)}
        ${maybe(s.points, l => `<ul>${each(l, x => `<li>${esc(x)}</li>`)}</ul>`)}
        ${maybe(s.decisions, decisions)}
        ${maybe(s.bars, barChart)}
        ${maybe(s.schedule, schedule)}
        ${maybe(s.clip, c => `<figure class="clip">${video(c)}<figcaption>${esc(c.videoCaption)}</figcaption></figure>`)}
        ${maybe(s.images, l => shots(l, s))}
        ${maybe(s.link, l => `<p><a class="text-link" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a></p>`)}
      </div></div>`)}</div>
    <section class="next"><div class="wrap"><a href="${url(next)}"><span>Next project</span>${esc(next.title)}</a></div></section>`;
  };

  if (!S) {
    app.innerHTML = `<div class="oops"><h1>content.js has a typo</h1><p>The page can't read it. The usual cause is a missing comma or quotation mark near your last change. Undo that change, save and refresh.</p></div>`;
  } else {
    const id = new URLSearchParams(location.search).get("p");
    app.innerHTML = frame(document.body.dataset.page === "project" ? project(id) : home());
    /* Content is drawn after load, so jump to #section links by hand */
    /* Browsers only allow sound after a click, so videos start muted */
    document.querySelectorAll(".sound").forEach(b => {
      const v = b.previousElementSibling;
      const label = () => b.textContent = v.muted ? "Play with sound" : "Mute";
      b.onclick = () => { v.muted = !v.muted; if (!v.muted) { v.volume = 1; v.currentTime = 0; v.play(); } };
      v.addEventListener("volumechange", label);
    });
    const jump = () => location.hash && document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
    jump();
    addEventListener("load", () => setTimeout(jump, 50));
  }
}
