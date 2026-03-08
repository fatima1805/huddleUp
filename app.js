// ══════════════════════════════════════════════════════
// HUDDLEUP — APP.JS
// ══════════════════════════════════════════════════════

// ── State ──
const state = {
  name: 'Zara',
  city: 'London',
  quizAnswers: [],
  connectorType: null,
  currentQuestion: 0,
  currentCategory: null,
  connectedPlatforms: new Set(),
  points: 150,
  metAttendees: new Set(),
  debriefGenerated: false
};

// ── Navigation ──
function goTo(screenId) {
  document.querySelectorAll('.screen').forEach(s => {
    s.classList.remove('active');
    s.style.display = 'none';
  });
  const target = document.getElementById(screenId);
  if (target) {
    target.style.display = 'flex';
    target.classList.add('active');
    target.scrollTop = 0;
  }
}

function setTab(btn) {
  btn.closest('.bottom-nav').querySelectorAll('.bnav').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

// ── Screen 1B: Save Signup ──
function saveSignup() {
  const name = document.getElementById('signup-name').value.trim();
  if (name) state.name = name;
  document.getElementById('ready-name').textContent = state.name;
  goTo('screen-name');
}

// ── Screen 2: Save Name ──
function saveName() {
  const nameVal = document.getElementById('input-name').value.trim();
  const cityVal = document.getElementById('input-city').value.trim();
  if (nameVal) state.name = nameVal;
  if (cityVal) state.city = cityVal;
  document.getElementById('ready-name').textContent = state.name;
  initQuiz();
  goTo('screen-quiz');
}

// ── Screen 3: Quiz ──
function initQuiz() {
  state.currentQuestion = 0;
  state.quizAnswers = [];
  renderQuestion();
}

function renderQuestion() {
  const q = QUIZ_QUESTIONS[state.currentQuestion];
  document.getElementById('q-num').textContent = state.currentQuestion + 1;
  document.getElementById('quiz-question').textContent = q.q;
  const pct = 28 + (state.currentQuestion / 5) * 14;
  document.getElementById('quiz-prog').style.width = pct + '%';

  const optsEl = document.getElementById('quiz-options');
  optsEl.innerHTML = '';
  q.opts.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-opt';
    btn.textContent = opt;
    btn.onclick = () => answerQuiz(i);
    optsEl.appendChild(btn);
  });
}

function answerQuiz(answerIndex) {
  state.quizAnswers.push(answerIndex);

  // Animate selection
  const opts = document.querySelectorAll('.quiz-opt');
  opts[answerIndex].classList.add('selected');

  setTimeout(() => {
    if (state.currentQuestion < QUIZ_QUESTIONS.length - 1) {
      state.currentQuestion++;
      renderQuestion();
    } else {
      showResult();
    }
  }, 300);
}

function showResult() {
  // Score: tally which type each answer suggests
  // Q1: 0=Spark, 1=DeepDive, 2=Connector, 3=Focused
  // Q2: 0=Spark, 1=Builder, 2=Spark(bad), 3=DeepDive
  // Q3: 0=Spark, 1=DeepDive, 2=Builder, 3=Connector
  // Q4: 0=Focused, 1=Builder, 2=Connector, 3=Spark
  // Q5: 0=DeepDive, 1=DeepDive, 2=Spark, 3=Focused
  const scores = [0, 0, 0, 0, 0]; // Spark, Builder, Connector, DeepDive, Focused
  const maps = [
    [0, 3, 2, 4],
    [0, 1, 0, 3],
    [0, 3, 1, 2],
    [4, 1, 2, 0],
    [3, 3, 0, 4]
  ];
  state.quizAnswers.forEach((ans, qi) => {
    if (maps[qi] && maps[qi][ans] !== undefined) {
      scores[maps[qi][ans]]++;
    }
  });
  const maxIdx = scores.indexOf(Math.max(...scores));
  state.connectorType = CONNECTOR_TYPES[maxIdx];

  // Render result
  document.getElementById('result-emoji').textContent = '';
  document.getElementById('result-type').textContent = state.connectorType.name;
  document.getElementById('result-desc').textContent = state.connectorType.desc;
  document.getElementById('rc-type').textContent = state.connectorType.name;

  // Render type chips
  const chipsEl = document.getElementById('type-chips');
  chipsEl.innerHTML = '';
  CONNECTOR_TYPES.forEach((t, i) => {
    const span = document.createElement('span');
    span.className = 'type-chip' + (i === maxIdx ? ' selected' : '');
    span.textContent = t.name;
    chipsEl.appendChild(span);
  });

  goTo('screen-result');
}

// ── Screen 5: HuddleList ──
function toggleItem(el) {
  el.classList.toggle('selected');
}

// ── Screen 6: Categories ──
let selectedCategoryIds = [];
let categoryQueue = [];

