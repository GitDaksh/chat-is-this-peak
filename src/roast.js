import { byId } from './catalogue.js';
import { notesFor, pickLine } from './library-notes.js';

const readings = {
  time: ['Time crime against cinema.', [
    'You said the timeline was obvious. I watched you lose a full minute to a door marked PULL.',
    'You drew a timeline on the back of a receipt. Even the waiter would rather stay confused than ask what it means.',
  ]],
  work: ['Bootlicker after hours.', [
    'You clocked out and put on somebody else’s shift. HR owes you overtime for sucking this much corporate dick off the clock.',
    'You’ve eroticised the performance review. Somewhere a middle manager just woke up smiling and doesn’t know why.',
  ]],
  craft: ['Letterboxd’s noise complaint.', [
    'Your director’s commentary has one listener. It’s me, and I’m a JPEG contractually prevented from leaving.',
    'You said “the framing” and made a little rectangle with your fingers. I owe the person sitting behind you an apology.',
  ]],
  secrets: ['Detective Full of Shit.', [
    'You accused every character including a fucking lamp. Mathematically, yes, you did “call it.”',
    'You clocked one red herring and now nobody can piss during movie night without establishing an alibi.',
  ]],
  ambition: ['Grindset, horizontal.', [
    'All these people busting their asses so you can whisper “literally me” with biscuit crumbs in your belly button.',
    'You clip the training montages for motivation. Your most consistent streak is hitting Skip Intro.',
  ]],
  road: ['Baggage claim rejected you.', [
    'Everybody has to cross a continent to express a feeling. You could save the planet by sending one fucking text.',
    'You romanticise getting lost together. Last time Maps rerouted you, the passengers started drafting witness statements.',
  ]],
  power: ['Temu Machiavelli.', [
    'You think you’d thrive in a succession crisis. You lost admin privileges in a WhatsApp group with four people.',
    'One dynasty drama and you’re moving like a king. Your mum still has to approve the streaming add-on.',
  ]],
  family: ['Thanksgiving’s blocked caller.', [
    'You call generational trauma “cosy.” I’m starting to understand why your family puts the good plates away before you arrive.',
    'You want blood feuds at the dinner table but lost your shit when your cousin took the crispy potato.',
  ]],
  romance: ['Delusion, party of one.', [
    'One honest text would wipe out half your watchlist. Thank fuck nobody in these scripts has your screen time.',
    'You’ve officiated twelve fictional weddings. Your own love life is a screenshot being passed around for a second opinion.',
  ]],
  peril: ['Adrenaline on parental controls.', [
    'Every pick needs an evacuation plan. You ask someone to taste the salsa first in case it’s the medium one.',
    'You called this lineup “a chill night.” The last time the doorbell rang without warning you hid behind the fridge.',
  ]],
  home: ['Evicted by fictional people.', [
    'You keep calling these characters family. They’ve turned the lights off and are waiting for you to stop knocking.',
    'You’ve spent enough nights in these fictional homes to owe rent. Even the laugh track groans when you come in.',
  ]],
  crew: ['Unclaimed plus-one.', [
    'You picked all these found families and somehow every single one would hand you the phone to take the group photo.',
    'You love an ensemble cast because nobody can mute the spare friend. Real life recently patched that bug.',
  ]],
};

const contrasts = [
  ['romance', 'peril', 'Fuck, marry, evacuate.', 'You want a candlelit dinner with two exits and a getaway driver. A second date is mercifully unlikely.'],
  ['work', 'romance', 'Horny for a calendar invite.', 'You tried to schedule sexual tension on Outlook. Both attendees selected “decline and do not send a response.”'],
  ['home', 'road', 'Dora the DoorDash Explorer.', 'You yearn for faraway lands, specifically the bit where a guy on a bike brings them up to your flat.'],
  ['ambition', 'work', 'LinkedIn’s sweatiest little soldier.', 'You built a vision board for burnout. The CEO is buying a second boat in honour of whatever the fuck is wrong with you.'],
  ['family', 'secrets', 'Pass the salt and the warrant.', 'You want a family dinner and a criminal investigation. Read the family WhatsApp out loud and save the rental fee.'],
  ['home', 'ambition', 'Try-hard in slippers.', 'A cosy night in, but somehow the sofa has KPIs. Your cushions have voted to unionise.'],
];

