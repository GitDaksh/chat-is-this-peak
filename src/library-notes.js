import { criticNotes } from './critic-notes.js';

// Keep the verdict stable when a player refreshes or exports the card.
export function pickLine(key, lines) {
  let hash = 0;
  for (const character of key) hash = (Math.imul(hash, 31) + character.codePointAt(0)) >>> 0;
  return lines[hash % lines.length];
}

// Each opening and reply are written together. A genre only supports a joke
// about the viewer; a scene-specific roast needs its own catalogue entry.
const profiles = {
  'time travel': [['time', 'peril'], [
    ['Leave the pen where it is.', 'If I say I understood the first timeline will you let me finish my chips?'],
    ['You’d go back to that party.', 'All of human history to choose from and you’d spend the trip getting one comeback right.'],
    ['Hang on. You paused it.', 'The timeline was perfectly clear until we lost fifteen minutes to your explanation.'],
  ]],
  'sci-fi': [['peril', 'time'], [
    ['It says fiction on the box.', 'The date was going fine until you pulled up a paper on artificial gravity.'],
    ['We can hear you.', 'Every time the ship makes a noise you whisper “sound doesn’t travel in space.” Neither did the invitation to watch the sequel.'],
    ['I’ll take your word for it.', 'Nobody at this table thinks the spaceship runs on petrol. Can we please order?'],
  ]],
  fantasy: [['road', 'peril'], [
    ['Sorry I said “the sword guy.”', 'You gave me his surname, his father’s name and a warning about the pronunciation. I liked him more before you spoke.'],
    ['I’m never asking about the books again.', '“Long story short” was twenty minutes ago. We’re still on somebody’s grandfather.'],
    ['Who’s picking you for the quest?', 'Last group holiday you brought one charger, no towel and your fucking opinions about the route.'],
  ]],
  horror: [['peril', 'secrets'], [
    ['Oh, you’d leave the house?', 'Your ex texted “come over” and you went back a third time. You’d be barefoot in that basement.'],
    ['You do this every time.', 'Saying “here it comes” before a scare still counts as flinching, you know.'],
    ['“I didn’t jump.”', 'Fine. Pick your fucking popcorn off my jeans.'],
  ]],
  mystery: [['secrets', 'craft'], [
    ['Which guess should we count?', 'You had a different suspect every ten minutes. I can win the lottery too if you let me buy every ticket.'],
    ['Oh, you knew?', 'Funny how quietly you knew until the detective said it out loud.'],
    ['I’ve sat next to you.', 'You ask who the killer is, then spend the scene where they explain it replying to a text.'],
  ]],
  crime: [['secrets', 'power'], [
    ['You’d give them everybody’s name.', 'The cashier asked if you’d scanned the bag and you started explaining your entire afternoon.'],
    ['You want in on the heist?', 'You left your card in the cash machine last week. Stay in the fucking car.'],
    ['Yeah, very discreet.', 'You have strong opinions on hiding evidence for someone who keeps their passwords in a note called Passwords.'],
  ]],
  thriller: [['peril', 'secrets'], [
    ['Look at the screen.', 'It only feels confusing because you spent the last murder checking whether your Deliveroo rider had moved.'],
    ['You’ve definitely seen this.', 'You only ask people “who do you think did it?” when you’ve already looked up the answer.'],
    ['Thanks for the heads-up.', 'Telling me there’s a really good twist is a spoiler, you absolute arse.'],
  ]],
  sports: [['ambition', 'crew'], [
    ['We were a player short on Sunday.', 'Strange how nobody who’s heard you talk about winning has ever seen you turn up.'],
    ['Always picks a winner.', 'You say you love an underdog, but you waited for the score before posting “that’s my team.”'],
    ['You saw yourself in the captain?', 'Your main contribution to five-a-side was “sorry boys, just seen this.”'],
  ]],
  war: [['peril', 'power'], [
    ['I’m sure they’d have listened.', 'You’ve got a better plan for the whole campaign. At paintball you shot your own mate in the arse.'],
    ['Nobody’s asked for a briefing.', 'We’re forty minutes in and the only person who’s been told to shut the fuck up twice is on the sofa.'],
    ['“That’s the wrong tank.”', 'You waited all film to say that. I could feel you getting excited.'],
  ]],
  romance: [['romance', 'home'], [
    ['Don’t send this to them.', 'You’ve already liked their story from your main and watched it again from the dog’s account. That’s plenty of romance for tonight.'],
    ['Ah. You’re waiting for a sign.', 'For future reference, “I’m seeing someone” was a pretty fucking clear one.'],
    ['You’d love a grand gesture.', 'Preferably from someone else. Last person you fancied got a like on a photo of their lunch.'],
  ]],
  music: [['craft', 'crew'], [
    ['I paid to hear that bit.', 'Could you do the chorus in your head this time? That woman on screen spent years getting good at it.'],
    ['Save it for the car.', 'You tried the high note. We all looked straight ahead. That was kindness.'],
    ['Nobody’s stopping you.', 'Just curious why the acoustic version has to happen right now, in someone else’s kitchen.'],
  ]],
  adventure: [['road', 'peril'], [
    ['God, you’d be awful to travel with.', 'You’ve got notes on the expedition but had a little sulk when we couldn’t get your usual seats.'],
    ['You’d love to go off grid?', 'We’ve all seen what happens when the café won’t give you the Wi-Fi password.'],
    ['You pack like you’re going with them.', 'Last time it was one night at your sister’s. You brought a neck pillow and asked about local food.'],
  ]],
  action: [['peril', 'ambition'], [
    ['You’d take the big guy?', 'I’ve seen you stand behind your girlfriend while she tells the waiter the order’s wrong.'],
    ['Stand up and do one.', 'You said those stunts looked easy. No rush, I’ll move the coffee table.'],
    ['Yeah, you’d do your own stunts.', 'Last time a wasp got in the car we had to stop at a petrol station and change drivers.'],
  ]],
  history: [['power', 'time'], [
    ['Nobody asked about the buttons.', 'A woman just buried her husband and you leaned over to tell me the uniform’s off by four years.'],
    ['Say that without Wikipedia open.', 'You went to the bathroom, came back knowing the year of the treaty and got very fucking smug about it.'],
    ['It was one question.', 'I asked if it really happened. I didn’t agree to spend the interval with your finger in the mashed potatoes showing me a border.'],
  ]],
  family: [['family', 'home'], [
    ['Ring them back then.', 'You’ve just cried about how short life is with your mum’s missed call sitting at the top of the screen.'],
    ['You like families at a distance.', 'Swore you’d do anything for the people you love. Went suspiciously quiet when your sister needed help moving.'],
    ['All choked up, are we?', 'Your dad asked if you wanted to get lunch and you sent him a thumbs-up three days later.'],
  ]],
  comedy: [['crew', 'home'], [
    ['Let them say the line.', 'Some of us would like to hear it once from the person who’s actually funny.'],
    ['We heard you the first time.', 'Repeating a joke louder after it bombs is a fascinating way to make sure nobody missed you bombing.'],
    ['You had me watching your face.', 'Every time a joke landed you turned to check if I’d laughed. I started faking it so you’d leave me alone.'],
  ]],
  drama: [['home', 'secrets'], [
    ['You like other people’s business.', 'Call it a character study if you like. You also take your earbuds out when a couple starts fighting on the bus.'],
    ['You said this would be fun.', 'I’ve spent my Friday watching a marriage come apart. You knew exactly what you were doing when you invited me.'],
    ['“I needed a good cry.”', 'Your mate asked how you were yesterday and you said “haha all good.” You’ve made the evening a lot longer for both of you.'],
  ]],
  cinema: [['craft', 'home'], [
    ['Take it off pause.', 'I promise the shot will still be clever if you let the rest of us watch it.'],
    ['We can tell you picked this.', 'You keep looking round to see who’s impressed. The film’s over there, mate.'],
    ['Have it your way.', 'The last person who said “it was alright” to you had to defend themselves for the entire walk home.'],
  ]],
};

