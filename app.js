if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}

// 1. Daily Wisdom Section
let wisdomIdx = 0;
const wisdomSection = document.getElementById('wisdom');

function renderWisdomSection() {
  if (!wisdomSection || typeof GLOBAL_DB === 'undefined') return;
  wisdomSection.innerHTML = "";

  const headerCard = document.createElement('div');
  headerCard.className = 'card';
  const h2 = document.createElement('h2');
  h2.innerText = "✨ Daily Family Wisdom & Affirmations";
  const p = document.createElement('p');
  p.style.cssText = "color:#6c7a89; margin-bottom:10px;";
  p.innerText = "Inspiring thoughts for a peaceful, loving, and prosperous home:";

  const nextBtn = document.createElement('button');
  nextBtn.className = 'btn';
  nextBtn.innerText = '🔄 Next Wisdom';
  nextBtn.onclick = () => {
    wisdomIdx = (wisdomIdx + 1) % GLOBAL_DB.wisdom.length;
    renderWisdomSection();
  };

  headerCard.appendChild(h2);
  headerCard.appendChild(p);
  headerCard.appendChild(nextBtn);
  wisdomSection.appendChild(headerCard);

  const quoteCard = document.createElement('div');
  quoteCard.className = 'card';
  quoteCard.style.cssText = "border-left: 5px solid #1e6f5c; font-size: 1.15rem; font-weight: 500;";
  quoteCard.innerText = "“" + GLOBAL_DB.wisdom[wisdomIdx] + "”";
  wisdomSection.appendChild(quoteCard);
}
renderWisdomSection();

// 2. Global Family Library (100 Unique Articles - No Repetition)
let seenGlobalArticles = JSON.parse(localStorage.getItem('global_seen_articles') || '[]');
const familySection = document.getElementById('family');

function renderFamilyFeed() {
  if (!familySection || typeof GLOBAL_DB === 'undefined') return;
  familySection.innerHTML = "";

  const totalArts = GLOBAL_DB.articles.length;
  if (seenGlobalArticles.length >= totalArts) {
    seenGlobalArticles = [];
  }

  let available = [];
  for (let i = 0; i < totalArts; i++) {
    if (!seenGlobalArticles.includes(i)) available.push(i);
  }

  available.sort(() => Math.random() - 0.5);
  const selectedIndices = available.slice(0, 3);
  seenGlobalArticles.push(...selectedIndices);
  localStorage.setItem('global_seen_articles', JSON.stringify(seenGlobalArticles));

  const headerCard = document.createElement('div');
  headerCard.className = 'card';
  const h2 = document.createElement('h2');
  h2.innerText = "📚 Global Family Library (" + totalArts + " Guides)";
  const p = document.createElement('p');
  p.style.cssText = "color:#6c7a89; margin-bottom:10px;";
  p.innerText = "Read " + seenGlobalArticles.length + " of " + totalArts + " unique articles (No duplicates):";

  const nextBtn = document.createElement('button');
  nextBtn.className = 'btn btn-accent';
  nextBtn.innerText = '🔄 Discover New Guides';
  nextBtn.onclick = () => {
    renderFamilyFeed();
  };

  headerCard.appendChild(h2);
  headerCard.appendChild(p);
  headerCard.appendChild(nextBtn);
  familySection.appendChild(headerCard);

  selectedIndices.forEach(idx => {
    const art = GLOBAL_DB.articles[idx];
    const c = document.createElement('div');
    c.className = 'card';
    const h3 = document.createElement('h3');
    h3.innerText = art.title;
    const pb = document.createElement('p');
    pb.innerText = art.body;
    c.appendChild(h3);
    c.appendChild(pb);
    familySection.appendChild(c);
  });
}
renderFamilyFeed();

