import { byId } from './catalogue.js';
import { notesFor } from './library-notes.js';

const readings = {
  time: ['Calendar privileges revoked.', 'Someone asked what time movie night starts. You sent them a diagram.'],
  work: ['Off duty, allegedly.', 'You closed the work laptop and found another shift to supervise.'],
  craft: ['Notes app auteur.', 'Your friends asked if it was good. You made them sit through the director’s commentary. Yours.'],
  secrets: ['Trust issues in 4K.', 'You pause to investigate the waiter. He’s in the credits as “Waiter.”'],
  ambition: ['Leisure, competitively.', 'Even your idea of a day off has a qualifying round.'],
  road: ['Itinerary pending.', 'Imagine talking about your feelings before somebody pays a baggage fee.'],
  power: ['Promoted to red flag.', 'Your flatmates just wanted the remote. Why are there succession plans?'],
  family: ['Family meeting survivor.', 'These people could try one honest dinner. You’d ask for a refund.'],
  romance: ['Professional third wheel.', 'Two adults could fix this with one text. You’d report it as a spoiler.'],
  peril: ['Certified safety hazard.', 'You said “something relaxing” and picked a lineup with designated evacuation routes.'],
  home: ['Has a spare key.', 'You’ve spent enough time in these fictional households to owe somebody rent.'],
  crew: ['Group chat administrator.', 'Your ideal night alone requires an ensemble cast and a shared calendar.'],
};

const contrasts = [
  ['romance', 'peril', 'Date night. Bring a helmet.', 'Table for two, somewhere romantic, within sprinting distance of a fire exit.'],
  ['work', 'romance', 'An HR original.', 'The chemistry is great. Unfortunately I’ll need both of you to sign this form.'],
  ['home', 'road', 'Homebody with air miles.', 'You want to see the world. Can the sofa get a window seat?'],
  ['ambition', 'work', 'Unpaid intern of the month.', 'You turned a night off into a performance review and still brought your own snacks.'],
  ['family', 'secrets', 'Dinner needs a lawyer.', 'Pass the salt, then tell the table exactly where you were last Tuesday.'],
  ['home', 'ambition', 'Cosy with a leaderboard.', 'I put the kettle on. You asked for my personal best.'],
];

// Use the whole lineup. A theme appearing in four picks beats a more specific
// connection between just two. Primary themes break otherwise equal scores.
export function makeRoast(ids) {
  if (!Array.isArray(ids) || ids.length < 1 || ids.length > 5 ||
      new Set(ids).size !== ids.length || !Array.from(ids).every(id => byId.has(id))) return null;
  const films = ids.map(id => byId.get(id));
  const notes = films.map(notesFor);
  if (films.length === 1) {
    const [note] = notes;
    return { headline: note.headline || readings[note.themes[0]][0], punchline: note.closer };
  }
  const scores = Object.keys(readings).map(theme => ({
    theme,
    count: notes.filter(note => note.themes.includes(theme)).length,
    primary: notes.filter(note => note.themes[0] === theme).length,
  })).sort((a, b) => b.count - a.count || b.primary - a.primary);
  let lines;
  const director = films[0].director;
  if (director && director.length <= 36 && films.every(film => film.director === director)) {
    lines = ['Found the fan account.', 'Does ' + director + ' know you’ve made this relationship public?'];
  } else if (scores[0].count > films.length / 2) {
    lines = readings[scores[0].theme];
  } else {
    const differentPicksShare = (x, y) => notes.some((a, i) => a.themes.includes(x) &&
      notes.some((b, j) => i !== j && b.themes.includes(y)));
    const contrast = contrasts.find(([x, y]) => differentPicksShare(x, y));
    const cues = notes.map(note => note.cue);
    if (films.length === 2 && cues.every(Boolean) && cues.join('').length <= 90) {
      const [a, b] = cues.sort();
      lines = [contrast?.[2] || 'Double-feature menace.',
        a[0].toUpperCase() + a.slice(1) + ' and ' + b + '. Who gave you the remote?'];
    } else if (contrast) lines = contrast.slice(2);
    else if (scores[0].count >= 2) lines = readings[scores[0].theme];
    else lines = ['Remote custody battle.', 'I’d ask what these picks have in common. Apparently it’s your Wi-Fi password.'];
  }
  return { headline: lines[0], punchline: lines[1] };
}
