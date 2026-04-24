/* =====================================================
   AquaQuest – Groundwater Conservation Game
   game.js — All game logic and UI rendering
   ===================================================== */

/* ---- Game State ---- */
let gameState = {};

/* =====================================================
   SCREEN NAVIGATION
   ===================================================== */

function showScreen(name) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById('screen-' + name).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  setActiveNavLink(name);
}

function setActiveNavLink(name) {
  document.querySelectorAll('.nav-pill').forEach(l => l.classList.remove('active'));
  const map = { title: 0, learn: 1, score: 2, about: 3 };
  const idx = map[name];
  if (idx !== undefined) {
    const links = document.querySelectorAll('.nav-pill');
    if (links[idx]) links[idx].classList.add('active');
  }
}

function showTitle()      { showScreen('title'); }
function showLearn()      { showScreen('learn'); }
function showAbout()      { showScreen('about'); }

function showScoreboard() {
  renderLeaderboard('lb-full-rows', LEADERBOARD, true);
  showScreen('score');
}

/* =====================================================
   GAME INITIALISATION
   ===================================================== */

function initGame() {
  gameState = {
    score:      0,
    round:      0,
    streak:     0,
    bestStreak: 0,
    water:      100,
    health:     100,
    eco:        100,
    scenarios:  [...SCENARIOS].sort(() => Math.random() - 0.5),
  };
}

function startGame() {
  initGame();
  renderRound();
  showScreen('game');
}

/* =====================================================
   ROUND RENDERING
   ===================================================== */

function renderRound() {
  const sc          = gameState.scenarios[gameState.round];
  const totalRounds = 8;
  const pct         = Math.round((gameState.round / totalRounds) * 100);

  /* Progress bar */
  document.getElementById('progress-fill').style.width = pct + '%';
  document.getElementById('progress-label').textContent = (gameState.round + 1) + ' of ' + totalRounds;

  /* HUD badges */
  document.getElementById('hud-score').textContent  = '⭐ ' + gameState.score + ' pts';
  document.getElementById('hud-level').textContent  = 'Round ' + (gameState.round + 1) + '/8';
  document.getElementById('hud-streak').textContent = '🔥 Streak: ' + gameState.streak;
  document.getElementById('turn-label').textContent = 'Scenario ' + (gameState.round + 1) + ' of 8';

  /* Streak dots */
  renderStreakDots(totalRounds);

  /* Gauges */
  updateGauges();

  /* Scenario card */
  const card = document.getElementById('scenario-card');
  card.className = 'scenario-card ' + sc.type;
  document.getElementById('sc-icon').textContent  = sc.icon;
  document.getElementById('sc-type').textContent  = sc.type.toUpperCase() + ' SCENARIO';
  document.getElementById('sc-title').textContent = sc.title;
  document.getElementById('sc-desc').textContent  = sc.desc;

  /* Choice buttons */
  renderChoices(sc.choices);
}

function renderStreakDots(totalRounds) {
  const container = document.getElementById('streak-row');
  container.innerHTML = '';
  for (let i = 0; i < totalRounds; i++) {
    const dot = document.createElement('div');
    dot.className = 'streak-dot';
    if      (i < gameState.round)  { dot.className += ' streak-done';    dot.textContent = '✓'; }
    else if (i === gameState.round) { dot.className += ' streak-current'; dot.textContent = i + 1; }
    else                           { dot.className += ' streak-todo';    dot.textContent = i + 1; }
    container.appendChild(dot);
  }
}

function renderChoices(choices) {
  const container = document.getElementById('choices-container');
  container.innerHTML = '';

  choices.forEach((c, i) => {
    const btn     = document.createElement('div');
    btn.className = 'choice-btn';
    const ptsTxt  = c.pts > 0 ? '+' + c.pts + ' pts' : c.pts + ' pts';
    const ptsCls  = c.pts > 0 ? 'pts' : 'neg';

    btn.innerHTML = `
      <div class="choice-icon">${c.icon}</div>
      <div class="choice-text">
        <h4>${c.text}</h4>
        <p>${c.detail}</p>
      </div>
      <div class="choice-cost">
        <span class="${ptsCls}">${ptsTxt}</span>
        <span class="badge badge-blue" style="margin-top:4px;font-size:10px;padding:2px 6px;">${c.label}</span>
      </div>
    `;
    btn.onclick = () => makeChoice(i);
    container.appendChild(btn);
  });
}

