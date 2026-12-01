import type { GamesId, GamesInfo } from './types'

export const GAMES: GamesInfo[] = [
  {
    id: 10,
    ordinal: '10th',
    roman: 'X',
    title: 'The 10th Hunger Games',
    tagline: 'The year the Capitol decided the Games needed an audience.',
    book: { title: 'The Ballad of Songbirds and Snakes', year: 2020 },
    film: {
      title: 'The Hunger Games: The Ballad of Songbirds & Snakes',
      year: 2023,
      director: 'Francis Lawrence',
      released: '17 November 2023',
    },
    tributeCount: 24,
    victor: 'Lucy Gray Baird, District 12',
    headGamemaker: 'Dr. Volumnia Gaul',
    host: 'Lucretius “Lucky” Flickerman',
    summary: [
      'Ten years in, viewers were drifting away. To win them back, the Capitol paired each tribute with a student from the Academy as a mentor, introduced sponsors who could send gifts into the arena, and put the tributes on show in a cage at the Capitol Zoo.',
      'A rebel bombing tore through the arena on a pre-Games tour, killing tributes and mentors alike. By the time the Games began, nine of the twenty-four were already dead. Coriolanus Snow, eighteen and broke, mentored the District 12 girl, and it changed both of their lives.',
    ],
    arena: [
      'The Capitol Arena, an old sports amphitheatre, damaged by the bombing and riddled with tunnels.',
      'No Cornucopia: weapons were dumped in a pile in the centre, with no food or water.',
      'No uniforms and no trackers. Tributes fought in the clothes they were reaped in, and the dead were left where they fell.',
      'Sponsor gifts arrived by drone, when the drones worked.',
    ],
    hazards: [
      {
        name: 'Snake mutts',
        detail:
          'Small, brightly coloured and highly venomous, hunting by scent. Released on the fourth day. The first mutts ever used in the Games.',
      },
      {
        name: 'Hijacked drones',
        detail: 'The District 3 tributes took over the sponsor drones and flew them at other tributes.',
      },
    ],
    stats: [
      { value: '24', label: 'tributes' },
      { value: '9', label: 'dead before the Games began' },
      { value: '5', label: 'days in the arena' },
      { value: '1st', label: 'Games with mentors, sponsors and mutts' },
    ],
    timeline: [
      { when: '4 July', what: 'Reaping day. In District 12, Lucy Gray drops a snake down the mayor’s daughter’s dress and is reaped with Jessup.' },
      { when: '6 July', what: 'The tributes arrive in the Capitol and are put on display in the zoo’s monkey cage.' },
      { when: '7 July', what: 'At the zoo, Brandy kills her mentor, Arachne Crane, and is shot by Peacekeepers.' },
      { when: '9 July', what: 'A rebel bomb hits the arena during a tour. The District 6 twins and their tributes die; Facet, Velvereen and Sabyn die trying to escape; Marcus gets away.' },
      { when: '10–11 July', what: 'Both District 9 tributes die from injuries no doctor was allowed to treat.' },
      { when: '15–16 July', what: 'The first televised interviews. Lucy Gray sings a song she wrote.' },
      { when: '17 July', what: 'Coriolanus gives Lucy Gray his mother’s compact, which she uses to carry poison. Hy dies overnight.' },
      { when: '18 July', what: 'The Games begin. Marcus is found strung up in the arena.' },
      { when: '21 July', what: 'The Gamemakers release the snake mutts.' },
      { when: '22 July', what: 'Lucy Gray Baird is the last tribute alive.' },
    ],
    filmNote:
      'The film keeps the same victor and broad shape but changes several deaths and the order they happen in. This archive follows the book.',
    accent: '#d7263d',
  },
  {
    id: 50,
    ordinal: '50th',
    roman: 'L',
    title: 'The 50th Hunger Games',
    quell: 'Second Quarter Quell',
    tagline: 'Twice the tributes, in the most beautiful arena ever built.',
    book: { title: 'Sunrise on the Reaping', year: 2025 },
    film: {
      title: 'The Hunger Games: Sunrise on the Reaping',
      year: 2026,
      director: 'Francis Lawrence',
      released: '20 November 2026',
    },
    tributeCount: 48,
    victor: 'Haymitch Abernathy, District 12',
    headGamemaker: 'Not recorded here',
    host: 'Caesar Flickerman',
    twist:
      'As a reminder that two rebels died for every Capitol citizen, each district had to send twice as many tributes: two girls and two boys. Forty-eight in all.',
    summary: [
      'On his sixteenth birthday, Haymitch Abernathy watched a reaped boy run and be shot, then got dragged into his place for getting in the Peacekeepers’ way. District 12 lost a tribute before the Games began and the Capitol slipped in a drugged stand-in.',
      'The tributes split into the Careers, sixteen strong from Districts 1, 2, 4 and 5, and everyone else, thirty-two who called themselves the Newcomers. Beetee, mentoring his own son, recruited Haymitch to blow up the arena from the inside. It nearly worked: the reservoir went, the volcano erupted and twelve died, but the arena kept running on a backup generator beyond the force field.',
    ],
    arena: [
      'A breathtaking meadow with woods on one side and a snow-capped mountain on the other.',
      'Almost everything was poisonous: the stream, the plants, even the scent of the flowers breathed too close. Safe food and water came only from the Cornucopia or the rain.',
      'An underground reservoir and channels fed the arena. Haymitch blew one up.',
      'A force field ran around the edge and threw back anything thrown at it, which is how Haymitch won.',
    ],
    hazards: [
      { name: 'Golden squirrels', detail: 'Fluffy, fast and carnivorous, bred to the scent of one tribute. A pack stripped Ampert to the bone.' },
      { name: 'Blue butterflies', detail: 'Their sting was poisonous. They swarmed Haymitch as a punishment.' },
      { name: 'Ladybugs in the hedge', detail: 'The hedge maze at the arena’s edge was alive with swarming ladybug mutts.' },
      { name: 'The porcupine', detail: 'A bear-sized mutt that fired poisoned metal quills. It killed Buck, Chicory and Hull.' },
      { name: 'Pink waterbirds', detail: 'Long-legged, needle-beaked mutts sent after Maysilee.' },
      { name: 'Poisoned flowers', detail: 'Beds of bee balm whose scent suffocated anyone who breathed it in.' },
      { name: 'The volcano', detail: 'The mountain erupted the night the arena’s reservoir was blown, killing twelve.' },
    ],
    stats: [
      { value: '48', label: 'tributes, every one named' },
      { value: '20', label: 'dead on day one' },
      { value: '12', label: 'killed by the volcano' },
      { value: '16', label: 'Careers, from four districts' },
    ],
    timeline: [
      { when: 'Reaping day', what: 'Woodbine Chance runs and is shot. Haymitch is named in his place; the broadcast is re-shot to hide it.' },
      { when: 'Tribute parade', what: 'A firework spooks the horses and Louella McCoy is killed in the crash. Haymitch carries her to President Snow. A drugged District 11 girl, “Lou Lou”, replaces her.' },
      { when: 'Training', what: 'Sixteen Careers from Districts 1, 2, 4 and 5 face thirty-two Newcomers. Beetee recruits Haymitch into a plan to break the arena with explosives hidden in District 9’s tokens.' },
      { when: 'Day 1', what: 'Eighteen die at the Cornucopia, Wyatt among them, shielding Lou Lou from Panache. Carat and Urchin are poisoned by the arena later that day: twenty dead.' },
      { when: 'Day 2', what: 'Lou Lou dies in a bed of poisoned flowers. Maysilee kills Loupe with a dart. Twenty-six remain.' },
      { when: 'Day 3', what: 'Ampert brings Haymitch the explosive. Near midnight Haymitch blows up the reservoir; squirrel mutts kill Ampert.' },
      { when: 'Day 4', what: 'The volcano erupts and kills twelve. Barba, Angler and Panache ambush Haymitch at the hedge; he kills two and Maysilee darts the third. Ten remain.' },
      { when: 'Day 5', what: 'Ringina and Autumn die. A porcupine mutt kills Buck, Chicory and Hull. Five remain.' },
      { when: 'Day 6', what: 'Chased by Silka and Maritte, Haymitch and Maysilee stumble on three Gamemakers repairing the arena. Maritte and Maysilee each kill one. Mutts kill them both that day.' },
      { when: 'The end', what: 'Silka beheads Wellie. Haymitch and Silka fight at the force field; her axe flies back and kills her. Haymitch throws his last explosive at it and passes out.' },
      { when: 'After', what: 'The broadcast is edited to hide the rebellion. The Capitol kills Haymitch’s mother, his brother Sid and Lenore Dove.' },
    ],
    filmNote:
      'The film (released 20 November 2026) cuts the porcupine attack, Maritte’s and Wellie’s deaths and most of the off-screen Careers, and has Silka, not Panache, kill Wyatt. A few tributes have no credited actor.',
    accent: '#e9a23b',
  },
  {
    id: 74,
    ordinal: '74th',
    roman: 'LXXIV',
    title: 'The 74th Hunger Games',
    tagline: 'Two victors, one handful of berries.',
    book: { title: 'The Hunger Games', year: 2008 },
    film: {
      title: 'The Hunger Games',
      year: 2012,
      director: 'Gary Ross',
      released: '23 March 2012',
    },
    tributeCount: 24,
    victor: 'Katniss Everdeen and Peeta Mellark, District 12',
    headGamemaker: 'Seneca Crane',
    host: 'Caesar Flickerman, with Claudius Templesmith',
    summary: [
      'Katniss Everdeen volunteered when her sister Prim was reaped, and went into the arena with Peeta Mellark, who told all of Panem he was in love with her. Midway through, the Gamemakers announced that two tributes from the same district could win together.',
      'At the end they took it back. Katniss and Peeta raised a handful of poisonous nightlock between them, and the Gamemakers gave in. Seneca Crane was executed for it, and the berries were read across the districts as defiance.',
    ],
    arena: [
      'A flat plain with the Cornucopia at its centre, surrounded by woods, a lake, streams, a wheat field and caves.',
      'An unseen boundary at the edge that turned tributes back.',
      'Gamemakers could drive tributes together with fire and mutts when the Games slowed down.',
    ],
    hazards: [
      { name: 'Firestorm', detail: 'A wall of fire and fireballs to herd Katniss back towards the Careers.' },
      { name: 'Tracker jackers', detail: 'Capitol-bred wasps whose venom causes hallucinations. Katniss dropped a nest on the Careers.' },
      { name: 'Wolf mutts', detail: 'Released on the last night. In the book, they have the eyes of the dead tributes.' },
      { name: 'Nightlock', detail: 'Berries that kill almost instantly. They took Foxface, and nearly took the victors.' },
    ],
    stats: [
      { value: '24', label: 'tributes' },
      { value: '11', label: 'killed in the bloodbath' },
      { value: '18', label: 'days in the arena' },
      { value: '2', label: 'victors, for the first time' },
    ],
    timeline: [
      { when: 'Reaping', what: 'Primrose Everdeen is reaped. Katniss volunteers. Peeta Mellark is the boy.' },
      { when: 'Interviews', what: 'Peeta tells Caesar Flickerman he’s in love with Katniss.' },
      { when: 'Day 1', what: 'Eleven die at the Cornucopia. Clove kills the District 9 boy as he wrestles Katniss for a pack.' },
      { when: 'Day 3', what: 'The Gamemakers set the woods on fire to push Katniss back towards the Careers.' },
      { when: 'Day 5', what: 'Katniss saws a tracker jacker nest onto the Careers. Glimmer and the District 4 girl die.' },
      { when: 'Day 8', what: 'Katniss blows up the Careers’ supplies. Cato kills the District 3 boy.' },
      { when: 'Day 9', what: 'Marvel spears Rue. Katniss kills Marvel and covers Rue in flowers.' },
      { when: 'Day 10', what: 'A rule change: two tributes from the same district can win together.' },
      { when: 'Day 13', what: 'The Feast. Thresh kills Clove, and lets Katniss go for Rue’s sake.' },
      { when: 'Day 16', what: 'Foxface eats nightlock she stole from Peeta.' },
      { when: 'Day 18', what: 'Mutts drive the last three onto the Cornucopia. Katniss ends Cato. The rule is revoked; the berries come out; both live.' },
    ],
    filmNote:
      'In the film Thresh dies to the mutts rather than to Cato, and Foxface dies before him. A few bloodbath kills are shown on screen that the book never assigns.',
    accent: '#ff6a2b',
  },
  {
    id: 75,
    ordinal: '75th',
    roman: 'LXXV',
    title: 'The 75th Hunger Games',
    quell: 'Third Quarter Quell',
    tagline: 'Victors against victors, in an arena built like a clock.',
    book: { title: 'Catching Fire', year: 2009 },
    film: {
      title: 'The Hunger Games: Catching Fire',
      year: 2013,
      director: 'Francis Lawrence',
      released: '22 November 2013',
    },
    tributeCount: 24,
    victor: 'None. The arena was destroyed.',
    headGamemaker: 'Plutarch Heavensbee, secretly a rebel',
    host: 'Caesar Flickerman, with Claudius Templesmith',
    twist:
      'To remind the districts that even their strongest could not beat the Capitol, the tributes were reaped from each district’s living victors.',
    summary: [
      'President Snow used the Quell to put Katniss back in the arena. Haymitch was reaped for District 12; Peeta volunteered in his place. Many of the victors were furious, and several were already working with District 13.',
      'Inside, an alliance quietly kept Katniss alive. On the third night she fired a wire-wrapped arrow into the force field as lightning struck, and the arena came apart. A hovercraft took her, Finnick and Beetee. The Capitol took Peeta, Johanna and Enobaria. District 12 was firebombed that night.',
    ],
    arena: [
      'A circle of jungle around a saltwater lake, with the Cornucopia on an island at the centre joined to the shore by twelve spokes of rock.',
      'The jungle was split into twelve wedges like a clock face. Each hour, the wedge for that hour turned deadly.',
      'The only fresh water was inside the trees, reached with a spile.',
      'A force field enclosed the whole dome.',
    ],
    hazards: [
      { name: '12 o’clock', detail: 'Lightning strikes a single tall tree.' },
      { name: '1 o’clock', detail: 'Hot blood rains from the sky.' },
      { name: '2 o’clock', detail: 'A poisonous fog that blisters skin.' },
      { name: '3 o’clock', detail: 'Packs of monkey mutts.' },
      { name: '4 o’clock', detail: 'Jabberjays screaming in the voices of loved ones.' },
      { name: '6 o’clock', detail: 'Something Peeta called a beast. Never seen clearly.' },
      { name: '10 o’clock', detail: 'A huge wave sweeps through the sector.' },
      { name: '11 o’clock', detail: 'Clicking insects, heard but not seen.' },
    ],
    stats: [
      { value: '24', label: 'victors reaped' },
      { value: '8', label: 'killed at the Cornucopia' },
      { value: '3', label: 'days before the arena fell' },
      { value: '0', label: 'victors' },
    ],
    timeline: [
      { when: 'Announcement', what: 'Snow reads the Quell card: the tributes will be reaped from the existing victors.' },
      { when: 'Reaping', what: 'Katniss and Haymitch are reaped. Peeta volunteers for Haymitch. Mags volunteers for Annie Cresta.' },
      { when: 'Interviews', what: 'The victors turn the crowd against the Quell. Peeta announces that Katniss is pregnant.' },
      { when: 'Day 1', what: 'Eight die at the Cornucopia. Peeta walks into the force field and his heart stops; Finnick revives him.' },
      { when: 'Day 2', what: 'The fog takes Mags. Monkeys kill the female morphling. Katniss sees the clock. Wiress, Gloss and Cashmere die at the Cornucopia.' },
      { when: 'Day 3', what: 'Chaff and Brutus die. Beetee’s wire is cut. Johanna digs out Katniss’s tracker. Katniss shoots the arrow into the force field.' },
      { when: 'After', what: 'District 13 lifts out Katniss, Finnick and Beetee. Peeta, Johanna and Enobaria are taken by the Capitol.' },
    ],
    filmNote:
      'The film follows the book closely. Victors the book never names are credited in the film by district, and this archive lists them the same way.',
    accent: '#3fb4c9',
  },
]

export function gamesById(id: GamesId): GamesInfo {
  const g = GAMES.find((x) => x.id === id)
  if (!g) throw new Error(`Unknown Games ${id}`)
  return g
}

export const GAMES_IDS: GamesId[] = [10, 50, 74, 75]
