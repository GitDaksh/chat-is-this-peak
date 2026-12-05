import { criticNotes } from './critic-notes.js';

// Cues are noun phrases so they read naturally in either half of a double feature.
const profiles = {
  'time travel': ['time', 'peril', 'a timetable that needs its own timetable', 'You hit replay. In fairness, that might be how the timeline works.'],
  'sci-fi': ['peril', 'time', 'a quiet night somewhere beyond the reach of customer support', 'Have you tried one evening on this planet? The snacks are already here.'],
  fantasy: ['road', 'peril', 'a detour through an entirely different world', 'You know the way there better than the route to your dentist.'],
  horror: ['peril', 'secrets', 'a bedtime selection that requires leaving a light on', 'You know exactly when to cover your eyes. At this point it’s choreography.'],
  mystery: ['secrets', 'craft', 'a watch party with a designated note-taker', 'You still pause for clues. Who exactly are you trying to beat this time?'],
  crime: ['secrets', 'power', 'a little light reading of the evidence', 'You could give testimony from memory. Please let the jury go home.'],
  thriller: ['peril', 'secrets', 'the viewing equivalent of checking the lock twice', 'You already know what happens and you’re still gripping my armrest.'],
  sports: ['ambition', 'crew', 'a night off with surprisingly strict qualifying standards', 'Back for another training session? Remarkable dedication from someone in slippers.'],
  war: ['peril', 'power', 'the kind of movie night that comes with a briefing', 'Other people make tea to decompress. You check the chain of command.'],
  romance: ['romance', 'home', 'two people whose emotional availability is now your business', 'Six viewings in and you’re still the most invested person in this relationship.'],
  music: ['craft', 'crew', 'a sitting-room performance with extremely committed backing vocals', 'I know this is your comfort watch. The neighbours know the chorus.'],
  adventure: ['road', 'peril', 'an expedition organised entirely from the sofa', 'You packed snacks for a journey you could navigate with your eyes shut.'],
  action: ['peril', 'ambition', 'a relaxing evening with a suspiciously high insurance premium', 'Your pulse calls this cardio. Your step count has filed an objection.'],
  history: ['power', 'time', 'an evening that counts toward your unofficial history degree', 'There’s a point where knowing all the dates just makes you the tour guide.'],
  family: ['family', 'home', 'an emotional-support blanket with opening credits', 'I see you’ve saved your favourite people a permanent seat on the sofa.'],
  comedy: ['crew', 'home', 'an audience member laughing half a second ahead of the punchline', 'Yes, the line is coming. Please allow the people on screen to say it.'],
  drama: ['home', 'secrets', 'other people’s feelings booked into your evening', 'You already know whose feelings get hurt. You brought a spare tissue for yourself.'],
  cinema: ['craft', 'home', 'a screening with a suspiciously enthusiastic programmer', 'I see the film club voted. Attendance was one and the decision was unanimous.'],
};

const secondCues = {
  'time travel': 'a second appointment with yesterday',
  'sci-fi': 'an evening commute measured in light-years',
  fantasy: 'another world to memorise before anyone can press play',
  horror: 'a deeply personal disagreement with the idea of winding down',
  mystery: 'several suspects and a sofa detective eating all the popcorn',
  crime: 'a surprising amount of paperwork for a night off',
  thriller: 'a film you apparently measure in nail beds',
  sports: 'another chance to coach from a seated position',
  war: 'a screening you seem prepared to debrief afterwards',
  romance: 'a matter of the heart you have generously agreed to supervise',
  music: 'a second opportunity to demonstrate your command of the soundtrack',
  adventure: 'another perfectly good excuse to postpone unpacking',
  action: 'a considerable test of the downstairs neighbour’s patience',
  history: 'another decade you apparently have strong opinions about',
  family: 'a second household with your name on the seating chart',
  comedy: 'a repeat offender in the group chat quotation department',
  drama: 'another evening of unpaid emotional overtime',
  cinema: 'a second booking at the world’s smallest film society',
};

export function notesFor(film, alternate = false) {
  if (criticNotes[film.id]) return criticNotes[film.id];
  const [primary, secondary, observation, punchline] = profiles[film.genre];
  const credit = film.director || film.year;
  return {
    themes: [primary, secondary],
    cue: (alternate ? secondCues[film.genre] : observation) + ' (' + credit + ')',
    closer: '“' + film.title + '” (' + film.year + ') again? ' + punchline,
  };
}
