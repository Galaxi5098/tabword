// popup.js - TabWord game logic

const MAX_GUESSES = 6;
const WORD_LENGTH = 5;

// Same valid words set for guess validation
const VALID_GUESSES = new Set([
  "about","above","abuse","actor","acute","admit","adopt","adult","after","again",
  "agent","agree","ahead","alarm","album","alert","alike","align","alive","allay",
  "alley","allot","allow","alloy","alone","along","aloud","altar","alter","angel",
  "anger","angle","angry","anime","annex","antic","anvil","apart","apple","apply",
  "aptly","arena","argue","arise","armor","aroma","arose","array","arrow","arson",
  "artsy","aside","asked","asset","atlas","attic","audio","audit","augur","avail",
  "avoid","awake","award","aware","awful","azure","bacon","badge","badly","baker",
  "basic","basil","basis","batch","bathe","bayou","beach","beard","beast","began",
  "begin","being","belle","below","bench","bible","biome","birth","bison","black",
  "blade","blame","bland","blank","blare","blast","blaze","bleak","bleed","blend",
  "bless","blind","bliss","block","blood","blown","board","boost","booth","bound",
  "boxer","brace","brain","brand","brave","bread","break","breed","brick","bride",
  "brief","bring","brink","broad","broke","brook","broth","brown","brush","build",
  "built","bulky","bully","bunny","burnt","burst","buyer","byway","cabal","cabin",
  "cache","camel","candy","cargo","carry","carve","cause","cedar","chain","chair",
  "chalk","chaos","charm","chase","cheap","check","cheek","chess","chest","chief",
  "child","china","choir","chord","civic","civil","claim","clamp","clash","clasp",
  "class","clean","clear","clerk","click","cliff","climb","cling","clink","clock",
  "clone","close","cloud","clout","coast","cobra","comet","comic","coral","could",
  "count","court","cover","crack","craft","crane","crash","crazy","cream","creek",
  "crisp","cross","crowd","crown","cruel","crush","crypt","cubic","curve","cycle",
  "dairy","dance","datum","dealt","death","debut","decoy","delta","depot","depth",
  "derby","digit","dirty","disco","dodge","doing","doubt","dough","dowry","draft",
  "drain","drama","drank","drawn","dream","dress","drift","drill","drink","drive",
  "drove","drown","drugs","druid","dryer","dunce","early","earth","eight","elite",
  "ember","emote","empty","enact","enjoy","enter","entry","epoch","equal","essay",
  "event","every","exact","exile","exist","extra","fable","facet","faith","false",
  "fancy","fatal","fault","feast","ferry","fetch","fever","fiber","field","fiend",
  "fifth","fifty","fight","final","first","fixed","flame","flank","flare","flash",
  "flask","flair","fleet","flesh","flint","float","flood","floor","flour","fluid",
  "fluke","flute","focal","focus","force","forge","forth","forum","found","foxes",
  "frame","frank","fraud","fresh","front","frost","froze","fruit","fully","funky",
  "funny","gamer","gauge","genre","ghost","girth","given","gizmo","gland","glare",
  "glass","gleam","glean","globe","gloom","glory","gloss","glove","glyph","grace",
  "grade","grasp","grass","grate","grave","graze","great","greed","green","greet",
  "grief","grill","grind","groan","groom","grope","gross","group","grove","growl",
  "gruel","guard","guide","guild","guile","guise","gusto","haiku","halve","happy",
  "harsh","haste","haven","havoc","heart","heavy","hedge","hence","herbs","hinge",
  "hoist","holly","honor","horse","hotel","hound","house","hover","human","humid",
  "humor","hurry","hyena","hyper","icily","idiom","idiot","image","inane","index",
  "indie","inept","infer","ingot","inner","input","inter","intro","ionic","irony",
  "ivory","jaunt","jazzy","jewel","joust","judge","juice","juicy","jumpy","junto",
  "karma","kebab","knave","kneel","knife","knock","known","label","lance","large",
  "laser","latch","later","laugh","layer","leapt","learn","least","legal","lemon",
  "level","light","liken","linen","liner","local","lodge","logic","login","loose",
  "lotus","lover","lower","loyal","lucky","lunar","lunch","lusty","lying","magic",
  "maker","manor","maple","march","match","mayor","media","mercy","merge","merit",
  "metal","minor","minus","mirth","model","money","monks","month","moral","motif",
  "motor","motto","mount","mouse","mouth","moved","movie","muddy","music","musky",
  "naive","nasty","naval","nerve","never","night","noble","noise","north","notch",
  "novel","nurse","nymph","occur","ocean","octet","offer","often","olive","omega",
  "onset","opera","orbit","order","other","ought","outer","oxide","ozone","paint",
  "panel","panic","paper","party","pasta","paste","patch","pause","peace","pearl",
  "pedal","penny","perch","peril","perky","phase","phone","photo","piano","piece",
  "pilot","pitch","pixel","pizza","place","plain","plane","plank","plant","plaza",
  "plead","pluck","plumb","plume","plump","point","polar","polyp","poppy","posed",
  "power","prank","press","price","pride","prime","prism","prize","probe","prone",
  "prose","proud","prove","prowl","proxy","psalm","punch","pupil","purge","pushy",
  "queen","query","quest","queue","quick","quiet","quota","quote","radar","radix",
  "ranch","range","rapid","ratio","reach","realm","rebel","recap","refer","reign",
  "relax","relay","repay","reply","rerun","reuse","revel","rider","ridge","rifle",
  "right","rigid","risky","rival","river","robin","robot","rocky","rouge","rough",
  "round","route","rover","ruler","runny","rural","rusty","sadly","saint","salad",
  "sally","salsa","sauce","savor","scale","scalp","scamp","scene","scone","scope",
  "score","scorn","scout","scram","screw","scrub","seize","sense","serve","seven",
  "shade","shake","shall","shame","shape","share","shark","sharp","sheen","sheep",
  "sheer","sheet","shelf","shell","shift","shine","shirt","shock","shore","short",
  "shout","shove","sight","sigma","since","sixth","sixty","skill","skimp","skirt",
  "skull","slain","slant","slash","slate","slave","sleek","sleep","sleet","slick",
  "slide","slope","sloth","slump","small","smart","smash","smell","smile","smite",
  "smoke","snare","snark","sneak","sneer","snide","sniff","solar","solve","sorry",
  "south","space","spare","spark","speak","spear","speed","spend","spent","spice",
  "spill","spine","spite","split","spoke","spook","spool","spoon","sport","spout",
  "spray","squad","squat","squid","stack","staff","stain","stair","stake","stale",
  "stall","stamp","stand","stank","stark","start","stash","state","steal","steam",
  "steel","steep","steer","stern","stick","stiff","still","sting","stink","stock",
  "stoic","stomp","stone","stood","storm","story","stout","stove","strap","straw",
  "stray","strip","strut","stuck","study","stump","stunk","stunt","style","sugar",
  "suite","super","surge","swamp","swear","sweep","sweet","swept","swift","swipe",
  "swirl","swore","sworn","syrup","tabby","table","talon","tapir","taunt","tawny",
  "teach","tense","tenth","tepid","terms","thank","their","theme","there","these",
  "thick","thing","think","thorn","those","three","threw","throw","tiger","tight",
  "timer","tired","title","today","token","tonal","torch","total","touch","tough",
  "tower","toxic","trace","track","trade","trail","train","trait","tramp","trash",
  "trawl","tread","treat","trend","trial","tribe","trick","trout","trove","truce",
  "truck","truly","trump","trunk","truss","trust","truth","tulip","tuner","tunic",
  "tutor","twang","tweak","tweed","twice","twist","tying","umbra","uncle","under",
  "unify","union","unite","unity","until","upper","upset","urban","usage","usher",
  "usual","utter","vague","valid","valor","value","valve","vapor","vault","vaunt",
  "vicar","video","vigor","viral","virus","visor","visit","vista","vital","vivid",
  "vocal","voice","voter","vouch","vowel","wager","waltz","watch","water","weary",
  "weave","wedge","weigh","weird","whale","wheat","wheel","where","which","while",
  "whiff","whine","whole","whose","wider","wield","witch","woman","women","world",
  "worry","worse","worst","worth","would","wound","wrath","wring","wrote","yacht",
  "yearn","yield","young","youth","zebra","zingy","zippy","zones"
]);