function initCategories() {
  const grid = document.getElementById('cat-grid');
  if (!grid || grid.children.length > 0) return;
  CATEGORIES.forEach(cat => {
    const card = document.createElement('div');
    card.className = 'cat-card';
    card.id = 'cat-' + cat.id;
    card.innerHTML = `<div class="cat-icon">${cat.icon}</div><div class="cat-name">${cat.name}</div>`;
    card.onclick = () => {
      card.classList.toggle('selected');
    };
    grid.appendChild(card);
  });

  // Update button to start sequential flow
  const btn = document.querySelector('#screen-categories .btn-primary');
  if (btn) btn.onclick = startCategoryFlow;
}

function startCategoryFlow() {
  selectedCategoryIds = Array.from(document.querySelectorAll('#cat-grid .cat-card.selected'))
    .map(c => c.id.replace('cat-', ''));
  if (selectedCategoryIds.length === 0) {
    goTo('screen-platforms');
    return;
  }
  categoryQueue = [...selectedCategoryIds];
  openNextCategory();
}

function openNextCategory() {
  if (categoryQueue.length === 0) {
    goTo('screen-platforms');
    return;
  }
  const id = categoryQueue.shift();
  openCategory(id);
}

function openCategory(id) {
  const cat = CATEGORIES.find(c => c.id === id);
  if (!cat) return;
  state.currentCategory = id;

  const remaining = categoryQueue.length;
  const total = selectedCategoryIds.length;
  const current = total - remaining;

  // Header progress
  document.getElementById('cat-detail-icon').textContent = cat.icon;
  document.getElementById('cat-detail-title').textContent = cat.name;
  document.getElementById('cat-detail-sub').textContent = cat.question;
  document.getElementById('platform-label').textContent = cat.platformLabel;

  // Step indicator
  const stepEl = document.getElementById('cat-step-lbl');
  if (stepEl) stepEl.textContent = `Category ${current} of ${total}`;

  // Tags
  const tagsEl = document.getElementById('cat-tags');
  tagsEl.innerHTML = '';
  cat.tags.forEach(tag => {
    const span = document.createElement('span');
    span.className = 'tag';
    span.textContent = tag;
    span.onclick = () => span.classList.toggle('selected');
    tagsEl.appendChild(span);
  });

  // Platforms — show OAuth mock dialog on tap
  const platEl = document.getElementById('platform-list');
  platEl.innerHTML = '';
  cat.platforms.forEach(p => {
    const row = document.createElement('div');
    row.className = 'plat-mini-row';
    row.innerHTML = `
      <span class="pmr-logo">${p.logo}</span>
      <span class="pmr-name">${p.name}</span>
      <span class="pmr-status" id="pmr-status-${p.name.replace(/\s/g,'')}">Connect</span>
    `;
    row.onclick = () => {
      if (row.classList.contains('connected')) {
        row.classList.remove('connected');
        const s = row.querySelector('.pmr-status');
        s.textContent = 'Connect';
        s.classList.remove('done');
        state.connectedPlatforms.delete(p.name);
        return;
      }
      showOAuthModal(p, row);
    };
    platEl.appendChild(row);
  });

  // Update save button label
  const saveBtn = document.querySelector('#screen-cat-detail .btn-primary');
  if (saveBtn) {
    saveBtn.textContent = categoryQueue.length > 0 ? `Next: ${CATEGORIES.find(c=>c.id===categoryQueue[0])?.icon} ${CATEGORIES.find(c=>c.id===categoryQueue[0])?.name} →` : 'Done → Connect apps →';
  }

  goTo('screen-cat-detail');
}

function saveCategoryAndReturn() {
  openNextCategory();
}

// ── OAuth Mock Modal ──
function showOAuthModal(p, row) {
  const modal = document.getElementById('oauth-modal');
  const logo = document.getElementById('oauth-logo');
  const name = document.getElementById('oauth-name');
  const perms = document.getElementById('oauth-perms');

  const permMap = {
    'Spotify': ['View your top artists and genres', 'View your recently played tracks', 'View your playlists'],
    'Apple Music': ['View your music library', 'View your listening history'],
    'YouTube Music': ['View your watch history', 'View your liked videos'],
    'Goodreads': ['View your books read and reviews', 'View your shelves and ratings'],
    'Audible': ['View your audiobook library', 'View your listening progress'],
    'StoryGraph': ['View your reading stats', 'View your book ratings'],
    'Letterboxd': ['View your films watched', 'View your ratings and reviews'],
    'Strava': ['View your activities and routes', 'View your clubs and connections'],
    'Instagram': ['View your followed accounts', 'View your saved posts'],
    'LinkedIn': ['View your profile and headline', 'View your connections count'],
    'TikTok': ['View your followed creators', 'View your liked content interests'],
    'X / Twitter': ['View your followed accounts', 'View your interests'],
    'Facebook': ['View your public profile', 'View your groups and interests'],
    'Luma': ['View your attended events', 'View your upcoming RSVPs'],
    'Eventbrite': ['View your ticket history', 'View your event preferences'],
    'Phone Contacts': ['Find friends already on HuddleUp', 'Never shares your contacts externally'],
  };

  const defaultPerms = ['View your profile information', 'View your activity history'];
  const appPerms = permMap[p.name] || defaultPerms;

  logo.textContent = p.logo;
  name.textContent = p.name;
  perms.innerHTML = appPerms.map(perm => `<div class="oauth-perm-item">✓ ${perm}</div>`).join('');

  modal.style.display = 'flex';

  document.getElementById('oauth-allow-btn').onclick = () => {
    modal.style.display = 'none';
    row.classList.add('connected');
    const status = row.querySelector('.pmr-status');
    if (status) { status.textContent = '✓ Connected'; status.classList.add('done'); }
    state.connectedPlatforms.add(p.name);
  };

  document.getElementById('oauth-deny-btn').onclick = () => {
    modal.style.display = 'none';
  };
}

