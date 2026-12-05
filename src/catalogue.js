import { picks } from './picks.js';

export const categories = ['Hollywood', 'Bollywood', 'K-drama', 'Anime'];

// Each group follows its illustrated sample title from the home screening room.
const titles = {
  Hollywood: [
    ['Inception', 2010], ['The Dark Knight', 2008], ['The Devil Wears Prada', 2006],
    ['Friends', 1994], ['Everything Everywhere All at Once', 2022, 'EEAAO'],
    ['La La Land', 2016], ['The Matrix', 1999], ['The Truman Show', 1998],
    ['The Office (US)', 2005, 'The Office US'], ['The Grand Budapest Hotel', 2014],
    ['Whiplash', 2014], ['Breaking Bad', 2008], ['The Social Network', 2010],
    ['Mean Girls', 2004], ['The Lord of the Rings: The Fellowship of the Ring', 2001, 'LOTR'],
    ['The Bear', 2022], ['Little Women', 2019], ['Back to the Future', 1985, 'BTTF'],
    ['The Godfather', 1972], ['Succession', 2018], ['Spider-Man: Into the Spider-Verse', 2018, 'Spiderverse'],
    ['Brooklyn Nine-Nine', 2013, 'B99 Brooklyn 99'], ['Barbie', 2023],
    ['Good Will Hunting', 1997], ['The Princess Bride', 1987], ['Stranger Things', 2016],
    ['Jurassic Park', 1993], ['The Lion King', 1994], ['Avengers: Endgame', 2019],
  ],
  Bollywood: [
    ['Yeh Jawaani Hai Deewani', 2013, 'YJHD'], ['Zindagi Na Milegi Dobara', 2011, 'ZNMD'],
    ['Jab We Met', 2007], ['Kabhi Khushi Kabhie Gham', 2001, 'K3G Kabhi Khushi Kabhi Gham'],
    ['Dangal', 2016], ['Dil Chahta Hai', 2001], ['Queen', 2014], ['Andhadhun', 2018],
    ['Taare Zameen Par', 2007, 'Like Stars on Earth TZP'], ['Lagaan', 2001],
    ['Dilwale Dulhania Le Jayenge', 1995, 'DDLJ'], ['Om Shanti Om', 2007],
    ['Barfi!', 2012], ['Tamasha', 2015], ['Gully Boy', 2019], ['Kahaani', 2012],
    ['Kal Ho Naa Ho', 2003, 'KHNH'], ['Rockstar', 2011], ['Chak De! India', 2007],
    ['Piku', 2015], ['Dear Zindagi', 2016], ['Swades', 2004], ['Veer-Zaara', 2004],
    ['The Lunchbox', 2013], ['Munna Bhai M.B.B.S.', 2003, 'Munna Bhai MBBS'],
    ['Bajrangi Bhaijaan', 2015], ['Kuch Kuch Hota Hai', 1998, 'KKHH'],
    ['12th Fail', 2023], ['Wake Up Sid', 2009],
  ],
  'K-drama': [
    ['Queen of Tears', 2024], ['Goblin', 2016, 'Guardian The Lonely and Great God'],
    ['Reply 1988', 2015], ['Hometown Cha-Cha-Cha', 2021], ['Business Proposal', 2022],
    ['Vincenzo', 2021], ['Twenty-Five Twenty-One', 2022, '2521'],
    ['Extraordinary Attorney Woo', 2022], ['My Mister', 2018], ['Hospital Playlist', 2020],
    ['Descendants of the Sun', 2016, 'DOTS'], ['Squid Game', 2021],
    ['Our Beloved Summer', 2021], ['It’s Okay to Not Be Okay', 2020, 'IOTNBO'],
    ['The Glory', 2022], ['Kingdom', 2019], ['True Beauty', 2020], ['Start-Up', 2020],
    ['Mr. Sunshine', 2018], ['My Love from the Star', 2013], ['Lovely Runner', 2024],
    ['Alchemy of Souls', 2022], ['Weightlifting Fairy Kim Bok-joo', 2016],
    ['Because This Is My First Life', 2017], ['Signal', 2016], ['Coffee Prince', 2007],
    ['Flower of Evil', 2020], ['Itaewon Class', 2020], ['Moving', 2023],
  ],
  Anime: [
    ['Your Name', 2016, 'Kimi no Na wa'], ['Attack on Titan', 2013, 'Shingeki no Kyojin AOT'],
    ['Death Note', 2006], ['Howl’s Moving Castle', 2004], ['One Piece', 1999],
    ['Demon Slayer', 2019, 'Kimetsu no Yaiba'], ['My Neighbor Totoro', 1988, 'My Neighbour Totoro'],
    ['Jujutsu Kaisen', 2020, 'JJK'], ['Cowboy Bebop', 1998],
    ['Fullmetal Alchemist: Brotherhood', 2009, 'FMAB'], ['Naruto', 2002],
    ['A Silent Voice', 2016, 'Koe no Katachi'], ['Haikyu!!', 2014, 'Haikyuu'],
    ['Princess Mononoke', 1997], ['Hunter × Hunter', 2011, 'Hunter x Hunter HxH'],
    ['Mob Psycho 100', 2016], ['Akira', 1988], ['Violet Evergarden', 2018],
    ['Neon Genesis Evangelion', 1995, 'NGE'], ['Chainsaw Man', 2022], ['Spy × Family', 2022, 'Spy x Family'],
    ['Frieren: Beyond Journey’s End', 2023], ['Kiki’s Delivery Service', 1989],
    ['Steins;Gate', 2011], ['Ponyo', 2008], ['Blue Lock', 2022], ['Suzume', 2022],
    ['One-Punch Man', 2015, 'OPM'], ['Samurai Champloo', 2004],
  ],
};

const illustrated = {
  'Inception': 'inception',
  'Yeh Jawaani Hai Deewani': 'yjhd',
  'Queen of Tears': 'queen-of-tears',
  'Your Name': 'your-name',
};

export function normalise(text) {
  return text.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase()
    .replace(/['’]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
}

function entry(title, category, year, aliases = '', art = illustrated[title]) {
  return {
    id: normalise(title).replaceAll(' ', '-') + '-' + year,
    title, category, year, art,
    search: normalise([title, aliases, year].join(' ')),
  };
}

export const catalogue = picks.map(pick =>
  entry(pick.title, pick.category, pick.year, pick.art === 'crash-landing' ? 'CLOY' : '', pick.art)
);
// Interleave categories so each is represented throughout unfiltered browsing.
for (let row = 0; row < Math.max(...Object.values(titles).map(group => group.length)); row++) {
  for (const category of categories) {
    const film = titles[category][row];
    if (film) catalogue.push(entry(film[0], category, film[1], film[2]));
  }
}
export const byId = new Map(catalogue.map(film => [film.id, film]));

export function findTitles(query, category) {
  const terms = normalise(query).split(' ').filter(Boolean);
  return catalogue.filter(film => (!category || film.category === category) &&
    terms.every(term => film.search.includes(term)));
}
