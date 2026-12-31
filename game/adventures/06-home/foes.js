const b = (name, pow, o = {}) => ({ name, pow, ...o }), big = (name, pow, o = {}) => ({ name, pow, big: true, wind: 1, ...o });
const sprout = { name: 'A loyal vegetable', art: 'flower', hp: 80, atk: 26, def: 3, spd: 12, nerve: 1, weak: ['claw', 'wind'], moves: [b('Salute', 0.7), b('Trip up', 0.8)] };
export const FOES = {
  sprout,
  pumpking: { boss: true, hint: 'He crowns more of them if you let him. Sweep the small ones, and wall it when he Rolls.', name: 'King Pumpkin', turns: 2, art: 'pumpking', size: 1.5, hp: 430, atk: 36, def: 9, spd: 7, nerve: 4, weak: ['claw', 'thorn'], moves: [b('Decree', 0.9), { name: 'Arise, Sir Somebody', call: { kind: 'sprout', ...sprout } }, big('Roll', 2.4)], half: [{ name: 'Put the crown straight', t: 'self', shield: 2 }, big('Roll', 2.4), b('Seeds everywhere', 0.6, { t: 'all' })] },
};
export const FIGHTS = {
  h_wheel: { xp: 90, foes: ['jelly', 'bee', 'bee'], lv: 5, mul: [2.63, 1.29], hint: 'Moonlight goes straight through jelly. Teeth do not.', ask: 'One tough, two quick.' },
  h_pump: { xp: 230, foes: ['pumpking', 'sprout'], lv: 12, mul: [1.05, 3.41, 0.68], boss: true, ask: 'Boss. He calls for help.' },
};
