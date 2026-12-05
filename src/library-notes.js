import { criticNotes } from './critic-notes.js';

// The same pick or sorted lineup always gets the same line, including after a reload.
export function pickLine(key, lines) {
  let hash = 0;
  for (const character of key) hash = (Math.imul(hash, 31) + character.codePointAt(0)) >>> 0;
  return lines[hash % lines.length];
}

const profiles = {
  'time travel': [['time', 'peril'], 'Yesterday blocked you.', [
    'Infinite timelines and somehow you’re the annoying bastard pausing to explain causality in every single one.',
    'You’d invent time travel to win an argument in the shower. You’d go back twice and still fuck up the delivery.',
  ]],
  'sci-fi': [['peril', 'time'], 'First contact went badly.', [
    'Aliens scanned Earth for intelligent life. You started explaining the lore and they locked the fucking doors.',
    'You think a black hole is the densest thing in space. Let me play you the voice note where you explain the ending.',
  ]],
  fantasy: [['road', 'peril'], 'The prophecy said “someone else.”', [
    'You memorised six dynasties and nine spells. The wizard at the end of the quest just asks you to wash a fucking dish.',
    'If you pulled a sword from a stone, the stone would call it a manufacturing defect and demand a recount.',
  ]],
  horror: [['peril', 'secrets'], 'The demon wants out.', [
    'You yell “don’t go in there” like you didn’t get back with the same ex twice. The haunted basement has standards.',
    'Something ancient lives in your walls. It heard your horror rankings through the plaster and listed the place on Zillow.',
  ]],
  mystery: [['secrets', 'craft'], 'Detective Hindsight.', [
    'You suspected everyone and then announced you’d called it. A broken smoke alarm has a better conviction rate.',
    'You paused twelve times to accuse the wrong butler. Halfway through, the actual murderer started rooting for the police.',
  ]],
  crime: [['secrets', 'power'], 'RICO charge for chatting shit.', [
    'You think you could plan a heist. Your last group order was missing two fries and somehow the driver blocked you.',
    'You’d fold under questioning the second a detective said “interesting.” The crime was using your mum’s Netflix.',
  ]],
  thriller: [['peril', 'secrets'], 'Suspense owes you child support.', [
    'You spotted the twist after rewinding, Googling the cast and reading a thread. Fucking Columbo has arrived.',
    'You insist you saw the ending coming. Your search history says “ending explained” with four separate typos.',
  ]],
  sports: [['ambition', 'crew'], 'Mouth of a champion.', [
    'The athlete gave blood, sweat and tears. You gave tactical advice through a mouthful of grated cheese.',
    'You paused the training montage to collect a delivery. The elevator did most of your steps and still lost respect for you.',
  ]],
  war: [['peril', 'power'], 'General Admission.', [
    'You drew up a better battle plan on Reddit. Your flat lost the Wi-Fi for an hour and you surrendered to a neighbour.',
    'You said “tactically unsound” from under a weighted blanket. The Geneva Conventions should cover your movie nights.',
  ]],
  romance: [['romance', 'home'], 'Romantically in the spam folder.', [
    'You demand a love that transcends time. Best you’ve offered anyone lately is a fire emoji on a story of their fucking dog.',
    'If yearning paid rent you’d own property. Unfortunately the landlord doesn’t accept screenshots of a typing bubble.',
  ]],
  music: [['craft', 'crew'], 'Backing vocals. Way back.', [
    'You sang over the lead and called it a singalong. Nobody else was singing. That was a hostage situation.',
    'The sound engineer spent months mixing the vocals. You undid the whole bastard thing from seat G12.',
  ]],
  adventure: [['road', 'peril'], 'Indiana Jonesing for a lift.', [
    'You crave danger and uncharted territory. The restaurant hid its menu behind a QR code and you phoned your mum.',
    'The ticket promised the adventure of a lifetime. You’ve circled the same parking level four times and called off the expedition.',
  ]],
  action: [['peril', 'ambition'], 'Stunt double for a beanbag.', [
    'You said you’d do your own stunts. Getting out of the beanbag took two takes and a hand from your mate.',
    'You whispered “I could take him” about the villain. A duvet cover got the better of you this morning.',
  ]],
  history: [['power', 'time'], 'Period drama, modern nuisance.', [
    'You spotted an inaccurate waistcoat and made it everyone’s problem. The guillotine briefly made sense to the whole room.',
    'The museum gift shop sold you one book. Suddenly brunch needs three primary sources and a map of fucking Prussia.',
  ]],
  family: [['family', 'home'], 'Emotionally a DVD extra.', [
    'You adopted the entire fictional family. They took one look at your dishes and agreed to pretend the house was empty.',
    'You wept when the family came together. Your own family asked you to bring ice and somehow you let them down.',
  ]],
  comedy: [['crew', 'home'], 'Laugh track with a mouth.', [
    'You repeated the punchline louder than the actor. The subtitles asked for a transfer to a different house.',
    'You know every line by heart. Every person who knows you has independently learned to say “seen it” just in case.',
  ]],
  drama: [['home', 'secrets'], 'Misery with a Letterboxd login.', [
    'Everybody in this film needs therapy. You gave it five stars because for two hours somebody else was the fucking problem.',
    'You called two hours of strangers divorcing “a hug.” I’m beginning to see why people offer you a handshake.',
  ]],
  cinema: [['craft', 'home'], 'Film club restraining order.', [
    'I asked for a recommendation. Forty minutes later the chips are cold and the waiter knows you went to film school.',
    'Your taste has a director’s cut. Everyone who sat through the theatrical version has opted out of the fucking commentary.',
  ]],
};

const directorLines = {
  'Christopher Nolan': 'You turned the subtitles on, opened the ending explained thread, then walked out calling other people casuals. IMAX bellend.',
  'Karan Johar': 'Your ideal first date has a wind machine, six costume changes and Karan on backup vocals. You brought a 2-for-1 voucher.',
  'Sanjay Leela Bhansali': 'You want Bhansali lighting for your situationship. Even eleven thousand oil lamps couldn’t find the chemistry.',
  'Rohit Shetty': 'You’ve seen so many cars flip that parallel parking feels beneath you. The scrape down your left door begs to differ.',
  'Farah Khan': 'You want Farah to choreograph your grand entrance. The last room you walked into kept singing Happy Birthday to somebody else.',
  'Satoshi Kon': 'Kon cut between dream and reality. You watched a forty-minute breakdown and now act like he rang you personally to check.',
  'Hayao Miyazaki': 'Miyazaki drew one beautiful breakfast and you made it your entire aesthetic. Your smoke alarm knows what you really cook.',
  'Wes Anderson': 'Your entire personality is two lamps at equal distances from a disappointing man.',
  'David Fincher': 'Fincher needed ninety takes. Your mates needed one screening with you to know they’d never fucking do that again.',
  'Michael Bay': 'The dialogue was inaudible and fourteen cars exploded. You described this as a return to nuanced storytelling.',
  'Alfred Hitchcock': 'Hitchcock could build suspense with a staircase. You can empty a room with the words “fun fact about this shot.”',
};

export function notesFor(film) {
  if (criticNotes[film.id]) return criticNotes[film.id];
  const [themes, headline, lines] = profiles[film.genre];
  return { themes, headline, closer: directorLines[film.director] || pickLine(film.id, lines) };
}