// ── Screen 7: Platforms ──
function initPlatforms() {
  const list = document.getElementById('platform-connect-list');
  if (!list || list.children.length > 0) return;
  ALL_PLATFORMS.forEach(p => {
    const row = document.createElement('div');
    row.className = 'plat-row';
    row.innerHTML = `
      <div class="plat-logo ${p.cls}">${p.logo}</div>
      <div class="plat-info">
        <div class="plat-name">${p.name}</div>
        <div class="plat-desc">${p.desc}</div>
      </div>
      <button class="plat-toggle off">Connect</button>
    `;
    const btn = row.querySelector('.plat-toggle');
    btn.onclick = (e) => {
      e.stopPropagation();
      if (btn.classList.contains('off')) {
        btn.classList.remove('off');
        btn.classList.add('on');
        btn.textContent = '✓ Connected';
        row.classList.add('connected');
        state.connectedPlatforms.add(p.name);
      } else {
        btn.classList.remove('on');
        btn.classList.add('off');
        btn.textContent = 'Connect';
        row.classList.remove('connected');
        state.connectedPlatforms.delete(p.name);
      }
    };
    list.appendChild(row);
  });
}

// ── Screen 9: Events ──
let currentEvent = null;

function initEvents() {
  renderEvents('all');
  // Update greeting
  const greetEl = document.getElementById('tab-greeting');
  if (greetEl) greetEl.textContent = `Hello, ${state.name} 👋`;
}

function renderEvents(filter) {
  const list = document.getElementById('event-list');
  list.innerHTML = '';
  const filtered = filter === 'all' ? EVENTS : EVENTS.filter(e => e.cat === filter);
  if (filtered.length === 0) {
    list.innerHTML = '<p style="text-align:center;color:var(--text2);padding:32px 16px;font-size:14px;">No events in this category yet.<br>Try <strong>Surprise Me 🎲</strong></p>';
    return;
  }
  filtered.forEach(ev => {
    const card = document.createElement('div');
    card.className = 'event-card';
    const connHtml = ev.conns.length > 0 ? `
      <div class="event-conns">
        <div class="conn-avatars">${ev.conns.map(c => `<span>${c}</span>`).join('')}</div>
        ${ev.connText}
      </div>` : '<span></span>';
    card.innerHTML = `
      <div class="event-img event-img-photo" style="background-image:url('${ev.img}');background-color:${ev.color}">
        <div class="event-img-overlay"></div>
        <span class="event-cat-badge">${ev.cat.charAt(0).toUpperCase() + ev.cat.slice(1)}</span>
        <span class="event-pts-badge">${ev.pts}</span>
      </div>
      <div class="event-body">
        <div class="event-title">${ev.title}</div>
        <div class="event-meta">📅 ${ev.meta}${ev.free ? ' · <span style="color:var(--green);font-weight:700">Free</span>' : ''}</div>
        <div class="event-footer">
          ${connHtml}
          ${ev.free ? '<span class="event-cal">✅ You\'re free</span>' : ''}
        </div>
        <div class="gemini-review">${ev.review}</div>
      </div>
    `;
    card.onclick = () => openEventDetail(ev);
    list.appendChild(card);
  });
}

function openEventDetail(ev) {
  currentEvent = ev;
  document.getElementById('ed-hero').style.background = ev.color;
  document.getElementById('ed-hero').textContent = ev.emoji;
  document.getElementById('ed-title').textContent = ev.title;
  document.getElementById('ed-meta').textContent = '📅 ' + ev.meta;
  document.getElementById('ed-review').textContent = ev.review;

  const badges = document.getElementById('ed-badges');
  badges.innerHTML = `
    <span class="ed-badge ed-badge-cat">${ev.cat.charAt(0).toUpperCase() + ev.cat.slice(1)}</span>
    <span class="ed-badge ed-badge-pts">${ev.pts}</span>
    ${ev.free ? '<span class="ed-badge ed-badge-free">Free</span>' : ''}
  `;

  const conns = document.getElementById('ed-conns');
  if (ev.conns.length > 0) {
    const firstName = ev.connText.split(' ')[0];
    conns.innerHTML = `
      <div class="ed-invite-banner">
        <div class="ed-invite-avatar">${ev.conns[0]}</div>
        <div class="ed-invite-text">
          <strong>${firstName}</strong> is free and wants to attend — she's sent you an invite! 🎉 Do you want to accept?
        </div>
      </div>
    `;
  } else {
    conns.innerHTML = '';
  }

  // Reset confirmed state
  document.getElementById('ed-confirmed').style.display = 'none';
  document.getElementById('ed-rsvp-btn').style.display = '';
  document.getElementById('ed-invite-btn').style.display = ev.conns.length > 0 ? '' : 'none';

  goTo('screen-event-detail');
}

