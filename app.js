'use strict';

const page = document.querySelector('#page');
const external = 'target="_blank" rel="noopener"';
const all = selector => [...page.querySelectorAll(selector)];
const get = selector => page.querySelector(selector);
const covers = {'coffee-talk':'coffee', space:'space', infectonator:'infect'};

function home() {
  page.innerHTML = `
    <section class="hero">
      <a class="banner" href="#kriegsfront" aria-label="Explore Kriegsfront Tactics">
        <img src="assets/hero.png" alt="">
      </a>
      <div class="intro">
        <h1><a href="#kriegsfront">Kriegsfront Tactics</a></h1>
        <p>${hero}</p>
        <a class="pill lime" href="#devlog">See Upcoming News</a>
      </div>
    </section>
    <h2 class="section-title"># Featured Games</h2>
    <div class="featured">
      ${Object.entries(covers).map(([id, cover])=>`
        <a class="card glass" href="#${id}">
          <img src="assets/${cover}.png" alt="">
          <div><h3>${games[id].title}</h3><span class="pill white">See Details</span></div>
        </a>`).join('')}
    </div>`;
}

function detail(id) {
  const game = games[id];
  page.innerHTML = `
    <a class="pill back" href="#games">← Back to Hub</a>
    <article class="detail dark ${id}">
      <div class="gallery">
        <img class="preview" alt="">
        <div class="thumbs">${game.shots.map(s=>`
          <button aria-label="Show ${s.alt}"><img src="assets/${s.file}" alt=""></button>`).join('')}
        </div>
      </div>
      <section>
        <h1>${game.title}</h1>
        <div class="tags">${game.tags.map(tag=>`<span>${tag}</span>`).join('')}</div>
        <p class="meta">${game.meta}</p>
        <p class="synopsis">${game.summary}</p>
        <div class="actions">
          <a class="pill lime" href="https://store.steampowered.com/app/${game.steam}/" ${external} title="View on Steam">Play Demo</a>
          <a class="pill white" href="https://www.youtube.com/watch?v=${game.trailer}" ${external}>Watch Trailer</a>
        </div>
      </section>
    </article>`;
  const buttons = all('.thumbs button');
  function show(i) {
    const shot = game.shots[i];
    get('.preview').src = 'assets/'+shot.file;
    get('.preview').alt = shot.alt;
    buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
  }
  buttons.forEach((b,i)=> b.onclick = ()=>show(i));
  show(game.initial);
}

function studio() {
  page.innerHTML = `
    <section class="culture glass">
      <h1>The Toge Culture</h1>
      <div><h3>Great things grow from small beginnings.</h3>
        <p>Toge Productions is an independent game development and publishing studio from Indonesia.</p>
      </div>
    </section>
    <h2 class="section-title"># Our History</h2>
    <section class="history dark">
      <div class="milestone" aria-live="polite"></div>
      <div class="years">
        <button class="pill white" aria-label="Previous milestone">‹</button>
        ${milestones.map(m=>`<button class="pill year">${m.year}</button>`).join('')}
        <button class="pill white" aria-label="Next milestone">›</button>
      </div>
    </section>`;
  let current;
  function show(i) {
    current = (i + milestones.length) % milestones.length;
    const m = milestones[current];
    get('.milestone').innerHTML = `
      <img src="assets/y${m.year}.png" alt="${m.work}">
      <div><h3>${m.year}</h3><h2>${m.title}</h2>
        <a href="${m.link}" ${m.link.startsWith('#')?'':external}>${m.work}</a>
        <p>${m.summary}</p>
      </div>`;
    all('.year').forEach((b,j)=>{
      b.className = 'pill year '+(j===current?'lime':'white');
      b.setAttribute('aria-pressed',j===current);
    });
  }
  all('.year').forEach((b,i)=> b.onclick = ()=>show(i));
  get('.years button:first-child').onclick = ()=>show(current-1);
  get('.years button:last-child').onclick = ()=>show(current+1);
  show(1);
}

