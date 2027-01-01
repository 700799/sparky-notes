// The six reading pathways — the site's primary way of organizing the library.
// Every book belongs to exactly one pathway; the filter bar and the header
// category row are both built from these.

export interface Pathway {
  /** Canonical name, e.g. "Think for Yourself". */
  name: string;
  /** One-line description shown as a tooltip / subtitle. */
  description: string;
  /** Emoji marker. */
  emoji: string;
}

export const PATHWAYS: Pathway[] = [
  {
    name: 'Think for Yourself',
    description: 'Independence, conformity, and critical thinking.',
    emoji: '🧠',
  },
  {
    name: 'Freedom vs. Control',
    description: 'Authoritarianism, censorship, and individual rights.',
    emoji: '⛓️',
  },
  {
    name: 'Courage and Conviction',
    description: 'Standing up for what is right.',
    emoji: '🔥',
  },
  {
    name: 'Understanding Others',
    description: 'Prejudice, empathy, culture, and history.',
    emoji: '🤝',
  },
  {
    name: 'Science and the Future',
    description: 'AI, technology, ethics, and human identity.',
    emoji: '🔬',
  },
  {
    name: 'The Art of Living',
    description: 'Philosophy, resilience, happiness, and character.',
    emoji: '🌱',
  },
];

const TFY = 'Think for Yourself';
const FVC = 'Freedom vs. Control';
const CC = 'Courage and Conviction';
const UO = 'Understanding Others';
const SF = 'Science and the Future';
const AOL = 'The Art of Living';

/** Every book's pathway, keyed by slug. Merged onto books in `books.ts`. */
export const pathwayBySlug: Record<string, string> = {
  // Think for Yourself — independence, conformity, critical thinking.
  'the-catcher-in-the-rye': TFY,
  'lord-of-the-flies': TFY,
  'the-scarlet-letter': TFY,
  'jane-eyre': TFY,
  'their-eyes-were-watching-god': TFY,
  'the-house-on-mango-street': TFY,
  'fight-club': TFY,
  'life-of-pi': TFY,
  'the-apology': TFY,
  'the-wave': TFY,
  'kikis-delivery-service': TFY,
  open: TFY,
  outliers: TFY,
  'the-tipping-point': TFY,
  'made-to-stick': TFY,
  range: TFY,
  'the-art-of-thinking-clearly': TFY,

  // Freedom vs. Control — authoritarianism, censorship, individual rights.
  '1984': FVC,
  'brave-new-world': FVC,
  'fahrenheit-451': FVC,
  'animal-farm': FVC,
  macbeth: FVC,
  'the-handmaids-tale': FVC,
  persepolis: FVC,
  'the-book-thief': FVC,
  'the-giver': FVC,
  'politics-and-the-english-language': FVC,
  'the-hunger-games': FVC,
  'ella-enchanted': FVC,

  // Courage and Conviction — standing up for what is right.
  'to-kill-a-mockingbird': CC,
  'the-grapes-of-wrath': CC,
  'the-adventures-of-huckleberry-finn': CC,
  'the-crucible': CC,
  'the-kite-runner': CC,
  'a-raisin-in-the-sun': CC,
  'the-hate-u-give': CC,
  'the-color-purple': CC,
  'the-breadwinner': CC,

  // Understanding Others — prejudice, empathy, culture, and history.
  'romeo-and-juliet': UO,
  'pride-and-prejudice': UO,
  'of-mice-and-men': UO,
  'things-fall-apart': UO,
  beloved: UO,
  night: UO,
  'the-joy-luck-club': UO,
  'where-the-crawdads-sing': UO,
  pachinko: UO,
  homegoing: UO,
  'the-outsiders': UO,
  'the-underground-railroad': UO,
  'all-the-light-we-cannot-see': UO,
  'the-brief-wondrous-life-of-oscar-wao': UO,
  'wuthering-heights': UO,
  'born-a-crime': UO,
  'the-reason-i-jump': UO,

  // Science and the Future — AI, technology, ethics, and human identity.
  frankenstein: SF,
  'never-let-me-go': SF,
  'station-eleven': SF,
  'zen-and-the-art-of-motorcycle-maintenance': SF,
  scythe: SF,
  'steve-jobs': SF,
  'the-martian': SF,

  // The Art of Living — philosophy, resilience, happiness, and character.
  'crime-and-punishment': AOL,
  'the-great-gatsby': AOL,
  hamlet: AOL,
  'the-odyssey': AOL,
  'the-alchemist': AOL,
  'the-perks-of-being-a-wallflower': AOL,
  'the-road': AOL,
  'aesops-fables': AOL,
  siddhartha: AOL,
  'the-tao-of-pooh': AOL,
  'zen-mind-beginners-mind': AOL,
  'the-way-of-zen': AOL,
  'peace-is-every-step': AOL,
  'the-dharma-bums': AOL,
  meditations: AOL,
  'nicomachean-ethics': AOL,
  'tao-te-ching': AOL,
  'mans-search-for-meaning': AOL,
  'little-women': AOL,
  'what-i-talk-about-when-i-talk-about-running': AOL,
  grit: AOL,
  'the-inner-game-of-tennis': AOL,
  'talk-like-ted': AOL,
  'the-art-of-war': AOL,
  confessions: AOL,
  'the-interior-castle': AOL,
  'the-seven-storey-mountain': AOL,
  'the-brothers-karamazov': AOL,
  'the-imitation-of-christ': AOL,
  'its-kind-of-a-funny-story': AOL,
  'the-suicidal-mind': AOL,
  'reasons-to-stay-alive': AOL,
};
