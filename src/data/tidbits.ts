/*
 * Tidbits: every other Games the books (and films) mention in passing —
 * tapes the characters rewatch, stories they remember, history they're taught.
 * Paraphrased, never quoted. Where a Games number is worked out rather than
 * stated, `approx` is set and `numberNote` says how.
 */

export type TidbitSource =
  | 'The Ballad of Songbirds and Snakes'
  | 'Sunrise on the Reaping'
  | 'The Hunger Games'
  | 'Catching Fire'
  | 'Mockingjay'
  | 'The films'
  | 'Capitol Couture'

export type TidbitKind = 'Arena' | 'Victor' | 'Tribute' | 'History' | 'Rules'

export interface Tidbit {
  id: string
  /** Games number, when it can be placed. */
  games?: number
  /** For history spanning a run of Games, e.g. the 1st–9th. */
  gamesTo?: number
  approx?: boolean
  numberNote?: string
  title: string
  text: string
  source: TidbitSource
  /** Book chapter or scene, where known. */
  where?: string
  kind: TidbitKind
  /** Related tribute record in this archive. */
  tributeId?: string
}

export const TIDBIT_SOURCES: { id: TidbitSource; short: string; note?: string }[] = [
  { id: 'The Ballad of Songbirds and Snakes', short: 'Ballad' },
  { id: 'Sunrise on the Reaping', short: 'Sunrise' },
  { id: 'The Hunger Games', short: 'The Hunger Games' },
  { id: 'Catching Fire', short: 'Catching Fire' },
  { id: 'Mockingjay', short: 'Mockingjay' },
  { id: 'The films', short: 'Films' },
  { id: 'Capitol Couture', short: 'Capitol Couture', note: 'Lionsgate’s in-world promotional site for the films' },
]

export const TIDBIT_KINDS: TidbitKind[] = ['Arena', 'Victor', 'Tribute', 'History', 'Rules']