// 3. Smart Tools (Savings Goal + Budget + Shopping List)
const toolsSection = document.getElementById('tools');
if (toolsSection && !document.getElementById('goalAmount')) {
  const extraCalcCard = document.createElement('div');
  extraCalcCard.className = 'card';
  const ch2 = document.createElement('h2');
  ch2.innerText = "🎯 Family Savings Goal Planner";
  const cp = document.createElement('p');
  cp.style.cssText = "font-size:0.9rem; color:#6c7a89; margin-bottom:10px;";
  cp.innerText = "Calculate how much to save monthly and weekly to reach your family goal:";

  const fg1 = document.createElement('div');
  fg1.className = 'form-group';
  const l1 = document.createElement('label');
  l1.innerText = "Target Savings Amount:";
  const i1 = document.createElement('input');
  i1.type = 'number';
  i1.id = 'goalAmount';
  i1.placeholder = "e.g. 5000";
  fg1.appendChild(l1);
  fg1.appendChild(i1);

  const fg2 = document.createElement('div');
  fg2.className = 'form-group';
  const l2 = document.createElement('label');
  l2.innerText = "Number of Months:";
  const i2 = document.createElement('input');
  i2.type = 'number';
  i2.id = 'goalMonths';
  i2.placeholder = "e.g. 12";
  fg2.appendChild(l2);
  fg2.appendChild(i2);

  const cbtn = document.createElement('button');
  cbtn.className = 'btn';
  cbtn.innerText = "Calculate Savings Plan";
  cbtn.onclick = calcSavingsGoal;

  const cout = document.createElement('div');
  cout.className = 'budget-result';
  cout.id = 'savingsOutput';

  extraCalcCard.appendChild(ch2);
  extraCalcCard.appendChild(cp);
  extraCalcCard.appendChild(fg1);
  extraCalcCard.appendChild(fg2);
  extraCalcCard.appendChild(cbtn);
  extraCalcCard.appendChild(cout);
  toolsSection.insertBefore(extraCalcCard, toolsSection.firstChild);
}

function calcSavingsGoal() {
  const amt = Number(document.getElementById('goalAmount').value);
  const months = Number(document.getElementById('goalMonths').value);
  const cur = document.getElementById('currencySelect').value;
  const out = document.getElementById('savingsOutput');
  if (!amt || !months || months <= 0) {
    alert("Please enter a valid target amount and number of months.");
    return;
  }
  const monthly = (amt / months).toFixed(1);
  const weekly = (amt / (months * 4)).toFixed(1);
  const daily = (amt / (months * 30)).toFixed(1);
  out.style.display = 'block';
  out.innerText = "💡 Smart Plan: Save " + monthly + " " + cur + " monthly, " + weekly + " " + cur + " weekly, or just " + daily + " " + cur + " daily!";
}

function calculateBudget() {
  const inc = Number(document.getElementById('incomeInput').value);
  const exp = Number(document.getElementById('expenseInput').value);
  const cur = document.getElementById('currencySelect').value;
  const out = document.getElementById('budgetOutput');
  if (!inc || inc <= 0) {
    alert("Please enter your total monthly income first.");
    return;
  }
  const diff = inc - exp;
  out.style.display = 'block';
  out.innerText = diff >= 0
    ? "✅ Great job! You have a monthly surplus of " + diff + " " + cur
    : "⚠️ Alert: You have a deficit of " + Math.abs(diff) + " " + cur + ". Consider reviewing non-essential expenses.";
}

let shopItems = JSON.parse(localStorage.getItem('globalShopList') || '["Fresh Milk", "Whole Grain Bread", "Fruits & Vegetables"]');
function renderShop() {
  const ul = document.getElementById('shoppingList');
  if (!ul) return;
  ul.innerHTML = "";
  shopItems.forEach((item, idx) => {
    const li = document.createElement('li');
    li.style.cssText = "display:flex; justify-content:space-between; padding:8px 10px; background:#f9fbfb; margin-bottom:6px; border-radius:8px;";
    const sp = document.createElement('span');
    sp.innerText = "✔️ " + item;
    const del = document.createElement('button');
    del.innerText = "Remove";
    del.style.cssText = "background:none; border:none; color:red; cursor:pointer; font-weight:bold;";
    del.onclick = () => {
      shopItems.splice(idx, 1);
      renderShop();
    };
    li.appendChild(sp);
    li.appendChild(del);
    ul.appendChild(li);
  });
  localStorage.setItem('globalShopList', JSON.stringify(shopItems));
}
function addShoppingItem() {
  const inp = document.getElementById('shoppingInput');
  if (inp && inp.value.trim()) {
    shopItems.push(inp.value.trim());
    inp.value = "";
    renderShop();
  }
}
renderShop();

// 4. Info & Privacy Section
function showLegal(type) {
  const box = document.getElementById('legalContent');
  if (!box) return;
  if (type === 'about') box.innerText = "About Us: Global Family Companion is a comprehensive offline-first digital platform dedicated to supporting families worldwide.";
  else if (type === 'privacy') box.innerText = "Privacy Policy: We respect your privacy. All your personal data, lists, and calculations are stored locally on your device only.";
  else box.innerText = "Contact Us: We welcome your feedback and suggestions to improve the Global Family Companion app.";
  switchTab('legal', null);
}