function rsvpEvent() {
  if (!currentEvent) return;
  const pts = parseInt(currentEvent.pts.replace(/\D/g,'')) || 50;
  state.points += pts;
  updatePoints();
  document.getElementById('ed-rsvp-btn').style.display = 'none';
  document.getElementById('ed-invite-btn').style.display = 'none';
  document.getElementById('ed-conf-pts').textContent = `+${pts} HuddlePoints earned 🎯`;
  document.getElementById('ed-confirmed').style.display = 'flex';
}

function acceptInvite() {
  rsvpEvent();
}

function filterEvents(btn, filter) {
  document.querySelectorAll('.fchip').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  renderEvents(filter);
}

// ── Surprise Me ──
function triggerSurprise() {
  const idx = Math.floor(Math.random() * SURPRISE_EVENTS.length);
  const ev = SURPRISE_EVENTS[idx];

  const card = document.getElementById('surprise-card');
  card.innerHTML = `
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:8px">
      <span style="font-size:40px">${ev.emoji}</span>
      <div>
        <div style="font-size:16px;font-weight:700;color:var(--text)">${ev.title}</div>
        <div style="font-size:12px;color:var(--text2);margin-top:3px">📅 ${ev.meta}</div>
      </div>
    </div>
  `;

  document.getElementById('surprise-reason').textContent = ev.reason;
  goTo('screen-surprise');
}

// ── Screen 10: Event Room ──
function initEventRoom() {
  const list = document.getElementById('attendee-list');
  list.innerHTML = '';
  ATTENDEES.forEach(att => {
    const card = document.createElement('div');
    card.className = 'attendee-card' + (state.metAttendees.has(att.id) ? ' met' : '');
    card.id = 'att-' + att.id;
    const isMet = state.metAttendees.has(att.id);
    card.innerHTML = `
      <div class="att-avatar">${att.initials}</div>
      <div class="att-info">
        <div class="att-name">${att.name}</div>
        <div class="att-type">${att.type}</div>
        <div class="att-tags">${att.tags.map(t => `<span class="att-tag">${t}</span>`).join('')}</div>
        ${att.huddleMatch ? `<div class="huddle-match-badge">${att.huddleMatch}</div>` : ''}
      </div>
      <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px">
        <span class="att-match">${att.match}</span>
        <button class="met-btn ${isMet ? 'done' : ''}" onclick="markMet(${att.id}, this)">${isMet ? '✅ Met' : 'Met them ✅'}</button>
      </div>
    `;
    list.appendChild(card);
  });
  document.getElementById('attendee-count').textContent = ATTENDEES.length + Math.floor(Math.random() * 15 + 10);
}

function markMet(id, btn) {
  state.metAttendees.add(id);
  btn.textContent = '✅ Met';
  btn.classList.add('done');
  btn.closest('.attendee-card').classList.add('met');

  // Award points
  state.points += 50;
  updatePoints();

  const att = ATTENDEES.find(a => a.id === id);
  if (att) {
    setTimeout(() => {
      alert(`✅ Logged meeting ${att.name}!\n\n+50 HuddlePoints\n\nYou'll get a personalised follow-up suggestion in your HuddleDebrief tonight 🧠`);
    }, 100);
  }
}

// ── Invite People (Debrief screen) ──
let selectedInvitee = null;

function initInviteSection() {
  const list = document.getElementById('invite-people-list');
  if (!list) return;
  list.innerHTML = '';
  selectedInvitee = null;
  document.getElementById('invite-event-picker').style.display = 'none';
  document.getElementById('invite-sent-msg').style.display = 'none';

  CONNECTIONS.forEach(conn => {
    const chip = document.createElement('div');
    chip.className = 'invite-person-chip';
    chip.innerHTML = `<span class="invite-avatar">${conn.emoji}</span><span class="invite-name">${conn.name.split(' ')[0]}</span>`;
    chip.onclick = () => {
      document.querySelectorAll('.invite-person-chip').forEach(c => c.classList.remove('selected'));
      chip.classList.add('selected');
      selectedInvitee = conn;
      showEventPicker();
    };
    list.appendChild(chip);
  });
}

function showEventPicker() {
  const picker = document.getElementById('invite-event-picker');
  const optionsEl = document.getElementById('invite-event-options');
  picker.style.display = 'block';
  document.getElementById('invite-sent-msg').style.display = 'none';
  optionsEl.innerHTML = '';
  EVENTS.slice(0, 4).forEach(ev => {
    const btn = document.createElement('button');
    btn.className = 'invite-event-btn';
    btn.innerHTML = `${ev.emoji} ${ev.title}`;
    btn.onclick = () => {
      document.getElementById('invite-event-picker').style.display = 'none';
      const sentMsg = document.getElementById('invite-sent-msg');
      sentMsg.textContent = `🎉 Invite sent to ${selectedInvitee.name.split(' ')[0]} for "${ev.title}"!`;
      sentMsg.style.display = 'block';
      document.querySelectorAll('.invite-person-chip').forEach(c => c.classList.remove('selected'));
      state.points += 25;
      updatePoints();
    };
    optionsEl.appendChild(btn);
  });
}

