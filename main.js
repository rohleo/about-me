// data.js의 내용을 화면에 그려주는 코드 (보통은 수정할 필요 없음)
const $ = (id) => document.getElementById(id);
const esc = (s = "") =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const linkList = (links = []) =>
  links.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join("");

const renderers = {
  dated: (it) => `<li class="row"><span class="when">${esc(it.date)}</span><span>${esc(it.text)}</span></li>`,
  timeline: (it) => `
    <li class="row">
      <span class="when">${esc(it.period)}</span>
      <div><strong>${esc(it.title)}</strong>, ${esc(it.org)}
        ${[].concat(it.detail || []).length ? `<ul class="bullets">${[].concat(it.detail).map((d) => `<li>${esc(d)}</li>`).join("")}</ul>` : ""}</div>
    </li>`,
  skills: (it) => `
    <li class="row"><span class="when">${esc(it.group)}</span>
      <div class="tags">${it.items.map((t) => `<span>${esc(t)}</span>`).join("")}</div></li>`,
  publications: (it) => `
    <li class="pub">
      <div class="pub-title">${esc(it.title)}</div>
      <div>${PROFILE.authorName ? esc(it.authors).split(esc(PROFILE.authorName)).join(`<u>${esc(PROFILE.authorName)}</u>`) : esc(it.authors)}</div>
      <div class="muted"><em>${esc(it.venue)}</em>, ${esc(it.year)}</div>
      <div class="links small">${linkList(it.links)}</div>
    </li>`,
  projects: (it) => `
    <li class="card">
      <div class="pub-title">${esc(it.title)}</div>
      <div class="muted small-text">${esc(it.period)}${it.role ? ` · ${esc(it.role)}` : ""}</div>
      <div>${esc(it.detail)}</div>
      ${it.tags ? `<div class="tags">${it.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>` : ""}
      <div class="links small">${linkList(it.links)}</div>
    </li>`,
};

function render() {
  document.title = PROFILE.name;
  $("brand").textContent = PROFILE.name;
  $("name").textContent = PROFILE.name;
  $("title").textContent = PROFILE.title;
  $("affiliation").textContent = PROFILE.affiliation;
  $("bio").textContent = PROFILE.bio;
  $("photo").src = PROFILE.photo;
  $("links").innerHTML = linkList(PROFILE.links);
  $("footer").textContent = `© ${new Date().getFullYear()} ${PROFILE.name}`;

  const visible = SECTIONS.filter((s) => s.items && s.items.length);
  $("nav").innerHTML =
    `<a href="#about">About</a>` + visible.map((s) => `<a href="#${s.id}">${esc(s.label)}</a>`).join("");

  $("sections").innerHTML = visible
    .map((s) => {
      const items = s.type === "publications" ? [...s.items].sort((a, b) => b.year - a.year) : s.items;
      const cls = s.type === "projects" ? "cards" : "list";
      return `<section id="${s.id}"><h2>${esc(s.label)}</h2>
        <ul class="${cls}">${items.map(renderers[s.type]).join("")}</ul></section>`;
    })
    .join("");
}

render();