let targetWord = '';
let hostname = '';
let currentGuess = '';
let guesses = [];
let gameOver = false;
let gameState = null;

// ─── Init ────────────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', async () => {
  await loadGameState();
});

async function loadGameState() {
  // Ask content script for the word from the active tab
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  if (!tab || !tab.id) {
    showError('Open a webpage first to play.');
    return;
  }

  // Try to inject content script if not already there
  try {
    const response = await chrome.tabs.sendMessage(tab.id, { action: 'getWord' });
    if (!response || !response.word) {
      showError("Couldn't find a valid word on this page. Try another tab.");
      return;
    }
    targetWord = response.word.toLowerCase();
    hostname = response.hostname || 'this tab';
  } catch (e) {
    showError("Can't read this page. Try a regular website.");
    return;
  }

  // Check for saved game state for this hostname+date
  const today = new Date().toISOString().slice(0, 10);
  const stateKey = `tabword_${hostname}_${today}`;
  const saved = await chrome.storage.local.get([stateKey, 'tabword_stats']);

  if (saved[stateKey]) {
    gameState = saved[stateKey];
    guesses = gameState.guesses;
    gameOver = gameState.gameOver;
    targetWord = gameState.targetWord; // Use saved word (consistent)
  } else {
    gameState = { guesses: [], gameOver: false, targetWord, hostname, date: today };
  }

  renderGame();
}

