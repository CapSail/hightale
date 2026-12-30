// How they get better between fights. What a fight takes out of them stays taken until something here mends it.
// win: the share of their health they get back by seeing to each other after a win (gentle: with Gentler fights on). down: the least anybody has after a won fight, or after falling in one they left. fled: what is left after crawling away from a lost one. rest: how many fights they must win between one sit down and the next. sit: how much of their health a sit down gives back
// again, more: getting up to try a lost fight again. The first time they have at least this share of their health, and more each time after, so nobody can be stuck on a fight they walked into half dead
// stone: how many fights they must win before the same statue will mend them again. It never makes them wait if there is nothing left to eat in the satchel
export const MEND = { win: 0, gentle: 0.2, down: 0.2, fled: 0.3, rest: 3, sit: 0.5, again: 0.8, more: 0.1, stone: 3 };
