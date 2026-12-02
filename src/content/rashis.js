// The 12 Rashis (Vedic/sidereal zodiac signs, i.e. Moon signs / Chandra Rashi).
// English only for now — plain data, no JSX, mirroring ./nakshatras.js and
// ./pages.js so the prerender script can import it directly. Lord, element and
// quality (Chara/Sthira/Dwiswabhava) are the standard Vedic correspondences,
// cross-checked against reference tables at roxyapi.com and astrosight.ai.
// Interpretive text follows the same voice as the rest of the site: traditional
// and reflective, never a guarantee. Jyotishly uses the sidereal zodiac, so
// these spans sit roughly three to four weeks later than Western tropical
// sun-sign dates — that shift is worth a line on every page, since it's the
// single most common source of confusion for someone new to Vedic astrology.

export const RASHIS_UPDATED = '2026-11-29';

export const RASHIS = [
  {
    slug: 'mesha',
    name: 'Mesha',
    western: 'Aries',
    lord: 'Mars (Mangal)',
    symbol: 'the Ram',
    element: 'Fire',
    quality: 'Movable (Chara)',
    short: 'Mesha (Aries) is the first Rashi, ruled by Mars — a Fire sign of quick starts, directness, and a strong instinct to lead rather than follow.',
    sections: [
      {
        heading: 'What Mesha (Aries) means',
        paragraphs: [
          'Mesha opens the zodiac, and its themes follow from that: initiative, courage, and a dislike of waiting around. As a Movable Fire sign ruled by Mars, it’s traditionally read as assertive, competitive, and most comfortable when there’s something to act on.',
          'This is the sidereal Mesha, used in Vedic astrology — its span sits about three to four weeks later than the Western tropical Aries most horoscope columns use, so your Vedic Moon sign can differ from a Western sun-sign reading.',
        ],
      },
      {
        heading: 'If your Moon is in Mesha',
        paragraphs: [
          'A Mesha Moon is traditionally read as energetic, impatient, and quick to react — someone who’d rather try and fail fast than deliberate for too long. Emotional directness is common: feelings surface quickly and pass quickly too.',
        ],
      },
    ],
    faqs: [
      { q: 'What does it mean if my Moon sign (Rashi) is Mesha?', a: 'It places your Moon in the first Vedic sign, ruled by Mars — traditionally read as energetic, direct, and quick to act, with emotions that surface fast and move on just as fast.' },
      { q: 'Which planet rules Mesha Rashi?', a: 'Mars (Mangal) is Mesha’s ruling planet (Rashi lord).' },
      { q: 'Is Mesha the same as the Western sign Aries?', a: 'They share a name and symbol, but Vedic astrology uses the sidereal zodiac, so Mesha’s dates run about three to four weeks later than Western tropical Aries — your Vedic Moon sign can differ from your Western sun sign.' },
    ],
  },
  {
    slug: 'vrishabha',
    name: 'Vrishabha',
    western: 'Taurus',
    lord: 'Venus (Shukra)',
    symbol: 'the Bull',
    element: 'Earth',
    quality: 'Fixed (Sthira)',
    short: 'Vrishabha (Taurus) is ruled by Venus — a Fixed Earth sign of steadiness, comfort, and a strong attachment to what’s reliable and beautiful.',
    sections: [
      {
        heading: 'What Vrishabha (Taurus) means',
        paragraphs: [
          'As a Fixed Earth sign ruled by Venus, Vrishabha is traditionally read as patient, grounded, and drawn to comfort, beauty, and security. It builds slowly and holds on firmly once something is established.',
          'Change doesn’t come easily to Vrishabha — traditional texts read this as steadiness as much as stubbornness, two sides of the same quality.',
        ],
      },
      {
        heading: 'If your Moon is in Vrishabha',
        paragraphs: [
          'A Vrishabha Moon is traditionally read as calm, affectionate, and strongly attached to home, food, and physical comfort — emotionally steady, but slow to forgive once trust is broken.',
        ],
      },
    ],
    faqs: [
      { q: 'What does a Vrishabha (Taurus) Moon sign mean?', a: 'Traditionally: calm, steady, and strongly attached to comfort and security, with emotions that build slowly and last a long time.' },
      { q: 'Which planet rules Vrishabha Rashi?', a: 'Venus (Shukra) is Vrishabha’s ruling planet.' },
      { q: 'What element is Vrishabha?', a: 'Earth — one of three Earth signs (with Kanya and Makara) traditionally read as practical and grounded.' },
    ],
  },
  {
    slug: 'mithuna',
    name: 'Mithuna',
    western: 'Gemini',
    lord: 'Mercury (Budha)',
    symbol: 'the Twins',
    element: 'Air',
    quality: 'Dual (Dwiswabhava)',
    short: 'Mithuna (Gemini) is ruled by Mercury — a Dual Air sign of curiosity, communication, and a mind that moves between ideas quickly.',
    sections: [
      {
        heading: 'What Mithuna (Gemini) means',
        paragraphs: [
          'Its symbol, the Twins, points to Mithuna’s traditional theme: duality, versatility, and a mind that holds two sides of a question at once. As a Dual Air sign ruled by Mercury, it favours conversation, variety, and quick thinking over routine.',
          'This adaptability can also read as restlessness — traditional texts describe Mithuna as needing mental stimulation to stay settled.',
        ],
      },
      {
        heading: 'If your Moon is in Mithuna',
        paragraphs: [
          'A Mithuna Moon is traditionally read as curious, talkative, and quick to pick up new ideas — emotionally processed through words and conversation more than silence.',
        ],
      },
    ],
    faqs: [
      { q: 'What does a Mithuna (Gemini) Moon sign mean?', a: 'Traditionally: curious, communicative, and quick-thinking, with emotions worked through by talking and exchanging ideas rather than sitting quietly with them.' },
      { q: 'Which planet rules Mithuna Rashi?', a: 'Mercury (Budha) is Mithuna’s ruling planet.' },
      { q: 'Why is Mithuna called a ‘dual’ sign?', a: 'Its symbol is the Twins, and Dwiswabhava (dual) signs are traditionally read as adaptable and able to hold more than one approach or interest at once.' },
    ],
  },
  {
    slug: 'karka',
    name: 'Karka',
    western: 'Cancer',
    lord: 'Moon (Chandra)',
    symbol: 'the Crab',
    element: 'Water',
    quality: 'Movable (Chara)',
    short: 'Karka (Cancer) is ruled by the Moon itself — a Movable Water sign of deep feeling, protectiveness, and strong attachment to home and family.',
    sections: [
      {
        heading: 'What Karka (Cancer) means',
        paragraphs: [
          'Ruled by the Moon, Karka is traditionally read as the most emotionally sensitive Rashi — protective of the people it loves, and deeply tied to home, memory, and belonging. Its symbol, the Crab, carries both the soft inside and the hard outer shell: real feeling, guarded carefully.',
          'As a Movable Water sign, Karka initiates through feeling — drawn to nurture and to create a sense of safety for others.',
        ],
      },
      {
        heading: 'If your Moon is in Karka',
        paragraphs: [
          'A Karka Moon is traditionally read as caring and intuitive, with a strong pull toward family and a tendency to retreat inward when feeling unsafe — this is also the Moon’s own sign in Vedic astrology, so its emotional themes run especially deep here.',
        ],
      },
    ],
    faqs: [
      { q: 'Why is Karka (Cancer) considered the Moon’s own sign?', a: 'In Vedic astrology, the Moon rules Karka directly — a Moon placed here is traditionally read as especially comfortable, with strong emotional and intuitive depth.' },
      { q: 'What does a Karka Moon sign mean for personality?', a: 'Traditionally: caring, protective, and deeply attached to home and family, with real emotional depth that’s not always shown openly.' },
      { q: 'Which planet rules Karka Rashi?', a: 'The Moon (Chandra) is Karka’s ruling planet.' },
    ],
  },
  {
    slug: 'simha',
    name: 'Simha',
    western: 'Leo',
    lord: 'Sun (Surya)',
    symbol: 'the Lion',
    element: 'Fire',
    quality: 'Fixed (Sthira)',
    short: 'Simha (Leo) is the Sun’s own Rashi — a Fixed Fire sign of confidence, warmth, and a natural pull toward being seen and respected.',
    sections: [
      {
        heading: 'What Simha (Leo) means',
        paragraphs: [
          'Ruled by the Sun, Simha is traditionally read as confident, generous, and naturally drawn to leadership and recognition. As a Fixed Fire sign, its energy is steady and radiant rather than erratic — Simha holds its position once it finds one.',
          'Pride is Simha’s traditional strength and its traditional weakness in equal measure, depending on how it’s carried.',
        ],
      },
      {
        heading: 'If your Moon is in Simha',
        paragraphs: [
          'A Simha Moon is traditionally read as warm, dignified, and emotionally generous, with a real need for appreciation and respect — and genuine hurt when that recognition doesn’t come.',
        ],
      },
    ],
    faqs: [
      { q: 'Why is Simha (Leo) called the Sun’s own sign?', a: 'The Sun rules Simha directly in Vedic astrology, which traditional texts read as giving it natural confidence, warmth, and a pull toward leadership.' },
      { q: 'What does a Simha Moon sign mean?', a: 'Traditionally: warm, generous, and dignified, with a strong need for recognition and respect from the people around them.' },
      { q: 'Which element is Simha?', a: 'Fire — one of three Fire signs (with Mesha and Dhanu), traditionally read as energetic and self-directed.' },
    ],
  },
  {
    slug: 'kanya',
    name: 'Kanya',
    western: 'Virgo',
    lord: 'Mercury (Budha)',
    symbol: 'the Maiden',
    element: 'Earth',
    quality: 'Dual (Dwiswabhava)',
    short: 'Kanya (Virgo) is ruled by Mercury — a Dual Earth sign of precision, service, and a careful eye for detail that others often miss.',
    sections: [
      {
        heading: 'What Kanya (Virgo) means',
        paragraphs: [
          'As a Dual Earth sign ruled by Mercury, Kanya is traditionally read as analytical, practical, and quietly perfectionistic — happiest improving and organising rather than leaving things as they are. Its symbol, the Maiden, carries a sense of purity and careful discernment.',
          'This precision can tip into over-criticism, of self and others, when Kanya’s high standards go unchecked.',
        ],
      },
      {
        heading: 'If your Moon is in Kanya',
        paragraphs: [
          'A Kanya Moon is traditionally read as thoughtful, detail-oriented, and genuinely helpful, often expressing care through practical acts of service rather than words.',
        ],
      },
    ],
    faqs: [
      { q: 'What does a Kanya (Virgo) Moon sign mean?', a: 'Traditionally: analytical and detail-focused, with care often shown through practical help and quiet, useful acts rather than open displays of emotion.' },
      { q: 'Which planet rules Kanya Rashi?', a: 'Mercury (Budha) is Kanya’s ruling planet — the same planet that rules Mithuna, though the two signs express it very differently.' },
      { q: 'What does the Maiden symbol mean for Kanya?', a: 'Traditionally read as purity, discernment, and careful attention — a preference for getting things precisely right.' },
    ],
  },
  {
    slug: 'tula',
    name: 'Tula',
    western: 'Libra',
    lord: 'Venus (Shukra)',
    symbol: 'the Scales',
    element: 'Air',
    quality: 'Movable (Chara)',
    short: 'Tula (Libra) is ruled by Venus — a Movable Air sign of balance, fairness, and a strong pull toward partnership and harmony.',
    sections: [
      {
        heading: 'What Tula (Libra) means',
        paragraphs: [
          'Its symbol, the Scales, is the only inanimate symbol in the zodiac — fitting for a sign traditionally read as weighing, balancing, and seeking fairness in every situation. As a Movable Air sign ruled by Venus, Tula initiates through relationship and diplomacy.',
          'This drive for balance can become indecision when Tula weighs options for too long before choosing.',
        ],
      },
      {
        heading: 'If your Moon is in Tula',
        paragraphs: [
          'A Tula Moon is traditionally read as diplomatic and relationship-oriented, uncomfortable with conflict, and genuinely happiest when things around them feel fair and in balance.',
        ],
      },
    ],
    faqs: [
      { q: 'What does a Tula (Libra) Moon sign mean?', a: 'Traditionally: diplomatic, fair-minded, and oriented toward partnership, with real discomfort around conflict and imbalance.' },
      { q: 'Which planet rules Tula Rashi?', a: 'Venus (Shukra) is Tula’s ruling planet — the same planet that rules Vrishabha, though Venus expresses differently in an Air sign than an Earth one.' },
      { q: 'Why is the Scales the symbol for Tula?', a: 'It’s traditionally read as representing balance, fairness, and the weighing of two sides before a decision — Tula’s central theme.' },
    ],
  },
  {
    slug: 'vrishchika',
    name: 'Vrishchika',
    western: 'Scorpio',
    lord: 'Mars (Mangal)',
    symbol: 'the Scorpion',
    element: 'Water',
    quality: 'Fixed (Sthira)',
    short: 'Vrishchika (Scorpio) is ruled by Mars — a Fixed Water sign of intensity, depth, and a strong instinct to protect what matters most.',
    sections: [
      {
        heading: 'What Vrishchika (Scorpio) means',
        paragraphs: [
          'As a Fixed Water sign ruled by Mars, Vrishchika is traditionally read as intense, private, and emotionally powerful — not easily moved, but transformed deeply when it is. Its symbol, the Scorpion, carries both vulnerability and a sharp capacity for self-defence.',
          'Traditional texts link Vrishchika to transformation through crisis: what it survives, it tends to come out of changed.',
        ],
      },
      {
        heading: 'If your Moon is in Vrishchika',
        paragraphs: [
          'A Vrishchika Moon is traditionally read as deeply feeling and fiercely loyal, with a guarded exterior and real difficulty trusting easily — but total commitment once trust is given.',
        ],
      },
    ],
    faqs: [
      { q: 'What does a Vrishchika (Scorpio) Moon sign mean?', a: 'Traditionally: intense, private, and deeply loyal once trust is earned, with emotions felt strongly but rarely shown on the surface.' },
      { q: 'Which planet rules Vrishchika Rashi?', a: 'Mars (Mangal) is Vrishchika’s ruling planet — the same planet that rules Mesha, though it expresses as steady intensity here rather than quick action.' },
      { q: 'Why is Vrishchika linked to transformation?', a: 'As a Fixed Water sign, traditional texts read it as going through experiences deeply and emerging changed rather than skimming the surface.' },
    ],
  },
  {
    slug: 'dhanu',
    name: 'Dhanu',
    western: 'Sagittarius',
    lord: 'Jupiter (Guru)',
    symbol: 'the Archer',
    element: 'Fire',
    quality: 'Dual (Dwiswabhava)',
    short: 'Dhanu (Sagittarius) is ruled by Jupiter — a Dual Fire sign of optimism, philosophy, and a restless pull toward learning and exploring.',
    sections: [
      {
        heading: 'What Dhanu (Sagittarius) means',
        paragraphs: [
          'As a Dual Fire sign ruled by Jupiter, Dhanu is traditionally read as optimistic, broad-minded, and drawn to ideas bigger than day-to-day life — philosophy, travel, teaching, belief. Its symbol, the Archer, aims at a distant target rather than what’s close at hand.',
          'This wide-angle view can come with restlessness — Dhanu is traditionally uncomfortable staying too long in one place or one way of thinking.',
        ],
      },
      {
        heading: 'If your Moon is in Dhanu',
        paragraphs: [
          'A Dhanu Moon is traditionally read as optimistic and freedom-loving, with a genuine need for meaning and a restlessness that pulls toward new places, people, and beliefs.',
        ],
      },
    ],
    faqs: [
      { q: 'What does a Dhanu (Sagittarius) Moon sign mean?', a: 'Traditionally: optimistic, philosophical, and freedom-loving, with emotional wellbeing tied to having room to explore and grow.' },
      { q: 'Which planet rules Dhanu Rashi?', a: 'Jupiter (Guru) is Dhanu’s ruling planet — the same planet that rules Meena, both traditionally read as expansive and optimistic.' },
      { q: 'Why is Dhanu a ‘dual’ sign?', a: 'Dwiswabhava (dual) signs are traditionally read as adaptable; in Dhanu this shows as an interest in more than one belief, path, or direction at once.' },
    ],
  },
  {
    slug: 'makara',
    name: 'Makara',
    western: 'Capricorn',
    lord: 'Saturn (Shani)',
    symbol: 'the Sea-goat (crocodile)',
    element: 'Earth',
    quality: 'Movable (Chara)',
    short: 'Makara (Capricorn) is ruled by Saturn — a Movable Earth sign of discipline, patience, and a long, steady climb toward real achievement.',
    sections: [
      {
        heading: 'What Makara (Capricorn) means',
        paragraphs: [
          'As a Movable Earth sign ruled by Saturn, Makara is traditionally read as disciplined, ambitious, and willing to work patiently toward a distant goal. Its symbol, a sea-goat (part land animal, part sea creature), suggests the ability to function in difficult, unfamiliar terrain.',
          'Saturn’s rulership brings seriousness and a strong sense of duty, sometimes at the cost of lightness along the way.',
        ],
      },
      {
        heading: 'If your Moon is in Makara',
        paragraphs: [
          'A Makara Moon is traditionally read as reserved and responsible, slow to show feeling but deeply committed once attached — someone who earns security through consistent, patient effort.',
        ],
      },
    ],
    faqs: [
      { q: 'What does a Makara (Capricorn) Moon sign mean?', a: 'Traditionally: disciplined, patient, and reserved with feelings, building security through consistent long-term effort rather than quick wins.' },
      { q: 'Which planet rules Makara Rashi?', a: 'Saturn (Shani) is Makara’s ruling planet — the same planet that rules Kumbha, both traditionally read through discipline and restraint.' },
      { q: 'Why is Makara symbolised by a sea-goat?', a: 'The hybrid land-and-sea creature is traditionally read as the ability to climb steadily through difficult or unfamiliar ground.' },
    ],
  },
  {
    slug: 'kumbha',
    name: 'Kumbha',
    western: 'Aquarius',
    lord: 'Saturn (Shani)',
    symbol: 'the Water-bearer',
    element: 'Air',
    quality: 'Fixed (Sthira)',
    short: 'Kumbha (Aquarius) is ruled by Saturn — a Fixed Air sign of independence, original thinking, and a pull toward community and ideals.',
    sections: [
      {
        heading: 'What Kumbha (Aquarius) means',
        paragraphs: [
          'As a Fixed Air sign ruled by Saturn, Kumbha is traditionally read as independent, idea-driven, and more comfortable thinking ahead of the crowd than following it. Its symbol, the Water-bearer, pours out what it carries for everyone, not for itself alone.',
          'Saturn here brings detachment and a willingness to stand apart for a principle, even when that means standing alone.',
        ],
      },
      {
        heading: 'If your Moon is in Kumbha',
        paragraphs: [
          'A Kumbha Moon is traditionally read as independent and a little detached emotionally, with strong ideals and a genuine care for groups and causes larger than any one relationship.',
        ],
      },
    ],
    faqs: [
      { q: 'What does a Kumbha (Aquarius) Moon sign mean?', a: 'Traditionally: independent, idealistic, and emotionally a little detached, with real care expressed more through principle and community than through closeness.' },
      { q: 'Which planet rules Kumbha Rashi?', a: 'Saturn (Shani) is Kumbha’s ruling planet.' },
      { q: 'Is Kumbha a Water sign because of the Water-bearer symbol?', a: 'No — despite the name, Kumbha is an Air sign in Vedic astrology; the Water-bearer carries water for others but the sign itself is traditionally read through Air’s qualities of thought and ideas.' },
    ],
  },
  {
    slug: 'meena',
    name: 'Meena',
    western: 'Pisces',
    lord: 'Jupiter (Guru)',
    symbol: 'two Fish',
    element: 'Water',
    quality: 'Dual (Dwiswabhava)',
    short: 'Meena (Pisces) closes the zodiac, ruled by Jupiter — a Dual Water sign of compassion, imagination, and spiritual sensitivity.',
    sections: [
      {
        heading: 'What Meena (Pisces) means',
        paragraphs: [
          'As the final Rashi, Meena carries a theme of dissolution and completion — its symbol, two fish often shown swimming in opposite directions, is traditionally read as a pull between the worldly and the spiritual. Jupiter’s rulership adds compassion, faith, and imagination.',
          'Being a Dual Water sign, Meena absorbs the feelings of its surroundings easily, for better and for worse.',
        ],
      },
      {
        heading: 'If your Moon is in Meena',
        paragraphs: [
          'A Meena Moon is traditionally read as compassionate, imaginative, and emotionally porous — deeply empathetic toward others, sometimes to the point of losing track of its own boundaries.',
        ],
      },
    ],
    faqs: [
      { q: 'What does a Meena (Pisces) Moon sign mean?', a: 'Traditionally: compassionate, imaginative, and highly sensitive to others’ emotions, with a strong pull toward spirituality or creative escape.' },
      { q: 'Which planet rules Meena Rashi?', a: 'Jupiter (Guru) is Meena’s ruling planet — the same planet that rules Dhanu, both traditionally read as expansive, though Meena turns inward and Dhanu outward.' },
      { q: 'Why is Meena the last Rashi?', a: 'It closes the 12-sign cycle, and its traditional themes — dissolution, compassion, letting go — follow from that closing position, much as Revati closes the Nakshatra cycle.' },
    ],
  },
];

export const rashiIn = (list, slug) => (list || RASHIS).find((r) => r.slug === slug) || null;
