// Instagram Caption Generator
const c = (units, from, to, extra = {}) => ({ t: 'conv', units, from, to, ...extra });

const CAPS = {
  Travel: ['Collecting moments, not things.', 'Adventure is calling and I must go.', 'Lost in the right direction.', 'Wanderlust and city dust.', 'Take only memories, leave only footprints.'],
  Food: ['Life is short, eat the dessert first.', 'Good food, good mood.', 'All you need is love and a good meal.', 'Fork yeah!', 'Eat well, laugh often.'],
  Selfie: ['Be yourself; everyone else is already taken.', 'Just a little glow-up.', 'Confidence looks good on you.', 'Currently loving the me I am becoming.', 'Smile — it is the key that fits everyone’s lock.'],
  Friends: ['Friends are the family we choose.', 'Good times and tan lines with my favorite people.', 'Better together.', 'Making memories with my crew.', 'Life is better with friends by your side.'],
  Motivation: ['Dream big, work hard, stay humble.', 'Progress, not perfection.', 'The best view comes after the hardest climb.', 'Do it with passion or not at all.', 'Small steps every day.'],
  Funny: ['I’m not lazy, I’m on energy-saving mode.', 'Plot twist: I actually enjoyed it.', 'Running on caffeine and chaos.', 'Sorry, I can’t. I have plans with my couch.', 'Adulting is hard. Can I go back to nap time?'],
};
const captions = {
  t: 'custom',
  mount(root, { $ }) {
    const cat = $('select', {}, Object.keys(CAPS).map((c) => $('option', { value: c }, c)));
    const big = $('div', { class: 'mt-big' });
    const gen = () => { const l = CAPS[cat.value]; big.textContent = l[Math.floor(Math.random() * l.length)]; };
    const copy = $('button', { type: 'button', onclick: () => navigator.clipboard?.writeText(big.textContent) }, 'Copy');
    cat.addEventListener('change', gen);
    root.append($('div', { class: 'mt-flex' }, $('div', {}, $('label', {}, 'Category'), cat), $('button', { type: 'button', onclick: gen }, 'Generate caption'), copy), big);
    gen();
  },
};

// ---- Kruskal-Wallis ----

export default captions;
