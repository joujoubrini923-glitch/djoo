/* ============================================================
   abdelmajid CP — shared app helpers
   ============================================================ */

const NAV_LINKS = [
  { href: 'index.html', label: 'Home' },
  { href: 'groups.html', label: 'Groups' },
  { href: 'leaderboard.html', label: 'Leaderboard' },
  { href: 'hall-of-fame.html', label: 'Hall of Fame' },
  { href: 'problems.html', label: 'Problems' },
  { href: 'analytics.html', label: 'Analytics' },
  { href: 'admin.html', label: 'Admin' },
];

function renderNav(activeHref) {
  const nav = document.getElementById('site-nav');
  if (!nav) return;
  const linksHtml = NAV_LINKS.map(l =>
    `<a href="${l.href}" class="${l.href === activeHref ? 'active' : ''}">${l.label}</a>`
  ).join('');
  nav.innerHTML = `
    <div class="wrap">
      <a href="index.html" class="brand"><span class="prompt">&gt;</span> abdelmajid<span style="color:var(--dim)"> CP</span></a>
      <button class="nav-toggle" id="nav-toggle" aria-label="Toggle menu">&#9776;</button>
      <div class="nav-links" id="nav-links">${linksHtml}</div>
    </div>`;
  const toggle = document.getElementById('nav-toggle');
  const links = document.getElementById('nav-links');
  toggle.addEventListener('click', () => links.classList.toggle('open'));
}

function renderFooter() {
  const f = document.getElementById('site-footer');
  if (!f) return;
  f.innerHTML = `
    <div class="wrap">
      <span>&copy; ${new Date().getFullYear()} abdelmajid CP — Built for the grind.</span>
      <span>Data stored locally in this browser. Use Admin &rarr; Backup to export.</span>
    </div>`;
}

function toast(msg) {
  let t = document.getElementById('toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast';
    t.className = 'toast';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 2400);
}

function avatarHtml(name, photo, score, sizeClass) {
  const tier = tierFor(score || 0);
  const style = `--tier-color:${tier.color}`;
  if (photo) {
    return `<img src="${photo}" alt="${name}" class="${sizeClass}" style="${style}">`;
  }
  return `<div class="${sizeClass}" style="${style}">${initials(name)}</div>`;
}

/* -------- problem security logic -------- */
function checkProblemCode(url, correctCode) {
  if (!correctCode || correctCode.trim() === '') { window.open(url, '_blank'); return; }
  if (sessionStorage.getItem('problem_unlocked') === '1') { window.open(url, '_blank'); return; }

  let modal = document.getElementById('prob-modal');
  if (!modal) {
    document.body.insertAdjacentHTML('beforeend', `
      <div id="prob-modal" style="position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(11,14,20,0.85);backdrop-filter:blur(8px);z-index:9999;display:flex;align-items:center;justify-content:center; opacity:0; transition:opacity 0.2s;">
        <div class="card" style="width:100%;max-width:380px;text-align:center;box-shadow:0 24px 60px rgba(0,0,0,0.8); border:1px solid var(--line); padding:32px;">
          <div style="width:48px;height:48px;border-radius:50%;background:rgba(232,184,76,0.1);display:flex;align-items:center;justify-content:center;margin:0 auto 16px;">
            <svg width="24" height="24" fill="var(--gold)" viewBox="0 0 24 24"><path d="M12 17a2 2 0 100-4 2 2 0 000 4zm6-9V6a6 6 0 10-12 0v2H5v14h14V8h-1zm-4 0H10V6a2 2 0 114 0v2z"/></svg>
          </div>
          <h3 style="margin-bottom:8px; font-size:22px;">Secure Archive</h3>
          <p style="font-size:14px; margin-bottom:24px; color:var(--dim);">Please enter the coach access code to view this external problem.</p>
          <input type="password" id="prob-modal-input" placeholder="Access Code" style="text-align:center; margin-bottom:20px; font-size:16px; padding:12px;">
          <div style="display:flex;gap:12px;justify-content:center;">
            <button class="btn btn-ghost" onclick="document.getElementById('prob-modal').style.opacity='0'; setTimeout(()=>document.getElementById('prob-modal').style.display='none', 200);">Cancel</button>
            <button class="btn btn-primary" id="prob-modal-submit">Unlock Archive</button>
          </div>
          <p id="prob-modal-err" style="color:var(--crimson); font-size:13px; margin-top:16px; display:none; font-weight:600;">Incorrect access code.</p>
        </div>
      </div>
    `);
    modal = document.getElementById('prob-modal');
  }

  modal.style.display = 'flex';
  setTimeout(() => modal.style.opacity = '1', 10);
  
  const input = document.getElementById('prob-modal-input');
  const err = document.getElementById('prob-modal-err');
  const submit = document.getElementById('prob-modal-submit');
  input.value = '';
  err.style.display = 'none';
  input.focus();

  const attemptUnlock = () => {
    if (input.value === correctCode) {
      sessionStorage.setItem('problem_unlocked', '1');
      modal.style.opacity = '0';
      setTimeout(() => modal.style.display = 'none', 200);
      window.open(url, '_blank');
    } else {
      err.style.display = 'block';
    }
  };

  submit.onclick = attemptUnlock;
  input.onkeydown = (e) => { if (e.key === 'Enter') attemptUnlock(); };
}

/* -------- admin session -------- */
const ADMIN_SESSION_KEY = 'apexjudge_admin_session';
const ADMIN_PASS_KEY = 'apexjudge_admin_pass';

function getAdminPass() {
  return localStorage.getItem(ADMIN_PASS_KEY) || 'coach123';
}
function isAdminUnlocked() {
  return sessionStorage.getItem(ADMIN_SESSION_KEY) === '1';
}
function unlockAdmin(pass) {
  if (pass === getAdminPass()) {
    sessionStorage.setItem(ADMIN_SESSION_KEY, '1');
    return true;
  }
  return false;
}
function lockAdmin() {
  sessionStorage.removeItem(ADMIN_SESSION_KEY);
}
