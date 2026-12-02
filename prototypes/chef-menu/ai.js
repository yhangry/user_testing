// Copied as-is from the design file (Menu_Builder_Prototype2.html). Rules only, no network.
// ---- Fake AI: dish library + brief parser. Rules only, no network. ----
const CUIS = {
  wa: { label: 'West African', alias: ['west african', 'nigerian', 'ghanaian', 'senegalese', 'suya', 'jollof', 'yassa', 'puff-puff', 'plantain'],
    c: [['Suya beef bites', 'Peanut, pickled onion', [], 'suya bite'], ['Mini puff-puff with pepper jam', 'Scotch bonnet jam', ['V'], 'pepper jam'], ['Plantain crisps', 'Smoked chilli salt', ['VG', 'V', 'GF', 'DF', 'NF'], 'plantain crisp']],
    s: [['Suya beef skewers', 'Peanut, scotch bonnet, pickled red onion', [], 'suya,skewer'], ['Charred hispi cabbage', 'Yassa onions, toasted cashew', ['V', 'GF'], 'hispi,cabbage'], ['Plantain croquettes', 'Scotch bonnet mayo, lime', ['V'], 'plantain,croquette'], ['Pepper soup prawns', 'Uda, scent leaf, grilled bread', ['DF'], 'pepper soup,prawn']],
    m: [['Slow-roasted lamb shoulder', 'Suya spice, salsa verde, smoky jollof', ['GF'], 'lamb shoulder,lamb', 'sig'], ['Chicken yassa', 'Caramelised onion, lemon, mustard, white rice', ['GF', 'DF'], 'yassa,chicken'], ['Egusi with roast squash', 'Melon seed stew, spinach, pounded yam', ['V', 'GF'], 'egusi,squash'], ['Grilled sea bream', 'Ata dindin, charred greens, fonio', ['GF', 'DF'], 'bream,fish'], ['Jollof risotto', 'Smoked tomato, crispy shallots, ayoyo', ['V', 'GF'], 'jollof risotto']],
    d: [['Puff-puff', 'Salted caramel, clementine', ['V'], 'puff-puff,puff puff'], ['Chin chin parfait', 'Nutmeg, burnt honey', ['V'], 'chin chin'], ['Coconut and lime tart', 'Toasted coconut, mango', ['V'], 'coconut,tart']] },
  me: { label: 'Modern European', alias: ['modern european', 'european', 'seasonal'],
    c: [['Beetroot tartlets', 'Whipped goat\'s cheese', ['V', 'NF'], 'tartlet'], ['Smoked salmon blini', 'Crème fraîche, dill', ['NF'], 'blini']],
    s: [['Burrata', 'Blood orange, fennel, pistachio', ['V', 'GF'], 'burrata'], ['Beef tartare', 'Cured yolk, capers, sourdough crisp', ['DF'], 'tartare'], ['Heritage beetroot', 'Whipped goat\'s cheese, hazelnut', ['V', 'GF'], 'beetroot']],
    m: [['Duck breast', 'Celeriac, cavolo nero, cherry jus', ['GF'], 'duck'], ['Hake', 'Brown shrimp butter, leeks, new potatoes', ['GF'], 'hake,fish'], ['Wild mushroom gnocchi', 'Sage butter, parmesan', ['V'], 'gnocchi,mushroom']],
    d: [['Dark chocolate delice', 'Hazelnut praline, crème fraîche', ['V'], 'chocolate'], ['Poached pear', 'Vanilla, almond crumble', ['V'], 'pear']] },
  th: { label: 'Thai', alias: ['thai', 'thailand', 'pad thai', 'som tam', 'massaman', 'tom yum'],
    c: [['Miang kham', 'Betel leaf, toasted coconut, lime', ['VG', 'V', 'GF', 'DF'], 'miang'], ['Prawn toast bites', 'Sweet chilli', ['DF', 'NF'], 'prawn toast']],
    s: [['Chicken satay', 'Peanut sauce, cucumber relish', ['GF', 'DF'], 'satay'], ['Som tam', 'Green papaya, lime, chilli, peanuts', ['V', 'GF', 'DF'], 'som tam,papaya'], ['Tom yum prawns', 'Lemongrass, galangal, lime leaf broth', ['GF', 'DF'], 'tom yum'], ['Crispy tofu larb', 'Toasted rice, mint, shallot', ['VG', 'V', 'GF', 'DF', 'NF'], 'larb,tofu']],
    m: [['Pad thai', 'Rice noodles, tamarind, prawns, crushed peanuts', ['DF'], 'pad thai'], ['Green curry with tofu', 'Thai aubergine, basil, jasmine rice', ['VG', 'V', 'GF', 'DF', 'NF'], 'green curry,curry'], ['Massaman beef curry', 'Slow-cooked shin, potato, peanuts', ['GF', 'DF'], 'massaman,curry'], ['Red duck curry', 'Lychee, pineapple, cherry tomato', ['GF', 'DF', 'NF'], 'red curry,curry,duck'], ['Whole steamed sea bass', 'Lime, chilli, garlic', ['GF', 'DF', 'NF'], 'sea bass,fish']],
    d: [['Mango sticky rice', 'Coconut cream, toasted sesame', ['VG', 'V', 'GF', 'DF', 'NF'], 'mango,sticky rice'], ['Coconut pandan panna cotta', 'Lime syrup', ['V', 'GF', 'NF'], 'pandan,panna cotta'], ['Thai tea ice cream', 'Peanut brittle', ['V', 'GF'], 'thai tea,ice cream']] },
  it: { label: 'Italian', alias: ['italian', 'italy', 'pasta', 'risotto', 'tiramisu'],
    c: [['Mini arancini', 'Saffron, mozzarella', ['V', 'NF'], 'mini arancini'], ['Bruschetta', 'Tomato, basil, aged balsamic', ['VG', 'V', 'DF', 'NF'], 'bruschetta']],
    s: [['Burrata', 'Heritage tomatoes, basil oil', ['V', 'GF', 'NF'], 'burrata'], ['Vitello tonnato', 'Capers, rocket', ['GF', 'DF'], 'vitello'], ['Arancini', 'Saffron, mozzarella, aioli', ['V'], 'arancini']],
    m: [['Pappardelle', 'Slow-cooked beef shin ragù', ['NF'], 'pappardelle,ragu,ragù,pasta'], ['Wild mushroom risotto', 'Parmesan, thyme', ['V', 'GF', 'NF'], 'risotto,mushroom'], ['Sea bass', 'Salsa verde, crushed potatoes', ['GF', 'NF'], 'sea bass,fish'], ['Cacio e pepe', 'Tonnarelli, pecorino, black pepper', ['V', 'NF'], 'cacio,pasta']],
    d: [['Tiramisu', 'Espresso, mascarpone, cocoa', ['V', 'NF'], 'tiramisu'], ['Panna cotta', 'Vanilla, poached rhubarb', ['V', 'GF', 'NF'], 'panna cotta']] },
  in: { label: 'Indian', alias: ['indian', 'india', 'curry house', 'tandoori', 'biryani', 'dal', 'daal'],
    c: [['Pani puri', 'Spiced potato, tamarind water', ['VG', 'V', 'DF', 'NF'], 'pani puri'], ['Chicken tikka skewers', 'Mint chutney', ['GF', 'NF'], 'tikka skewer']],
    s: [['Onion bhajis', 'Tamarind chutney', ['VG', 'V', 'DF'], 'bhaji'], ['Chicken tikka', 'Mint yoghurt, pickled onion', ['GF', 'NF'], 'tikka'], ['Paneer pakora', 'Green chutney', ['V'], 'pakora,paneer']],
    m: [['Lamb rogan josh', 'Kashmiri chilli, pilau rice', ['GF', 'NF'], 'rogan josh,curry,lamb'], ['Butter chicken', 'Fenugreek, garlic naan', ['NF'], 'butter chicken,curry'], ['Dal makhani', 'Black lentils, smoked butter', ['V', 'GF', 'NF'], 'dal,daal,makhani'], ['Chana masala', 'Chickpeas, tomato, coriander', ['VG', 'V', 'GF', 'DF', 'NF'], 'chana,curry']],
    d: [['Gulab jamun', 'Cardamom syrup, pistachio', ['V'], 'gulab'], ['Mango kulfi', 'Saffron, crushed pistachio', ['V', 'GF'], 'kulfi']] },
  jp: { label: 'Japanese', alias: ['japanese', 'japan', 'sushi', 'ramen', 'izakaya'],
    c: [['Salmon nigiri', 'Wasabi, soy', ['DF', 'NF'], 'nigiri'], ['Shiitake gyoza bites', 'Ponzu', ['VG', 'V', 'DF', 'NF'], 'gyoza bite']],
    s: [['Salmon tataki', 'Ponzu, daikon, shiso', ['GF', 'DF', 'NF'], 'tataki'], ['Edamame gyoza', 'Chilli oil, black vinegar', ['VG', 'V', 'DF', 'NF'], 'gyoza'], ['Chicken karaage', 'Kewpie, lemon', ['DF', 'NF'], 'karaage']],
    m: [['Black cod miso', 'Pickled ginger, rice', ['DF', 'NF'], 'black cod,miso,fish'], ['Wagyu tataki', 'Truffle ponzu, crispy shallot', ['DF', 'NF'], 'wagyu'], ['Aubergine dengaku', 'Sweet miso glaze, sesame', ['VG', 'V', 'DF'], 'dengaku,aubergine']],
    d: [['Matcha panna cotta', 'Black sesame crumb', ['V'], 'matcha'], ['Yuzu sorbet', 'Candied ginger', ['VG', 'V', 'GF', 'DF', 'NF'], 'yuzu']] },
  mx: { label: 'Mexican', alias: ['mexican', 'mexico', 'tacos', 'taco', 'ceviche', 'mole'],
    c: [['Mini tostadas', 'Crab, avocado, lime', ['GF', 'DF', 'NF'], 'tostada'], ['Elote cups', 'Chipotle, feta', ['V', 'GF', 'NF'], 'elote cup']],
    s: [['Sea bass ceviche', 'Lime, chilli, red onion', ['GF', 'DF', 'NF'], 'ceviche'], ['Guacamole', 'Tostadas, pico de gallo', ['VG', 'V', 'GF', 'DF', 'NF'], 'guacamole'], ['Elote', 'Chipotle mayo, feta, lime', ['V', 'GF', 'NF'], 'elote,corn']],
    m: [['Pork carnitas tacos', 'Salsa verde, pink onion', ['GF', 'DF', 'NF'], 'carnitas,taco'], ['Chicken mole', 'Sesame, rice', ['GF', 'DF'], 'mole'], ['Mushroom al pastor tacos', 'Pineapple, coriander', ['VG', 'V', 'GF', 'DF', 'NF'], 'al pastor,taco']],
    d: [['Churros', 'Dark chocolate sauce', ['V', 'NF'], 'churro'], ['Tres leches', 'Cinnamon, berries', ['V', 'NF'], 'tres leches']] },
  mz: { label: 'Middle Eastern', alias: ['middle eastern', 'lebanese', 'levantine', 'persian', 'ottolenghi', 'mezze', 'meze'],
    c: [['Falafel bites', 'Tahini, pickled chilli', ['VG', 'V', 'DF', 'NF'], 'falafel'], ['Lamb kofta skewers', 'Yoghurt, mint', ['GF', 'NF'], 'kofta']],
    s: [['Hummus', 'Spiced lamb, pine nuts, flatbread', [], 'hummus'], ['Fattoush', 'Sumac, pomegranate, crisp pitta', ['VG', 'V', 'DF', 'NF'], 'fattoush'], ['Halloumi', 'Za\'atar honey, pomegranate', ['V', 'GF', 'NF'], 'halloumi']],
    m: [['Lamb shawarma shoulder', 'Tahini, pickles, flatbread', ['DF', 'NF'], 'shawarma,lamb'], ['Chicken shish', 'Toum, saffron rice', ['GF', 'DF', 'NF'], 'shish,chicken'], ['Roast cauliflower', 'Tahini, herbs, chilli butter', ['V', 'GF', 'NF'], 'cauliflower']],
    d: [['Baklava', 'Pistachio, orange blossom', ['V'], 'baklava'], ['Rose malabi', 'Pistachio, raspberry', ['V', 'GF'], 'malabi']] },
  br: { label: 'British', alias: ['british', 'english', 'sunday roast', 'roast dinner', 'pie'],
    c: [['Mini Yorkshire puddings', 'Rare beef, horseradish', ['NF'], 'mini yorkshire'], ['Welsh rarebit bites', 'Ale, mustard', ['V', 'NF'], 'rarebit']],
    s: [['Potted shrimp', 'Mace butter, toast', ['NF'], 'potted shrimp'], ['Leek and potato soup', 'Chive oil', ['V', 'GF', 'NF'], 'soup'], ['Scotch egg', 'Piccalilli', ['DF', 'NF'], 'scotch egg']],
    m: [['Roast sirloin of beef', 'Yorkshire pudding, roast potatoes, gravy', ['NF'], 'sirloin,roast,beef'], ['Beef and ale pie', 'Mash, buttered greens', ['NF'], 'pie'], ['Mushroom Wellington', 'Red wine jus', ['V', 'NF'], 'wellington']],
    d: [['Sticky toffee pudding', 'Clotted cream', ['V', 'NF'], 'sticky toffee'], ['Eton mess', 'Strawberries, meringue', ['V', 'GF', 'NF'], 'eton mess']] },
  fr: { label: 'French', alias: ['french', 'france', 'bistro', 'brasserie'],
    c: [['Gougères', 'Gruyère choux puffs', ['V', 'NF'], 'gougere,gougère'], ['Chicken liver parfait', 'Brioche, fig', ['NF'], 'parfait toast']],
    s: [['French onion soup', 'Gruyère crouton', ['NF'], 'onion soup'], ['Moules marinière', 'Cider, cream, parsley', ['GF', 'NF'], 'moules,mussels'], ['Goat\'s cheese soufflé', 'Walnut salad', ['V'], 'souffle,soufflé']],
    m: [['Beef bourguignon', 'Pomme purée', ['GF', 'NF'], 'bourguignon'], ['Duck confit', 'Lentils, cherries', ['GF', 'DF', 'NF'], 'confit,duck'], ['Ratatouille tart', 'Basil pistou', ['V', 'NF'], 'ratatouille']],
    d: [['Crème brûlée', 'Vanilla, shortbread', ['V', 'NF'], 'brulee,brûlée'], ['Tarte tatin', 'Crème fraîche', ['V', 'NF'], 'tatin']] }
};
const PROFILE_CUIS = ['wa', 'me'];
const COURSE_OF = (name) => { const s = String(name || '').toLowerCase(); if (/dessert|sweet|pudding|afters/.test(s)) return 'd'; if (/main/.test(s)) return 'm'; if (/canap|snack|bite/.test(s)) return 'c'; if (/start|small|first/.test(s)) return 's'; return 'm'; };
// tq: tags are AI guesses until the chef confirms them
const toDish = (row, ai) => ({ n: row[0], d: row[1], tags: row[2].slice(), ai: !!ai, sig: row[4] === 'sig', tq: true });
// a dish the chef named: only keep tags that are obvious from the dish itself
const saidDish = (row) => Object.assign(toDish(row, false), { tags: row[2].filter((c) => c === 'V' || c === 'VG') });
const pool = (cuis, ct) => { const out = []; (cuis && cuis.length ? cuis : PROFILE_CUIS).forEach((k) => { (CUIS[k] ? CUIS[k][ct] : []).forEach((r) => { if (!out.some((o) => o[0] === r[0])) out.push(r); }); }); return out; };
const fits = (row, diet) => (diet || []).every((c) => row[2].indexOf(c) >= 0);
const NUMS = { one: 1, two: 2, three: 3, four: 4, five: 5, a: 1, couple: 2 };
const COURSE_NAMES = { s: 'Starters', m: 'Mains', d: 'Desserts' };
const DIET_WORDS = [['VG', /\bvegan\b/], ['GF', /gluten[- ]?free|coeliac|celiac/], ['DF', /dairy[- ]?free|lactose/], ['NF', /nut[- ]?free|no nuts/]];
const DIET_LABEL = { V: 'Vegetarian', VG: 'Vegan', GF: 'Gluten-free', DF: 'Dairy-free', NF: 'Nut-free' };
// Read a brief: what the chef said or typed. Returns structure + a plain summary.
// Tidy dictation: one line per course or request, labelled, capitalised
function tidyTalk(raw) {
  let s = String(raw || '').replace(/\s+/g, ' ').trim();
  if (!s) return '';
  const KEY = '(to start|for starters?|starters?\\b|canap[ée]s\\b|for (the )?mains?\\b|mains?\\b|for dessert|desserts?\\b|for pudding|pudding\\b|can you|could you)';
  s = s.replace(new RegExp('(?<!\\b(for|the|my|a))[,.;:!?]?\\s+(?=' + KEY + ')', 'gi'), '\n');
  s = s.replace(/([.!?])\s+/g, '$1\n');
  s = s.replace(/\b(menu)[,]?\s+(?=\S)/gi, '$1\n');
  const LABELS = [[/^(to start|for starters?|starters?)(\s+(are|is))?(\s+my)?[,:]?\s*/i, 'Starters: '], [/^canap[ée]s(\s+(are|is))?[,:]?\s*/i, 'Canapés: '], [/^(for (the )?mains?|mains?)(\s+course)?(\s+(are|is))?(\s+my)?[,:]?\s*/i, 'Main: '], [/^(for dessert|for pudding|desserts?|pudding)(\s+(are|is))?(\s+my)?[,:]?\s*/i, 'Dessert: ']];
  const cap = (x) => x.charAt(0).toUpperCase() + x.slice(1);
  return s.split('\n').map((l) => l.trim().replace(/^[,.;:]+\s*/, '').replace(/[,;:]+$/, '').replace(/\s+(and|or|then|so)$/i, '')).filter(Boolean).map((l) => {
    for (const [re, lab] of LABELS) { if (re.test(l)) { const rest = l.replace(re, '').replace(/[.]+$/, ''); return lab + cap(rest); } }
    const q = /^(can|could|would|will) you/i.test(l) && !/[?]$/.test(l) ? l.replace(/[.!]$/, '') + '?' : l;
    return cap(q.replace(/[.]+$/, ''));
  }).map((l) => l.replace(/\b(thai|italian|indian|japanese|mexican|british|french|spanish|greek|korean|chinese|caribbean|lebanese|persian|nigerian|ghanaian|west african|middle eastern|modern european)\b/gi, (w) => w.split(' ').map(cap).join(' '))).join('\n');
}

