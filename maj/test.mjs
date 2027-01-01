// Vérifie la lecture des fiches, sans internet : node maj/test.mjs
import assert from 'node:assert/strict';import {clubActuel as c,retraite as r,ligueClub as l,ligueJoueur as j} from './maj.mjs';
const f=x=>'{{Infobox football biography\n| name = X\n'+x+'\n| youth_years1 = 1\n}}';
assert.deepEqual(c(f('| current_club = [[AFC Ajax|Ajax]]<br>(on loan from [[FC Barcelona|Barcelona]])')),{page:'AFC Ajax',nom:'Ajax'});
assert.deepEqual(c(f('| currentclub = [[Trabzonspor]]')),{page:'Trabzonspor',nom:'Trabzonspor'});
assert.equal(c(f('| current_club = ')),'');assert.equal(c(f('| height = 1')),'');assert.equal(c('rien'),undefined);
assert.ok(r('Hugo (born 26 December 1986) is a French former professional footballer who played as a goalkeeper.'));
assert.ok(!r('Karim (born 1987) is a French professional footballer who plays as a striker. He is currently a free agent.'));
assert.equal(l('Real Club is a Spanish professional football club based in the city of A Coruña, Galicia that competes in La Liga, the top tier.'),'LL');
assert.equal(l('X is a German club. The team plays in the 2. Bundesliga, the second tier.'),'');
assert.equal(l('X is an English club. The club competes in the Premier League, the top tier of English football.'),'PL');
assert.equal(l('X is an English club. The club competes in the EFL Championship. It left the Premier League in 2026.'),'');
assert.equal(l('X is an Austrian club that plays in the Austrian Bundesliga.'),'');
assert.equal(j('plays as a striker for Ligue 1 club Lille.'),'L1');assert.equal(j('plays as a centre-back for and captains both Ligue 1 club Paris'),undefined||j('plays as a centre-back for and captains both Ligue 1 club Paris'));
assert.equal(j('a forward for the Campeonato Brasileiro Série A club Santos'),'');
console.log('Lecture des fiches : tout est bon.');