export const TIDBITS: Tidbit[] = [
  // ── Origins ──
  {
    id: 'origin-joke',
    games: 0,
    title: 'The Games began as a drunken idea',
    text: 'As a student, Casca Highbottom described a punishment of children fighting to the death one drunken night to his friend Crassus Snow. Crassus handed it in under Highbottom’s name, and their professor, Dr. Volumnia Gaul, made it real. Highbottom spent the rest of his life sick about it.',
    source: 'The Ballad of Songbirds and Snakes',
    kind: 'History',
  },
  {
    id: 'treaty',
    games: 1,
    title: 'The Treaty of Treason',
    text: 'After the districts lost the Dark Days rebellion, the Treaty of Treason required each one to hand over a girl and a boy between twelve and eighteen every year, as a reminder that the Capitol could take their children.',
    source: 'The Hunger Games',
    where: 'Chapter 1',
    kind: 'Rules',
  },
  {
    id: 'first-nine',
    games: 1,
    gamesTo: 9,
    title: 'The first nine Games: a pit and a pile of weapons',
    text: 'Tributes were held in the Peacekeepers’ stables, then dropped into the old Capitol Arena with nothing but weapons. No Cornucopia, no food, no mutts. When it was over, the bodies were cleared and the doors locked until next year. Districts 1 and 2 produced most of the early victors, with 4 and 11 the other usual contenders.',
    source: 'The Ballad of Songbirds and Snakes',
    kind: 'Arena',
  },
  {
    id: 'ninth-day-one',
    games: 9,
    approx: true,
    numberNote: 'Implied by Dr. Gaul’s remark at the start of the 10th',
    title: 'About ten dead by teatime',
    text: 'At the start of the 10th, Dr. Gaul’s comments suggest that around ten tributes were dead by five o’clock on the first day of the 9th Games.',
    source: 'The Ballad of Songbirds and Snakes',
    where: 'Chapter 14',
    kind: 'History',
  },

  // ── The 10th and 11th ──
  {
    id: 'tenth-firsts',
    games: 10,
    title: 'The year the show was invented',
    text: 'With viewers drifting away, the 10th added Academy mentors, betting, sponsors with gift drones, televised interviews and the first mutts. Most of it stuck. Dr. Gaul afterwards wiped almost every recording of the 10th itself.',
    source: 'The Ballad of Songbirds and Snakes',
    kind: 'History',
    tributeId: '10-lucy-gray',
  },
  {
    id: 'twelve-two-victors',
    games: 10,
    title: 'District 12’s other victor',
    text: 'When Katniss is reaped, District 12 has had exactly two victors in seventy-four years, and only Haymitch is alive. The prequels reveal the other: Lucy Gray Baird, who won the 10th and was never seen again.',
    source: 'The Hunger Games',
    where: 'Chapter 1; revealed in The Ballad of Songbirds and Snakes',
    kind: 'Victor',
    tributeId: '10-lucy-gray',
  },
  {
    id: 'eleventh-mags',
    games: 11,
    title: 'Mags, sixteen, protecting her partner',
    text: 'Mags won the 11th for District 4 at sixteen, a year after Lucy Gray. Her aim in the arena was to keep her young district partner alive rather than to hunt anyone down. He didn’t survive; she did.',
    source: 'Sunrise on the Reaping',
    kind: 'Victor',
    tributeId: '75-mags',
  },
  {
    id: 'eleventh-rewards',
    games: 11,
    title: 'Rewards for winning',
    text: 'In the years after the 10th, the Capitol added reasons to want a victor: extra food for the winning district, a Victors’ Village and prize money. Mags was the first to tour the districts as a victor.',
    source: 'Capitol Couture',
    where: '“Mags, the 11th Victor”',
    kind: 'Rules',
  },

  // ── The First Quarter Quell ──
  {
    id: 'quell-25-vote',
    games: 25,
    title: 'The First Quarter Quell: vote for your own children',
    text: 'Snow reads the old card in Catching Fire: for the 25th, every district had to hold an election and choose which of its children to send.',
    source: 'Catching Fire',
    where: 'Chapter 12',
    kind: 'Rules',
  },
  {
    id: 'quell-25-firsts',
    games: 25,
    title: 'The first modern Games',
    text: 'The 25th was the first Games in an arena built for a single use, the first with a Cornucopia loaded with weapons and supplies, and the first with the chariot parade through the Capitol. It is also when “may the odds be ever in your favor” entered the ceremony.',
    source: 'Sunrise on the Reaping',
    kind: 'History',
  },

  // ── Between the Quells ──
  {
    id: 'beetee-34',
    games: 34,
    title: 'Beetee’s wire',
    text: 'Beetee won the 34th by building an electrical trap out of the arena’s own parts and electrocuting six tributes at once. In the 75th, Peeta reminds everyone that wire is how Beetee won.',
    source: 'Sunrise on the Reaping',
    where: 'Chapter 8; also Catching Fire',
    kind: 'Victor',
    tributeId: '75-beetee',
  },
  {
    id: 'porter-38',
    games: 38,
    title: 'Porter, the 38th victor',
    text: 'District 5’s Porter Millicent Tripp won the 38th, and was badly injured in the final fight.',
    source: 'Capitol Couture',
    where: '“Porter, the 38th Victor”',
    kind: 'Victor',
  },
  {
    id: 'd4-boy-40',
    games: 40,
    approx: true,
    numberNote: 'About ten years before the 50th',
    title: 'District 4’s broken victor',
    text: 'About ten years before the Second Quell, a District 4 boy won and came out of the arena badly damaged. Mags took care of him.',
    source: 'Sunrise on the Reaping',
    kind: 'Victor',
  },
  {
    id: 'weasels',
    title: 'The year the lights went out',
    text: 'Haymitch remembers a Games where the arena went pitch black and giant weasel mutts attacked. A District 5 girl had her face torn off.',
    numberNote: 'Some time before the 50th',
    source: 'Sunrise on the Reaping',
    where: 'Chapter 3',
    kind: 'Arena',
  },
  {
    id: 'sarshee',
    title: 'Sarshee Whitcomb',
    text: 'In an earlier year, District 12 reaped Sarshee Whitcomb, daughter of the mine boss Haymitch’s father worked for. His father’s advice to her, not to let the Capitol use her, is what his mother repeats to Haymitch when he is reaped.',
    numberNote: 'Some time before the 50th',
    source: 'Sunrise on the Reaping',
    kind: 'Tribute',
  },
  {
    id: 'wiress-49',
    games: 49,
    title: 'Wiress and the mirror arena',
    text: 'The 49th arena was covered in mirrors: lakes, boulders, caves and cliffs, built to disorient. Most tributes lost their minds. Wiress followed the light, found a rock above a lake that was a blind spot for tributes and cameras alike, and hid there. The last boy alive, from District 6, cracked his head on a mirror and drowned. She won without killing anyone, and mentored District 12 the very next year.',
    source: 'Sunrise on the Reaping',
    kind: 'Arena',
    tributeId: '75-wiress',
  },

  // ── The Second Quarter Quell, rewatched ──
  {
    id: 'tape-50',
    games: 50,
    title: 'Katniss watches Haymitch’s Games',
    text: 'Preparing for the 75th, Katniss and Peeta watch the tape of the 50th: forty-eight tributes, a beautiful meadow where everything was poison, Maysilee Donner, and the axe that came back off the force field. Katniss realises her mockingjay pin once belonged to Maysilee.',
    source: 'Catching Fire',
    kind: 'Victor',
    tributeId: '50-haymitch',
  },
  {
    id: 'haymitch-price',
    games: 50,
    title: 'What Haymitch’s trick cost',
    text: 'Using the force field made the Capitol look foolish. Within weeks his mother, younger brother and girlfriend were dead.',
    source: 'Catching Fire',
    kind: 'Victor',
    tributeId: '50-haymitch',
  },

  // ── The Careers' run ──
  {
    id: 'enobaria-62',
    games: 62,
    numberNote: 'Number from Capitol Couture',
    title: 'Enobaria’s teeth',
    text: 'Enobaria volunteered and won by tearing out a tribute’s throat with her teeth. Afterwards she had them filed to points and inlaid with gold.',
    source: 'Catching Fire',
    where: 'Chapter 16',
    kind: 'Victor',
    tributeId: '75-enobaria',
  },
  {
    id: 'gloss-cashmere',
    games: 63,
    gamesTo: 64,
    numberNote: 'Numbers from Capitol Couture',
    title: 'Gloss, then Cashmere',
    text: 'District 1’s brother and sister won back-to-back: Gloss one year, Cashmere the next.',
    source: 'Catching Fire',
    where: 'Chapter 14',
    kind: 'Victor',
    tributeId: '75-gloss',
  },
  {
    id: 'finnick-65',
    games: 65,
    title: 'Finnick, fourteen',
    text: 'The youngest victor ever. A sponsor sent him an expensive trident, and he won by netting tributes in nets he wove himself and spearing them.',
    source: 'Catching Fire',
    where: 'Chapter 15',
    kind: 'Victor',
    tributeId: '75-finnick',
  },
  {
    id: 'victors-sold',
    games: 65,
    title: 'What winning really meant',
    text: 'Finnick reveals that Snow sold desirable victors, him included, to Capitol patrons. Victors who refused were punished through the people they loved; Johanna’s family was killed.',
    source: 'Mockingjay',
    kind: 'Victor',
    tributeId: '75-finnick',
  },
  {
    id: 'augustus-67',
    games: 67,
    title: 'Augustus Braun, the 67th victor',
    text: 'A District 1 Career billed as the Capitol’s favourite son.',
    source: 'Capitol Couture',
    where: '“Augustus Braun, the 67th Victor”',
    kind: 'Victor',
  },
  {
    id: 'desert',
    games: 69,
    approx: true,
    numberNote: 'Possibly the 69th, which the film tie-in Tribute Guide calls a burning desert',
    title: 'Sand, snakes and thirst',
    text: 'Katniss remembers an arena of sand, boulders and scrub, where tributes died of snakebite or went mad from thirst.',
    source: 'The Hunger Games',
    where: 'Chapter 3',
    kind: 'Arena',
  },
  {
    id: 'annie-70',
    games: 70,
    approx: true,
    numberNote: 'Worked out from Annie’s age and Finnick’s timeline',
    title: 'Annie and the flood',
    text: 'Annie Cresta saw her district partner beheaded and hid. Then an earthquake broke a dam and flooded the arena, and the girl from the fishing district was the best swimmer left. She was never quite the same afterwards.',
    source: 'Catching Fire',
    where: 'Chapter 24',
    kind: 'Arena',
  },
  {
    id: 'johanna-71',
    games: 71,
    approx: true,
    numberNote: 'Worked out from the books’ timeline',
    title: 'Johanna plays weak',
    text: 'Johanna Mason acted small, scared and harmless until only a few tributes were left, then turned out to be a vicious killer.',
    source: 'Catching Fire',
    kind: 'Victor',
    tributeId: '75-johanna',
  },
  {
    id: 'crane-72',
    games: 72,
    title: 'Seneca Crane takes over',
    text: 'The 72nd was Seneca Crane’s first year as Head Gamemaker. The 74th, his third, was his last.',
    source: 'The films',
    where: 'The Hunger Games (2012)',
    kind: 'History',
  },
  {
    id: 'brick-73',
    games: 73,
    title: 'The brick',
    text: 'The first film opens on the end of the 73rd: a District 2 boy beating the District 10 boy with a brick to win.',
    source: 'The films',
    where: 'The Hunger Games (2012)',
    kind: 'Victor',
  },

  // ── Year unknown ──
  {
    id: 'frozen',
    title: 'The frozen arena',
    text: 'One year the arena was so cold, with no firewood, that half the tributes froze quietly to death in the night. The Capitol found it a letdown.',
    source: 'The Hunger Games',
    where: 'Chapter 3',
    kind: 'Arena',
  },
  {
    id: 'maces',
    title: 'Nothing but maces',
    text: 'Katniss remembers a Games where the only weapons were spiked maces, so tributes had to club each other to death.',
    source: 'The Hunger Games',
    where: 'Chapter 3',
    kind: 'Arena',
  },
  {
    id: 'titus',
    title: 'Titus',
    text: 'A District 6 tribute who went savage and ate the people he killed. The Gamemakers had to stun him to collect the bodies. He died in an avalanche that Katniss doesn’t believe was an accident: the Capitol didn’t want a madman for a victor.',
    numberNote: 'A few years before the 74th',
    source: 'The Hunger Games',
    where: 'Chapter 10',
    kind: 'Tribute',
  },
  {
    id: 'mines',
    title: 'Off the plate too soon',
    text: 'A girl once dropped her token before the countdown ended, setting off the mines around the platforms. She was blown apart.',
    source: 'The Hunger Games',
    where: 'Chapter 11',
    kind: 'Rules',
  },
  {
    id: 'stockpile',
    title: 'The Careers’ stockpile isn’t safe',
    text: 'Katniss knows from past years that the Careers’ hoard can be lost: once to reptile mutts, once to a flood the Gamemakers sent.',
    source: 'The Hunger Games',
    where: 'Chapter 16',
    kind: 'Arena',
  },
  {
    id: 'score-three',
    title: 'A three can still win',
    text: 'A few years before the 74th, a tribute who scored only a three in training went on to win.',
    source: 'The Hunger Games',
    where: 'Chapter 8',
    kind: 'Victor',
  },
  {
    id: 'chaff-hand',
    title: 'Chaff’s hand',
    text: 'Chaff lost a hand in his Games and refused the replacement the Capitol offered. He and Haymitch were old drinking friends.',
    source: 'Catching Fire',
    where: 'Chapter 15',
    kind: 'Victor',
    tributeId: '75-chaff',
  },
  {
    id: 'morphlings',
    title: 'The morphlings',
    text: 'District 6’s two victors in the Quell were hooked on the painkiller morphling, their skin gone sallow from it.',
    source: 'Catching Fire',
    kind: 'Victor',
    tributeId: '75-d6-woman',
  },
  {
    id: 'lyme',
    title: 'Lyme of District 2',
    text: 'A District 2 victor who led the rebels in her own district during the war.',
    source: 'Mockingjay',
    kind: 'Victor',
  },

  // ── The end ──
  {
    id: 'final-vote',
    games: 76,
    title: 'A last Games, voted for and never held',
    text: 'After the war, President Coin asked the seven surviving victors whether to hold one final Games with the children of the Capitol’s powerful. Katniss, Johanna, Enobaria and Haymitch voted yes; Peeta, Annie and Beetee voted no. It never happened.',
    source: 'Mockingjay',
    where: 'Chapter 26 and epilogue',
    kind: 'History',
  },
  {
    id: 'abolished',
    games: 76,
    title: 'No more reapings',
    text: 'By the epilogue, the arenas have been destroyed and there are no more Hunger Games. Memorials stand where they were.',
    source: 'Mockingjay',
    where: 'Epilogue',
    kind: 'History',
  },
]