// ─── Render ──────────────────────────────────────────────────────────────────

function renderGame() {
  document.getElementById('site-label').textContent = hostname;
  renderGrid();
  renderKeyboard();

  if (gameOver) {
    showEndState();
  }
}

function renderGrid() {
  const grid = document.getElementById('grid');
  grid.innerHTML = '';

  for (let r = 0; r < MAX_GUESSES; r++) {
    const row = document.createElement('div');
    row.className = 'row';
    row.id = `row-${r}`;

    for (let c = 0; c < WORD_LENGTH; c++) {
      const tile = document.createElement('div');
      tile.className = 'tile';
      tile.id = `tile-${r}-${c}`;

      if (r < guesses.length) {
        // Completed guess
        const guess = guesses[r];
        tile.textContent = guess.letters[c].toUpperCase();
        tile.dataset.state = guess.result[c];
      } else if (r === guesses.length && !gameOver) {
        // Current row
        if (c < currentGuess.length) {
          tile.textContent = currentGuess[c].toUpperCase();
          tile.dataset.state = 'tbd';
        }
      }

      row.appendChild(tile);
    }
    grid.appendChild(row);
  }
}

function renderKeyboard() {
  const rows = [
    ['q','w','e','r','t','y','u','i','o','p'],
    ['a','s','d','f','g','h','j','k','l'],
    ['Enter','z','x','c','v','b','n','m','⌫']
  ];

  // Build letter state map from guesses
  const letterState = {};
  for (const guess of guesses) {
    for (let i = 0; i < WORD_LENGTH; i++) {
      const letter = guess.letters[i];
      const state = guess.result[i];
      const current = letterState[letter];
      // Priority: correct > present > absent
      if (current === 'correct') continue;
      if (current === 'present' && state !== 'correct') continue;
      letterState[letter] = state;
    }
  }

  const keyboard = document.getElementById('keyboard');
  keyboard.innerHTML = '';

  for (const row of rows) {
    const rowEl = document.createElement('div');
    rowEl.className = 'key-row';
    for (const key of row) {
      const btn = document.createElement('button');
      btn.className = 'key';
      btn.textContent = key;
      if (key === 'Enter' || key === '⌫') btn.classList.add('key-wide');
      if (letterState[key]) btn.dataset.state = letterState[key];
      btn.addEventListener('click', () => handleKey(key));
      rowEl.appendChild(btn);
    }
    keyboard.appendChild(rowEl);
  }
}

