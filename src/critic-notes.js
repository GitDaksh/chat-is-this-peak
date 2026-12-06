import { picks } from './picks.js';

export const criticNotes = {
  ...Object.fromEntries(picks.map(({ id, themes, headline, roast }) =>
    [id, { themes, headline, closer: roast }])),
  "inception-2010": {
    themes: ["time","work"],
    headline: "She understood the ending.",
    closer: "She asked if you liked it. You found a pen and drew the spinning top on a napkin. How’d the second date go?",
  },
  "the-dark-knight-2008": {
    themes: ["power","secrets"],
    headline: "Oh God, he does the voice.",
    closer: "Mate. Put the butter knife down. We know how you got those scars.",
  },
  "the-devil-wears-prada-2006": {
    themes: ["work","ambition"],
    headline: "“That’s all.”",
    closer: "That impression hits different when you’re saying it to a barista who has to be nice to you.",
  },
  "friends-1994": {
    themes: ["crew","home"],
    headline: "They’d let you be Gunther.",
    closer: "You think you’re Chandler. Name one person on that sofa who’d call you outside of work.",
  },
  "everything-everywhere-all-at-once-2022": {
    themes: ["family","time"],
    headline: "I liked the rocks.",
    closer: "Two rocks managed to sit together in silence. We got about four seconds before you explained why they were rocks.",
  },
  "la-la-land-2016": {
    themes: ["craft","romance"],
    headline: "Please leave her birthday alone.",
    closer: "You saw that last look in the jazz club and texted an ex who is very happily on holiday with her husband.",
  },
  "the-matrix-1999": {
    themes: ["secrets","peril"],
    headline: "Keep the receipt.",
    closer: "Neo looked great in those glasses. You asked the bus driver if you could pay contactless in yours.",
  },
  "the-truman-show-1998": {
    themes: ["secrets","home"],
    headline: "They’d cancel yours.",
    closer: "Day 18. You open the fridge, shut it, check whether they’ve seen your story. The sponsors want out.",
  },
  "the-office-us-2005": {
    themes: ["work","crew"],
    headline: "There’s no camera, mate.",
    closer: "When a joke bombs you do that little Jim look. We’re all still there. We all heard it bomb.",
  },
  "the-grand-budapest-hotel-2014": {
    themes: ["work","crew"],
    headline: "Move the fucking salt back.",
    closer: "We can eat as soon as you get a symmetrical photo of everyone’s soup going cold.",
  },
  "whiplash-2014": {
    themes: ["craft","ambition"],
    headline: "Fletcher would hate you.",
    closer: "You keep saying he got results. You cried in the car after one mildly awkward driving lesson.",
  },
  "breaking-bad-2008": {
    themes: ["ambition","secrets"],
    headline: "Say your name then.",
    closer: "All that “I am the one who knocks” shit. The delivery guy rings and you wait for him to leave.",
  },
  "the-social-network-2010": {
    themes: ["ambition","work"],
    headline: "Which friend did you screw over?",
    closer: "Nobody picks this for the rowing. Somebody in a group project is still waiting for you to put their name back on the slides.",
  },
  "mean-girls-2004": {
    themes: ["power","secrets"],
    headline: "Regina wouldn’t tell you shit.",
    closer: "You say you hate drama. I’ve seen you turn the music down when somebody else’s table starts arguing.",
  },
  "the-lord-of-the-rings-the-fellowship-of-the-ring-2001": {
    themes: ["road","crew"],
    headline: "I said I had work tomorrow.",
    closer: "You put on the extended edition anyway. An hour in I started rooting for the ring.",
  },
  "the-bear-2022": {
    themes: ["work","family"],
    headline: "Behind who?",
    closer: "You live alone. Nobody needs a “corner” on the way from the microwave to the sink.",
  },
  "little-women-2019": {
    themes: ["family","craft"],
    headline: "Everyone thinks they’re Jo.",
    closer: "Let’s see the book then. A tote bag full of other people’s books doesn’t count.",
  },
  "back-to-the-future-1985": {
    themes: ["time","family"],
    headline: "One trip. Be honest.",
    closer: "World peace can wait. You’re going back to the night you said “you too” to the waiter who told you to enjoy your food.",
  },
  "the-godfather-1972": {
    themes: ["family","power"],
    headline: "Put the orange peel down.",
    closer: "Your nephew wanted five minutes of Peppa Pig. Now he has to ask a favour on the day of your daughter’s wedding.",
  },
  "succession-2018": {
    themes: ["family","power"],
    headline: "Which of you gets the air fryer?",
    closer: "You explain the Roy succession like there’s money in your family. Your brother still owes you for petrol.",
  },
  "spider-man-into-the-spider-verse-2018": {
    themes: ["crew","family"],
    headline: "Get off the ledge.",
    closer: "Miles took a leap of faith. Your version was posting a drawing and deleting it when the first like was your mum.",
  },
  "brooklyn-nine-nine-2013": {
    themes: ["crew","work"],
    headline: "Nine syllables of silence.",
    closer: "You said “cool cool cool cool cool” after nobody laughed. We had actually been willing to move on.",
  },
  "barbie-2023": {
    themes: ["home","road"],
    headline: "Alan would like his shirt back.",
    closer: "You left the screening declaring you were Kenough. The girl you went with still had to book the table, mate.",
  },
  "good-will-hunting-1997": {
    themes: ["ambition","craft"],
    headline: "So do the maths.",
    closer: "Strange how the secret genius at this table vanishes the second the bill needs splitting.",
  },
  "the-princess-bride-1987": {
    themes: ["romance","road"],
    headline: "We’ve seen it too.",
    closer: "The pirate was just about to say the line. Thanks for beating him to it by half a fucking second, again.",
  },
  "stranger-things-2016": {
    themes: ["crew","peril"],
    headline: "Sure, you knew Kate Bush.",
    closer: "Name the second song. Take your time. Put your phone face down though.",
  },
  "jurassic-park-1993": {
    themes: ["work","peril"],
    headline: "I’d waive the safety check too.",
    closer: "Just once I’d like a raptor to get into the room before you finish correcting the dinosaurs.",
  },
  "the-lion-king-1994": {
    themes: ["family","power"],
    headline: "You picked the meerkat’s advice.",
    closer: "“Hakuna Matata” sounds lovely coming from someone whose flatmate has already called the plumber twice.",
  },
  "avengers-endgame-2019": {
    themes: ["time","crew"],
    headline: "They clapped for Cap.",
    closer: "You stood up too. There’s someone out there whose only memory of that scene is the back of your fucking head.",
  },
  "yeh-jawaani-hai-deewani-2013": {
    themes: ["road","romance"],
    headline: "You’re the one holding the bags.",
    closer: "You keep saying you’re Bunny. Bunny actually left. You need six people to agree before you’ll book a train.",
  },
  "zindagi-na-milegi-dobara-2011": {
    themes: ["road","crew"],
    headline: "Pay Rohan back first.",
    closer: "Lovely speech about living once. The guy who fronted the Airbnb money would like to live once too.",
  },
  "jab-we-met-2007": {
    themes: ["road","romance"],
    headline: "Geet would get off at the next stop.",
    closer: "Someone on a train says one polite thing and you’ve planned a wedding before they get their earbuds back in.",
  },
  "kabhi-khushi-kabhie-gham-2001": {
    themes: ["family","power"],
    headline: "Mum knew you were coming.",
    closer: "Jaya felt a helicopter from miles away. Your mum knew because you texted “what’s for lunch” from the lift.",
  },
  "dangal-2016": {
    themes: ["family","ambition"],
    headline: "Come on then, coach.",
    closer: "You spent the final shouting instructions at Geeta. Your niece beat you at arm wrestling and you asked for a rematch left-handed.",
  },
  "dil-chahta-hai-2001": {
    themes: ["road","crew"],
    headline: "Everyone’s available except you.",
    closer: "Funny how your speech about keeping the gang together ends the second someone actually suggests dates for Goa.",
  },
  "queen-2014": {
    themes: ["road","romance"],
    headline: "One table for one.",
    closer: "Rani went on her honeymoon alone. You took yourself for coffee and needed Instagram to know you were fine six separate times.",
  },
  "andhadhun-2018": {
    themes: ["secrets","craft"],
    headline: "You guessed everyone.",
    closer: "You named the pianist, the wife, the cop and the fucking rabbit. Of course you “called it.”",
  },
  "taare-zameen-par-2007": {
    themes: ["craft","family"],
    headline: "Ishaan would hide his sketchbook.",
    closer: "You sobbed at the art competition then asked your little cousin what marks he got.",
  },
  "lagaan-2001": {
    themes: ["crew","ambition"],
    headline: "All that for a free hit.",
    closer: "Village on the brink of starvation and you’ve paused it to argue about the field placement.",
  },
  "dilwale-dulhania-le-jayenge-1995": {
    themes: ["romance","family"],
    headline: "There’s another train.",
    closer: "Raj put his hand out once. Your friends have been waving you over for ten minutes while you film the platform.",
  },
  "om-shanti-om-2007": {
    themes: ["craft","time"],
    headline: "We can see the chandelier.",
    closer: "You nudged me for every cameo in Deewangi. By Govinda I wanted the chandelier to fall on our row.",
  },
  "barfi-2012": {
    themes: ["romance","secrets"],
    headline: "Leave the lamppost alone.",
    closer: "Barfi did that to see who’d stay. Funny how everyone you’ve ever “tested” has fucked off.",
  },
  "tamasha-2015": {
    themes: ["craft","secrets"],
    headline: "You had annual leave, Ved.",
    closer: "Four days away and you’re telling the office nobody knows the real you. We know. You still owe for the cake.",
  },
  "gully-boy-2019": {
    themes: ["craft","ambition"],
    headline: "Give the aux back.",
    closer: "Murad’s dad told him to give up. Yours turned the volume up and you still owe him an apology for that freestyle.",
  },
  "kahaani-2012": {
    themes: ["secrets","peril"],
    headline: "Sure, Sherlock.",
    closer: "Vidya has already explained it. Leaning over now to tell me you knew is a pretty generous use of the past tense.",
  },
  "kal-ho-naa-ho-2003": {
    themes: ["romance","crew"],
    headline: "Nobody asked you to be Aman.",
    closer: "Your mate said she fancied someone. You’ve made a group chat without her. This is why she stopped telling you things.",
  },
  "rockstar-2011": {
    themes: ["craft","romance"],
    headline: "The guitar is safe with us.",
    closer: "She said she’d rather stay friends. You’ve already picked the black-and-white cover for an album you can’t fucking play.",
  },
  "chak-de-india-2007": {
    themes: ["crew","ambition"],
    headline: "Give the girls their seventy minutes.",
    closer: "You keep quoting Kabir’s speech in the office football chat. Last Sunday you brought the cones.",
  },
  "piku-2015": {
    themes: ["family","road"],
    headline: "Look who’s laughing.",
    closer: "Two hours laughing at Piku’s dad. Your family can name the service stations where you’ll agree to use the toilet.",
  },
  "dear-zindagi-2016": {
    themes: ["craft","home"],
    headline: "So what did YOU say sorry for?",
    closer: "I know what Jug said. I saw the eight quotes you posted the night you were an absolute dick to your friend.",
  },
  "swades-2004": {
    themes: ["home","work"],
    headline: "Nice of you to supervise.",
    closer: "Mohan got a turbine running. At home you shout “Wi-Fi’s gone” and wait for someone else to get up.",
  },
  "veer-zaara-2004": {
    themes: ["romance","family"],
    headline: "Twenty minutes at arrivals.",
    closer: "You say you’d wait a lifetime for love. The free parking ran out and you told your date to get the bus.",
  },
  "the-lunchbox-2013": {
    themes: ["romance","work"],
    headline: "Give that poor man his lunch.",
    closer: "One handwritten note and you’re crying. Someone sent you three paragraphs last week. You heart-reacted to the last one.",
  },
  "munna-bhai-m-b-b-s-2003": {
    themes: ["family","secrets"],
    headline: "Keep the hug for a second.",
    closer: "Munna gives great hugs. The friend you’ve just prescribed one to asked for the money you borrowed in March.",
  },
  "bajrangi-bhaijaan-2015": {
    themes: ["road","family"],
    headline: "Just pick him up.",
    closer: "Pawan goes all that way for a stranger. Your brother lands at nine and you’re already sending him train times.",
  },
  "kuch-kuch-hota-hai-1998": {
    themes: ["romance","family"],
    headline: "The kid had to sort it out.",
    closer: "Rahul needed an eight-year-old to fix his love life. You saw a man worth waiting for. Fuck’s sake, Anjali.",
  },
  "12th-fail-2023": {
    themes: ["ambition","work"],
    headline: "How many times did you watch it?",
    closer: "It takes about as long as a mock exam. No, put the motivational edit down. An actual mock exam.",
  },
  "wake-up-sid-2009": {
    themes: ["home","craft"],
    headline: "Your dad bought the camera.",
    closer: "Sid eventually moved out. You took two portraits of a mate and changed your email signature to “bookings”.",
  },
  "queen-of-tears-2024": {
    themes: ["romance","family"],
    headline: "Her divorce had better jewellery.",
    closer: "You kept pausing a dying marriage to get a screenshot of Hae-in’s earrings. At least be honest about why you cried.",
  },
  "goblin-2016": {
    themes: ["romance","time"],
    headline: "He’s had nine hundred years.",
    closer: "Somewhere in those nine centuries he’s dated somebody who listened when he talked. Tough field for you.",
  },
  "reply-1988-2015": {
    themes: ["home","crew"],
    headline: "The soup goes both ways.",
    closer: "You want neighbours who bring dinner over. The last bowl someone lent you is in your sink with a spoon stuck to it.",
  },
  "hometown-cha-cha-cha-2021": {
    themes: ["home","romance"],
    headline: "Hong has the afternoon off.",
    closer: "You want a man who can fix a boat, a sink and your relationship with your dad. What are you bringing? Wet flip-flops?",
  },
  "business-proposal-2022": {
    themes: ["romance","work"],
    headline: "Take “open to work” off Hinge.",
    closer: "You saw a rich man waive every HR rule because she was cute. That’s the most honest you’ve been about your career plan.",
  },
  "vincenzo-2021": {
    themes: ["secrets","power"],
    headline: "It was thirty rupees.",
    closer: "One series about a consigliere and you’re settling the group’s dinner bill like someone’s brother has gone missing.",
  },
  "twenty-five-twenty-one-2022": {
    themes: ["ambition","romance"],
    headline: "Don’t look up your first love.",
    closer: "Hee-do kept a diary. You kept his mum on Facebook. There’s quite a big difference once you say it out loud.",
  },
  "extraordinary-attorney-woo-2022": {
    themes: ["work","crew"],
    headline: "Let her finish the whale fact.",
    closer: "You’d adore someone like Woo, apparently. The last person who shared a niche interest with you got “damn that’s crazy.”",
  },
  "my-mister-2018": {
    themes: ["work","home"],
    headline: "You can admit you had a shit week.",
    closer: "It’s OK. You don’t have to put all sixteen episodes on before you tell the lads work was rough.",
  },
  "hospital-playlist-2020": {
    themes: ["work","crew"],
    headline: "That band has five doctors.",
    closer: "Five surgeons can get in the same room to rehearse. You’ve cancelled dinner three times because Thursday felt a bit soon.",
  },
  "descendants-of-the-sun-2016": {
    themes: ["romance","peril"],
    headline: "It was the uniform.",
    closer: "Would you still be talking about their chemistry if that man worked the till at a garden centre? Thought so.",
  },
  "squid-game-2021": {
    themes: ["peril","power"],
    headline: "The umbrella? You?",
    closer: "You’ve described your dalgona strategy in detail. I’ve seen you open a packet of biscuits. Three came out whole.",
  },
  "our-beloved-summer-2021": {
    themes: ["romance","craft"],
    headline: "They had a documentary to shoot.",
    closer: "What’s your excuse for looking up the new girlfriend’s hairdresser at two in the morning?",
  },
  "its-okay-to-not-be-okay-2020": {
    themes: ["family","craft"],
    headline: "It’s a really good coat.",
    closer: "Take Ko Moon-young out of that coat and you’d be in the bathroom texting “come get me” before the starters.",
  },
  "the-glory-2022": {
    themes: ["power","secrets"],
    headline: "“No worries at all!!”",
    closer: "That’s what you actually sent. Lovely revenge speech you did in the shower afterwards, though.",
  },
  "kingdom-2019": {
    themes: ["power","peril"],
    headline: "One problem at a time.",
    closer: "Even with the dead eating people you wanted to know who got the throne. Bet you read the will before picking flowers.",
  },
  "true-beauty-2020": {
    themes: ["secrets","romance"],
    headline: "Name the third person.",
    closer: "You keep saying you were in a love triangle too. Someone liking your selfie while you dated his mate barely makes a line.",
  },
  "start-up-2020": {
    themes: ["ambition","work"],
    headline: "Who wrote the letters?",
    closer: "You can forgive sixteen episodes of lying about the letters. Someone turns up an inch shorter than their bio and dinner’s over.",
  },
  "mr-sunshine-2018": {
    themes: ["romance","power"],
    headline: "Which empire stopped you texting?",
    closer: "Ae-shin had occupying forces to deal with. You were both in the same pub for three hours.",
  },
  "my-love-from-the-star-2013": {
    themes: ["time","romance"],
    headline: "He’d go home early.",
    closer: "Four hundred years hiding on Earth and one dinner with you going “are you mad at me?” every time he chews.",
  },
  "lovely-runner-2024": {
    themes: ["time","romance"],
    headline: "Let the man finish a song.",
    closer: "Im Sol went back to save Sun-jae. You’d go back because you filmed the entire chorus with the camera facing you.",
  },
  "alchemy-of-souls-2022": {
    themes: ["secrets","craft"],
    headline: "She’d ask for her old body back.",
    closer: "Imagine being a legendary assassin and waking up in someone whose thumbprint gets them straight into their ex’s mum’s stories.",
  },
  "weightlifting-fairy-kim-bok-joo-2016": {
    themes: ["ambition","romance"],
    headline: "Joon-hyung remembered the little stuff.",
    closer: "You said “I need a man like that” and forgot your best friend’s birthday until the cake appeared on Stories.",
  },
  "because-this-is-my-first-life-2017": {
    themes: ["home","romance"],
    headline: "You saw the spare room, didn’t you?",
    closer: "Everyone else was watching two people fall in love. You were working out the rent with utilities.",
  },
  "signal-2016": {
    themes: ["time","secrets"],
    headline: "He’s on the radio. Quickly.",
    closer: "A detective in the past can answer one question. Please don’t make this about that girl from sixth form.",
  },
  "coffee-prince-2007": {
    themes: ["work","secrets"],
    headline: "Your name was on the order.",
    closer: "The barista spelled it right because the fucking till printed it. Stop making this poor woman part of your storyline.",
  },
  "flower-of-evil-2020": {
    themes: ["family","secrets"],
    headline: "“I’d know if my husband was lying.”",
    closer: "You spent six months seeing someone who apparently had football training every single Saturday night.",
  },
  "itaewon-class-2020": {
    themes: ["work","ambition"],
    headline: "How’s the pub doing?",
    closer: "Sae-ro-yi opened DanBam. You secured a username, posted a black square and wrote “something brewing.” That was two years ago.",
  },
  "moving-2023": {
    themes: ["family","secrets"],
    headline: "You’d blow the cover at pickup.",
    closer: "All those years hiding a kid who can fly and you’d put “proud mum” over a slow-mo reel the first time it happened.",
  },
  "your-name-2016": {
    themes: ["time","romance"],
    headline: "They wrote on each other’s hands.",
    closer: "You’ve got their number, their Instagram and their fucking LinkedIn. “Wrong universe” is generous.",
  },
  "attack-on-titan-2013": {
    themes: ["peril","secrets"],
    headline: "You’d be indoors.",
    closer: "Let’s skip the bit where you tell me which regiment you’d join. You asked me to get a pigeon off your balcony.",
  },
  "death-note-2006": {
    themes: ["power","secrets"],
    headline: "You don’t know his surname.",
    closer: "First page of your Death Note just says “Ben from the gym??” underneath three different spellings.",
  },
  "howls-moving-castle-2004": {
    themes: ["home","secrets"],
    headline: "Who’s cleaning up the slime?",
    closer: "Howl threw a tantrum over his hair. You keep saying you can fix him. Start with the bathroom floor, then.",
  },
  "one-piece-1999": {
    themes: ["crew","road"],
    headline: "“Just give it a chance.”",
    closer: "Last time I took your advice I spent longer with Luffy than I did with my grandfather. You said it gets good later.",
  },
  "demon-slayer-2019": {
    themes: ["family","peril"],
    headline: "Ask your actual sister.",
    closer: "Love hearing what you’d do for Nezuko from the person who charges their little sister for a lift.",
  },
  "my-neighbor-totoro-1988": {
    themes: ["home","family"],
    headline: "You kept the umbrella, didn’t you?",
    closer: "Totoro gives the girls a lift. You once borrowed an umbrella on a date and ghosted both its owner and a perfectly good umbrella.",
  },
  "jujutsu-kaisen-2020": {
    themes: ["crew","peril"],
    headline: "Name a teacher besides Gojo.",
    closer: "Now tell me one thing about your answer that isn’t a description of his face.",
  },
  "cowboy-bebop-1998": {
    themes: ["crew","work"],
    headline: "You did get one thing from Spike.",
    closer: "He can fly, fight and get away with that suit. Your landlord also hasn’t been paid.",
  },
  "fullmetal-alchemist-brotherhood-2009": {
    themes: ["family","road"],
    headline: "Equivalent exchange, remember?",
    closer: "I gave you an hour while you explained which version to start with. I’d like my fucking hour back.",
  },
  "naruto-2002": {
    themes: ["ambition","crew"],
    headline: "Please walk normally.",
    closer: "You’re old enough to pay for parking and somebody still has video of you doing the run. Be nice to that person.",
  },
  "a-silent-voice-2016": {
    themes: ["secrets","home"],
    headline: "You know who you owe one to.",
    closer: "Funny how clearly you remember what Shoya should apologise for. Take that same energy into your sent messages.",
  },
  "haikyu-2014": {
    themes: ["ambition","crew"],
    headline: "We booked a court.",
    closer: "All those paragraphs about Hinata’s attitude. Shall I put your name down or has the ankle started hurting already?",
  },
  "princess-mononoke-1997": {
    themes: ["peril","power"],
    headline: "Water the fucking plant.",
    closer: "Very moving speech on behalf of the forest spirit. Your flatmate’s basil is crunchy.",
  },
  "hunter-hunter-2011": {
    themes: ["road","ambition"],
    headline: "Bit harsh on your own dad.",
    closer: "Gon left home to find a man who could barely be arsed. Yours rang on Sunday and you let it go because you were watching this.",
  },
  "mob-psycho-100-2016": {
    themes: ["ambition","work"],
    headline: "Mob still went to the gym.",
    closer: "You’ve been wearing the Body Improvement Club shirt for a year. At a certain point that’s stolen valor.",
  },
  "akira-1988": {
    themes: ["power","peril"],
    headline: "You just like the bike.",
    closer: "That’s genuinely fine. It’s the ten minutes you spent bluffing about the ending that I want back.",
  },
  "violet-evergarden-2018": {
    themes: ["craft","work"],
    headline: "What did you write in the card?",
    closer: "“HBD legend.” Gorgeous stuff. Violet can probably take the afternoon off.",
  },
  "neon-genesis-evangelion-1995": {
    themes: ["family","peril"],
    headline: "Everyone thinks they’d get in.",
    closer: "Your downstairs neighbour rang the bell and you lay flat on the floor until he went away. Give Shinji a fucking break.",
  },
  "chainsaw-man-2022": {
    themes: ["work","peril"],
    headline: "At least Denji admits it.",
    closer: "He tells people when he’s horny. You made us listen to a whole speech about the symbolism of Makima’s trousers.",
  },
  "spy-family-2022": {
    themes: ["family","secrets"],
    headline: "Anya knows why you picked this.",
    closer: "You can take the smile off your face when Yor comes on. The kid can still hear it.",
  },
  "frieren-beyond-journeys-end-2023": {
    themes: ["road","time"],
    headline: "She’s got centuries. You haven’t.",
    closer: "Frieren remembers her friends a little late. Your phone literally told you it was their birthday.",
  },
  "kikis-delivery-service-1989": {
    themes: ["work","craft"],
    headline: "Did those business cards ever arrive?",
    closer: "Kiki had a broom, a cat and paying customers. You’ve spent a month picking a font for the invoice.",
  },
  "steins-gate-2011": {
    themes: ["time","secrets"],
    headline: "Set the clock first.",
    closer: "Tell me again what the microwave did to the timeline. The one in your kitchen’s been blinking 12:00 since you moved in.",
  },
  "ponyo-2008": {
    themes: ["home","romance"],
    headline: "Ham and a boy who was nice once.",
    closer: "Honestly, seeing your entire dating history acted out by a fish should have been upsetting.",
  },
  "blue-lock-2022": {
    themes: ["ambition","crew"],
    headline: "Pass the ball, you prick.",
    closer: "One season of Blue Lock and suddenly five-a-side has to stop while you fish your shot out of someone’s garden.",
  },
  "suzume-2022": {
    themes: ["road","peril"],
    headline: "It was a chair.",
    closer: "He had three legs and said one nice thing to her. Looking at your last boyfriend, yeah, I see the upgrade.",
  },
  "one-punch-man-2015": {
    themes: ["ambition","power"],
    headline: "A hundred sit-ups. Go on.",
    closer: "Funny how the only part of Saitama’s routine you’ve managed is getting dressed the same every day.",
  },
  "samurai-champloo-2004": {
    themes: ["road","crew"],
    headline: "Yeah, put the soundtrack on.",
    closer: "Much better. You can stop pretending you remember which samurai they were looking for.",
  },
  // Fight Club (1999)
  "Q190050": {
    themes: ["power","crew"],
    headline: "You bought the soap.",
    closer: "Tyler gave a whole speech about buying shit to feel interesting and you ordered the poster in two sizes.",
  },
  // Black Swan (2010)
  "Q180214": {
    themes: ["ambition","craft"],
    headline: "When did you last practise anything?",
    closer: "You keep saying you relate to Nina’s perfectionism. You’ve got an email signature with a spelling mistake in it.",
  },
  // Oppenheimer (2023)
  "Q108839994": {
    themes: ["power","work"],
    headline: "Name a woman in it.",
    closer: "Three hours later you knew what lens they used on the bomb. I asked if Emily Blunt was good and you said “was she in it?”",
  },
  // The Menu (2022)
  "Q108444804": {
    themes: ["craft","work"],
    headline: "Tyler brought a date too.",
    closer: "You called everyone in the restaurant a pretentious prick and asked me to wait while you photographed the bread.",
  },
  // Gone Girl (2014)
  "Q14920425": {
    themes: ["romance","secrets"],
    headline: "Take “Cool Girl” out of your bio.",
    closer: "The girl who highlighted that speech is currently pretending to love her boyfriend’s four-hour poker night.",
  },
  // American Psycho (2000)
  "Q1405126": {
    themes: ["power","work"],
    headline: "Turn the business card over.",
    closer: "You keep sending me Bateman’s morning routine. Do you know anybody in that film who actually likes him?",
  },
  // The Notebook (2004)
  "Q223374": {
    themes: ["romance","home"],
    headline: "He wrote 365 letters.",
    closer: "The man you’re sighing about sent “awake?” and spelled it wrong.",
  },
  // Titanic (1997)
  "Q44578": {
    themes: ["romance","peril"],
    headline: "Oh good, the door argument.",
    closer: "A ship went down, an orchestra played to the end, and the bloke next to me’s doing furniture measurements on his knee.",
  },
  // The Wolf of Wall Street (2013)
  "Q1392744": {
    themes: ["power","ambition"],
    headline: "Your mum bought the pen.",
    closer: "Saw the film twice. Missed the fraud both times. Do go on about your new trading course.",
  },
  // The Shawshank Redemption (1994)
  "Q172241": {
    themes: ["secrets","home"],
    headline: "You’d tell somebody about the hole.",
    closer: "Andy kept digging for years. You’d have posted a little progress pic the first night for close friends.",
  },
  // Twilight (2008)
  "Q160071": {
    themes: ["romance","peril"],
    headline: "Read the window scene back.",
    closer: "A guy watched her sleep without asking. You’d ring the police if he had a shit haircut.",
  },
  // Dune (2021)
  "Q60834962": {
    themes: ["power","road"],
    headline: "I asked if I’d enjoy it.",
    closer: "I’ve now got a drawing of three houses, a spice glossary and plans to watch something else.",
  },
  // Animal (2023)
  "Q115947372": {
    themes: ["family","power"],
    headline: "He could’ve bought Papa a card.",
    closer: "Funny how quickly “it’s a complicated father-son relationship” comes out when someone takes the aux off you.",
  },
  // Hera Pheri (2000)
  "Q5732486": {
    themes: ["crew","home"],
    headline: "Leave Baburao alone.",
    closer: "He got one wrong number. Your mates have had to hear your impression every time the phone’s rung since 2006.",
  },
  // Dil Dhadakne Do (2015)
  "Q17051888": {
    themes: ["family","secrets"],
    headline: "Thank God the dog can talk.",
    closer: "You’d fit right in on that cruise. The second anyone says how they actually feel you pass the bread.",
  },
  // English Vinglish (2012)
  "Q3054309": {
    themes: ["family","ambition"],
    headline: "Shashi heard you.",
    closer: "You got angry when they laughed at her English. What was the impression of your mum you did at lunch again?",
  },
  // Stree (2018)
  "Q56274037": {
    themes: ["peril","secrets"],
    headline: "She only comes at night.",
    closer: "That’s a lot of sympathy for the lads in Chanderi from someone who tells girls “just walk faster.”",
  },
  // Chennai Express (2013)
  "Q2962658": {
    themes: ["road","romance"],
    headline: "You’d miss your stop too.",
    closer: "You wish you had Rahul’s train story. Closest you came was missing your stop so you could finish eavesdropping.",
  },
  // Sholay (1975)
  "Q949228": {
    themes: ["crew","peril"],
    headline: "You do both voices.",
    closer: "Someone says “kitne aadmi the” at a wedding and suddenly we have to sit through your whole fucking village.",
  },
  // Perfect Blue (1997)
  "Q1205051": {
    themes: ["secrets","craft"],
    headline: "How’d you find that clip?",
    closer: "Mima would be terrified of the way you recognised her apartment from two seconds of background footage.",
  },
  // Princess Hours (2006)
  "Q483493": {
    themes: ["romance","family"],
    headline: "You spotted the palace first.",
    closer: "Funny how the whole arranged-marriage thing stopped bothering you the minute you saw the size of her room.",
  },
  // The Heirs (2013)
  "Q13409848": {
    themes: ["romance","power"],
    headline: "Take the coat off him.",
    closer: "If Kim Tan turned up to your flat in a supermarket fleece you’d let it buzz twice and pretend you were out.",
  },
  // What's Wrong with Secretary Kim (2018)
  "Q51661554": {
    themes: ["romance","work"],
    headline: "She handed in her notice.",
    closer: "Nine years working for that prick and you’re worried about how HE’S taking it.",
  },
  // Boys Over Flowers (2009)
  "Q482653": {
    themes: ["romance","power"],
    headline: "Jun-pyo, really?",
    closer: "Tell your friend to go out with the bloke who made school hell for her. Go on. Hear how fucking weird it sounds.",
  },
  // Weathering with You (2019)
  "Q59692464": {
    themes: ["road","romance"],
    headline: "It’s someone else’s flat flooding.",
    closer: "You say you’d choose love over Tokyo too. You live upstairs, don’t you?",
  },
  // Paprika (2006)
  "Q578595": {
    themes: ["craft","secrets"],
    headline: "You lost me at the parade.",
    closer: "I said I liked the music. Why have you cleared the table to draw me a fucking map?",
  },
  // Mr. & Mrs. Smith (2005)
  "Q191040": {
    themes: ["romance","secrets"],
    headline: "What did you two fight about?",
    closer: "Very hot when Brad and Angelina wreck their house. Less hot when the neighbours hear you arguing about a phone charger.",
  },
  // The Prestige (2006)
  "Q46551": {
    themes: ["secrets","craft"],
    headline: "Yes, I saw the hats.",
    closer: "You keep pointing at clues on our second watch. You didn’t say shit on the first one.",
  },
};
