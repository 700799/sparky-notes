import type { Book } from '../types';

/**
 * Fables and Eastern-wisdom classics (batch 9): Aesop plus the Zen and
 * Taoist-leaning books readers keep asking for. Merged in `books.ts`.
 */
export const wisdom: Book[] = [
  {
    slug: 'aesops-fables',
    title: "Aesop's Fables",
    author: 'Aesop',
    year: -600,
    era: 'Ancient',
    region: 'Greek',
    genres: ['Fable', 'Allegory'],
    themes: ['Morality', 'Truth', 'Humanity', 'Knowledge'],
    accent: '#92400e',
    emoji: '🦊',
    hook: 'Talking foxes, tortoises, and lions deliver the oldest life lessons in Western storytelling.',
    summary:
      'Aesop’s Fables is a collection of several hundred very short stories, most of them starring talking animals, that has been read, retold, and taught for roughly two and a half thousand years. Each fable sets up a simple situation — an ant laying up food while a grasshopper sings, a crow flattered out of her cheese, a lion spared by a tiny mouse — and resolves it with a pointed lesson about human nature, traditionally stated at the end as the "moral of the story."\n\nThe fables attributed to Aesop, a storyteller said to have lived in ancient Greece in the sixth century BCE, were passed down orally for generations before being collected and written down centuries later. Together they form a compact education in practical wisdom, covering honesty and deception, persistence and laziness, kindness and cruelty, and the endless contest between the clever and the strong. Many of their lessons are so deeply woven into everyday English — "look before you leap," "don’t count your chickens," "one good turn deserves another" — that people quote Aesop daily without knowing it.',
    literaryAnalysis: [
      {
        heading: 'The Fable as a Teaching Machine',
        body:
          'A fable is a story engineered to deliver a lesson, and Aesop’s are the purest examples of the form. Each one strips a human situation down to a handful of characters, a single conflict, and a conclusion that arrives with the force of proof, so that the moral feels discovered rather than preached.\n\nThe brevity is the craft. Because nothing extra survives in a fable, every detail carries weight, and the stories become easy to remember, easy to retell, and almost impossible to argue with.',
      },
      {
        heading: 'Animals as Mirrors of Human Nature',
        body:
          'The fables use animals precisely because they are not people. By giving cunning to the fox, vanity to the crow, patience to the tortoise, and appetite to the wolf, Aesop can expose human failings without naming any particular human, which lets listeners recognize themselves safely.\n\nThis indirection also gave the fables political power, since a story about lions and mice can criticize kings and commoners in a way a direct complaint never safely could.',
      },
      {
        heading: 'The Wisdom of the Weak',
        body:
          'Many fables are survival manuals for the powerless. Tradition holds that Aesop himself was enslaved, and the stories repeatedly show small, clever creatures outlasting strong, arrogant ones — the mouse freeing the lion, the tortoise beating the hare, the reed bending while the oak breaks.\n\nThe collection’s recurring counsel is prudence: know your situation, distrust flattery, keep your word, and never confuse strength with safety.',
      },
    ],
    currentEvents: [
      {
        heading: 'Crying Wolf in the Misinformation Age',
        body:
          'The boy who cried wolf has become the standard parable for our era of false alarms, clickbait, and eroded trust. In 2026, when repeated exaggerations teach audiences to tune out warnings, institutions from public health to journalism wrestle with exactly the problem Aesop diagnosed: liars are not believed even when they finally tell the truth.',
      },
      {
        heading: 'Sour Grapes and Everyday Psychology',
        body:
          'The fox who scorns the grapes he cannot reach gave psychology the concept behind "sour grapes," an early picture of what is now called cognitive dissonance — devaluing what we fail to get. Aesop’s compact observations anticipate modern behavioral science, which is why the fables still appear in classrooms, business books, and therapy metaphors alike.',
      },
    ],
    quotes: [
      {
        quote: 'Slow and steady wins the race.',
        significance:
          'The moral of "The Tortoise and the Hare," the collection’s most famous lesson on persistence over talent.',
      },
      {
        quote: 'Appearances often are deceiving.',
        significance:
          'The moral of "The Wolf in Sheep’s Clothing," a warning about disguised predators that has entered everyday speech.',
      },
      {
        quote: 'No act of kindness, no matter how small, is ever wasted.',
        significance:
          'The moral of "The Lion and the Mouse," in which the tiny mouse repays the lion by gnawing through his net.',
      },
      {
        quote: 'Liars are not believed even when they speak the truth.',
        significance:
          'The moral of "The Boy Who Cried Wolf," the fables’ enduring lesson about squandered trust.',
      },
    ],
    highlights: [
      {
        title: 'The tortoise beats the hare',
        detail:
          'The most famous fable of all — steady persistence defeats arrogant talent.',
      },
      {
        title: '"Sour grapes"',
        detail:
          'The fox who scorns what he cannot reach gave the language a phrase and psychology an idea.',
      },
      {
        title: 'Morals that built the language',
        detail:
          'The dog in the manger, familiarity breeds contempt, a bird in the hand — everyday English is full of uncredited Aesop.',
      },
    ],
  },
  {
    slug: 'siddhartha',
    title: 'Siddhartha',
    author: 'Hermann Hesse',
    year: 1922,
    era: 'Early 20th C.',
    region: 'German',
    genres: ['Philosophical', 'Coming-of-Age'],
    themes: ['Identity', 'Faith', 'Journey', 'Knowledge'],
    accent: '#ca8a04',
    emoji: '🕉️',
    hook: 'A seeker in the Buddha’s India tries every path to enlightenment — and finds it in a river.',
    awards: ['Nobel Laureate Author'],
    summary:
      'Set in ancient India in the time of the Buddha, the novel follows Siddhartha, the gifted son of a Brahmin priest, who leaves his comfortable home because ritual and doctrine cannot quiet his restless search for meaning. With his devoted friend Govinda he joins the ascetic Samanas, starving and disciplining the self, and later hears the Buddha himself teach. Govinda stays to follow the great teacher, but Siddhartha walks on alone, convinced that enlightenment cannot be reached through any teaching, only through one’s own experience.\n\nSiddhartha then plunges into the worldly life he had renounced, learning love from the courtesan Kamala and money-making from the merchant Kamaswami, until years of pleasure and wealth leave him so disgusted with himself that he nearly drowns in despair beside a river. It is there that his real education begins: he becomes the apprentice of Vasudeva, a humble ferryman who has spent his life listening to the river. Through the river’s timeless voice, through the pain of losing the son he briefly tries to hold onto, and through patient listening, Siddhartha finally arrives at peace — a vision of the unity of all things that he can express to Govinda, at the end, only through a smile.',
    literaryAnalysis: [
      {
        heading: 'Wisdom Cannot Be Taught',
        body:
          'The novel’s central paradox is that Siddhartha achieves what the Buddha teaches only by refusing to become the Buddha’s follower. Hesse argues that knowledge can be transmitted but wisdom cannot, since wisdom is inseparable from lived experience, and every attempt to hand it over flattens it into doctrine.\n\nThis is why the book honors the Buddha while letting its hero walk away from him, and why Siddhartha’s final teacher is not a sage at all but a river and the quiet man who listens to it.',
      },
      {
        heading: 'The Three-Part Journey of the Self',
        body:
          'Hesse builds the story in three deliberate stages that mirror classic spiritual paths: the life of the mind and of self-denial among the Brahmins and Samanas, the life of the senses among Kamala and the merchants, and finally the life of synthesis at the river, where spirit and world are no longer enemies.\n\nEach stage must fail before the next can begin, and Hesse insists that even the "wasted" years of greed and pleasure were necessary, since Siddhartha had to live through error rather than be warned away from it.',
      },
      {
        heading: 'The River and the Illusion of Time',
        body:
          'The river is the novel’s great symbol, existing at its source, its mouth, and every point between in the same moment. From it Siddhartha learns that time is an illusion, that all lives and moments coexist, and that the thousand voices of the world — joyful, suffering, grasping, dying — blend into a single sound, the sacred syllable Om.\n\nListening, rather than preaching, becomes the novel’s highest spiritual act.',
      },
    ],
    currentEvents: [
      {
        heading: 'The Modern Search for Meaning and Mindfulness',
        body:
          'Siddhartha reads like a blueprint for the contemporary wellness and mindfulness movement, from meditation apps to the popularity of Buddhist practice in the West. Its warning is also current: Siddhartha discovers that techniques and teachers cannot substitute for direct experience, a caution worth hearing in 2026, when enlightenment is often packaged as a subscription.',
      },
      {
        heading: 'Burnout and the Flight from "Success"',
        body:
          'Siddhartha’s middle years — wealthy, admired, and spiritually dead among the "child people" of commerce — mirror the modern arc of burnout, in which people win the game they were told to play and then find the prize empty. His walk away from the merchant’s life speaks directly to present-day conversations about quitting, downshifting, and redefining what a successful life is for.',
      },
    ],
    quotes: [
      {
        quote: 'Wisdom cannot be imparted. Wisdom which a wise man attempts to impart always sounds like foolishness.',
        speaker: 'Siddhartha',
        significance:
          'The novel’s thesis in a sentence: wisdom must be lived, not received.',
      },
      {
        quote: 'I can think. I can wait. I can fast.',
        speaker: 'Siddhartha',
        significance:
          'Siddhartha’s entire inventory of skills — patience, thought, and self-mastery — which prove more powerful than money or status.',
      },
      {
        quote: 'The river is everywhere at once... everywhere, and the present only exists for it, not the shadow of the past, nor the shadow of the future.',
        significance:
          'The river’s lesson that time is an illusion, the turning point of Siddhartha’s awakening.',
      },
    ],
    highlights: [
      {
        title: 'Walking away from the Buddha',
        detail:
          'Siddhartha honors the greatest teacher alive — and leaves, because wisdom cannot be taught.',
      },
      {
        title: 'The ferryman’s river',
        detail:
          'A humble ferryman and a listening river succeed where priests, ascetics, and merchants failed.',
      },
      {
        title: 'The final smile',
        detail:
          'Siddhartha’s enlightenment is shown, not explained — a smile that Govinda at last understands.',
      },
    ],
  },
  {
    slug: 'zen-and-the-art-of-motorcycle-maintenance',
    title: 'Zen and the Art of Motorcycle Maintenance',
    author: 'Robert M. Pirsig',
    year: 1974,
    era: 'Modern',
    region: 'American',
    genres: ['Philosophical', 'Adventure'],
    themes: ['Knowledge', 'Identity', 'Journey', 'Madness'],
    accent: '#334155',
    emoji: '🏍️',
    hook: 'A father, a son, a cross-country ride — and a ghost of a former self chasing the meaning of Quality.',
    awards: ['Multi-Million Copy Bestseller'],
    summary:
      'Framed as a seventeen-day motorcycle trip from Minnesota to California that the narrator takes with his eleven-year-old son Chris, the book interleaves the road journey with a series of philosophical talks the narrator calls Chautauquas, after the old traveling lecture shows. Through them he develops the book’s central idea: the split between a "romantic" way of seeing the world, which cares about surfaces and immediate experience, and a "classical" way, which cares about underlying systems and how things work — a split embodied by his traveling companions, who love riding but refuse to learn how their motorcycle functions.\n\nBeneath the road story runs a darker one. The narrator is haunted by "Phaedrus," his own former self, a brilliant and obsessive teacher of rhetoric who pursued the definition of Quality — the undefinable source of both art and technology — until the pursuit broke him, ending in institutionalization and electroshock treatment that erased much of who he was. As the trip continues, Phaedrus’s memories and his philosophy return in force, straining the narrator’s fragile stability and his troubled bond with Chris. The climax brings the two selves, and father and son, to a raw reconciliation on the California coast, with the hard-won suggestion that the split — between selves, between father and son, between romantic and classical — can heal.',
    literaryAnalysis: [
      {
        heading: 'Quality: The Idea at the Center',
        body:
          'Pirsig’s great subject is Quality, the value we all recognize instantly — in a well-made weld, a clean sentence, a perfect corner taken on a motorcycle — yet cannot define. Phaedrus’s insight, and his undoing, is the claim that Quality is not a property of objects or a taste of subjects but the primary event from which both subject and object emerge.\n\nThe book uses motorcycle maintenance as its proving ground: caring for a machine with patience and attention is presented as a spiritual discipline, because Quality appears wherever a person and their work are not divided.',
      },
      {
        heading: 'Romantic and Classical Understanding',
        body:
          'The narrator’s friends ride a gleaming machine they refuse to understand, while he rides an older one he maintains himself, and from this small contrast the book builds its diagnosis of modern life: a culture split between people who feel technology is ugly and alienating and people who understand systems but neglect beauty and meaning.\n\nPirsig refuses to pick a side. The book’s whole argument is that the split is false, and that Quality is the ground where the two ways of seeing reunite.',
      },
      {
        heading: 'The Ghost Story Structure',
        body:
          'Formally, the book is a ghost story in which the ghost is the narrator’s previous self. Phaedrus returns first as fragments, then as a coherent philosophy, then as a presence Chris seems to be waiting for, and the suspense of the road trip is really the suspense of whether the narrator can absorb his former self without being destroyed again.\n\nThe dual narrative — outer journey and inner excavation — lets Pirsig dramatize abstract philosophy as a matter of sanity, fatherhood, and survival.',
      },
    ],
    currentEvents: [
      {
        heading: 'Craft, Care, and the Repair Movement',
        body:
          'The book’s plea for understanding and maintaining one’s own machines speaks directly to 2026’s right-to-repair laws, maker culture, and the backlash against sealed, disposable devices. Pirsig’s argument that caring for technology is caring for yourself has become the unofficial philosophy of everyone who would rather fix a thing than replace it.',
      },
      {
        heading: 'Technology Anxiety and Finding Peace with the Machine',
        body:
          'Written amid a counterculture that saw technology as dehumanizing, the book refused both worship and rejection of the machine, insisting the real problem is our relationship to it. In an age of AI anxiety and digital overwhelm, its counsel — that peace of mind comes from attention and engagement rather than flight — is more relevant than when it was published.',
      },
    ],
    quotes: [
      {
        quote: 'The real cycle you\'re working on is a cycle called yourself.',
        significance:
          'The book’s thesis that maintenance of the machine and maintenance of the self are one discipline.',
      },
      {
        quote: 'Quality... you know what it is, yet you don\'t know what it is.',
        significance:
          'The paradox that launches Phaedrus’s obsessive inquiry and the book’s entire philosophy.',
      },
      {
        quote: 'The Buddha, the Godhead, resides quite as comfortably in the circuits of a digital computer or the gears of a cycle transmission as he does at the top of a mountain or in the petals of a flower.',
        significance:
          'The book’s refusal to separate the spiritual from the technological — its most quoted line.',
      },
    ],
    highlights: [
      {
        title: 'Chautauquas on the road',
        detail:
          'Philosophical talks unfold mile by mile as father and son ride from Minnesota to California.',
      },
      {
        title: 'Phaedrus, the ghost self',
        detail:
          'The narrator is haunted by his own former self, erased by electroshock after a breakdown.',
      },
      {
        title: 'Rejected 121 times',
        detail:
          'Only one publisher said yes; the rest passed on what became a defining book of the 1970s.',
      },
    ],
  },
  {
    slug: 'the-tao-of-pooh',
    title: 'The Tao of Pooh',
    author: 'Benjamin Hoff',
    year: 1982,
    era: 'Modern',
    region: 'American',
    genres: ['Philosophical'],
    themes: ['Humanity', 'Knowledge', 'Belonging', 'Tradition'],
    accent: '#d97706',
    emoji: '🍯',
    hook: 'Winnie-the-Pooh turns out to be a Taoist master — and the busy, clever characters prove the point.',
    awards: ['NYT Bestseller'],
    summary:
      'In this short, playful classic, Benjamin Hoff sets out to explain the principles of Taoism, the ancient Chinese philosophy of living in harmony with the way things are, and chooses an unexpected teacher: Winnie-the-Pooh. Interleaving his own explanations with dialogues and scenes borrowed from A. A. Milne’s stories, Hoff argues that Pooh — calm, unhurried, content, and somehow always where he needs to be — embodies the Taoist ideal of effortless action far better than his cleverer, busier friends.\n\nEach of the Hundred Acre Wood’s residents becomes a type: Owl stands for knowledge pursued for its own sake, Rabbit for restless cleverness, Eeyore for habitual pessimism, and Piglet for hesitation, while Pooh simply is. Through them Hoff introduces core Taoist ideas, including P\'u, the "Uncarved Block," the natural state of things before cleverness complicates them; Wu Wei, action without forcing; and the "Bisy Backson," his satire of the modern person who rushes everywhere and arrives nowhere. The book became a bestseller and remains the most common first book on Taoism in the English-speaking world.',
    literaryAnalysis: [
      {
        heading: 'Pooh as the Uncarved Block',
        body:
          'Hoff’s central device is to treat Pooh as a living example of P\'u, the Taoist symbol of natural simplicity. Pooh succeeds where Owl’s learning and Rabbit’s scheming fail, not because he is stupid, but because he does not stand in his own way, and things that are allowed to be simple tend to work.\n\nThe argument lands because Milne’s stories genuinely support it: again and again in the originals, the bear of very little brain is the one who finds Eeyore’s tail or discovers the North Pole, precisely by not overthinking.',
      },
      {
        heading: 'Wu Wei: Effortless Action',
        body:
          'The book’s core teaching is Wu Wei, often translated as "non-action" but better understood as acting without strain, the way water flows around rocks. Hoff contrasts it with the frantic efficiency of the "Bisy Backson," the person who treats every moment as preparation for some future reward and therefore never actually lives.\n\nThe satire is gentle but pointed: the busiest characters in the Wood accomplish the least, and the busiest people in modern life, Hoff suggests, are often similarly employed.',
      },
      {
        heading: 'Philosophy by Borrowed Story',
        body:
          'Formally, the book is a hybrid: part essay, part anthology, part invented dialogue in which Hoff chats with Pooh directly, in imitation of Milne’s own framing conversations with Christopher Robin. Borrowing beloved characters lowers every defense a reader might raise against a book of Eastern philosophy, which is exactly the Taoist move — teaching without appearing to teach.\n\nCritics have noted that Hoff simplifies Taoism and sharpens its rivals into caricatures, and the book is best read as an invitation rather than a scholarly account.',
      },
    ],
    currentEvents: [
      {
        heading: 'The Antidote to Hustle Culture',
        body:
          'Hoff’s "Bisy Backson" — always rushing, always optimizing, never present — reads in 2026 like a portrait of hustle culture and the productivity-obsessed, notification-driven life. The book’s enduring popularity tracks every wave of pushback, from mindfulness and "slow living" to quiet quitting, because it makes the case for ease in a voice no one can find preachy.',
      },
      {
        heading: 'Simplicity in an Age of Optimization',
        body:
          'In a culture of life hacks, dashboards, and self-quantification, the Uncarved Block is a quietly radical idea: that things, and people, often work best before they are improved. The book speaks to the growing 2026 appetite for digital minimalism and for subtracting rather than adding — fewer apps, fewer commitments, more honey.',
      },
    ],
    quotes: [
      {
        quote: 'While Eeyore frets, and Piglet hesitates, and Rabbit calculates, and Owl pontificates, Pooh just is.',
        significance:
          'The book’s whole argument in one sentence: being, not busyness, is the Way.',
      },
      {
        quote: 'A fly can\'t bird, but a bird can fly.',
        significance:
          'Pooh’s nonsense rhyme, which Hoff uses to teach knowing your own nature and working with it rather than against it.',
      },
      {
        quote: 'The surest way to become Tense, Awkward, and Confused is to develop a mind that tries too hard.',
        significance:
          'Hoff’s statement of Wu Wei in reverse — effort against the grain defeats itself.',
      },
    ],
    highlights: [
      {
        title: 'The Uncarved Block',
        detail:
          'Pooh embodies P\'u — the natural simplicity that works before cleverness complicates it.',
      },
      {
        title: 'The "Bisy Backson"',
        detail:
          'Hoff’s satire of the always-rushing modern person who never actually arrives anywhere.',
      },
      {
        title: 'Taoism’s friendliest front door',
        detail:
          'For decades the most common first book on Taoism in English — taught through a teddy bear.',
      },
    ],
  },
];