// ─── Input ───────────────────────────────────────────────────────────────────

document.addEventListener('keydown', (e) => {
  if (gameOver) return;
  if (e.key === 'Enter') handleKey('Enter');
  else if (e.key === 'Backspace') handleKey('⌫');
  else if (/^[a-zA-Z]$/.test(e.key)) handleKey(e.key.toLowerCase());
});

function handleKey(key) {
  if (gameOver) return;

  if (key === '⌫') {
    currentGuess = currentGuess.slice(0, -1);
    renderGrid();
  } else if (key === 'Enter') {
    submitGuess();
  } else if (currentGuess.length < WORD_LENGTH) {
    currentGuess += key.toLowerCase();
    renderGrid();
    animateTile(guesses.length, currentGuess.length - 1, 'pop');
  }
}

function submitGuess() {
  if (currentGuess.length < WORD_LENGTH) {
    shakeRow(guesses.length);
    showMessage('Not enough letters');
    return;
  }

  if (!VALID_GUESSES.has(currentGuess)) {
    shakeRow(guesses.length);
    showMessage('Not in word list');
    return;
  }

  const result = evaluateGuess(currentGuess, targetWord);
  const guessData = { letters: currentGuess.split(''), result };
  guesses.push(guessData);
  currentGuess = '';

  revealRow(guesses.length - 1, result, () => {
    renderKeyboard();

    const won = result.every(r => r === 'correct');
    if (won) {
      gameOver = true;
      setTimeout(() => {
        showMessage(getWinMessage(guesses.length));
        showEndState();
      }, 300);
    } else if (guesses.length >= MAX_GUESSES) {
      gameOver = true;
      setTimeout(() => {
        showMessage(targetWord.toUpperCase(), 3000);
        showEndState();
      }, 300);
    }

    saveGameState();
  });
}

function evaluateGuess(guess, target) {
  const result = Array(WORD_LENGTH).fill('absent');
  const targetArr = target.split('');
  const guessArr = guess.split('');
  const used = Array(WORD_LENGTH).fill(false);

  // First pass: correct
  for (let i = 0; i < WORD_LENGTH; i++) {
    if (guessArr[i] === targetArr[i]) {
      result[i] = 'correct';
      used[i] = true;
    }
  }

  // Second pass: present
  for (let i = 0; i < WORD_LENGTH; i++) {
    if (result[i] === 'correct') continue;
    for (let j = 0; j < WORD_LENGTH; j++) {
      if (!used[j] && guessArr[i] === targetArr[j]) {
        result[i] = 'present';
        used[j] = true;
        break;
      }
    }
  }

  return result;
}

// ─── Animations ──────────────────────────────────────────────────────────────

function revealRow(rowIndex, result, callback) {
  const tiles = [];
  for (let c = 0; c < WORD_LENGTH; c++) {
    tiles.push(document.getElementById(`tile-${rowIndex}-${c}`));
  }

  tiles.forEach((tile, i) => {
    setTimeout(() => {
      tile.classList.add('flip');
      setTimeout(() => {
        tile.dataset.state = result[i];
        tile.textContent = guesses[rowIndex].letters[i].toUpperCase();
      }, 150);

      if (i === WORD_LENGTH - 1) {
        setTimeout(callback, 300);
      }
    }, i * 80);
  });
}

function animateTile(row, col, anim) {
  const tile = document.getElementById(`tile-${row}-${col}`);
  if (!tile) return;
  tile.classList.add(anim);
  tile.addEventListener('animationend', () => tile.classList.remove(anim), { once: true });
}

function shakeRow(rowIndex) {
  const row = document.getElementById(`row-${rowIndex}`);
  if (!row) return;
  row.classList.add('shake');
  row.addEventListener('animationend', () => row.classList.remove('shake'), { once: true });
}

// ─── End State ───────────────────────────────────────────────────────────────