/* =====================================================
   GAUGE UPDATE
   ===================================================== */

function updateGauges() {
  const w = Math.max(0, Math.min(100, gameState.water));
  const h = Math.max(0, Math.min(100, gameState.health));
  const e = Math.max(0, Math.min(100, gameState.eco));

  document.getElementById('g-water').textContent  = Math.round(w) + '%';
  document.getElementById('g-health').textContent = Math.round(h) + '%';
  document.getElementById('g-eco').textContent    = Math.round(e) + '%';
  document.getElementById('gb-water').style.width  = w + '%';
  document.getElementById('gb-health').style.width = h + '%';
  document.getElementById('gb-eco').style.width    = e + '%';

  document.getElementById('g-water').style.color  = w  < 30 ? 'var(--red)' : w  < 60 ? 'var(--amber)' : 'var(--blue)';
  document.getElementById('g-health').style.color = h  < 30 ? 'var(--red)' : h  < 60 ? 'var(--amber)' : 'var(--green)';
  document.getElementById('g-eco').style.color    = e  < 30 ? 'var(--red)' : e  < 60 ? 'var(--amber)' : 'var(--teal)';
}

/* =====================================================
   CHOICE HANDLING
   ===================================================== */

function makeChoice(idx) {
  const sc     = gameState.scenarios[gameState.round];
  const choice = sc.choices[idx];
  const isGood = choice.outcome === 'great' || choice.outcome === 'good';

  /* Update streak */
  if (isGood) {
    gameState.streak++;
    if (gameState.streak > gameState.bestStreak) {
      gameState.bestStreak = gameState.streak;
    }
  } else {
    gameState.streak = 0;
  }

  /* Streak bonus (caps at +50) */
  const streakBonus = isGood && gameState.streak > 2
    ? Math.min(gameState.streak * 10, 50)
    : 0;
  const totalPts = choice.pts + streakBonus;

  /* Apply score & gauge changes */
  gameState.score  += totalPts;
  gameState.water  = Math.max(0, Math.min(100, gameState.water  + choice.water));
  gameState.health = Math.max(0, Math.min(100, gameState.health + choice.health));
  gameState.eco    = Math.max(0, Math.min(100, gameState.eco    + choice.eco));

  /* Score pop animation */
  if (choice.pts > 0) {
    const pop       = document.createElement('div');
    pop.className   = 'score-pop';
    pop.textContent = '+' + totalPts;
    document.body.appendChild(pop);
    setTimeout(() => pop.remove(), 1500);
  }

  /* Determine if this is the final round */
  const isLast = gameState.round >= 7;

  showFeedback(choice, sc.fact, streakBonus, isLast);
}

/* =====================================================
   FEEDBACK OVERLAY
   ===================================================== */

function showFeedback(choice, fact, bonus, isLast) {
  const icons  = { great: '🌟', good: '✅', ok: '💡', bad: '⚠️', missed: '😕' };
  const titles = { great: 'Excellent Choice!', good: 'Good Decision!', ok: 'Decent Move', bad: 'Poor Choice!', missed: 'Missed Opportunity' };

  document.getElementById('fb-icon').textContent  = icons[choice.outcome]  || '💧';
  document.getElementById('fb-title').textContent = titles[choice.outcome] || 'Result';

  let desc = '';
  switch (choice.outcome) {
    case 'great':
      desc = "This is the most effective water conservation intervention! You've made a real impact."; break;
    case 'good':
      desc = "A solid choice! This intervention helps, though a more comprehensive approach could do even better."; break;
    case 'ok':
      desc = "This helps raise awareness but has limited direct impact on groundwater levels."; break;
    case 'bad':
      desc = "This choice harms the aquifer or community health. Think about long-term consequences!"; break;
    default:
      desc = "You missed a chance to recharge the aquifer during this critical window!";
  }
  if (bonus > 0) desc += ' 🔥 Streak bonus: +' + bonus + ' pts!';
  document.getElementById('fb-desc').textContent = desc;

  /* Impact grid */
  const impacts = document.getElementById('fb-impacts');
  impacts.innerHTML = '';
  [
    { lbl: '💧 Water',  val: choice.water  },
    { lbl: '❤️ Health', val: choice.health },
    { lbl: '🌿 Eco',    val: choice.eco    },
  ].forEach(imp => {
    const div       = document.createElement('div');
    div.className   = 'impact-item ' + (imp.val > 0 ? 'impact-pos' : imp.val < 0 ? 'impact-neg' : '');
    div.innerHTML   = `<div class="val">${imp.val > 0 ? '+' : ''}${imp.val}%</div><div class="lbl">${imp.lbl}</div>`;
    impacts.appendChild(div);
  });

  /* Fun fact */
  document.getElementById('fb-fact').innerHTML = `<strong>💡 Did You Know?</strong>${fact}`;

  /* Button action */
  const btn   = document.getElementById('fb-btn');
  btn.textContent = isLast ? '🏆 See Results →' : 'Next Scenario →';
  btn.onclick     = isLast ? showResults : nextRound;

  document.getElementById('feedback-overlay').classList.add('show');
}