// Exact double bills use sorted catalogue IDs, so a remake or an extra pick
// cannot accidentally inherit a joke written for two particular films.
const doubleBills = {
  'Q108839994|barbie-2023': ['Barbenheimer’s unpaid intern.', 'Two posters on a bus stop and you took orders. A third ad for haemorrhoid cream would’ve ruined your fucking weekend.'],
  'inception-2010|interstellar-2014': ['IMAX custody battle.', 'Christopher Nolan could film a ceiling fan for three hours and you’d call the fourth blade an unreliable narrator.'],
  'the-bear-2022|whiplash-2014': ['Yes, chef. Faster, chef.', 'A man screams at a drummer. A man screams at a sandwich. Your safe word is apparently “prestige television.”'],
  'crash-landing-on-you-2019|your-name-2016': ['Air traffic wants a word.', 'A comet and a border violation to get two people together. Your crush sent “hey” and it took three friends to draft “hey.”'],
  'yeh-jawaani-hai-deewani-2013|zindagi-na-milegi-dobara-2011': ['Goa poll still at zero.', 'Spain. Manali. Your greatest journey was scrolling back nine months to find the Goa poll you also didn’t vote on.'],
  'breaking-bad-2008|death-note-2006': ['God complex, free trial.', 'Two guys get a special talent and become fucking unbearable. You bought a mechanical keyboard and skipped straight to part two.'],
  'kabhi-khushi-kabhie-gham-2001|succession-2018': ['Nepo baby, no inheritance.', 'Two dynasties fight over billions. Your family’s succession crisis is who gets Mum’s Prime account when she changes the password.'],
};

// Use the whole lineup. A theme appearing in four picks beats a more specific
// connection between just two. Primary themes break otherwise equal scores.
export function makeRoast(ids) {
  if (!Array.isArray(ids) || ids.length < 1 || ids.length > 5 ||
      new Set(ids).size !== ids.length || !Array.from(ids).every(id => byId.has(id))) return null;
  const films = ids.map(id => byId.get(id));
  const notes = films.map(notesFor);
  if (films.length === 1) {
    const [note] = notes;
    return { headline: note.headline, punchline: note.closer };
  }
  const lineupKey = [...ids].sort().join('|');
  const doubleBill = doubleBills[lineupKey];
  if (doubleBill) return { headline: doubleBill[0], punchline: doubleBill[1] };
  const scores = Object.keys(readings).map(theme => ({
    theme,
    count: notes.filter(note => note.themes.includes(theme)).length,
    primary: notes.filter(note => note.themes[0] === theme).length,
  })).sort((a, b) => b.count - a.count || b.primary - a.primary);
  const themeVerdict = theme => [readings[theme][0], pickLine(lineupKey, readings[theme][1])];
  let lines;
  const director = films[0].director;
  if (director && director.length <= 36 && films.every(film => film.director === director)) {
    lines = ['Get off the director’s lap.', pickLine(lineupKey, [
      director + ' has fans, has critics, and now has a very good reason to close the blinds.',
      'If ' + director + ' filmed a parking meter for nine hours, you’d clap when the ticket expired.',
    ])];
  } else if (scores[0].count > films.length / 2) {
    lines = themeVerdict(scores[0].theme);
  } else {
    const differentPicksShare = (x, y) => notes.some((a, i) => a.themes.includes(x) &&
      notes.some((b, j) => i !== j && b.themes.includes(y)));
    const contrast = contrasts.find(([x, y]) => differentPicksShare(x, y));
    const cues = notes.map(note => note.cue);
    if (films.length === 2 && cues.every(Boolean) && cues.join('').length <= 90) {
      const [a, b] = cues.sort();
      lines = [contrast?.[2] || 'The remote wants asylum.',
        a[0].toUpperCase() + a.slice(1) + ' and ' + b + '. Even autoplay said “fuck this.”'];
    } else if (contrast) lines = contrast.slice(2);
    else if (scores[0].count >= 2) lines = themeVerdict(scores[0].theme);
    else lines = ['Your algorithm wants severance.', pickLine(lineupKey, [
      'I fed this lineup to a recommendation engine. It recommended seeing other people.',
      'You’ve curated a tasting menu from stuff you found in the cinema carpet. The sommelier is a pigeon.',
    ])];
  }
  return { headline: lines[0], punchline: lines[1] };
}