const directors = {
  'Christopher Nolan': ['Got it on the first watch, did you?', 'Then whose phone was playing a bloke on YouTube explaining the last ten minutes in the Uber home?'],
  'Karan Johar': ['Who’s paying for the wedding?', 'You want the helicopter entrance. Your contribution to the budget so far is a Pinterest board.'],
  'Sanjay Leela Bhansali': ['You’d forgive anything in that light.', 'He could leave you at the altar and you’d still ask the photographer if she got the wide shot.'],
  'Rohit Shetty': ['It was a perfectly good car.', 'Nothing in the film got half as much emotion out of you as the first Scorpio leaving the ground.'],
  'Farah Khan': ['You’ve assigned us parts, haven’t you?', 'I said I’d come to your wedding. I did not sign up for six Sundays in a dance studio.'],
  'Satoshi Kon': ['Go on, explain the cut.', 'Without the video essay open. In your own words this time.'],
  'Hayao Miyazaki': ['The eggs looked lovely.', 'Yours are still welded to my fucking pan. You can come back and get that any time.'],
  'Wes Anderson': ['Can we eat now?', 'You moved my glass three times to make lunch look like a Wes Anderson still. My chips look symmetrical and taste cold.'],
  'David Fincher': ['One more take, Dave.', 'You filmed yourself opening a parcel seven times. We’ve seen what happens when you get final cut.'],
  'Michael Bay': ['Couldn’t hear the dialogue?', 'You still gave it five stars. Lovely to finally agree on how much attention you pay to the talking bits.'],
  'Alfred Hitchcock': ['Here comes the cameo lecture.', 'Yes, that’s Hitchcock walking by. He’s out of shot now. Would love to go with him.'],
};

export function notesFor(film) {
  if (criticNotes[film.id]) return criticNotes[film.id];
  const [themes, options] = profiles[film.genre];
  const [headline, closer] = directors[film.director] || pickLine(film.id, options);
  return { themes, headline, closer };
}