/* =====================================================
   ROUND PROGRESSION
   ===================================================== */

function nextRound() {
  document.getElementById('feedback-overlay').classList.remove('show');
  gameState.round++;
  renderRound();
}

/* =====================================================
   RESULTS SCREEN
   ===================================================== */

function showResults() {
  document.getElementById('feedback-overlay').classList.remove('show');

  const score = gameState.score;

  document.getElementById('res-score').textContent  = score;
  document.getElementById('res-water').textContent  = Math.round(gameState.water)  + '%';
  document.getElementById('res-health').textContent = Math.round(gameState.health) + '%';
  document.getElementById('res-streak').textContent = gameState.bestStreak + ' ✓';
  document.getElementById('res-eco').textContent    = Math.round(gameState.eco)    + '%';

  /* Grade calculation */
  let grade, desc;
  if      (score >= 900) { grade = '🌟 Water Guardian';  desc = "Outstanding! You are a master of groundwater conservation."; }
  else if (score >= 750) { grade = '💧 Water Champion';  desc = "Excellent performance! Your decisions will save aquifers."; }
  else if (score >= 600) { grade = '🌱 Water Warrior';   desc = "Great job! You understand key conservation principles."; }
  else if (score >= 400) { grade = '📚 Water Learner';   desc = "Good effort! Study the learn section to improve further."; }
  else                   { grade = '🌊 Water Novice';    desc = "Keep learning! Every drop of knowledge counts."; }

  document.getElementById('res-grade').textContent = grade;
  document.getElementById('res-desc').textContent  = desc;

  /* Certificate banner */
  const cert = document.getElementById('cert-banner');
  if (score >= 600) {
    cert.style.background = 'linear-gradient(120deg, #1a6fad, #0d7a6e)';
    cert.innerHTML = `
      <h3>🏅 Water-Smart Youth Certificate Earned!</h3>
      <p>Congratulations! You scored ${score} points and qualify as a certified Water Guardian. Share this achievement!</p>
    `;
  } else {
    cert.style.background = 'linear-gradient(120deg, #888, #aaa)';
    cert.innerHTML = `
      <h3>🎯 Almost There!</h3>
      <p>Score 600+ points to earn your Water-Smart Youth Certificate. You got ${score} — try again!</p>
    `;
  }

  /* Leaderboard with player's score injected */
  const lb = [...LEADERBOARD, { name: 'You', pts: score, loc: 'Your Village', cert: score >= 600 }];
  lb.sort((a, b) => b.pts - a.pts);
  renderLeaderboard('lb-rows', lb.slice(0, 6), false);

  showScreen('results');
}

/* =====================================================
   LEADERBOARD RENDERER
   ===================================================== */

function renderLeaderboard(containerId, data, full) {
  const container  = document.getElementById(containerId);
  container.innerHTML = '';

  const rankClass = ['gold', 'silver', 'bronze'];

  data.forEach((p, i) => {
    const row       = document.createElement('div');
    row.className   = 'lb-row';
    const isYou     = p.name === 'You';
    if (isYou) row.style.background = 'var(--blue-light)';

    const rankIcon  = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : (i + 1);
    const rankCls   = rankClass[i] || '';
    const certBadge = p.cert ? '<span class="lb-badge">💧 Certified</span>' : '';
    const youBadge  = isYou  ? ' 👈' : '';

    row.innerHTML = `
      <div class="lb-rank ${rankCls}">${rankIcon}</div>
      <div class="lb-name">
        ${p.name}${youBadge}
        <span style="font-size:11px; color:var(--muted); margin-left:4px;">${p.loc}</span>
      </div>
      ${certBadge}
      <div class="lb-pts">${p.pts}</div>
    `;
    container.appendChild(row);
  });
}