function parseBrief(text, opts) {
  const t = ' ' + String(text || '').replace(/\n/g, '. ').toLowerCase().replace(/[’']/g, "'") + ' ';
  const o = opts || {};
  const cuis = Object.keys(CUIS).filter((k) => CUIS[k].alias.some((a) => t.indexOf(a) >= 0));
  const useCuis = cuis.length ? cuis : PROFILE_CUIS;
  let courses = [];
  if (/\b(four|4)[- ]course/.test(t)) courses = ['s', 'm', 'd'];
  else if (/\b(two|2)[- ]course/.test(t)) courses = ['s', 'm'];
  if (/start|canap|first course|to begin/.test(t)) courses.push('s');
  if (/\bmains?\b|main course/.test(t)) courses.push('m');
  if (/dessert|pudding|sweet/.test(t)) courses.push('d');
  if (/\b(three|3)[- ]course/.test(t) || !courses.length) courses = courses.concat(['s', 'm', 'd']);
  courses = ['s', 'm', 'd'].filter((c) => courses.indexOf(c) >= 0);
  // dishes they named
  const named = { s: [], m: [], d: [] };
  Object.keys(CUIS).forEach((k) => ['s', 'm', 'd'].forEach((ct) => CUIS[k][ct].forEach((r) => {
    const kws = r[3].split(',').filter((w) => !/^(curry|fish|lamb|chicken|duck|beef|pasta|taco|mushroom|tart|roast|soup)$/.test(w));
    if (kws.some((w) => t.indexOf(w) >= 0) && !Object.keys(named).some((c) => named[c].some((x) => x[0] === r[0]))) named[ct].push(r);
  })));
  // counts: "two different curries", "3 mains"
  const counts = []; const re = /\b(one|two|three|four|five|couple of|[1-5])\s+(?:different\s+|kinds of\s+|types of\s+)?(?:[a-z]+\s+)?(curr(?:y|ies)|pastas?|tacos?|mains?|starters?|desserts?|fish|salads?)/g; let mm;
  while ((mm = re.exec(t))) { const n = NUMS[mm[1].replace(' of', '')] || parseInt(mm[1], 10) || 2; const w = mm[2]; if (/^main/.test(w)) counts.push({ ct: 'm', n: n }); else if (/^start/.test(w)) counts.push({ ct: 's', n: n }); else if (/^dessert/.test(w)) counts.push({ ct: 'd', n: n }); else counts.push({ ct: 'm', n: n, kw: w.replace(/ies$/, 'y').replace(/s$/, ''), word: w }); }
  const veg = !!o.veg || /veg(gie|gies|etarian|an)?\b|plant[- ]based/.test(t);
  const meat = /\bmeat|carnivor/.test(t);
  const choose = !!o.choose || /choose|choice|options|either|\bor\b/.test(t);
  // Product principle: AI effort matches the input. A full menu gets tidied; a brief or a gap gets filled.
  const wantsFill = /give me|suggest|ideas|\bfill|come up with|add (some|a few|more)|\bsome\b[^.]*\boptions|surprise me/.test(t) || counts.length > 0;
  const diet = DIET_WORDS.filter((d) => d[1].test(t)).map((d) => d[0]);
  if (/\bvegetarian menu|all vegetarian|fully vegetarian/.test(t)) diet.push('V');
  // build
  const menu = courses.map((ct) => {
    const said = named[ct].map(saidDish);
    const fill = wantsFill || !said.length;
    const p = pool(useCuis, ct).filter((r) => fits(r, diet));
    const have = (r) => said.some((x) => x.n === r[0]);
    counts.filter((c) => c.ct === ct && c.kw).forEach((c) => { const already = said.filter((x) => (x.n + ' ' + x.d).toLowerCase().indexOf(c.kw) >= 0).length; p.filter((r) => !have(r) && r[3].indexOf(c.kw) >= 0).slice(0, Math.max(0, c.n - already)).forEach((r) => said.push(toDish(r, true))); });
    const cMain = counts.filter((c) => c.ct === ct && !c.kw).map((c) => c.n)[0];
    let target = cMain || (fill ? ({ s: 2, m: 3, d: 2 })[ct] : said.length);
    target = Math.max(target, said.length);
    if (fill && veg && !said.some((x) => x.tags.indexOf('V') >= 0)) { const r = p.filter((q) => !have(q) && q[2].indexOf('V') >= 0)[0]; if (r) { said.push(toDish(r, true)); target = Math.max(target, said.length); } }
    if (fill && meat && !said.some((x) => x.tags.indexOf('V') < 0)) { const r = p.filter((q) => !have(q) && q[2].indexOf('V') < 0)[0]; if (r) { said.push(toDish(r, true)); target = Math.max(target, said.length); } }
    p.filter((r) => !have(r)).forEach((r) => { if (said.length < target) said.push(toDish(r, true)); });
    return { name: COURSE_NAMES[ct], rule: said.length > 1 ? 'Guests choose 1' : 'Served to all', dishes: said };
  });
  const heard = [];
  heard.push({ k: 'Cuisine', v: cuis.length ? cuis.map((k) => CUIS[k].label).join(', ') : 'Not said, so we\'ll use your profile' });
  heard.push({ k: 'Courses', v: courses.map((c) => ({ s: 'Starter', m: 'Main', d: 'Dessert' })[c]).join(' → ') });
  const inc = [].concat(named.s, named.m, named.d).map((r) => r[0]).concat(counts.filter((c) => c.kw).map((c) => c.n + ' ' + c.word));
  if (inc.length) heard.push({ k: 'Must include', v: inc.join(', ') });
  const extra = [];
  if (!wantsFill) {} else if (veg && meat) extra.push('Veggie and meat options'); else if (veg) extra.push('Veggie options in each course'); else if (meat) extra.push('Meat options');
  if (choose) extra.push('Guests choose per course');
  if (diet.length) extra.push('Whole menu ' + diet.map((d) => DIET_LABEL[d].toLowerCase()).join(', '));
  if (extra.length) heard.push({ k: 'Also', v: extra.join(' · ') });
  const added = menu.map((c) => ({ name: c.name.toLowerCase(), n: c.dishes.filter((d) => d.ai).length })).filter((c) => c.n);
  const nAdd = added.reduce((a, c) => a + c.n, 0);
  heard.push({ k: 'We\'ll add', v: nAdd ? nAdd + ' dish' + (nAdd > 1 ? 'es' : '') + ' for ' + added.map((c) => c.name).join(', ').replace(/, ([^,]*)$/, ' and $1') + ', marked Suggested' : 'Nothing. We\'ll just tidy up what you wrote.' });
  return { cuis: useCuis, menu: menu, diet: diet, heard: heard, said: !!String(text || '').trim() };
}
// Suggestions for one course in the editor
function suggestFor(cuis, courseName, existing, diet, page, removed) {
  const ct = COURSE_OF(courseName);
  const names = existing.map((d) => d.n);
  const back = (removed || []).filter((d) => names.indexOf(d.n) < 0 && (diet || []).every((c) => d.tags.indexOf(c) >= 0)).map((d) => ({ dish: d, removed: true }));
  const fresh = pool(cuis, ct).concat(pool(Object.keys(CUIS), ct)).filter((r, i, a) => a.findIndex((q) => q[0] === r[0]) === i).filter((r) => names.indexOf(r[0]) < 0 && !back.some((b) => b.dish.n === r[0]) && fits(r, diet)).map((r) => ({ dish: toDish(r, true), removed: false }));
  const startAt = fresh.length ? (page * 3) % fresh.length : 0;
  const rot = fresh.slice(startAt).concat(fresh.slice(0, startAt));
  return back.concat(rot).slice(0, 3);
}
const FIRE_SPICE = [{"name": "Starters", "rule": "Guests choose 1", "dishes": [{"n": "Suya beef skewers", "d": "Peanut, scotch bonnet, pickled red onion", "tags": []}, {"n": "Charred hispi cabbage", "d": "Yassa onions, toasted cashew", "tags": ["V", "GF"]}]}, {"name": "Main", "rule": "Served to all", "dishes": [{"n": "Slow-roasted lamb shoulder", "d": "Salsa verde, smoky jollof, charred greens", "tags": ["GF"]}]}, {"name": "Dessert", "rule": "Served to all", "dishes": [{"n": "Puff-puff", "d": "Salted caramel, clementine", "tags": ["V"]}]}];
const DIET = [['V', 'Vegetarian'], ['VG', 'Vegan'], ['GF', 'Gluten-free'], ['DF', 'Dairy-free'], ['NF', 'Nut-free']];
const ORDER = (courses) => { const rank = (c) => ({ c: -1, s: 0, m: 1, d: 2 })[COURSE_OF(c.name)]; const known = /start|canap|small|snack|first|main|dessert|sweet|pudding|afters/i; return courses.map((c, i) => ({ c: c, i: i, r: known.test(c.name || '') ? rank(c) : 3 })).sort((a, b) => a.r - b.r || a.i - b.i).map((x) => x.c); };

export { CUIS, PROFILE_CUIS, COURSE_OF, toDish, pool, fits, DIET, DIET_LABEL, FIRE_SPICE, ORDER, tidyTalk, parseBrief, suggestFor };