function devlog() {
  const filters = ['All','Announcement','Community','Other'];
  const poll = [['New Mecha Units',48],['Co-op Mode',32],['Photo Mode',20]];
  page.innerHTML = `
    <div class="devlog">
      <section>
        <h1>Devlog &amp; Updates</h1>
        <div class="filters">${filters.map(f=>`<button class="pill">${f}</button>`).join('')}</div>
        <div class="posts" aria-live="polite"></div>
      </section>
      <section>
        <h2>Playtester Hub</h2>
        <div class="poll dark">
          <h3>Community Poll</h3>
          <p>Which feature should we prioritize next?</p>
          ${poll.map(([t,n])=>`<button class="vote" aria-pressed="false" style="--share:${n}%"><span>${t}</span><span>${n}%</span></button>`).join('')}
          <small role="status">→ This Week’s Poll is for : Kriegsfront Tactics</small>
        </div>
        <form class="dark">
          <h3>Quick Feedback</h3>
          <textarea placeholder="Share a bug or idea..." aria-label="Feedback" maxlength="500" required></textarea>
          <div>
            <select required aria-label="Select game">
              <option value="">Select Game</option>
              ${Object.values(games).map(g=>`<option>${g.title}</option>`).join('')}
              <option>Other / General</option>
            </select>
            <button class="pill lime">Submit Feedback</button>
          </div>
          <small role="status"></small>
        </form>
      </section>
    </div>`;
  function filter(category) {
    all('.filters button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===category));
    const items = posts.filter(p=>category==='All'||p.category===category);
    get('.posts').innerHTML = items.map(p=>`
      <a class="post glass" href="${p.url}" ${external}>
        <img src="assets/${p.image}.png" alt="">
        <div><div class="byline"><span class="${p.category}">${p.category}</span>${p.date}</div>
        <h3>${p.title}</h3><p>${p.summary}</p></div>
      </a>`).join('') || '<p class="glass empty">No updates in this category yet.</p>';
  }
  filter('All');
  all('.filters button').forEach(b=>b.onclick = ()=>filter(b.textContent));
  all('.vote').forEach((b,i)=>b.onclick = ()=>{
    all('.vote').forEach(v=>v.setAttribute('aria-pressed',v===b));
    get('.poll small').textContent = 'Demo vote • '+poll[i][0];
  });
  get('form').onsubmit = event=>{
    event.preventDefault();
    get('form small').textContent = 'Thanks! Demo only. No data sent.';
    event.target.reset();
  };
  get('form').oninput = ()=>get('form small').textContent='';
}

function auth(register) {
  page.innerHTML = `
    <section class="auth glass">
      <h1>${register?'Register to use our services !':'Log into your account !'}</h1>
      <button class="sample white">insert your email here...</button>
      <div class="password">
        <button class="sample white">insert your password here...</button>
        <button class="eye" aria-label="Reveal example password" aria-pressed="false">◉</button>
      </div>
      <div class="row">
        <label><input type="checkbox">${register?'Are you a robot?':'Remember Me ?'}</label>
        <a class="white pill" href="#games">${register?'Register':'Login'} Now !</a>
      </div>
      <a href="${register?'#login':'#register'}">${register?'Or log into one if you already have an account':'Or register one if you dont have an account yet'}</a>
      <div class="providers">${['Google','Facebook','GitHub','Behance'].map(name=>`<a href="#games" aria-label="Demo sign in with ${name}"></a>`).join('')}</div>
    </section>`;
  const [email,pass] = all('.sample');
  email.onclick = ()=>email.textContent='dimbar@example.com';
  pass.onclick = ()=>pass.textContent='••••••••';
  get('.eye').onclick = event=>{
    const show = pass.textContent!=='TogeDemo';
    pass.textContent = show?'TogeDemo':'••••••••';
    event.currentTarget.setAttribute('aria-pressed',show);
  };
}

function render() {
  if (!location.hash) history.replaceState(null, '', '#login');
  const id = location.hash.slice(1) || 'login';
  const isAuth = id==='login'||id==='register';
  document.body.className = isAuth?id:'';
  const section = ['studio','devlog'].includes(id)?id:'games';
  document.querySelectorAll('nav a').forEach(a=>{
    if (a.hash==='#'+section) a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  });
  if (isAuth) auth(id==='register');
  else if (Object.hasOwn(games,id)) detail(id);
  else if (id==='studio') studio();
  else if (id==='devlog') devlog();
  else home();
  document.title = get('h1').textContent+' | Toge Productions';
  window.scrollTo(0,0);
  page.focus({preventScroll:true});
}
function resize() {
  const scale = Math.min(innerWidth/1280,innerHeight/720);
  document.documentElement.style.setProperty('--scale',scale);
}
window.addEventListener('resize',resize);
window.addEventListener('hashchange',render);
resize();
render();

