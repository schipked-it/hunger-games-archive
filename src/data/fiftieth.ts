import type { Tribute } from './types'

/*
 * The 50th Hunger Games (Second Quarter Quell), from Sunrise on the Reaping.
 * All 48 arena tributes are named in the book. Placements follow the book's
 * nightly death counts: 20 on day one, 26 left after day two, 10 left after
 * day four, 5 after day five, 3 after day six.
 */

const CAREERS = 'Careers'
const NEWCOMERS = 'Newcomers'

type Extra = Partial<Tribute> & Pick<Tribute, 'bio'>

const t = (id: string, district: number, gender: 'F' | 'M', name: string, extra: Extra): Tribute => ({
  id: `50-${id}`,
  games: 50,
  district,
  gender,
  name,
  outcome: 'arena',
  alliance: [1, 2, 4, 5].includes(district) ? CAREERS : NEWCOMERS,
  ...extra,
})

// Died at the Cornucopia on day one (18 in all, with Wyatt and two from District 5).
const bloodbath = (id: string, district: number, gender: 'F' | 'M', name: string, extra: Extra): Tribute =>
  t(id, district, gender, name, {
    placeRange: [31, 48],
    day: 1,
    cause: 'Killed in the bloodbath at the Cornucopia',
    ...extra,
  })

// Killed when the volcano erupted, after Haymitch blew up the arena's reservoir.
const volcano = (id: string, district: number, gender: 'F' | 'M', name: string, extra: Extra): Tribute =>
  t(id, district, gender, name, {
    placeRange: [14, 25],
    day: 4,
    cause: 'Killed in the volcanic eruption',
    killer: 'The volcano',
    ...extra,
  })

// District 5's four: two died in the bloodbath and two in the eruption, but the book doesn't say which.
const district5 = (id: string, gender: 'F' | 'M', name: string, actor?: string): Tribute =>
  t(id, 5, gender, name, {
    placeRange: [14, 48],
    actor,
    cause: 'Died either in the day-one bloodbath or in the volcano. Two of District 5’s four died each way; the book doesn’t say which.',
    bio: 'District 5 joined the Careers this year, the only district outside the usual three to do it. Its tributes wore orange.',
  })

