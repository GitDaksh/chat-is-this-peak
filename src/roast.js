import { byId } from './catalogue.js';
import { notesFor, pickLine } from './library-notes.js';

// Exact combinations use release-specific IDs. A third film can change the joke.
const exactLineups = {
  'Q108839994|barbie-2023': ['You did both on opening day.', 'Be honest. If the poster next to Barbie had been for a carpet sale, would we have spent Sunday looking at fucking carpets?'],
  'inception-2010|interstellar-2014': ['We got it, Chris.', 'Imagine Christopher Nolan sitting next to you for one of his films. Even he’d lean over and say, “Mate, I know.”'],
  'the-bear-2022|whiplash-2014': ['Why’s everybody got to shout?', 'Some people like jazz. Some people like cooking. You just perk up when a man makes a trainee cry.'],
  'crash-landing-on-you-2019|your-name-2016': ['How far away is your crush?', 'A border, a comet, two different bodies. They work upstairs. Ask them to lunch or give the rest of us some fucking peace.'],
  'yeh-jawaani-hai-deewani-2013|zindagi-na-milegi-dobara-2011': ['Send the deposit.', 'Bunny went to Manali. The lads went to Spain. You made the Goa group, named it, set the photo and waited for somebody else to book.'],
  'breaking-bad-2008|death-note-2006': ['You were rooting for those pricks.', 'Walt says it’s for the family. Light says it’s for justice. Now do the bit where you tell me why you read your ex’s messages.'],
  'kabhi-khushi-kabhie-gham-2001|succession-2018': ['It’s about your dad, isn’t it?', 'An empire, a helicopter, four miserable rich kids. He could save you a lot of viewing time by saying he’s proud of you once.'],
  '3-idiots-2009|whiplash-2014': ['Pick a fucking side.', 'Rancho says grades don’t define you and you clap. A bald prick throws a chair at a teenager and suddenly you’re on his side.'],
  '3-idiots-2009|taare-zameen-par-2007': ['And how did you treat the slow kid?', 'Lovely that you clapped for Rancho and cried for Ishaan. Would the kid who sat next to you at school remember you that way?'],
  'death-note-2006|mean-girls-2004': ['Give me your Notes app.', 'Light had the Death Note. Regina had the Burn Book. I want to see what you wrote the night they went to dinner without you.'],
  'death-note-2006|mean-girls-2004|the-social-network-2010': ['You kept the screenshots.', 'One writes the names down, one makes copies, one puts it online. Whoever left you off that birthday invite should move.'],
  'business-proposal-2022|the-devil-wears-prada-2006': ['Is your boss single or something?', 'One minute you want Miranda to ruin your career, the next you’re dating the CEO. Just once try taking your lunch break outside.'],
  'Q1405126|Q190050': ['What colour did you get the sofa?', 'Bateman wants the business card. Tyler wants to kick his head in for wanting it. Somehow they share a bedroom wall at your place.'],
  'Q180214|whiplash-2014': ['Your piano teacher was right to quit.', 'Bleeding feet, bleeding hands. You got a blister learning the F chord and put the guitar on Marketplace.'],
  'Q108444804|the-bear-2022': ['I asked where you wanted dinner.', 'Apparently somewhere a chef can call me a cunt over a single scallop. I’ll get chips on the way home.'],
  'Q14920425|flower-of-evil-2020': ['Leave their phone where it is.', 'Your two favourite marriages need a homicide detective. Funny how much time your partner spends in the shower in your stories.'],
};

