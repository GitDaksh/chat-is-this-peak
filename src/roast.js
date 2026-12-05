import { byId } from './catalogue.js';
import { notesFor } from './library-notes.js';

// The order breaks ties in favour of more specific connections, such as time travel.
const readings = [
  ['time', 'Calendar privileges revoked.', 'Your friends asked what time the film starts. You handed them a diagram.', 'It’s a movie night until somebody asks which Tuesday.'],
  ['work', 'Off duty, allegedly.', 'You closed the work laptop, put your feet up and found another shift to supervise.', 'I hope you claimed those hours.'],
  ['craft', 'Notes app auteur.', 'You’re one screening away from telling the group chat you’ve been “working on something.”', 'Let me guess. You also have a project you’re nearly ready to tell us about.'],
  ['secrets', 'Trust issues in 4K.', 'You say you love a good character. You appear to prefer two characters sharing one alibi.', 'I’ll put the remote down slowly so you don’t dust it for prints.'],
  ['ambition', 'Leisure, competitively.', 'You call this taking a break. Your break appears to have a qualifying round.', 'Even the interval has a training schedule.'],
  ['road', 'Itinerary pending.', 'You could try talking about your feelings at home. Apparently the luggage has to come too.', 'By the time anyone says what they mean, somebody owes a baggage fee.'],
  ['power', 'Promoted to red flag.', 'Someone asked who gets the remote and you’ve commissioned two succession plans.', 'I understand now why we had to vote on who gets the armchair.'],
  ['family', 'Family meeting survivor.', 'A family could say what it means over dinner. You would demand your ticket money back.', 'I’m putting you in charge of seating at the next family function.'],
  ['romance', 'Professional third wheel.', 'You’ve given these people more quality time as a couple than they’ve managed to give each other.', 'Somewhere in here two adults could send one clear text. You’d hate that.'],
  ['peril', 'Certified safety hazard.', 'I asked what helps you wind down. You’ve handed me two separate evacuation plans.', 'I’ve marked the exits. You can keep the remote.'],
  ['home', 'Has a spare key.', 'You’ve adopted whole households through a screen. At least offer to do the dishes.', 'By now the neighbours must think you live there.'],
  ['crew', 'Group chat administrator.', 'Your ideal night alone seems to require at least six people with a scheduling problem.', 'Someone has to chase these people for a date that works. I nominate you.'],
];

const contrasts = [
  ['ambition', 'work', 'Annual review enthusiast.', 'Your escape from deadlines comes with both a manager and a marking scheme. I’d be afraid to ask for a day off.', 'You’ve turned movie night into an unpaid internship with an entrance exam.'],
  ['home', 'road', 'Homebody with air miles.', 'One half of you puts the kettle on. The other has already dragged the sofa to departures.', 'I hope the kettle fits in your hand luggage.'],
  ['work', 'road', 'Out of office-ish.', 'You set an out-of-office reply and took the office on holiday with you.', 'Someone is answering emails from that departure lounge.'],
  ['romance', 'peril', 'Love in emergency mode.', 'Your perfect date seems to involve chemistry and a clearly marked emergency exit.', 'I’ve booked a table for two beside the fire escape.'],
  ['home', 'ambition', 'Cosy with a leaderboard.', 'You asked for a little comfort and immediately introduced a scoring system.', 'You’d turn putting the kettle on into a qualifying event.'],
  ['work', 'romance', 'An HR original.', 'Somewhere between falling in love and clocking in, you’ve made this a matter for HR.', 'I’m going to need the employee handbook for the interval.'],
  ['crew', 'power', 'Elected by the group chat.', 'You want a tight-knit group of friends. You also want to know who has veto power.', 'I assume the group chat has a constitution.'],
  ['secrets', 'home', 'Neighbourhood investigator.', 'You’d like to know the neighbours, ideally through a one-way mirror.', 'That welcome basket is going to include a background check.'],
];
const wild = ['Double-feature menace.', 'You put these on the same bill, looked a friend in the eye and said “trust me.” I’d like to hear from the friend.', 'I’d pay for a recording of the conversation that got these two on the same bill.'];

function readPair(first, second) {
  const a = notesFor(first).themes;
  const b = notesFor(second).themes;
  const shared = readings.findIndex(([theme]) => a.includes(theme) && b.includes(theme));
  if (shared >= 0) {
    const [, headline, lead, follow] = readings[shared];
    return { films: [first, second], headline, lead, follow, score: 100 + readings.length - shared };
  }
  const contrast = contrasts.find(([x, y]) =>
    (a.includes(x) && b.includes(y)) || (a.includes(y) && b.includes(x)));
  const [headline, lead, follow] = contrast ? contrast.slice(2) : wild;
  return { films: [first, second], headline, lead, follow, score: contrast ? 40 : 0 };
}

function sentence(text) {
  return text[0].toUpperCase() + text.slice(1) + '.';
}

export function makeRoast(slots) {
  if (!Array.isArray(slots) || slots.length !== 5 || new Set(slots).size !== 5 ||
      !Array.from(slots).every(id => byId.has(id))) return null;
  // Favourite slots carry no ranking. The fifth slot always owns the last word.
  const [a, b, c, d] = slots.slice(0, 4).sort().map(id => byId.get(id));
  const partitions = [
    [readPair(a, b), readPair(c, d)],
    [readPair(a, c), readPair(b, d)],
    [readPair(a, d), readPair(b, c)],
  ];
  const strength = pairs => pairs[0].score + pairs[1].score;
  const strongest = partitions.sort((left, right) => strength(right) - strength(left))[0];
  const [lead, follow] = strongest.sort((left, right) => right.score - left.score);
  const cues = ([left, right]) => [
    notesFor(left).cue, notesFor(right, left.genre === right.genre).cue,
  ];
  const [first, second] = cues(lead.films);
  const [third, fourth] = cues(follow.films);
  const comfort = byId.get(slots[4]);
  return {
    headline: lead.headline,
    lead: { titles: lead.films.map(film => film.title), text: sentence(first) + ' ' + sentence(second) + ' ' + lead.lead },
    doubleBill: { titles: follow.films.map(film => film.title), text: sentence(third + ', followed by ' + fourth) + ' ' + follow.follow },
    comfort: { title: comfort.title, text: notesFor(comfort).closer },
  };
}