// ── Init Debrief (auto-loads demo cards) ──
function initDebrief() {
  if (state.debriefGenerated) return;
  renderDebriefCards(DEMO_DEBRIEF);
  state.debriefGenerated = true;
  // Hide the API key CTA since we auto-loaded
  const cta = document.getElementById('debrief-cta');
  if (cta) cta.style.display = 'none';
}

// ── Accept/Decline incoming invite (People screen) ──
function acceptPeopleInvite() {
  const card = document.getElementById('incoming-invite-card');
  if (card) card.innerHTML = '<p style="color:var(--green);font-weight:700;padding:8px 0">✅ You accepted! See you at the event 🎉</p>';
  state.points += 50;
  updatePoints();
}

function declinePeopleInvite() {
  const card = document.getElementById('incoming-invite-card');
  if (card) card.style.display = 'none';
}

// ── Screen 11: Debrief ──
async function generateDebrief() {
  const apiKey = document.getElementById('gemini-api-key').value.trim();
  const loading = document.getElementById('debrief-loading');
  const cards = document.getElementById('debrief-cards');
  const cta = document.getElementById('debrief-cta');

  cta.style.display = 'none';
  loading.style.display = 'block';
  cards.innerHTML = '';

  if (apiKey) {
    // Real Gemini API call
    try {
      const metNames = Array.from(state.metAttendees).map(id => {
        const att = ATTENDEES.find(a => a.id === id);
        return att ? `${att.name} (${att.tags.join(', ')})` : '';
      }).filter(Boolean).join(', ') || 'Fatima Malik (AI, Product), Marcus Thompson (Engineering, AI), Priya Sharma (UX Design, Art)';

      const prompt = `You are HuddleUp's AI. The user ${state.name} attended HuddleHive WIT Hackathon #5 today in London.
They met: ${metNames}.
The user's connector type is: ${state.connectorType ? state.connectorType.name : 'The Builder'}.
Their HuddleList goals include: mentorship, collaborators, friends.

Generate a HuddleDebrief. For each person they met, provide:
1. A specific, personal reason why they should follow up (reference shared interests)
2. A warm, friendly follow-up message (non-cringe, specific, short)

Format as JSON array:
[{
  "name": "...",
  "priority": "🌟 Top priority",
  "reason": "...(mention specific shared interests)...",
  "message": "...(warm, specific, short message)..."
}]

Return ONLY valid JSON, no markdown.`;

      const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.8, maxOutputTokens: 1000 }
        })
      });

      if (!resp.ok) throw new Error('API error ' + resp.status);
      const data = await resp.json();
      let text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';

      // Strip markdown code fences if present
      text = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();

      const parsed = JSON.parse(text);
      loading.style.display = 'none';
      renderDebriefCards(parsed);
      state.debriefGenerated = true;
      state.points += 50;
      updatePoints();
      return;
    } catch (err) {
      console.warn('Gemini API error, falling back to demo:', err);
    }
  }

  // Demo fallback
  await new Promise(r => setTimeout(r, 2200));
  loading.style.display = 'none';
  renderDebriefCards(DEMO_DEBRIEF);
  state.debriefGenerated = true;
  state.points += 50;
  updatePoints();
}

function renderDebriefCards(items) {
  const cards = document.getElementById('debrief-cards');
  cards.innerHTML = '';

  if (items.length === 0) {
    cards.innerHTML = '<p style="text-align:center;color:var(--text2);padding:20px">Go to the Live Room and tap "Met them" on people you spoke to!</p>';
    return;
  }

  items.forEach((item, i) => {
    const card = document.createElement('div');
    card.className = 'debrief-conn-card';
    card.style.animationDelay = (i * 0.15) + 's';
    const emoji = item.emoji || ['👩🏾', '👨🏿', '👩🏽'][i] || '👤';
    card.innerHTML = `
      <div class="dcc-header">
        <div class="dcc-avatar">${emoji}</div>
        <div class="dcc-info">
          <div class="dcc-name">${item.name}</div>
          <div class="dcc-role">${item.role || ''}</div>
        </div>
        <span class="dcc-priority high">${item.priority || '⭐ Match'}</span>
      </div>
      <div class="dcc-reason">${item.reason}</div>
      <div class="dcc-message">
        <div class="dcc-msg-label">Gemini-drafted message</div>
        <div class="dcc-msg-text">"${item.message}"</div>
        <div class="dcc-actions" id="actions-${i}">
          <button class="dcc-send" onclick="sendMessage(${i}, '${escStr(item.name)}')">Send ✓</button>
          <button class="dcc-edit" onclick="editMessage(${i})">Edit first</button>
        </div>
      </div>
    `;
    cards.appendChild(card);
  });
}