const habits = [
  {
    films: ['whiplash-2014', 'Q180214', 'the-bear-2022', 'the-devil-wears-prada-2006'],
    verdict: ['You’d last one shift.', 'Someone humiliates a kid at work and you call it bringing out their best. Your manager wrote “please revise” and you took lunch in the car.'],
  },
  {
    films: ['death-note-2006', 'breaking-bad-2008', 'Q1392744', 'the-social-network-2010', 'Q1405126'],
    verdict: ['I know which bits you replay.', 'You sat through the people they hurt to get back to the bit where the bastard walks into a room and everybody shuts up.'],
  },
  {
    films: ['moving-2023', 'flower-of-evil-2020', 'spy-family-2022', 'Q191040', 'breaking-bad-2008'],
    verdict: ['Phone face down again?', 'Somebody washes the evidence off their hands and goes home for dinner. You always seem to be rooting for the one doing the lying.'],
  },
  {
    films: ['goblin-2016', 'my-love-from-the-star-2013', 'your-name-2016', 'lovely-runner-2024', 'Q59692464'],
    verdict: ['It shouldn’t take a miracle.', 'Space, time, whole lifetimes to get two people in the same room. Do they have to book a séance to get a coffee with you?'],
  },
  {
    films: ['business-proposal-2022', 'Q13409848', 'Q483493', 'Q482653', 'Q51661554', 'queen-of-tears-2024'],
    verdict: ['Would you still fancy them on the bus?', 'I can see the chemistry too. It’s the bit where the driver holds the back door open and neither of you has to check the fare.'],
  },
  {
    films: ['rockstar-2011', 'tamasha-2015', 'la-la-land-2016', 'wake-up-sid-2009'],
    verdict: ['Must be nice to date you.', 'They do all the listening while you find yourself. Then you thank them by turning the breakup into material.'],
  },
  {
    films: ['yeh-jawaani-hai-deewani-2013', 'zindagi-na-milegi-dobara-2011', 'dil-chahta-hai-2001', 'Q17051888'],
    verdict: ['Who paid for all these trips?', 'Your idea of sorting things out with friends costs a fucking fortune. You could start by giving the petrol money back.'],
  },
  {
    films: ['succession-2018', 'kabhi-khushi-kabhie-gham-2001', 'Q17051888', 'the-godfather-1972', 'Q115947372'],
    verdict: ['Dad liked the other one better.', 'Everybody’s got money. Nobody can finish a meal. There are easier ways to tell us you wanted to hear Dad say “well done.”'],
  },
  {
    films: ['Q46551', 'inception-2010', 'steins-gate-2011', 'Q578595', 'Q1205051'],
    verdict: ['Who are you trying to catch out?', 'You keep picking films with an answer key and watching my face. Starting to think you brought me round to sit a fucking exam.'],
  },
  {
    films: ['hospital-playlist-2020', 'friends-1994', 'reply-1988-2015', 'hometown-cha-cha-cha-2021', 'the-office-us-2005'],
    verdict: ['Try actually going round.', 'You’ll spend six seasons watching friends eat together. Yours suggested dinner on Friday and you put a little heart on the message.'],
  },
];

const readings = {
  time: [
    ['Who’s confused? Just you?', 'Everyone else was following it until you paused and started moving the coasters around.'],
    ['Let it play.', 'You’ve asked what year it is three times. The little date comes up while you’re fucking talking.'],
  ],
  work: [
    ['They don’t pay you for this bit.', 'Even when you get to choose the entertainment you put yourself back on shift. Your boss must love a cheap date.'],
    ['You can go home now.', 'The credits rolled and you started talking about what the manager could do better. On your own fucking sofa.'],
  ],
  craft: [
    ['Go on then. Show us yours.', 'You always have notes for people who’ve actually finished making something.'],
    ['“I liked the framing.”', 'Which shot? No, stay here. You brought up the framing, I want to hear about the fucking framing.'],
  ],
  secrets: [
    ['This is why we tell you last.', 'You treat a mate saying “funny thing happened” like the police have finally given you a case.'],
    ['You were keeping score?', 'I thought we were watching together. Turns out I’ve been sitting next to someone trying to beat the fucking television.'],
  ],
  ambition: [
    ['Must’ve been exhausting for you.', 'So many people training until they drop. You’ve been meaning to start on Monday since about four Mondays ago.'],
    ['Tough coach from that chair.', 'You know exactly where everybody else got lazy. What happened to that thing you said you were working on?'],
  ],
  road: [
    ['How was the trip, actually?', 'All these journeys that change your life. We asked about yours and you showed us sixty photos of the back of your own head.'],
    ['You can say sorry at home.', 'A lot of expensive scenery for conversations most people manage outside the pub.'],
  ],
  power: [
    ['Who gave you the big chair?', 'You fancy yourself good at power games. The waiter took your plate before you’d finished and you thanked him.'],
    ['Put the cigar down.', 'You get to the scene where everybody’s scared of the boss and start sitting a bit differently. We can all see it.'],
  ],
  family: [
    ['Put some more rice on.', 'Loud relatives fighting over dinner is your idea of a good night. You can come to mine. Bring containers if you’re staying for the insults.'],
    ['Go on, say it at dinner.', 'You have a lot to say about what these families keep bottled up for someone who texts their sister from across the same table.'],
  ],
  romance: [
    ['How did your last date end?', 'You’ve got very strong views on how strangers should confess their feelings. Who sent the last text?'],
    ['Give your friends the evening off.', 'Somebody has to sit with you and draft “had a nice time.” Be lovely if any of these romances taught you to do that bit alone.'],
  ],
  peril: [
    ['You’d be home by then.', 'You keep saying where you’d run when things got dangerous. We lost you at a party once because the host didn’t have a cat.'],
    ['So this is you unwinding?', 'Thirty seconds of silence and you start looking at your phone. Somebody has to be in immediate danger to get an evening with you.'],
  ],
  home: [
    ['They’d ask for the key back.', 'You talk about these people like you live there. I bet you’d eat what’s in the fridge and never replace the milk.'],
    ['Look up a second.', 'You like a room full of people who know each other well. There are three sitting here and you just shushed them.'],
  ],
  crew: [
    ['We did invite you.', 'You want friends who’d drop everything to come round. Last time we asked you out, you waited to see who else was going.'],
    ['You’d be holding the phone.', 'When you picture yourself in these groups, who exactly is taking the photo? Yeah. There’s your part.'],
  ],
};

