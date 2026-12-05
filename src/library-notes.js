import { criticNotes } from './critic-notes.js';

// A solo punchline for each genre. The themes also let a mixed lineup find a shared joke.
const profiles = {
  'time travel': [['time', 'peril'], 'You missed one text and somehow the solution involves a second timeline.'],
  'sci-fi': [['peril', 'time'], 'A whole universe to explore and you still brought the same three opinions from Earth.'],
  fantasy: [['road', 'peril'], 'You know the royal bloodline by heart. What’s your neighbour’s name?'],
  horror: [['peril', 'secrets'], 'You paid to get scared in your own house. The electricity bill does that for free.'],
  mystery: [['secrets', 'craft'], 'The detective has fingerprints. You have a hunch about the guy with the little hat.'],
  crime: [['secrets', 'power'], 'One heist and suddenly you’re explaining how you’d do it. You lose your keys indoors.'],
  thriller: [['peril', 'secrets'], 'You call this unwinding. Your jaw has been clenched since the studio logo.'],
  sports: [['ambition', 'crew'], 'A stirring tribute to human endurance, watched horizontally with snacks.'],
  war: [['peril', 'power'], 'You asked for the remote with the gravity of someone requesting air support.'],
  romance: [['romance', 'home'], 'All those big feelings and your own crush still has to work with a fire emoji.'],
  music: [['craft', 'crew'], 'Somewhere under your backing vocals, there’s an entire professional soundtrack.'],
  adventure: [['road', 'peril'], 'You crave the open road, provided nobody takes your seat on the sofa.'],
  action: [['peril', 'ambition'], 'They did their own stunts. You asked someone else to get the charger.'],
  history: [['power', 'time'], 'You know who ruled in 1642. Still no idea whose turn it is to do the dishes.'],
  family: [['family', 'home'], 'You adopted a whole fictional household. Your actual family would love a reply.'],
  comedy: [['crew', 'home'], 'Laughing before the punchline again. Lovely of you to provide spoilers in real time.'],
  drama: [['home', 'secrets'], 'You organised a quiet night in and invited everybody else’s problems.'],
  cinema: [['craft', 'home'], 'We gave you the aux cord once and now there’s a compulsory screening.'],
};

const directorLines = {
  'Christopher Nolan': 'You’d ask the popcorn guy to explain the timeline, but you’re afraid he understood it.',
  'Karan Johar': 'You want emotional honesty, three outfit changes and a wind machine. For a first date.',
  'Sanjay Leela Bhansali': 'Your love language is eye contact across a room that cost more than your entire postcode.',
  'Rohit Shetty': 'You see a parked car and feel mildly disappointed it’s still on the ground.',
  'Farah Khan': 'Your idea of keeping things low-key apparently requires backup dancers.',
  'Satoshi Kon': 'You blinked once. Now you need a friend to confirm which part actually happened.',
  'Hayao Miyazaki': 'A stranger made animated eggs look delicious and now you have standards for breakfast.',
  'Wes Anderson': 'You straightened the cushions before pressing play. Be honest.',
  'David Fincher': 'You call it mood lighting. Everybody else is looking for the switch.',
  'Michael Bay': 'A conversation ended without an explosion. You checked if the soundbar was working.',
  'Alfred Hitchcock': 'A perfectly normal staircase and you’ve already decided someone needs a lawyer.',
};

export function notesFor(film) {
  if (criticNotes[film.id]) return criticNotes[film.id];
  const [themes, closer] = profiles[film.genre];
  return { themes, closer: directorLines[film.director] || closer };
}