function escStr(s) {
  return s.replace(/'/g, "\\'").replace(/"/g, '\\"');
}

function sendMessage(idx, name) {
  const actions = document.getElementById('actions-' + idx);
  actions.innerHTML = `<div class="dcc-sent">✅ Sent to ${name}! +100 HuddlePoints</div>`;
  state.points += 100;
  updatePoints();
}

function editMessage(idx) {
  const card = document.querySelector(`#debrief-cards .debrief-conn-card:nth-child(${idx + 1})`);
  if (!card) return;
  const msgEl = card.querySelector('.dcc-msg-text');
  const actionsEl = card.querySelector(`#actions-${idx}`);
  if (!msgEl || actionsEl.querySelector('textarea')) return;

  const current = msgEl.textContent.replace(/^"|"$/g, '').trim();
  msgEl.style.display = 'none';

  const textarea = document.createElement('textarea');
  textarea.className = 'dcc-edit-textarea';
  textarea.value = current;
  msgEl.parentNode.insertBefore(textarea, msgEl);
  textarea.focus();

  actionsEl.innerHTML = `
    <button class="dcc-send" onclick="saveEditedMessage(${idx})">Save ✓</button>
    <button class="dcc-edit" onclick="cancelEdit(${idx})">Cancel</button>
  `;
}

function saveEditedMessage(idx) {
  const card = document.querySelector(`#debrief-cards .debrief-conn-card:nth-child(${idx + 1})`);
  if (!card) return;
  const textarea = card.querySelector('.dcc-edit-textarea');
  const msgEl = card.querySelector('.dcc-msg-text');
  if (textarea && msgEl) {
    msgEl.textContent = '"' + textarea.value.trim() + '"';
    msgEl.style.display = '';
    textarea.remove();
  }
  const actionsEl = card.querySelector(`#actions-${idx}`);
  const itemName = card.querySelector('.dcc-name')?.textContent || '';
  actionsEl.innerHTML = `
    <button class="dcc-send" onclick="sendMessage(${idx}, '${itemName.replace(/'/g,"\\'")}')">Send ✓</button>
    <button class="dcc-edit" onclick="editMessage(${idx})">Edit first</button>
  `;
}

function cancelEdit(idx) {
  const card = document.querySelector(`#debrief-cards .debrief-conn-card:nth-child(${idx + 1})`);
  if (!card) return;
  const textarea = card.querySelector('.dcc-edit-textarea');
  const msgEl = card.querySelector('.dcc-msg-text');
  if (textarea) textarea.remove();
  if (msgEl) msgEl.style.display = '';
  const itemName = card.querySelector('.dcc-name')?.textContent || '';
  const actionsEl = card.querySelector(`#actions-${idx}`);
  actionsEl.innerHTML = `
    <button class="dcc-send" onclick="sendMessage(${idx}, '${itemName.replace(/'/g,"\\'")}')">Send ✓</button>
    <button class="dcc-edit" onclick="editMessage(${idx})">Edit first</button>
  `;
}

// ── Friends already on HuddleUp ──
const FRIEND_SUGGESTIONS = [
  { emoji: '👩🏽', name: 'Amara Diallo', mutual: '3 mutual connections', tags: ['AI', 'Design'] },
  { emoji: '👨🏾', name: 'Kwame Osei', mutual: '2 mutual connections', tags: ['Music', 'Tech'] },
  { emoji: '👩🏻', name: 'Sophie Wright', mutual: 'From your contacts', tags: ['Wellness', 'Books'] },
  { emoji: '🧑🏽', name: 'Ravi Patel', mutual: '5 mutual connections', tags: ['Startups', 'Food'] },
];

function initFriendSuggestions() {
  const list = document.getElementById('friends-suggestion-list');
  if (!list) return;
  list.innerHTML = '';
  FRIEND_SUGGESTIONS.forEach(f => {
    const card = document.createElement('div');
    card.className = 'friend-suggest-card';
    card.innerHTML = `
      <div class="friend-suggest-avatar">${f.emoji}</div>
      <div class="friend-suggest-info">
        <div class="friend-suggest-name">${f.name}</div>
        <div class="friend-suggest-mutual">${f.mutual}</div>
        <div class="friend-suggest-tags">${f.tags.map(t => `<span class="conn-tag">${t}</span>`).join('')}</div>
      </div>
      <button class="friend-add-btn" onclick="addFriend(this, '${f.name}')">+ Add</button>
    `;
    list.appendChild(card);
  });
}

function addFriend(btn, name) {
  btn.textContent = '✓ Added';
  btn.style.background = 'var(--green)';
  btn.style.color = '#0D0D14';
  btn.disabled = true;
  state.points += 10;
  updatePoints();
}