function showEndState() {
  updateStats();
  const endPanel = document.getElementById('end-panel');
  endPanel.classList.remove('hidden');

  const won = guesses.length <= MAX_GUESSES && guesses[guesses.length - 1]?.result.every(r => r === 'correct');

  document.getElementById('end-title').textContent = won ? '🎉 Got it!' : '😔 Tough one';
  document.getElementById('end-word').textContent = targetWord.toUpperCase();
  document.getElementById('end-site').textContent = hostname;

  renderStats();
  renderShareGrid();
}

function renderShareGrid() {
  const emojiMap = { correct: '🟩', present: '🟨', absent: '⬛' };
  const lines = guesses.map(g => g.result.map(r => emojiMap[r]).join(''));
  document.getElementById('share-grid').textContent = lines.join('\n');
}

function renderStats() {
  chrome.storage.local.get('tabword_stats', (data) => {
    const stats = data.tabword_stats || { played: 0, won: 0, streak: 0, bestStreak: 0, dist: [0,0,0,0,0,0] };
    document.getElementById('stat-played').textContent = stats.played;
    document.getElementById('stat-winpct').textContent = stats.played ? Math.round((stats.won / stats.played) * 100) : 0;
    document.getElementById('stat-streak').textContent = stats.streak;
    document.getElementById('stat-best').textContent = stats.bestStreak;

    const distEl = document.getElementById('dist-bars');
    distEl.innerHTML = '';
    const maxVal = Math.max(...stats.dist, 1);
    stats.dist.forEach((count, i) => {
      const bar = document.createElement('div');
      bar.className = 'dist-bar';
      const fill = document.createElement('div');
      fill.className = 'dist-fill';
      fill.style.width = `${Math.max((count / maxVal) * 100, 8)}%`;
      fill.textContent = count;
      const label = document.createElement('span');
      label.className = 'dist-label';
      label.textContent = i + 1;
      bar.appendChild(label);
      bar.appendChild(fill);
      distEl.appendChild(bar);
    });
  });
}

function updateStats() {
  if (gameState.statsUpdated) return; // Don't double-count
  chrome.storage.local.get('tabword_stats', (data) => {
    const stats = data.tabword_stats || { played: 0, won: 0, streak: 0, bestStreak: 0, dist: [0,0,0,0,0,0] };
    const won = guesses[guesses.length - 1]?.result.every(r => r === 'correct');
    stats.played++;
    if (won) {
      stats.won++;
      stats.streak++;
      stats.bestStreak = Math.max(stats.bestStreak, stats.streak);
      stats.dist[guesses.length - 1]++;
    } else {
      stats.streak = 0;
    }
    chrome.storage.local.set({ tabword_stats: stats });
    gameState.statsUpdated = true;
    saveGameState();
  });
}

// ─── Share ───────────────────────────────────────────────────────────────────

document.getElementById('share-btn').addEventListener('click', () => {
  const emojiMap = { correct: '🟩', present: '🟨', absent: '⬛' };
  const lines = guesses.map(g => g.result.map(r => emojiMap[r]).join(''));
  const won = guesses[guesses.length - 1]?.result.every(r => r === 'correct');
  const score = won ? guesses.length : 'X';
  const text = `TabWord — ${hostname}\n${score}/6\n\n${lines.join('\n')}`;
  navigator.clipboard.writeText(text).then(() => showMessage('Copied!'));
});

// ─── Storage ─────────────────────────────────────────────────────────────────

async function saveGameState() {
  const today = new Date().toISOString().slice(0, 10);
  const stateKey = `tabword_${hostname}_${today}`;
  gameState.guesses = guesses;
  gameState.gameOver = gameOver;
  await chrome.storage.local.set({ [stateKey]: gameState });
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function showError(msg) {
  document.getElementById('loading').textContent = msg;
}

let messageTimer;
function showMessage(msg, duration = 1500) {
  const el = document.getElementById('message');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(messageTimer);
  messageTimer = setTimeout(() => el.classList.add('hidden'), duration);
}

function getWinMessage(guessCount) {
  const msgs = ['Genius!', 'Magnificent!', 'Impressive!', 'Splendid!', 'Great!', 'Phew!'];
  return msgs[guessCount - 1] || 'Got it!';
}
