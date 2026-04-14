// content.js - injected into active tab to extract a word

// Inline the valid words set so content script is self-contained
const VALID_WORDS = new Set([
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

function extractWordFromPage() {
  // Get all visible text from the page
  const text = document.body ? document.body.innerText : '';
  
  // Extract all words, lowercase, letters only
  const allWords = text.match(/\b[a-zA-Z]{5}\b/g) || [];
  
  // Filter to only valid Wordle words
  const validFound = allWords
    .map(w => w.toLowerCase())
    .filter(w => VALID_WORDS.has(w));

  if (validFound.length === 0) return null;

  // Use hostname as a seed for consistent word per domain per day
  const hostname = window.location.hostname;
  const today = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
  const seed = hashString(hostname + today);

  // Pick deterministically so same site gives same word today
  const uniqueValid = [...new Set(validFound)];
  return uniqueValid[seed % uniqueValid.length];
}

function hashString(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  return Math.abs(hash);
}

// Listen for message from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getWord') {
    const word = extractWordFromPage();
    const hostname = window.location.hostname.replace('www.', '');
    sendResponse({ word, hostname });
  }
  return true;
});