// ── Screen 12: Connections ──
function initConnections() {
  initFriendSuggestions();
  const list = document.getElementById('connections-list');
  list.innerHTML = '';
  CONNECTIONS.forEach(conn => {
    const card = document.createElement('div');
    card.className = 'conn-card';
    card.innerHTML = `
      <div class="conn-avatar">${conn.emoji}</div>
      <div class="conn-info">
        <div class="conn-name">${conn.name}</div>
        <div class="conn-role">${conn.role}</div>
        <div class="conn-tags">${conn.tags.map(t => `<span class="conn-tag">${t}</span>`).join('')}</div>
      </div>
      <div class="conn-meta">
        <div class="conn-strength">${conn.strength}</div>
        <div class="conn-met">${conn.met}</div>
        <div class="conn-event-tag">${conn.event}</div>
      </div>
    `;
    card.onclick = () => {
      alert(`👤 ${conn.name}\n${conn.role}\n\nMet at: ${conn.event}\nConnection strength: ${conn.strength}\n\nShared interests: ${conn.tags.join(', ')}`);
    };
    list.appendChild(card);
  });
}

// ── Log Out ──
function logOut() {
  state.name = 'Zara';
  state.city = 'London';
  state.quizAnswers = [];
  state.connectorType = null;
  state.currentQuestion = 0;
  state.currentCategory = null;
  state.connectedPlatforms = new Set();
  state.points = 150;
  state.metAttendees = new Set();
  state.debriefGenerated = false;
  // Reset category grid so it re-initialises
  const grid = document.getElementById('cat-grid');
  if (grid) grid.innerHTML = '';
  const platList = document.getElementById('platform-connect-list');
  if (platList) platList.innerHTML = '';
  goTo('screen-welcome');
}

// ── Calendar Sync (onboarding) ──
function selectCalSync(provider, el) {
  document.querySelectorAll('.cal-sync-option').forEach(o => o.classList.remove('selected'));
  el.classList.add('selected');
  document.getElementById('sync-check-' + provider).textContent = '✓';
}

// ── Calendar Sync (calendar screen banner) ──
function syncCalendar(provider, btn) {
  btn.textContent = '✓ Synced';
  btn.style.background = 'var(--green)';
  btn.style.color = '#0D0D14';
  btn.style.border = 'none';
  btn.disabled = true;
  const banner = document.getElementById('cal-sync-banner');
  if (banner) {
    setTimeout(() => {
      banner.innerHTML = `<div style="padding:10px 16px;font-size:13px;font-weight:600;color:var(--green)">✅ ${provider} Calendar synced — availability updated</div>`;
    }, 800);
  }
}

// ── Share Link ──
function copyShareLink() {
  const name = state.name.toLowerCase().replace(/\s/g, '-');
  const url = `huddleup.app/join/${name}`;
  navigator.clipboard.writeText(url).catch(() => {});
  document.getElementById('share-link-copied').style.display = 'block';
  setTimeout(() => {
    const el = document.getElementById('share-link-copied');
    if (el) el.style.display = 'none';
  }, 2500);
}

// ── Points ──
function updatePoints() {
  const els = document.querySelectorAll('#pts-badge, #display-points');
  els.forEach(el => { if (el) el.textContent = state.points; });
}

// ── Search Events ──
function searchEvents(query) {
  const list = document.getElementById('event-list');
  list.innerHTML = '';
  const q = query.trim().toLowerCase();
  if (!q) { renderEvents('all'); return; }
  const filtered = EVENTS.filter(e =>
    e.title.toLowerCase().includes(q) ||
    e.cat.toLowerCase().includes(q) ||
    e.meta.toLowerCase().includes(q) ||
    e.review.toLowerCase().includes(q)
  );
  if (filtered.length === 0) {
    list.innerHTML = `<p style="text-align:center;color:var(--text2);padding:32px 16px;font-size:14px;">No events found for "<strong>${query}</strong>"</p>`;
    return;
  }
  filtered.forEach(ev => {
    const card = document.createElement('div');
    card.className = 'event-card';
    const connHtml = ev.conns.length > 0 ? `<div class="event-conns"><div class="conn-avatars">${ev.conns.map(c=>`<span>${c}</span>`).join('')}</div>${ev.connText}</div>` : '<span></span>';
    card.innerHTML = `
      <div class="event-img" style="background:${ev.color}">
        <span>${ev.emoji}</span>
        <span class="event-cat-badge">${ev.cat.charAt(0).toUpperCase()+ev.cat.slice(1)}</span>
        <span class="event-pts-badge">${ev.pts}</span>
      </div>
      <div class="event-body">
        <div class="event-title">${ev.title}</div>
        <div class="event-meta">📅 ${ev.meta}</div>
        <div class="event-footer">${connHtml}</div>
        <div class="gemini-review">${ev.review}</div>
      </div>`;
    card.onclick = () => openEventDetail(ev);
    list.appendChild(card);
  });
}

