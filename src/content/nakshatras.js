// The 27 Nakshatras (lunar mansions). English only for now — plain data, no JSX,
// mirroring the pattern in ./pages.js so the prerender script can import it directly.
// Facts (span, lord, symbol, deity) are the standard Vedic astrology correspondences,
// cross-checked against the reference table in Wikipedia's "List of Nakshatras"
// (https://en.wikipedia.org/wiki/List_of_Nakshatras). Interpretive text follows the
// same voice as the rest of the site: traditional and reflective, never a guarantee.

export const NAKSHATRAS_UPDATED = '2026-11-29';

export const NAKSHATRAS = [
  {
    slug: 'ashwini',
    name: 'Ashwini',
    meaning: 'the horsewoman',
    span: '0°00′–13°20′ Aries (Mesha)',
    lord: 'Ketu',
    symbol: "a horse's head",
    deity: 'the Ashwini Kumaras, twin physicians to the gods',
    short: 'Ashwini is the first Nakshatra, ruled by Ketu and symbolised by a horse’s head — the fast, instinctive starter of the zodiac, under Aries’ first 13°20′.',
    sections: [
      {
        heading: 'What Ashwini means',
        paragraphs: [
          'Ashwini opens the Nakshatra wheel, and its themes follow from that: quick starts, instinctive action, and a pull toward healing or rescue. Its deities, the Ashwini Kumaras, are physicians who ride ahead of trouble — traditional texts connect this Nakshatra to speed, first response, and an impatience with anything slow or indirect.',
          'Because Ketu rules it, Ashwini also carries a detached, almost restless quality: energy that wants to move on quickly once a thing is set in motion, rather than linger.',
        ],
      },
      {
        heading: 'If your Moon is in Ashwini',
        paragraphs: [
          'A Moon placed here is traditionally read as quick-witted, independent, and drawn to being first — first to arrive, first to try, sometimes first to lose patience. People often describe a natural instinct to help or fix things urgently, paired with a dislike of sitting still once a decision is made.',
        ],
      },
    ],
    faqs: [
      { q: 'What does it mean if my Moon Nakshatra is Ashwini?', a: 'It places your Moon in the zodiac’s first lunar mansion, ruled by Ketu — traditionally read as quick, instinctive, and drawn to healing or helping, with a strong urge to act fast rather than wait.' },
      { q: 'Which planet rules Ashwini Nakshatra?', a: 'Ketu, the south lunar node, is Ashwini’s ruling planet (Nakshatra lord).' },
    ],
  },
  {
    slug: 'bharani',
    name: 'Bharani',
    meaning: 'the bearer',
    span: '13°20′–26°40′ Aries (Mesha)',
    lord: 'Venus (Shukra)',
    symbol: 'the yoni (womb)',
    deity: 'Yama, god of death and dharma',
    short: 'Bharani sits in mid-Aries, ruled by Venus and overseen by Yama — linked to intensity, transformation, and seeing things through.',
    sections: [
      {
        heading: 'What Bharani means',
        paragraphs: [
          'Bharani’s symbol, the womb, points to its core theme: holding something through a process of change until it is ready to be released. Yama as its deity adds a weight of consequence — traditional texts treat Bharani as a Nakshatra of endurance, restraint, and the kind of transformation that cannot be rushed.',
          'Venus as its ruler softens this with sensitivity and a strong aesthetic or emotional pull, but the underlying theme stays one of intensity held under control rather than casually expressed.',
        ],
      },
      {
        heading: 'If your Moon is in Bharani',
        paragraphs: [
          'A Bharani Moon is traditionally read as emotionally intense and deeply committed once attached, with real staying power through difficulty. There’s often a strong moral sense — a clear view of right and wrong — alongside a private, sometimes guarded emotional life.',
        ],
      },
    ],
    faqs: [
      { q: 'What does Bharani Nakshatra signify?', a: 'Restraint, endurance, and transformation — traditionally read through its symbol (the womb) and its deity Yama, god of death and dharma.' },
      { q: 'Is Bharani a good Nakshatra for marriage?', a: 'Jyotish treats compatibility as a whole-chart question, not one Nakshatra alone — Bharani’s traditional themes of loyalty and emotional intensity are one factor among many a proper Kundli match (Guna Milan) would weigh.' },
    ],
  },
  {
    slug: 'krittika',
    name: 'Krittika',
    meaning: 'the cutters',
    span: '26°40′ Aries – 10°00′ Taurus (Mesha–Vrishabha)',
    lord: 'Sun (Surya)',
    symbol: 'a knife or flame',
    deity: 'Agni, god of fire',
    short: 'Krittika spans the Aries–Taurus border, ruled by the Sun and overseen by Agni — a sharp, purifying Nakshatra traditionally linked to cutting away what no longer serves.',
    sections: [
      {
        heading: 'What Krittika means',
        paragraphs: [
          'Its symbol, a blade or flame, is read literally: Krittika cuts through confusion, burns away excess, and favours clarity over comfort. As the Sun’s own Nakshatra, it carries a natural authority and a need to be seen doing things correctly.',
          'Agni’s rulership adds intensity and a short temper under provocation, balanced by a genuine wish to purify and improve whatever Krittika touches.',
        ],
      },
      {
        heading: 'If your Moon is in Krittika',
        paragraphs: [
          'A Krittika Moon is traditionally read as sharp, direct, and critical — of others and of themselves — with real leadership instincts and a low tolerance for sloppiness. Warmth is there, but it is earned rather than given freely.',
        ],
      },
    ],
    faqs: [
      { q: 'Which planet rules Krittika Nakshatra?', a: 'The Sun (Surya) is Krittika’s Nakshatra lord.' },
      { q: 'Why is Krittika called a fiery Nakshatra?', a: 'Its deity is Agni, the fire god, and its symbol is a blade or flame — both point to its traditional theme of sharp, purifying intensity.' },
    ],
  },
  {
    slug: 'rohini',
    name: 'Rohini',
    meaning: 'the red one, or the growing one',
    span: '10°00′–23°20′ Taurus (Vrishabha)',
    lord: 'Moon (Chandra)',
    symbol: 'a cart or chariot; a banyan tree',
    deity: 'Brahma, the creator',
    short: 'Rohini sits in the heart of Taurus, ruled by the Moon itself — traditionally the most fertile, abundant, and aesthetically gifted Nakshatra of all 27.',
    sections: [
      {
        heading: 'What Rohini means',
        paragraphs: [
          'Rohini is the Moon’s own favourite Nakshatra in traditional lore — beautiful, sensual, and associated with growth, fertility, and material abundance. Its symbols, a loaded cart and a banyan tree, both speak to steady accumulation and shelter rather than sudden change.',
          'Brahma as its deity ties it to creation itself: Rohini is read as a builder and nurturer, patient enough to grow something slowly rather than force it.',
        ],
      },
      {
        heading: 'If your Moon is in Rohini',
        paragraphs: [
          'A Rohini Moon is traditionally read as charming, sensual, and materially fortunate, with a strong attachment to beauty, comfort, and the people closest to them. Possessiveness can shadow this warmth if left unchecked.',
        ],
      },
    ],
    faqs: [
      { q: 'Why is Rohini considered an auspicious Nakshatra?', a: 'It’s the Moon’s own Nakshatra in traditional lore, linked to beauty, fertility, and material abundance — though Jyotish treats this as one factor among many in a full chart.' },
      { q: 'What does a Rohini Moon suggest about personality?', a: 'Traditionally: charm, sensuality, and a strong pull toward comfort, beauty, and close attachments.' },
    ],
  },
  {
    slug: 'mrigashira',
    name: 'Mrigashira',
    meaning: "the deer's head",
    span: '23°20′ Taurus – 6°40′ Gemini (Vrishabha–Mithuna)',
    lord: 'Mars (Mangala)',
    symbol: "a deer's head",
    deity: 'Soma, the Moon god',
    short: 'Mrigashira spans the Taurus–Gemini border, ruled by Mars — a gentle, searching Nakshatra traditionally linked to curiosity and the quest for something just out of reach.',
    sections: [
      {
        heading: 'What Mrigashira means',
        paragraphs: [
          'Its symbol, a deer’s head, captures the theme precisely: alert, gentle, always looking toward the next thing. Traditional texts read Mrigashira as curious and searching — happiest exploring a question than settling for a single answer.',
          'Mars as its ruler adds restlessness and a quick, sometimes scattered energy underneath the gentleness.',
        ],
      },
      {
        heading: 'If your Moon is in Mrigashira',
        paragraphs: [
          'A Mrigashira Moon is traditionally read as curious, soft-spoken, and easily bored — drawn to variety, travel, and new ideas, with a gentle manner that can mask real restlessness underneath.',
        ],
      },
    ],
    faqs: [
      { q: 'What is the symbol of Mrigashira Nakshatra?', a: "A deer's head — read traditionally as gentle, alert, and always searching for what's next." },
      { q: 'Which planet rules Mrigashira?', a: 'Mars (Mangala) is Mrigashira’s Nakshatra lord.' },
    ],
  },
  {
    slug: 'ardra',
    name: 'Ardra',
    meaning: 'the moist one',
    span: '6°40′–20°00′ Gemini (Mithuna)',
    lord: 'Rahu',
    symbol: 'a teardrop, or a human head',
    deity: 'Rudra, the storm god',
    short: 'Ardra sits mid-Gemini, ruled by Rahu and overseen by Rudra, the storm god — the Nakshatra of upheaval that clears the way for something new.',
    sections: [
      {
        heading: 'What Ardra means',
        paragraphs: [
          'Ardra’s symbol, a teardrop, points to its traditional theme: intensity, emotional storms, and transformation through difficulty rather than around it. Rudra’s rulership links it to destruction that precedes renewal — the clearing a storm leaves behind.',
          'Rahu adds an obsessive, searching intellect, often drawn to the unconventional or the taboo.',
        ],
      },
      {
        heading: 'If your Moon is in Ardra',
        paragraphs: [
          'An Ardra Moon is traditionally read as intense, intellectually sharp, and prone to emotional extremes — capable of real depth and insight, often after passing through genuine difficulty first.',
        ],
      },
    ],
    faqs: [
      { q: 'What does Ardra Nakshatra represent?', a: 'Storm, intensity, and transformation through upheaval — its deity is Rudra, the storm god, and its symbol is a teardrop.' },
      { q: 'Why is Ardra linked to Rahu?', a: 'Rahu is Ardra’s traditional Nakshatra lord, which Jyotish ties to its obsessive, searching, and sometimes unconventional intellectual energy.' },
    ],
  },
  {
    slug: 'punarvasu',
    name: 'Punarvasu',
    meaning: 'the return of light, or renewal',
    span: '20°00′ Gemini – 3°20′ Cancer (Mithuna–Karka)',
    lord: 'Jupiter (Guru)',
    symbol: 'a bow and quiver',
    deity: 'Aditi, mother of the gods',
    short: 'Punarvasu spans the Gemini–Cancer border, ruled by Jupiter and overseen by Aditi — a Nakshatra of renewal, optimism, and starting again with what was learned.',
    sections: [
      {
        heading: 'What Punarvasu means',
        paragraphs: [
          'The name itself means “return of the light” — Punarvasu is traditionally read as the Nakshatra of second chances, recovery, and coming back stronger after a setback. Aditi, mother of the gods, adds a nurturing, expansive quality.',
          'Jupiter’s rulership brings optimism, generosity, and a genuine belief that things can be put right.',
        ],
      },
      {
        heading: 'If your Moon is in Punarvasu',
        paragraphs: [
          'A Punarvasu Moon is traditionally read as resilient and warm, able to recover from difficulty and move forward without lingering bitterness — often a steadying, optimistic presence for others.',
        ],
      },
    ],
    faqs: [
      { q: 'What is the meaning of Punarvasu Nakshatra?', a: '“Return of the light” — traditionally read as renewal, recovery, and a fresh start after setback.' },
      { q: 'Which planet rules Punarvasu?', a: 'Jupiter (Guru) is Punarvasu’s Nakshatra lord.' },
    ],
  },
  {
    slug: 'pushya',
    name: 'Pushya',
    meaning: 'the nourisher',
    span: '3°20′–16°40′ Cancer (Karka)',
    lord: 'Saturn (Shani)',
    symbol: "a cow's udder, or a lotus",
    deity: 'Brihaspati, guru to the gods',
    short: 'Pushya sits in the heart of Cancer, ruled by Saturn — widely regarded in traditional Jyotish as one of the most nourishing and auspicious Nakshatras.',
    sections: [
      {
        heading: 'What Pushya means',
        paragraphs: [
          'Pushya’s symbol, a cow’s udder, speaks directly to its theme: nourishment, care, and steady provision for others. Brihaspati as its deity adds wisdom and teaching — Pushya is traditionally read as dutiful, protective, and reliable.',
          'Saturn’s rulership brings discipline and patience, so this nourishing quality tends to show up through consistent effort rather than grand gestures.',
        ],
      },
      {
        heading: 'If your Moon is in Pushya',
        paragraphs: [
          'A Pushya Moon is traditionally read as caring, dependable, and duty-bound, often taking on a protective or provider role for family. Patience and steadiness are its signature, more than flash or speed.',
        ],
      },
    ],
    faqs: [
      { q: 'Why is Pushya considered an auspicious Nakshatra?', a: 'It’s traditionally linked to nourishment, care, and steady provision, under the guidance of Brihaspati — one reason many consider it favourable for important beginnings, though a full chart decides any specific timing.' },
      { q: 'Which planet rules Pushya Nakshatra?', a: 'Saturn (Shani) is Pushya’s Nakshatra lord.' },
    ],
  },
  {
    slug: 'ashlesha',
    name: 'Ashlesha',
    meaning: 'the embracer, or the entwiner',
    span: '16°40′–30°00′ Cancer (Karka)',
    lord: 'Mercury (Budh)',
    symbol: 'a coiled serpent',
    deity: 'the Nagas, deified serpents',
    short: 'Ashlesha closes out Cancer, ruled by Mercury and symbolised by a coiled serpent — a Nakshatra of intensity, strategy, and emotional depth.',
    sections: [
      {
        heading: 'What Ashlesha means',
        paragraphs: [
          'The serpent symbol captures Ashlesha’s traditional themes well: hypnotic, strategic, and capable of holding on tightly — to people, ideas, or grudges. The Nagas as its deities add a hidden, sometimes secretive quality.',
          'Mercury’s rulership gives it sharp intelligence and persuasive skill, often used subtly rather than openly.',
        ],
      },
      {
        heading: 'If your Moon is in Ashlesha',
        paragraphs: [
          'An Ashlesha Moon is traditionally read as perceptive and strategic, with strong instincts about people’s real motives — and a tendency to keep its own feelings well guarded.',
        ],
      },
    ],
    faqs: [
      { q: 'What does Ashlesha Nakshatra represent?', a: 'Intensity, strategy, and emotional depth — traditionally symbolised by a coiled serpent and linked to the Nagas.' },
      { q: 'Which planet rules Ashlesha?', a: 'Mercury (Budh) is Ashlesha’s Nakshatra lord.' },
    ],
  },
  {
    slug: 'magha',
    name: 'Magha',
    meaning: 'the mighty one',
    span: '0°00′–13°20′ Leo (Simha)',
    lord: 'Ketu',
    symbol: 'a royal throne',
    deity: 'the Pitrs, the ancestral fathers',
    short: 'Magha opens Leo, ruled by Ketu and symbolised by a royal throne — a Nakshatra of ancestry, authority, and inherited position.',
    sections: [
      {
        heading: 'What Magha means',
        paragraphs: [
          'Magha’s symbol, a throne, and its deities, the Pitrs (ancestors), point firmly toward lineage and legacy. Traditional texts read it as proud, dignified, and deeply connected to family history and tradition.',
          'Ketu adds a detached quality to this pride — Magha often cares more about honouring what came before than about personal glory.',
        ],
      },
      {
        heading: 'If your Moon is in Magha',
        paragraphs: [
          'A Magha Moon is traditionally read as dignified and authoritative, with a strong pull toward family, heritage, and respect for elders — and a genuine discomfort with being treated as ordinary.',
        ],
      },
    ],
    faqs: [
      { q: 'What is the symbol of Magha Nakshatra?', a: 'A royal throne — traditionally read as authority, dignity, and a strong connection to ancestry.' },
      { q: 'Why is Magha linked to ancestors?', a: 'Its presiding deities are the Pitrs, the ancestral fathers, which Jyotish ties to Magha’s themes of lineage and inherited position.' },
    ],
  },
  {
    slug: 'purva-phalguni',
    name: 'Purva Phalguni',
    meaning: 'the former reddish one',
    span: '13°20′–26°40′ Leo (Simha)',
    lord: 'Venus (Shukra)',
    symbol: 'the front legs of a bed; a hammock',
    deity: 'Bhaga, god of marital bliss and good fortune',
    short: 'Purva Phalguni sits in the middle of Leo, ruled by Venus — a relaxed, pleasure-loving Nakshatra traditionally linked to love, creativity, and enjoyment.',
    sections: [
      {
        heading: 'What Purva Phalguni means',
        paragraphs: [
          'Its symbol, a hammock, sets the tone: ease, rest, and enjoyment rather than striving. Bhaga as its deity ties it to marital happiness, romance, and good fortune in relationships.',
          'Venus’s rulership brings charm, creativity, and a genuine love of comfort and beauty.',
        ],
      },
      {
        heading: 'If your Moon is in Purva Phalguni',
        paragraphs: [
          'A Purva Phalguni Moon is traditionally read as warm, charming, and relaxed, with a strong romantic streak and real creative talent — and a preference for pleasure over pressure.',
        ],
      },
    ],
    faqs: [
      { q: 'What does Purva Phalguni Nakshatra signify?', a: 'Pleasure, romance, and creativity — its deity Bhaga is the god of marital bliss and good fortune.' },
      { q: 'Which planet rules Purva Phalguni?', a: 'Venus (Shukra) is Purva Phalguni’s Nakshatra lord.' },
    ],
  },
  {
    slug: 'uttara-phalguni',
    name: 'Uttara Phalguni',
    meaning: 'the latter reddish one',
    span: '26°40′ Leo – 10°00′ Virgo (Simha–Kanya)',
    lord: 'Sun (Surya)',
    symbol: 'the back legs of a bed; a hammock',
    deity: 'Aryaman, god of patronage and favours',
    short: 'Uttara Phalguni spans the Leo–Virgo border, ruled by the Sun — a Nakshatra of generosity, partnership, and quiet service to others.',
    sections: [
      {
        heading: 'What Uttara Phalguni means',
        paragraphs: [
          'Where its twin Purva Phalguni favours pleasure, Uttara Phalguni turns the same warmth toward commitment and service. Aryaman, god of patronage, ties it to reliable friendship, fair dealing, and generosity that expects nothing in return.',
          'The Sun’s rulership gives it quiet dignity and a strong sense of responsibility to the people it cares about.',
        ],
      },
      {
        heading: 'If your Moon is in Uttara Phalguni',
        paragraphs: [
          'An Uttara Phalguni Moon is traditionally read as generous, dependable, and genuinely interested in helping others succeed — a steady partner more than a showy one.',
        ],
      },
    ],
    faqs: [
      { q: 'What is the difference between Purva and Uttara Phalguni?', a: 'Purva Phalguni (Venus-ruled) leans toward pleasure and romance; Uttara Phalguni (Sun-ruled) leans toward commitment, generosity, and service — both share the same Leo–Virgo stretch of sky but different rulers and themes.' },
      { q: 'Which planet rules Uttara Phalguni?', a: 'The Sun (Surya) is Uttara Phalguni’s Nakshatra lord.' },
    ],
  },
  {
    slug: 'hasta',
    name: 'Hasta',
    meaning: 'the hand',
    span: '10°00′–23°20′ Virgo (Kanya)',
    lord: 'Moon (Chandra)',
    symbol: 'a hand or fist',
    deity: 'Savitri, an aspect of the Sun god',
    short: 'Hasta sits in the heart of Virgo, ruled by the Moon and symbolised by a hand — the Nakshatra of skill, craft, and getting things done.',
    sections: [
      {
        heading: 'What Hasta means',
        paragraphs: [
          'A hand is a fitting symbol: Hasta is traditionally read as skillful, practical, and good with detail — happiest when actually making or fixing something. Savitri as its deity adds a healing, illuminating quality to this skill.',
          'The Moon’s rulership brings adaptability and a quick, clever wit that serves the hands-on talent well.',
        ],
      },
      {
        heading: 'If your Moon is in Hasta',
        paragraphs: [
          'A Hasta Moon is traditionally read as dexterous, witty, and resourceful — good at turning ideas into something tangible, with a sharp, sometimes mischievous sense of humour.',
        ],
      },
    ],
    faqs: [
      { q: 'What does Hasta Nakshatra mean?', a: 'Skill and craft — traditionally read through its symbol, a hand, as practical talent and the ability to get things done.' },
      { q: 'Which planet rules Hasta?', a: 'The Moon (Chandra) is Hasta’s Nakshatra lord.' },
    ],
  },
  {
    slug: 'chitra',
    name: 'Chitra',
    meaning: 'the brilliant one',
    span: '23°20′ Virgo – 6°40′ Libra (Kanya–Tula)',
    lord: 'Mars (Mangala)',
    symbol: 'a bright jewel',
    deity: 'Tvashtar (Vishvakarman), the celestial architect',
    short: 'Chitra spans the Virgo–Libra border, ruled by Mars — a Nakshatra of brilliance, craftsmanship, and visible charisma.',
    sections: [
      {
        heading: 'What Chitra means',
        paragraphs: [
          'Its symbol, a bright jewel, and its deity, the celestial architect Vishvakarman, both point to Chitra’s traditional theme: the drive to create something striking and well-made. It favours whatever draws the eye — design, performance, or sheer presence.',
          'Mars’s rulership adds energy and ambition, so this brilliance tends to come with real drive rather than passive talent alone.',
        ],
      },
      {
        heading: 'If your Moon is in Chitra',
        paragraphs: [
          'A Chitra Moon is traditionally read as charismatic and design-minded, with a strong instinct for aesthetics and a wish to stand out rather than blend in.',
        ],
      },
    ],
    faqs: [
      { q: 'What does Chitra Nakshatra represent?', a: 'Brilliance and craftsmanship — its deity Vishvakarman is the celestial architect, and its symbol is a bright jewel.' },
      { q: 'Which planet rules Chitra Nakshatra?', a: 'Mars (Mangala) is Chitra’s Nakshatra lord.' },
    ],
  },
  {
    slug: 'swati',
    name: 'Swati',
    meaning: 'the independent one',
    span: '6°40′–20°00′ Libra (Tula)',
    lord: 'Rahu',
    symbol: 'a young shoot of plant, blown by the wind',
    deity: 'Vayu, god of wind',
    short: 'Swati sits in the heart of Libra, ruled by Rahu and symbolised by a wind-blown shoot — the Nakshatra of independence, flexibility, and diplomacy.',
    sections: [
      {
        heading: 'What Swati means',
        paragraphs: [
          'A young plant bending in the wind without breaking: Swati’s traditional theme is adaptability paired with a strong independent streak. Vayu, the wind god, adds restlessness and a love of movement and freedom.',
          'Rahu’s rulership gives it an unconventional, self-directed quality — Swati tends to resist being pinned down or told what to do.',
        ],
      },
      {
        heading: 'If your Moon is in Swati',
        paragraphs: [
          'A Swati Moon is traditionally read as independent, diplomatic, and adaptable, with a genuine need for freedom and a knack for balancing competing interests fairly.',
        ],
      },
    ],
    faqs: [
      { q: 'What does Swati Nakshatra symbolize?', a: 'A young shoot bending in the wind — traditionally read as flexibility and independence without losing one’s footing.' },
      { q: 'Which planet rules Swati?', a: 'Rahu, the north lunar node, is Swati’s Nakshatra lord.' },
    ],
  },
  {
    slug: 'vishakha',
    name: 'Vishakha',
    meaning: 'the forked branch, or the determined one',
    span: '20°00′ Libra – 3°20′ Scorpio (Tula–Vrishchika)',
    lord: 'Jupiter (Guru)',
    symbol: 'a triumphal archway; a potter’s wheel',
    deity: 'Indra and Agni, jointly',
    short: 'Vishakha spans the Libra–Scorpio border, ruled by Jupiter — a Nakshatra of determination, ambition, and single-minded focus on a goal.',
    sections: [
      {
        heading: 'What Vishakha means',
        paragraphs: [
          'A triumphal arch is a fitting symbol for Vishakha’s traditional theme: pursuing a goal with real determination until it’s won. Sharing two deities, Indra and Agni, gives it both ambition and intensity.',
          'Jupiter’s rulership adds purpose and a wish to achieve something meaningful, not just to win for its own sake.',
        ],
      },
      {
        heading: 'If your Moon is in Vishakha',
        paragraphs: [
          'A Vishakha Moon is traditionally read as goal-driven and competitive, capable of real patience in pursuit of something important — sometimes to the point of single-mindedness.',
        ],
      },
    ],
    faqs: [
      { q: 'What does Vishakha Nakshatra represent?', a: 'Determination and ambition — its symbol, a triumphal archway, reflects a traditional theme of pursuing a goal until it’s won.' },
      { q: 'Which planet rules Vishakha?', a: 'Jupiter (Guru) is Vishakha’s Nakshatra lord.' },
    ],
  },
  {
    slug: 'anuradha',
    name: 'Anuradha',
    meaning: 'the followers of Radha; success',
    span: '3°20′–16°40′ Scorpio (Vrishchika)',
    lord: 'Saturn (Shani)',
    symbol: 'a triumphal archway, or a lotus',
    deity: 'Mitra, god of friendship and partnership',
    short: 'Anuradha sits in the heart of Scorpio, ruled by Saturn — a Nakshatra of devotion, loyalty, and success built through good relationships.',
    sections: [
      {
        heading: 'What Anuradha means',
        paragraphs: [
          'Mitra, its presiding deity, is the god of friendship and alliance — Anuradha is traditionally read as devoted, cooperative, and skilled at building lasting bonds, often across distance or difference.',
          'Saturn’s rulership adds discipline and patience, so this devotion tends to be steady and enduring rather than passing.',
        ],
      },
      {
        heading: 'If your Moon is in Anuradha',
        paragraphs: [
          'An Anuradha Moon is traditionally read as loyal and diplomatic, with a genuine talent for friendship and cooperation — success here often comes through good relationships rather than going it alone.',
        ],
      },
    ],
    faqs: [
      { q: 'What does Anuradha Nakshatra signify?', a: 'Devotion, friendship, and success through good relationships — its deity is Mitra, god of alliance and partnership.' },
      { q: 'Which planet rules Anuradha?', a: 'Saturn (Shani) is Anuradha’s Nakshatra lord.' },
    ],
  },
  {
    slug: 'jyeshtha',
    name: 'Jyeshtha',
    meaning: 'the eldest, the senior',
    span: '16°40′–30°00′ Scorpio (Vrishchika)',
    lord: 'Mercury (Budh)',
    symbol: 'a circular amulet, an earring, an umbrella',
    deity: 'Indra, chief of the gods',
    short: 'Jyeshtha closes out Scorpio, ruled by Mercury and overseen by Indra — a Nakshatra of seniority, protection, and the weight of responsibility that comes with authority.',
    sections: [
      {
        heading: 'What Jyeshtha means',
        paragraphs: [
          'Its name means “the eldest,” and Indra as its deity adds the authority of a chief among equals. Traditional texts read Jyeshtha as protective and responsible, often placed in positions of seniority — with the isolation that can come with being the one in charge.',
          'Mercury’s rulership gives it a sharp, strategic mind to match the natural authority.',
        ],
      },
      {
        heading: 'If your Moon is in Jyeshtha',
        paragraphs: [
          'A Jyeshtha Moon is traditionally read as responsible and protective of those under their care, with a strong need for respect — and sometimes a lonelier path than they’d like, as the one others lean on.',
        ],
      },
    ],
    faqs: [
      { q: 'What does Jyeshtha Nakshatra mean?', a: '“The eldest” — traditionally read as seniority, protection, and the responsibility that comes with authority.' },
      { q: 'Which planet rules Jyeshtha?', a: 'Mercury (Budh) is Jyeshtha’s Nakshatra lord.' },
    ],
  },
  {
    slug: 'mula',
    name: 'Mula',
    meaning: 'the root',
    span: '0°00′–13°20′ Sagittarius (Dhanus)',
    lord: 'Ketu',
    symbol: 'a bunch of tied roots; an elephant goad',
    deity: 'Nirrti, goddess of dissolution and destruction',
    short: 'Mula opens Sagittarius, ruled by Ketu and overseen by Nirrti — a Nakshatra of getting to the root of things, even when that means breaking something down first.',
    sections: [
      {
        heading: 'What Mula means',
        paragraphs: [
          'Its name, “the root,” and its symbol, a bundle of tied roots, both point toward digging beneath the surface — traditionally read as investigative, uncompromising, and willing to dismantle what’s false to find what’s real.',
          'Nirrti as its deity ties Mula to necessary endings: destruction that clears ground for something more genuine to grow.',
        ],
      },
      {
        heading: 'If your Moon is in Mula',
        paragraphs: [
          'A Mula Moon is traditionally read as probing and direct, uninterested in surface answers and willing to question foundations — including their own — to get to what’s true.',
        ],
      },
    ],
    faqs: [
      { q: 'What does Mula Nakshatra represent?', a: 'Getting to the root of things — its name means “root,” and its deity Nirrti ties it to necessary endings that clear the way for renewal.' },
      { q: 'Which planet rules Mula?', a: 'Ketu, the south lunar node, is Mula’s Nakshatra lord.' },
    ],
  },
  {
    slug: 'purva-ashadha',
    name: 'Purva Ashadha',
    meaning: 'the former invincible one',
    span: '13°20′–26°40′ Sagittarius (Dhanus)',
    lord: 'Venus (Shukra)',
    symbol: 'an elephant tusk; a fan; a winnowing basket',
    deity: 'Apah, the water deities',
    short: 'Purva Ashadha sits in the middle of Sagittarius, ruled by Venus — a Nakshatra of conviction, persuasion, and quiet invincibility.',
    sections: [
      {
        heading: 'What Purva Ashadha means',
        paragraphs: [
          'Its name translates as “the former unconquered” — traditional texts read Purva Ashadha as confident and persuasive, rarely backing down once convinced it’s right. Apah, the water deities, add emotional depth and purifying intent beneath the confidence.',
          'Venus’s rulership brings charm to this conviction, making it persuasive rather than purely forceful.',
        ],
      },
      {
        heading: 'If your Moon is in Purva Ashadha',
        paragraphs: [
          'A Purva Ashadha Moon is traditionally read as proud and persuasive, with strong convictions and real skill at winning others over — sometimes to a fault when pride takes over.',
        ],
      },
    ],
    faqs: [
      { q: 'What does Purva Ashadha Nakshatra mean?', a: '“The former invincible one” — traditionally read as conviction, persuasion, and confidence rarely shaken once set.' },
      { q: 'Which planet rules Purva Ashadha?', a: 'Venus (Shukra) is Purva Ashadha’s Nakshatra lord.' },
    ],
  },
  {
    slug: 'uttara-ashadha',
    name: 'Uttara Ashadha',
    meaning: 'the latter invincible one',
    span: '26°40′ Sagittarius – 10°00′ Capricorn (Dhanus–Makara)',
    lord: 'Sun (Surya)',
    symbol: 'an elephant tusk; a small bed',
    deity: 'the Vishvedevas, the universal gods',
    short: 'Uttara Ashadha spans the Sagittarius–Capricorn border, ruled by the Sun — a Nakshatra of enduring, ethical victory rather than a quick win.',
    sections: [
      {
        heading: 'What Uttara Ashadha means',
        paragraphs: [
          'Where Purva Ashadha is quick conviction, Uttara Ashadha is the slower, lasting kind — its deities, the Vishvedevas (universal gods), tie it to victories that hold up over time because they’re earned fairly.',
          'The Sun’s rulership adds quiet dignity and a strong sense of ethics underneath the ambition.',
        ],
      },
      {
        heading: 'If your Moon is in Uttara Ashadha',
        paragraphs: [
          'An Uttara Ashadha Moon is traditionally read as principled and determined, playing the long game and preferring a durable, honestly-earned success over a fast one.',
        ],
      },
    ],
    faqs: [
      { q: 'What is the difference between Purva and Uttara Ashadha?', a: 'Purva Ashadha (Venus-ruled) is quick conviction and persuasive confidence; Uttara Ashadha (Sun-ruled) is the slower, more enduring, ethically-earned version of the same victory theme.' },
      { q: 'Which planet rules Uttara Ashadha?', a: 'The Sun (Surya) is Uttara Ashadha’s Nakshatra lord.' },
    ],
  },
  {
    slug: 'shravana',
    name: 'Shravana',
    meaning: 'hearing, or learning',
    span: '10°00′–23°20′ Capricorn (Makara)',
    lord: 'Moon (Chandra)',
    symbol: 'an ear; three footprints',
    deity: 'Vishnu, preserver of the universe',
    short: 'Shravana sits in the heart of Capricorn, ruled by the Moon and symbolised by an ear — the Nakshatra of listening, learning, and connecting people.',
    sections: [
      {
        heading: 'What Shravana means',
        paragraphs: [
          'An ear as its symbol is direct: Shravana is traditionally read as a good listener, a natural learner, and someone who gathers and passes on knowledge. Vishnu as its deity adds a preserving, steadying quality.',
          'The Moon’s rulership brings warmth and emotional intelligence to this gift for listening and connection.',
        ],
      },
      {
        heading: 'If your Moon is in Shravana',
        paragraphs: [
          'A Shravana Moon is traditionally read as attentive and well-informed, often the one others come to for advice — and a natural networker who connects people and ideas.',
        ],
      },
    ],
    faqs: [
      { q: 'What does Shravana Nakshatra mean?', a: 'Listening and learning — its symbol is an ear, and it’s traditionally tied to gathering and sharing knowledge.' },
      { q: 'Which planet rules Shravana?', a: 'The Moon (Chandra) is Shravana’s Nakshatra lord.' },
    ],
  },
  {
    slug: 'dhanishta',
    name: 'Dhanishta',
    meaning: 'the wealthiest, or the swiftest',
    span: '23°20′ Capricorn – 6°40′ Aquarius (Makara–Kumbha)',
    lord: 'Mars (Mangala)',
    symbol: 'a drum; a flute',
    deity: 'the eight Vasus, deities of earthly abundance',
    short: 'Dhanishta spans the Capricorn–Aquarius border, ruled by Mars — a Nakshatra of rhythm, ambition, and material success, often tied to music.',
    sections: [
      {
        heading: 'What Dhanishta means',
        paragraphs: [
          'Its symbol, a drum, and its name, meaning “the wealthiest,” point toward rhythm, celebration, and prosperity. The eight Vasus as its deities tie it firmly to abundance in a practical, earthly sense.',
          'Mars’s rulership adds drive and competitiveness to the pursuit of success.',
        ],
      },
      {
        heading: 'If your Moon is in Dhanishta',
        paragraphs: [
          'A Dhanishta Moon is traditionally read as ambitious and rhythmic — often musically gifted — with a strong drive toward material success and recognition.',
        ],
      },
    ],
    faqs: [
      { q: 'What does Dhanishta Nakshatra represent?', a: 'Wealth, rhythm, and ambition — its symbol is a drum, and its deities, the Vasus, are tied to earthly abundance.' },
      { q: 'Which planet rules Dhanishta?', a: 'Mars (Mangala) is Dhanishta’s Nakshatra lord.' },
    ],
  },
  {
    slug: 'shatabhisha',
    name: 'Shatabhisha',
    meaning: 'the hundred healers',
    span: '6°40′–20°00′ Aquarius (Kumbha)',
    lord: 'Rahu',
    symbol: 'an empty circle; a thousand stars',
    deity: 'Varuna, god of cosmic waters and law',
    short: 'Shatabhisha sits in the heart of Aquarius, ruled by Rahu — a Nakshatra of healing, secrecy, and independent innovation.',
    sections: [
      {
        heading: 'What Shatabhisha means',
        paragraphs: [
          'Its name, “the hundred healers,” and its link to Varuna, god of cosmic law and the deep waters, both point toward healing — often through unconventional or solitary methods. Its symbol, an empty circle, suggests a mystery that resists easy answers.',
          'Rahu’s rulership adds a drive toward the unconventional, the hidden, or the scientifically unexplored.',
        ],
      },
      {
        heading: 'If your Moon is in Shatabhisha',
        paragraphs: [
          'A Shatabhisha Moon is traditionally read as independent and private, often drawn to healing, research, or unconventional fields — more comfortable working alone than in a crowd.',
        ],
      },
    ],
    faqs: [
      { q: 'What does Shatabhisha Nakshatra signify?', a: 'Healing and independent innovation — its name means “the hundred healers,” and its deity Varuna ties it to deep, hidden knowledge.' },
      { q: 'Which planet rules Shatabhisha?', a: 'Rahu, the north lunar node, is Shatabhisha’s Nakshatra lord.' },
    ],
  },
  {
    slug: 'purva-bhadrapada',
    name: 'Purva Bhadrapada',
    meaning: 'the former lucky feet',
    span: '20°00′ Aquarius – 3°20′ Pisces (Kumbha–Meena)',
    lord: 'Jupiter (Guru)',
    symbol: 'a sword; the front legs of a funeral cot',
    deity: 'Ajaikapada, the one-footed aspect of Rudra (Shiva)',
    short: 'Purva Bhadrapada spans the Aquarius–Pisces border, ruled by Jupiter — an intense Nakshatra of spiritual fire and transformation.',
    sections: [
      {
        heading: 'What Purva Bhadrapada means',
        paragraphs: [
          'Its symbol, a sword, and its deity, a fierce one-footed form of Shiva, both point to intensity — traditionally read as passionate, even extreme, in pursuit of transformation or spiritual truth.',
          'Jupiter’s rulership gives this intensity a purpose: a search for deeper meaning rather than intensity for its own sake.',
        ],
      },
      {
        heading: 'If your Moon is in Purva Bhadrapada',
        paragraphs: [
          'A Purva Bhadrapada Moon is traditionally read as intense and idealistic, drawn to spiritual or philosophical questions with real passion — sometimes to an extreme that others find hard to match.',
        ],
      },
    ],
    faqs: [
      { q: 'What does Purva Bhadrapada Nakshatra represent?', a: 'Intensity and spiritual transformation — its symbol is a sword, and its deity is a fierce aspect of Shiva.' },
      { q: 'Which planet rules Purva Bhadrapada?', a: 'Jupiter (Guru) is Purva Bhadrapada’s Nakshatra lord.' },
    ],
  },
  {
    slug: 'uttara-bhadrapada',
    name: 'Uttara Bhadrapada',
    meaning: 'the latter lucky feet',
    span: '3°20′–16°40′ Pisces (Meena)',
    lord: 'Saturn (Shani)',
    symbol: 'the back legs of a funeral cot; a serpent in water',
    deity: 'Ahirbudhnya, serpent of the deep',
    short: 'Uttara Bhadrapada sits in the heart of Pisces, ruled by Saturn — a quieter, wiser counterpart to Purva Bhadrapada’s fire.',
    sections: [
      {
        heading: 'What Uttara Bhadrapada means',
        paragraphs: [
          'Where its twin Purva Bhadrapada is fierce and fast, Uttara Bhadrapada is deep and slow — its deity, a serpent of the depths, ties it to still waters that run far underneath the surface.',
          'Saturn’s rulership adds patience and quiet wisdom, often expressed through restraint rather than visible intensity.',
        ],
      },
      {
        heading: 'If your Moon is in Uttara Bhadrapada',
        paragraphs: [
          'An Uttara Bhadrapada Moon is traditionally read as calm, wise, and deeply reflective, with real patience and a quiet inner strength that isn’t always visible at first.',
        ],
      },
    ],
    faqs: [
      { q: 'What is the difference between Purva and Uttara Bhadrapada?', a: 'Purva Bhadrapada (Jupiter-ruled) is fierce, fast, and intensely spiritual; Uttara Bhadrapada (Saturn-ruled) is slow, deep, and quietly wise — the calmer counterpart in the same Aquarius–Pisces stretch.' },
      { q: 'Which planet rules Uttara Bhadrapada?', a: 'Saturn (Shani) is Uttara Bhadrapada’s Nakshatra lord.' },
    ],
  },
  {
    slug: 'revati',
    name: 'Revati',
    meaning: 'the wealthy, or the wanderer',
    span: '16°40′–30°00′ Pisces (Meena)',
    lord: 'Mercury (Budh)',
    symbol: 'a pair of fish; a drum',
    deity: 'Pushan, the nourishing protector',
    short: 'Revati closes the Nakshatra wheel at the end of Pisces, ruled by Mercury — a gentle Nakshatra of compassion, completion, and safe passage.',
    sections: [
      {
        heading: 'What Revati means',
        paragraphs: [
          'As the final Nakshatra, Revati carries a theme of completion and transition — its symbol, a pair of fish, and its deity, Pushan the protector of travellers, both point toward guiding something (or someone) safely to its end.',
          'Mercury’s rulership adds gentleness and adaptability to this caretaking quality.',
        ],
      },
      {
        heading: 'If your Moon is in Revati',
        paragraphs: [
          'A Revati Moon is traditionally read as compassionate and nurturing, with a soft, accommodating nature and a real gift for helping others through transitions and endings.',
        ],
      },
    ],
    faqs: [
      { q: 'Why is Revati the last Nakshatra?', a: 'It closes the 27-Nakshatra cycle at the end of Pisces, and its traditional themes — completion, transition, safe passage — follow directly from that position.' },
      { q: 'Which planet rules Revati?', a: 'Mercury (Budh) is Revati’s Nakshatra lord.' },
    ],
  },
];

export const nakshatraIn = (list, slug) => (list || NAKSHATRAS).find((n) => n.slug === slug) || null;