export const FIFTIETH: Tribute[] = [
  // ── The last ones standing ──
  t('haymitch', 12, 'M', 'Haymitch Abernathy', {
    age: 16,
    outcome: 'victor',
    place: 1,
    mentor: 'Mags and Wiress',
    alliance: 'Newcomers, then Maysilee',
    trainingScore: 1,
    actor: 'Joseph Zada',
    bio: 'Reaped on his sixteenth birthday as a stand-in for Woodbine Chance. He worked with Beetee and Ampert to break the arena, and won when Silka’s axe bounced back off the force field. The Capitol killed his mother, his brother and Lenore Dove soon after.',
    note: 'Woody Harrelson plays the older Haymitch in the original films.',
  }),
  t('silka', 1, 'F', 'Silka Sharp', {
    place: 2,
    actor: 'Laura Marcus',
    cause: 'Her own axe, thrown at Haymitch, rebounded off the force field and struck her head',
    killer: 'Haymitch Abernathy (the force field)',
    killerIds: ['50-haymitch'],
    bio: 'The last Career standing, and Haymitch’s final opponent.',
  }),
  t('wellie', 6, 'F', 'Wellie', {
    place: 3,
    actor: 'Rada Rae',
    cause: 'Beheaded after her dart failed to get through Silka’s sleeve',
    killer: 'Silka Sharp',
    killerIds: ['50-silka'],
    bio: 'Haymitch first knew her as “the crying girl”. She outlasted every Newcomer but him, and was starving up a tree when he found her.',
    note: 'Her death is not in the film.',
  }),
  t('maysilee', 12, 'F', 'Maysilee Donner', {
    age: 16,
    placeRange: [4, 5],
    day: 6,
    alliance: 'Newcomers, then Haymitch',
    trainingScore: 6,
    actor: 'Mckenna Grace',
    cause: 'A pink waterbird mutt drove its beak through her throat, the Capitol’s reprisal for killing a Gamemaker',
    killer: 'The Gamemakers’ birds',
    bio: 'A girl from town who saved Haymitch with a poison blowgun and became his ally, then his sister in all but blood. Her mockingjay pin later passed to her niece, Madge, and then to Katniss.',
  }),
  t('maritte', 4, 'F', 'Maritte', {
    placeRange: [4, 5],
    day: 6,
    actor: 'Sky Frances',
    cause: 'Killed by mutts as punishment after she killed a Gamemaker with her trident',
    killer: 'The Gamemakers’ mutts',
    bio: 'One of the last two Careers. Chasing Haymitch and Maysilee, she stumbled into a Gamemaker repair crew and killed one of them.',
    note: 'Her Gamemaker kill and her death are not in the film.',
  }),

  // ── Day five: the porcupine, and District 7 ──
  t('hull', 11, 'M', 'Hull', {
    place: 6,
    day: 5,
    actor: 'Kaine Buffonge',
    cause: 'Poisoned by a porcupine mutt’s quills while defending Buck and Chicory; an antidote didn’t save him',
    killer: 'The porcupine mutt',
    bio: 'Handy with a pitchfork, and the first tribute brave enough to hurt Panache. He was the last of the three to die.',
    note: 'The porcupine attack was cut from the film.',
  }),
  t('buck', 10, 'M', 'Buck', {
    placeRange: [7, 8],
    day: 5,
    actor: 'John Doeble',
    cause: 'Shot full of poisoned quills by a bear-sized porcupine mutt',
    killer: 'The porcupine mutt',
    bio: 'Made a lariat that Ampert wore as his token. One of the final ten.',
    note: 'The porcupine attack was cut from the film.',
  }),
  t('chicory', 11, 'F', 'Chicory', {
    placeRange: [7, 8],
    day: 5,
    actor: 'Berline Glebke',
    cause: 'Shot full of poisoned quills by a bear-sized porcupine mutt',
    killer: 'The porcupine mutt',
    bio: 'One of the final ten, with Hull and Buck in a small Newcomer pack.',
    note: 'The porcupine attack was cut from the film.',
  }),
  t('ringina', 7, 'F', 'Ringina', {
    placeRange: [9, 10],
    day: 5,
    actor: 'Tatyana Muzondo',
    cause: 'Killed off-page on day five, with Autumn. Silka and Maritte, the last two Careers, are the likely killers.',
    bio: 'Trained at the knife station next to District 12. Haymitch decided early he could never kill her.',
  }),
  t('autumn', 7, 'F', 'Autumn', {
    placeRange: [9, 10],
    day: 5,
    actor: 'Madeleine Wagenitz',
    cause: 'Killed off-page on day five, with Ringina. Silka and Maritte, the last two Careers, are the likely killers.',
    bio: 'One of the final ten.',
  }),

  // ── Day four: the hedge ambush ──
  t('panache', 1, 'M', 'Panache Barker', {
    place: 11,
    day: 4,
    actor: 'Jhaleil Swaby',
    cause: 'A poison dart to the throat as he was about to kill a disarmed Haymitch',
    killer: 'Maysilee Donner',
    killerIds: ['50-maysilee'],
    bio: 'The biggest and most feared tribute of the Quell, and a bully all through training.',
  }),
  t('barba', 4, 'F', 'Barba', {
    placeRange: [12, 13],
    day: 4,
    actor: 'Anastasia Detkov',
    cause: 'Stabbed in the stomach when she lunged at Haymitch with a trident',
    killer: 'Haymitch Abernathy',
    killerIds: ['50-haymitch'],
    bio: 'Ambushed Haymitch with Angler and Panache as he came out of the hedge maze.',
  }),
  t('angler', 4, 'M', 'Angler', {
    placeRange: [12, 13],
    day: 4,
    actor: 'Dias Kaldybek',
    cause: 'Hamstrung, then struck in the neck with an axe',
    killer: 'Haymitch Abernathy',
    killerIds: ['50-haymitch'],
    bio: 'Ambushed Haymitch with Barba and Panache as he came out of the hedge maze.',
  }),

  // ── The night the arena broke ──
  volcano('alpheus', 2, 'M', 'Alpheus', { actor: 'Julius Trabolt', bio: 'A District 2 Career. All four of his district died in the eruption.' }),
  volcano('camilla', 2, 'F', 'Camilla', {
    actor: 'Paloma Padrock',
    cause: 'Maysilee thought she hit her with a dart on day two; the volcano may have finished her',
    killer: 'The volcano, or Maysilee’s dart',
    bio: 'The only District 2 tribute the book singles out. She broke away from the pack with Loupe.',
  }),
  volcano('janus', 2, 'M', 'Janus', { actor: 'Michael Schweisser', bio: 'A District 2 Career. All four of his district died in the eruption.' }),
  volcano('nona', 2, 'F', 'Nona', { actor: 'Elisabeth Heinz', bio: 'A District 2 Career. All four of her district died in the eruption.' }),
  volcano('dio', 3, 'F', 'Dio', { actor: 'Annika Schnauffer', bio: 'One of Ampert’s three district partners.' }),
  volcano('lect', 3, 'M', 'Lect', { actor: 'Zahel Anwary', bio: 'One of Ampert’s three district partners.' }),
  volcano('coil', 3, 'F', 'Coil', { actor: 'Sophie Paasch', bio: 'One of Ampert’s three district partners.' }),
  volcano('atread', 6, 'M', 'Atread', {
    actor: 'Deyar Alkalash',
    bio: 'One of the four District 6 tributes who joined the Newcomers together.',
  }),
  volcano('stamp', 10, 'M', 'Stamp', { bio: 'One of District 10’s four tributes.' }),
  volcano('blossom', 11, 'F', 'Blossom', { actor: 'Suryani Hardt', bio: 'One of District 11’s four tributes.' }),
  district5('hychel', 'M', 'Hychel', 'Seedy Touray'),
  district5('fisser', 'M', 'Fisser', 'Christian Engel'),
  district5('anion', 'F', 'Anion', 'Padmé Hamdemir'),
  district5('potena', 'F', 'Potena'),

  t('ampert', 3, 'M', 'Ampert Latier', {
    age: 12,
    place: 26,
    day: 3,
    alliance: 'Newcomers (he founded them)',
    mentor: 'Beetee Latier',
    actor: 'Percy Daggs IV',
    cause: 'Swarmed by golden squirrel mutts made for his scent, and stripped to the bone',
    killer: 'The Gamemakers’ squirrels',
    bio: 'Beetee’s son, reaped to punish his father. He built the Newcomers alliance and carried the explosive Haymitch used to blow up the arena’s reservoir.',
  }),

  // ── Day two ──
  t('lou-lou', 12, 'F', 'Lou Lou', {
    placeRange: [27, 28],
    day: 2,
    trainingScore: 3,
    actor: 'Iona Bell',
    cause: 'Poisoned by the scent of a bed of bee balm flowers',
    killer: 'The arena',
    bio: 'A District 11 girl the Capitol abducted and drugged to stand in for Louella. The others worked out where she was from by the bread she chose and a song she knew.',
    note: 'Competed for District 12; she was from District 11.',
  }),
  t('loupe', 1, 'M', 'Loupe', {
    placeRange: [27, 28],
    day: 2,
    actor: 'Jamal Salamone',
    cause: 'Hit by a poison dart after breaking away from the pack with Camilla',
    killer: 'Maysilee Donner',
    killerIds: ['50-maysilee'],
    bio: 'Maysilee’s first kill.',
  }),

  // ── Day one ──
  t('carat', 1, 'F', 'Carat', {
    place: 29,
    day: 1,
    actor: 'Nikita Takasaki',
    cause: 'Drank water that turned out to be poisonous',
    killer: 'The arena',
    bio: 'The last tribute to die on the first day.',
  }),
  t('urchin', 4, 'M', 'Urchin', {
    place: 30,
    day: 1,
    actor: 'Emil Bloch',
    cause: 'Poisoned by the arena’s food or water',
    killer: 'The arena',
    bio: 'A Career who survived the bloodbath, then trusted the meadow.',
  }),
  bloodbath('wyatt', 12, 'M', 'Wyatt Callow', {
    age: 18,
    trainingScore: 6,
    actor: 'Ben Wang',
    cause: 'Cut down at the Cornucopia while shielding Lou Lou',
    killer: 'Panache Barker',
    killerIds: ['50-panache'],
    bio: 'An oddsmaker from a family that bets on everything, the Games included.',
    note: 'In the film, Silka kills him with a thrown axe.',
  }),
  bloodbath('miles', 6, 'M', 'Miles', { actor: 'Tristan Frederichs', bio: 'Haymitch knew him as “the asthmatic boy”.' }),
  bloodbath('velo', 6, 'F', 'Velo', { actor: 'Elizabeth Churcher', bio: 'One of the four District 6 tributes who joined the Newcomers together.' }),
  bloodbath('bircher', 7, 'M', 'Bircher', { actor: 'Ilja Bultmann', bio: 'One of District 7’s two boys; both died at the Cornucopia.' }),
  bloodbath('heartwood', 7, 'M', 'Heartwood', { actor: 'Thien Phuoc Nguyen', bio: 'One of District 7’s two boys; both died at the Cornucopia.' }),
  bloodbath('wefton', 8, 'M', 'Wefton', { actor: 'Vincent Schwalm', bio: 'All four District 8 tributes died at the Cornucopia.' }),
  bloodbath('notion', 8, 'F', 'Notion', { actor: 'Anna-Lena Treue', bio: 'All four District 8 tributes died at the Cornucopia.' }),
  bloodbath('ripman', 8, 'M', 'Ripman', { actor: 'Victor Bass', bio: 'All four District 8 tributes died at the Cornucopia.' }),
  bloodbath('alawna', 8, 'F', 'Alawna', { actor: 'Carmen Sampoko Guissou', bio: 'All four District 8 tributes died at the Cornucopia.' }),
  bloodbath('ryan', 9, 'M', 'Ryan', {
    actor: 'Luis Santiago Klier',
    bio: 'Beetee secretly swapped District 9’s sunflower tokens for explosives, to be collected once the four of them fell.',
  }),
  bloodbath('kerna', 9, 'F', 'Kerna', {
    actor: 'Alina Reid',
    bio: 'Beetee secretly swapped District 9’s sunflower tokens for explosives, to be collected once the four of them fell.',
  }),
  bloodbath('clayton', 9, 'M', 'Clayton', {
    actor: 'Salimou Thiam',
    bio: 'Beetee secretly swapped District 9’s sunflower tokens for explosives, to be collected once the four of them fell.',
  }),
  bloodbath('midge', 9, 'F', 'Midge', {
    bio: 'Beetee secretly swapped District 9’s sunflower tokens for explosives, to be collected once the four of them fell.',
  }),
  bloodbath('lannie', 10, 'F', 'Lannie', { bio: 'Both District 10 girls died at the Cornucopia.' }),
  bloodbath('peeler', 10, 'F', 'Peeler', { bio: 'Both District 10 girls died at the Cornucopia.' }),
  bloodbath('tile', 11, 'M', 'Tile', { actor: 'Shahriar Sadeghian', bio: 'The biggest of the District 11 tributes.' }),

  // ── Before the Games ──
  {
    id: '50-louella',
    games: 50,
    district: 12,
    gender: 'F',
    name: 'Louella McCoy',
    age: 13,
    outcome: 'pre-games',
    replaced: true,
    actor: 'Molly McCann',
    cause: 'Thrown from the chariot when a firework spooked the horses at the tribute parade',
    killer: 'The parade crash',
    bio: 'Haymitch’s neighbour and friend. He carried her body down the parade route and laid it in front of President Snow.',
  },
  {
    id: '50-woodbine',
    games: 50,
    district: 12,
    gender: 'M',
    name: 'Woodbine Chance',
    outcome: 'pre-games',
    replaced: true,
    actor: 'Serafin Mishiev',
    cause: 'Shot by a Peacekeeper as he ran from the reaping',
    killer: 'Peacekeepers',
    bio: 'Reaped, ran, and was killed in the square. Haymitch was sent in his place, and the broadcast was re-shot to hide it.',
  },
]