// ── Calendar ──
const CAL_EVENTS = [
  { day: 0, title: "HuddleHive WIT Hackathon #5", time: "10:00am–6pm", emoji: "🎪", color: "#7C3AED", free: false },
  { day: 1, title: "AI Founders Meetup", time: "6:30pm", emoji: "💻", color: "#9D6FE8", free: true },
  { day: 2, title: "Roti King Pop-Up Supper", time: "7:00pm", emoji: "🍽️", color: "#F59E0B", free: false },
  { day: 3, title: "Tate Modern Late", time: "6:00pm", emoji: "🎨", color: "#22C987", free: true },
  { day: 4, title: "Sound Bath", time: "3:00pm", emoji: "🧘", color: "#EC4899", free: false },
  { day: 5, title: "Hackney Marshes Parkrun", time: "9:00am", emoji: "🏃", color: "#3B82F6", free: true },
  { day: 6, title: "Photography Walk", time: "5:00pm", emoji: "📸", color: "#8B5CF6", free: true },
];

const AVAILABILITY = [
  { day: 0, slots: ["Morning", "Afternoon"] },
  { day: 1, slots: ["Morning", "Evening"] },
  { day: 2, slots: ["Afternoon"] },
  { day: 3, slots: ["All day"] },
  { day: 4, slots: ["Evening"] },
  { day: 5, slots: ["Morning", "Afternoon", "Evening"] },
  { day: 6, slots: ["Morning", "Afternoon"] },
];

function initCalendar() {
  const today = new Date();
  const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const strip = document.getElementById('cal-week-strip');
  const body = document.getElementById('cal-body');
  if (!strip || !body) return;

  strip.innerHTML = '';
  body.innerHTML = '';

  for (let i = 0; i < 7; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    const dayName = days[d.getDay()];
    const dayNum = d.getDate();
    const isToday = i === 0;
    const hasEvent = CAL_EVENTS.some(e => e.day === i);

    const chip = document.createElement('div');
    chip.className = 'cal-day-chip' + (isToday ? ' cal-today' : '');
    chip.innerHTML = `<div class="cal-day-name">${dayName}</div><div class="cal-day-num">${dayNum}</div>${hasEvent ? '<div class="cal-dot"></div>' : '<div class="cal-dot-empty"></div>'}`;
    chip.onclick = () => {
      document.querySelectorAll('.cal-day-chip').forEach(c => c.classList.remove('cal-selected'));
      chip.classList.add('cal-selected');
      renderCalDay(i, d);
    };
    strip.appendChild(chip);

    if (isToday) {
      chip.classList.add('cal-selected');
      renderCalDay(0, today);
    }
  }
}

function renderCalDay(dayIdx, date) {
  const body = document.getElementById('cal-body');
  body.innerHTML = '';
  const days = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const avail = AVAILABILITY.find(a => a.day === dayIdx);
  const events = CAL_EVENTS.filter(e => e.day === dayIdx);

  // Availability section
  const availDiv = document.createElement('div');
  availDiv.className = 'cal-avail-section';
  availDiv.innerHTML = `<div class="cal-section-title">🟢 You're free</div>`;
  if (avail && avail.slots.length > 0) {
    availDiv.innerHTML += avail.slots.map(s => `<span class="cal-avail-chip">${s}</span>`).join('');
  } else {
    availDiv.innerHTML += `<span class="cal-avail-chip cal-busy">Busy all day</span>`;
  }
  body.appendChild(availDiv);

  // Events section
  const evDiv = document.createElement('div');
  evDiv.className = 'cal-events-section';
  evDiv.innerHTML = `<div class="cal-section-title">📅 Events this day</div>`;
  if (events.length === 0) {
    evDiv.innerHTML += `<p class="cal-empty">No events — <span style="color:var(--primary);cursor:pointer" onclick="goTo('screen-events')">browse Discover →</span></p>`;
  } else {
    events.forEach(ev => {
      const card = document.createElement('div');
      card.className = 'cal-event-card';
      card.innerHTML = `
        <div class="cal-event-emoji" style="background:${ev.color}">${ev.emoji}</div>
        <div class="cal-event-info">
          <div class="cal-event-title">${ev.title}</div>
          <div class="cal-event-time">🕐 ${ev.time} ${ev.free ? '· <span style="color:var(--green)">Free</span>' : ''}</div>
        </div>
        <button class="cal-rsvp-btn" onclick="alert('✅ RSVP confirmed for ${ev.title}!')">RSVP</button>`;
      evDiv.appendChild(card);
    });
  }
  body.appendChild(evDiv);
}

// ── Init all screens lazily ──
function onScreenChange(screenId) {
  if (screenId === 'screen-categories') initCategories();
  if (screenId === 'screen-platforms') initPlatforms();
  if (screenId === 'screen-events') initEvents();
  if (screenId === 'screen-calendar') initCalendar();
  if (screenId === 'screen-event-room') initEventRoom();
  if (screenId === 'screen-connections') initConnections();
  if (screenId === 'screen-debrief') initDebrief();
  if (screenId === 'screen-connections') initInviteSection();
}

// Patch goTo to also call onScreenChange
const _goTo = goTo;
window.goTo = function(screenId) {
  _goTo(screenId);
  onScreenChange(screenId);
};

// ── Boot ──
document.addEventListener('DOMContentLoaded', () => {
  initCategories();
  initEvents();
  initConnections();
  updatePoints();
});
