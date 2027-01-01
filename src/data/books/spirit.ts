import type { Book } from '../types';

/**
 * The spirit shelf (batch 11): five classics of the inner life — Augustine’s
 * invention of autobiography, two monastic masterworks, Dostoevsky’s great
 * novel of faith and doubt, and the most-read devotional book ever written.
 * Merged in `books.ts`.
 */
export const spirit: Book[] = [
  {
    slug: 'confessions',
    title: 'Confessions',
    author: 'Saint Augustine',
    year: 400,
    era: 'Ancient',
    region: 'Roman/North African',
    genres: ['Memoir', 'Philosophical'],
    themes: ['Faith', 'Sin', 'Redemption', 'Identity'],
    accent: '#701a75',
    emoji: '🕊️',
    hook: 'The restless young rhetorician whose search for peace invented the modern autobiography.',
    summary:
      'Written around the year 400 by Augustine, then the Christian bishop of Hippo in Roman North Africa, the Confessions is the first book in Western literature in which a writer turns fully inward and examines his own life as a problem to be understood. Addressed directly to God as one long prayer, it tells the story of a brilliant, ambitious provincial — a boy who stole pears for the thrill of transgression, a young man who chased pleasure and prestige through Carthage, Rome, and Milan, a seeker who spent nine years inside a fashionable cult — and of the slow, painful unwinding of every evasion until, in a Milanese garden, he finally surrendered to the faith his mother Monica had prayed over for decades.\n\nYet the book refuses to end where an ordinary conversion story would. Once the narrative reaches its climax, Augustine pivots into some of the most original philosophy of the ancient world, spending its final books exploring what memory is, what time is, and how a changeable creature can know an unchanging God. That double character — an unsparing psychological self-portrait fused to a profound meditation on mind and eternity — is why the Confessions has never stopped being read, and why nearly every memoir written since stands somewhere in its shadow.',
    literaryAnalysis: [
      {
        heading: 'A Prayer the Reader Overhears',
        body:
          'The Confessions is written in the second person, addressed not to an audience but to God, so that the reader occupies the strange position of overhearing a soul talk to its maker. The device transforms autobiography into examination, since nothing can be performed or polished for a listener who already knows everything, and it gives the book its startling honesty about lust, vanity, grief, and self-deception — an honesty almost no ancient author attempted and few modern ones have matched.',
      },
      {
        heading: 'Sin as Disordered Love',
        body:
          'Augustine’s analysis of his own wrongdoing turns on a single powerful idea: people do not love evil, they love good things in the wrong order, clutching at created pleasures as if they were the uncreated source of them. The famous pear-tree episode, in which he agonizes over a trivial adolescent theft, is not moral overreaction but a laboratory experiment, chosen precisely because the pears were worthless and the motive therefore had to lie in the will itself.',
      },
      {
        heading: 'The Invention of Inner Time',
        body:
          'The final books leave narrative behind and take up memory and time, asking how the past exists when it is gone and the future exists when it has not arrived, and answering that both live only in the present attention of the mind, stretched between expectation and remembrance. That account of consciousness as "distension" anticipated modern phenomenology by fifteen centuries and makes the Confessions a founding document of psychology as much as of religion.',
      },
    ],
    currentEvents: [
      {
        heading: 'The Patron Saint of the Distracted Age',
        body:
          'Augustine diagnosed himself as a man scattered among things, unable to sit still inside his own life, and his description of compulsive novelty-seeking — he called it "curiositas" — reads in 2026 like a clinical account of the scrolling mind. Writers on attention, addiction, and digital habit now quote him constantly, because he mapped the mechanics of wanting to stop and not stopping with a precision the behavioral sciences have only recently recaught.',
      },
      {
        heading: 'The Ancestor of Every Recovery Memoir',
        body:
          'The modern shelf of addiction and recovery memoirs — the unflinching inventory of wreckage, the hitting of bottom, the surrender, the changed life examined from the far side — follows a template Augustine built. Contemporary debates about whether such narratives are honest testimony or curated performance are debates he started, since the Confessions is both a genuine reckoning and a bishop’s carefully composed public act.',
      },
    ],
    quotes: [
      {
        quote: 'You have made us for yourself, and our heart is restless until it rests in you.',
        significance:
          'The opening page’s thesis, among the most quoted sentences in Western literature, compressing the whole book into a single claim about human restlessness.',
      },
      {
        quote: 'Grant me chastity and continence, but not yet.',
        speaker: 'Augustine, recalling his younger self',
        significance:
          'His rueful summary of the divided will — sincerely wanting to change and sincerely wanting to postpone it — which remains the most honest prayer ever recorded.',
      },
      {
        quote: 'Late have I loved you, beauty so old and so new: late have I loved you.',
        significance:
          'The famous cry of Book X, grieving the wasted years with a lyricism that shows why the Confessions is read as literature and not only as theology.',
      },
    ],
    highlights: [
      {
        title: 'The first inward autobiography',
        detail:
          'Augustine turned a life into an object of analysis, and every memoir since descends from the experiment.',
      },
      {
        title: 'The pear tree',
        detail:
          'A worthless adolescent theft becomes the West’s most famous case study of why we do wrong for its own sake.',
      },
      {
        title: 'What is time?',
        detail:
          'The closing books pivot from life story to philosophy of memory and time — fifteen centuries ahead of their moment.',
      },
    ],
  },
  {
    slug: 'the-interior-castle',
    title: 'The Interior Castle',
    author: 'Teresa of Ávila',
    year: 1577,
    era: 'Renaissance',
    region: 'Spanish',
    genres: ['Philosophical', 'Memoir'],
    themes: ['Faith', 'Journey', 'Knowledge', 'Love'],
    accent: '#7e22ce',
    emoji: '🏰',
    hook: 'A Spanish nun maps the soul as a crystal castle of seven mansions — with the Inquisition reading over her shoulder.',
    summary:
      'Ordered by her superiors to write a guide to prayer — and with her earlier autobiography impounded by the Spanish Inquisition — the Carmelite reformer Teresa of Ávila produced in 1577 the most famous map of the inner life ever drawn. She pictures the soul as a castle carved from a single diamond, containing seven concentric dwelling places: the outer rooms where the soul is distracted and besieged by the "reptiles" of worldly habit, the middle rooms of discipline and dryness where most seekers stall, and the innermost chambers where the soul passes through profound and sometimes frightening experiences toward union with God at the center.\n\nWhat makes the book endure beyond its tradition is its psychological realism. Teresa writes as a practical, humorous, self-deprecating veteran of decades of prayer, candid about boredom, about delusion, and about the danger of confusing emotional fireworks with progress, and she insists that the test of the loftiest mystical experience is entirely ordinary: whether the person returns from it more honest, more humble, and more useful. Written at speed by a woman in constant danger of being silenced, it became a spiritual classic that centuries of readers — religious and not — have used as an atlas of the examined life.',
    literaryAnalysis: [
      {
        heading: 'Architecture as Psychology',
        body:
          'The castle conceit lets Teresa do something genuinely new: give interior experience a geography, so that vague states of the spirit become rooms with doors, neighbors, and an order of approach. The image insists that the inner life has structure and stages, that a person can locate themselves within it, and that the center is already present in everyone — the journey being not toward something distant but inward to what was always there.',
      },
      {
        heading: 'The Voice Under Surveillance',
        body:
          'Teresa wrote with Inquisition censors as her certain first readers, and the book’s constant self-deprecation — she calls herself a stupid woman writing silly things — is a survival strategy wrapped around an audacious act, a woman teaching theology in an age that forbade it. Reading her disclaimers against her evident authority is one of the great double exposures in literature, and modern scholars treat the humility topos as rhetoric as deliberate as any courtier’s.',
      },
      {
        heading: 'The Silkworm and the Test of Fruit',
        body:
          'Her most beloved image, the silkworm that spins its own cocoon, dies to its old form, and emerges a white butterfly, carries the book’s central teaching that transformation requires an unglamorous intermediate dying. Equally central is her insistence that ecstasies prove nothing: the only reliable evidence of the higher mansions is practical charity, which grounds the most rarefied mysticism in Monday-morning behavior.',
      },
    ],
    currentEvents: [
      {
        heading: 'Contemplation Against Hustle',
        body:
          'In a culture that measures every hour for output, Teresa’s claim that the deepest human work is slow, interior, and invisible lands as quiet heresy. The 2026 revival of silent retreats, contemplative apps, and monastic-adjacent tourism keeps sending secular readers back to her, and her warning that beginners crave dramatic experiences while veterans prize stability reads like a review of the modern wellness marketplace.',
      },
      {
        heading: 'Discernment in the Age of Inner Noise',
        body:
          'Teresa devoted enormous care to telling true inner promptings from self-generated ones — delusion, ego, and what she frankly called melancholy — and that discipline of discernment has new purchase in an era flooded with voices, feeds, and synthetic content all claiming authority. Her rule that the genuine article leaves peace, humility, and clarity behind it has become a portable test far beyond religion.',
      },
    ],
    quotes: [
      {
        quote:
          'I began to think of the soul as if it were a castle made of a single diamond or of very clear crystal, in which there are many rooms, just as in Heaven there are many mansions.',
        significance:
          'The founding image of the book, which gave the inner life an architecture that readers have navigated by ever since.',
      },
      {
        quote: 'The important thing is not to think much but to love much; and so do that which best stirs you to love.',
        significance:
          'Her characteristic demotion of technique in favor of intention — the line most often quoted by readers outside her tradition.',
      },
      {
        quote: 'The door of entry into this castle is prayer and meditation.',
        significance:
          'The practical key to the whole structure: the castle is entered not by status or learning but by attention.',
      },
    ],
    highlights: [
      {
        title: 'Seven mansions',
        detail:
          'The soul mapped as concentric dwelling places, from distracted outer rooms to union at the center.',
      },
      {
        title: 'Written under the Inquisition',
        detail:
          'Teresa composed it with censors as her first readers, hiding a woman’s theology inside strategic self-deprecation.',
      },
      {
        title: 'The silkworm',
        detail:
          'Her famous image of transformation: spin the cocoon, die to the old form, emerge something new.',
      },
    ],
  },
  {
    slug: 'the-seven-storey-mountain',
    title: 'The Seven Storey Mountain',
    author: 'Thomas Merton',
    year: 1948,
    era: 'Mid 20th C.',
    region: 'American',
    genres: ['Memoir'],
    themes: ['Faith', 'Identity', 'Journey', 'Redemption'],
    accent: '#1d4ed8',
    emoji: '⛪',
    hook: 'A worldly young writer walks out of Manhattan and into a Trappist monastery — and his memoir stuns postwar America.',
    awards: ['NYT Bestseller'],
    summary:
      'Published in 1948, when its author was a thirty-three-year-old monk forbidden most contact with the world he described, The Seven Storey Mountain tells how Thomas Merton — born in France to artist parents, orphaned young, educated at Cambridge and Columbia, and thoroughly at home in the bars, jazz clubs, and literary ambitions of prewar Manhattan — gave it all up to enter the Abbey of Gethsemani in Kentucky, one of the strictest monasteries in America. The title comes from Dante’s mountain of Purgatory, and the book is built as a modern Purgatorio: a restless ascent through loss, dissipation, intellectual searching, and conversion, ending at the monastery gate where, as he famously wrote, his new freedom had four walls.\n\nNobody expected an audience for a young monk’s autobiography, and instead it became one of the great publishing surprises of the century, selling hundreds of thousands of copies in its first year to a postwar generation hungry for meaning after the violence it had survived. The book made Merton the most famous monk in the world — a fame that sat uneasily with his vocation, and that he spent the rest of his life complicating, as the zealous convert of 1948 grew into a contemplative voice for peace, racial justice, and dialogue with the East.',
    literaryAnalysis: [
      {
        heading: 'Dante in Twentieth-Century Dress',
        body:
          'Merton structures his life as an ascent of Purgatory’s seven-story mountain, which converts a wandering biography — France, England, New York, Kentucky — into a pilgrimage with a direction. The borrowed architecture does real work, letting every loss and false start read as a terrace of purgation, though the mature Merton later admitted the scheme made his young self’s world look darker, and his monastery look tidier, than either truly was.',
      },
      {
        heading: 'The Convert’s Voice and Its Regrets',
        body:
          'The narrator of 1948 is a zealous new monk who renounces the world with a convert’s severity, and part of the book’s fascination is the friction between that stern voice and the warm, funny, sensuous observer underneath it who cannot help loving the world he is condemning. Merton himself came to wince at the book’s early rigidity, telling later readers that the man who wrote it was someone he had long since ceased to be — which has become part of the text’s meaning.',
      },
      {
        heading: 'A Bestseller Written Under Censorship',
        body:
          'Every page passed through Trappist censors before publication, and the book is shaped as much by what superiors removed or softened — episodes of his Cambridge year above all — as by what Merton wrote. That visible reticence gives the memoir a charged negative space, and scholars have since filled in the silences, including the likelihood that a liaison at Cambridge left a child, a weight the book can only gesture toward as unnamed wreckage.',
      },
    ],
    currentEvents: [
      {
        heading: 'The Monastery as Modern Fantasy',
        body:
          'Digital exhaustion has made monasticism strangely aspirational, with silent retreats sold out months ahead and "monk mode" a productivity slogan, and Merton’s memoir is the founding text of that longing. The difference he insists on still stings in 2026: he did not visit silence as a wellness amenity but signed his life over to it, and the book quietly asks its optimizing readers what they would actually surrender.',
      },
      {
        heading: 'Contemplation and Engagement',
        body:
          'Merton’s later career — writing against nuclear weapons, racism, and the Vietnam War from inside a cloister — made him the model for contemplative engagement, the idea that withdrawal can sharpen rather than abandon responsibility. Every current conversation about attention as a civic resource, or stillness as resistance to outrage cycles, replays an argument Merton began having with himself in these pages.',
      },
    ],
    quotes: [
      {
        quote:
          'Free by nature, in the image of God, I was nevertheless the prisoner of my own violence and my own selfishness.',
        significance:
          'From the book’s famous opening self-portrait, announcing the paradox — born free, self-imprisoned — that the whole ascent exists to resolve.',
      },
      {
        quote: 'That you may become the brother of God and learn to know the Christ of the burnt men.',
        significance:
          'The memoir’s enigmatic final line, a prophecy addressed to Merton by God, whose full meaning — fire, purgation, and his strange death — readers have debated ever since.',
      },
      {
        quote: 'Sit finis libri, non finis quaerendi.',
        significance:
          '"Let this be the end of the book, not the end of the searching" — the Latin sentence before the epilogue’s close, which turned out to be the truest line in it.',
      },
    ],
    highlights: [
      {
        title: 'The surprise bestseller of 1948',
        detail:
          'A cloistered monk’s autobiography sold in the hundreds of thousands to a meaning-hungry postwar America.',
      },
      {
        title: 'Purgatory as structure',
        detail:
          'The title is Dante’s mountain, and the memoir climbs it — loss, dissipation, conversion, cloister.',
      },
      {
        title: 'Freedom with four walls',
        detail:
          'Merton’s paradox: he found liberty by giving himself to the strictest enclosure in American religious life.',
      },
    ],
  },
  {
    slug: 'the-brothers-karamazov',
    title: 'The Brothers Karamazov',
    author: 'Fyodor Dostoevsky',
    year: 1880,
    era: '19th Century',
    region: 'Russian',
    genres: ['Philosophical', 'Psychological', 'Family Saga'],
    themes: ['Faith', 'Guilt', 'Family', 'Morality'],
    accent: '#78350f',
    emoji: '🪆',
    hook: 'A father is murdered, a brother is tried — and the existence of God is argued over the body.',
    summary:
      'Dostoevsky’s final novel, finished months before his death in 1881, is a murder mystery built to carry the heaviest questions a book can hold. Fyodor Karamazov, a grasping and buffoonish landowner, has three sons who embody the divided Russian soul: Dmitri, the passionate sensualist locked in rivalry with his father over money and a woman; Ivan, the brilliant atheist intellectual whose arguments against God’s world are so strong that believers have borrowed them ever since; and Alyosha, the gentle novice monk through whose eyes the story is told. When the father is found murdered and Dmitri’s every circumstance condemns him, the novel becomes simultaneously a courtroom drama, a family tragedy, and a trial of God.\n\nAt its center stands the Grand Inquisitor, Ivan’s prose poem in which Christ returns to sixteenth-century Seville and is arrested by the Church, lectured that human beings are too weak for the freedom he gave them, and dismissed with a kiss — perhaps the most famous chapter in any novel, and one that philosophers treat as a primary text. Against Ivan’s indictment the book sets no argument, only lives: the elder Zosima’s teaching of active love, Alyosha’s kindness to a dying boy and his schoolmates, and the possibility, left open to the last page, that love in practice answers what logic cannot.',
    literaryAnalysis: [
      {
        heading: 'A Polyphonic Novel',
        body:
          'Dostoevsky gives each worldview its strongest possible advocate and refuses to silence any of them, a method critics call polyphony: Ivan’s case against God is made with such force that the author was accused of atheism, while Zosima’s faith is given equal interior weight. The novel argues by collision rather than verdict, and its refusal to referee is why believers and skeptics alike claim it.',
      },
      {
        heading: 'The Murder Mystery as Theological Instrument',
        body:
          'The whodunit machinery is precision-built: Dmitri has motive and is innocent, Smerdyakov strikes the blow, and Ivan, who touched nothing, discovers he is guilty in the order of ideas, since his doctrine that everything is permitted licensed the hand. Guilt in the novel travels along lines of influence rather than evidence, and the wrongful verdict at trial completes the argument that human justice reads facts while missing souls.',
      },
      {
        heading: 'Children as the Test Case',
        body:
          'Ivan rests his rebellion on the suffering of children, a ledger no future harmony can balance, and the novel answers in kind, ending not in the courtroom but at the funeral of the boy Ilyusha, with Alyosha and a circle of schoolboys promising at a stone to remember one good thing. The scale of the reply — one small act of remembered kindness against the world’s horror — is the book’s deliberate, vulnerable final word.',
      },
    ],
    currentEvents: [
      {
        heading: 'The Grand Inquisitor in the Age of Comfortable Control',
        body:
          'The Inquisitor’s wager — that people will trade freedom for bread, miracle, and someone else to decide — is quoted in 2026 debates about paternalistic technology, algorithmic feeds that choose for us, and AI systems marketed as relief from the burden of judgment. Every argument that humans are happier curated than free restates his speech, which is why the chapter appears in ethics courses on machine governance.',
      },
      {
        heading: 'If Everything Is Permitted',
        body:
          'Ivan’s formula about a world without transcendent limits has become shorthand in modern arguments over where morality stands when old authorities fall, from effective altruism’s first principles to courtroom defenses that dissolve responsibility into causes. The novel’s reply — that ideas are acts, and that Ivan’s theory swung the hammer — reads as a standing warning about the downstream life of rhetoric.',
      },
    ],
    quotes: [
      {
        quote: 'If God does not exist, everything is permitted.',
        speaker: 'The distillation of Ivan’s doctrine',
        significance:
          'The sentence — assembled by readers from Ivan’s arguments — that became the novel’s famous shorthand and a century of philosophy’s favorite provocation.',
      },
      {
        quote: 'Love in action is a harsh and dreadful thing compared with love in dreams.',
        speaker: 'Elder Zosima',
        significance:
          'The novel’s positive teaching in one line: sentimental love of humanity is easy, and the real article is daily, costly, and unglamorous.',
      },
      {
        quote: 'We have corrected Thy work.',
        speaker: 'The Grand Inquisitor, to the returned Christ',
        significance:
          'The most chilling boast in the book — benevolent control perfected over dangerous freedom — and the reason the chapter is read wherever power claims to know best.',
      },
    ],
    highlights: [
      {
        title: 'The Grand Inquisitor',
        detail:
          'Christ returns, is arrested by the Church, and is told mankind prefers bread and obedience to freedom.',
      },
      {
        title: 'Three brothers, one Russia',
        detail:
          'Sensualist, intellectual, and monk — Dmitri, Ivan, and Alyosha split the human soul among them.',
      },
      {
        title: 'Guilt without fingerprints',
        detail:
          'The man who preached that everything is permitted never touched the weapon — and is guilty anyway.',
      },
    ],
  },
  {
    slug: 'the-imitation-of-christ',
    title: 'The Imitation of Christ',
    author: 'Thomas à Kempis',
    year: 1427,
    era: 'Renaissance',
    region: 'German/Dutch',
    genres: ['Philosophical'],
    themes: ['Faith', 'Morality', 'Knowledge', 'Love'],
    accent: '#0c4a6e',
    emoji: '✝️',
    hook: 'The quiet handbook of the inner life that became the most-read Christian book after the Bible.',
    summary:
      'Composed in a monastery near Zwolle in the 1420s and circulated anonymously — its likely author, the copyist-monk Thomas à Kempis, spent seventy years inside the same community — The Imitation of Christ is a small book of counsels on living inwardly in a noisy, ambitious world. Its four books move from practical admonitions for beginners, through the cultivation of the interior life, to an intimate dialogue between Christ and the disciple, and finally to a meditation on communion; across all of them runs a single consistent voice, calm and aphoristic, insisting that peace is found not in knowing much, possessing much, or being noticed, but in humility, simplicity, and love.\n\nNo devotional work in history has traveled further. Printed in thousands of editions and every major language, carried by soldiers, nuns, statesmen, and skeptics, it has been called the most influential Christian text after Scripture itself, and readers as different as Thomas More, John Wesley, Dietrich Bonhoeffer, and Dag Hammarskjöld kept it close. Its austere advice — love to be unknown, judge yourself before others, prefer deeds to definitions — has a bracing, almost Stoic universality that keeps finding new readers far outside the cloister it was written for.',
    literaryAnalysis: [
      {
        heading: 'The Aphorism as Spiritual Technology',
        body:
          'The Imitation proceeds in short, self-contained sentences designed for rumination rather than reading, a form the Devotio Moderna movement prized because a single line could accompany a whole day’s work. The style makes the book nearly immune to summary — it is already a summary — and explains its portability across centuries, since any page opened at random delivers a complete dose.',
      },
      {
        heading: 'Against the Prestige of Knowledge',
        body:
          'Written amid the bookish pride of late-medieval scholasticism, the Imitation repeatedly ranks compunction above definition and deeds above debate, asking what good it is to discourse loftily on the Trinity while lacking humility. The polemic is not anti-intellectual but anti-vanity, a distinction the text draws with surgical care, and it gives the book its enduring edge in every age that confuses information with wisdom.',
      },
      {
        heading: 'The Dialogue of Book Three',
        body:
          'The third book shifts into a conversation between Christ and the disciple, turning doctrine into intimacy, and its alternating voices — consolation answered by complaint, instruction by confession — anticipate the inner colloquy of later spiritual writing. The device makes the reader a third presence in the room, overhearing a friendship rather than receiving a lecture.',
      },
    ],
    currentEvents: [
      {
        heading: 'Hidden Life Versus the Feed',
        body:
          'The Imitation’s central counsel, "love to be unknown," is the exact inversion of an attention economy in which visibility is treated as existence. In 2026 its program of deliberate obscurity — do the work, skip the credit, guard the inner room — circulates in digital-minimalism and quiet-living movements that often have no idea they are quoting a fifteenth-century monk.',
      },
      {
        heading: 'Deeds Over Content',
        body:
          'Its insistence that at the last day we will be asked what we have done, not what we have read, lands sharply in an era of performative opinion, where positions are published faster than they are practiced. The book’s test — conduct, not commentary — has become a standing rebuke to every form of virtue displayed rather than lived, religious or otherwise.',
      },
    ],
    quotes: [
      {
        quote: 'If thou wilt know and learn anything profitably, love to be unknown and to be counted for nothing.',
        significance:
          'The book’s most famous counsel, a complete philosophy of the hidden life in a single sentence.',
      },
      {
        quote: 'At the Day of Judgement we shall not be asked what we have read, but what we have done.',
        significance:
          'Its bluntest statement of deeds over learning, quoted for six centuries against every kind of intellectual vanity.',
      },
      {
        quote: 'A humble knowledge of thyself is a surer way to God than a deep search after learning.',
        significance:
          'The Devotio Moderna’s whole program in one line: self-knowledge ranked above scholarship.',
      },
    ],
    highlights: [
      {
        title: 'Second only to the Bible',
        detail:
          'Often called the most-read Christian book after Scripture, printed in thousands of editions.',
      },
      {
        title: 'Love to be unknown',
        detail:
          'Its counsel of deliberate obscurity is the perfect inversion of the attention economy.',
      },
      {
        title: 'Written to be chewed',
        detail:
          'Short aphoristic sentences designed for a day’s rumination, not an evening’s reading.',
      },
    ],
  },
];