const contrasts = [
  ['romance', 'peril', 'That sounds like a shit date.', 'You want butterflies so badly you’ll accept the feeling you get when you realise they drive like a prick.'],
  ['work', 'romance', 'Please stop hanging round the office.', 'A person paid to be polite to you has laughed at one joke and I can already feel us heading into season two.'],
  ['home', 'road', 'Book the window seat.', 'You love leaving everything behind as long as the place has the same breakfast you eat at home.'],
  ['ambition', 'work', 'Do you ever get a day off?', 'Even your night in has a bloke telling somebody to try harder. Must save your boss a fortune.'],
  ['family', 'secrets', 'Ask your auntie.', 'You fancy a mystery involving three siblings and a lie that lasted years. Just ask why nobody talks to the cousin in Canada.'],
  ['home', 'ambition', 'It was meant to be a night in.', 'We sat down to relax and now you want to rank everybody. Even the person making tea is apparently up for review.'],
];

function readLineup(ids, films, notes, key) {
  if (exactLineups[key]) return exactLineups[key];
  // One recognisable pair shouldn't drown out three unrelated picks.
  let most = films.length / 2;
  let closest;
  for (const habit of habits) {
    const count = ids.filter(id => habit.films.includes(id)).length;
    if (count > most) {
      most = count;
      closest = habit;
    }
  }
  if (closest) return closest.verdict;
  const director = films[0].director;
  if (director && director.length <= 36 && films.every(film => film.director === director)) {
    return pickLine(key, [
      ['Anyone else get a go?', 'I said bring your favourites. You brought ' + director + '’s CV. Which one were you actually trying to put on?'],
      ['Are you on the payroll?', 'I found one film by ' + director + ' a bit slow. Shall I get my coat now or do you need an hour to tell me why?'],
    ]);
  }
  const scores = Object.keys(readings).map(theme => ({
    theme,
    count: notes.filter(note => note.themes.includes(theme)).length,
    primary: notes.filter(note => note.themes[0] === theme).length,
  })).sort((a, b) => b.count - a.count || b.primary - a.primary);
  const best = scores[0];
  if (best.count > films.length / 2) return pickLine(key, readings[best.theme]);
  const contrast = contrasts.find(([x, y]) => notes.some((a, i) => a.themes.includes(x) &&
    notes.some((b, j) => i !== j && b.themes.includes(y))));
  if (contrast) return contrast.slice(2);
  if (best.count >= 2) return pickLine(key, readings[best.theme]);
  return pickLine(key, [
    ['Which one was for our benefit?', 'Funny how long you spent on the pick you said you “didn’t really care about.”'],
    ['You pick last next time.', 'We asked what you wanted to watch. At this point even the people who said “anything” have gone home.'],
  ]);
}

export function makeRoast(ids) {
  if (!Array.isArray(ids) || ids.length < 1 || ids.length > 5 ||
      new Set(ids).size !== ids.length || !Array.from(ids).every(id => byId.has(id))) return null;
  const films = ids.map(id => byId.get(id));
  const notes = films.map(notesFor);
  if (films.length === 1) return { headline: notes[0].headline, punchline: notes[0].closer };

  const key = [...ids].sort().join('|');
  const [headline, punchline] = readLineup(ids, films, notes, key);
  return { headline, punchline };
}
