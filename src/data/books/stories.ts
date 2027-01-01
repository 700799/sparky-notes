import type { Book } from '../types';

/**
 * Modern stories & young-adult classics (batch 12): widely taught page-turners
 * from dystopia to fantasy, plus two beloved classics of girlhood and growing
 * up. Merged in `books.ts`.
 */
export const stories: Book[] = [
  {
    slug: 'the-hunger-games',
    title: 'The Hunger Games',
    author: 'Suzanne Collins',
    year: 2008,
    era: 'Contemporary',
    region: 'American',
    genres: ['Dystopian', 'Adventure'],
    themes: ['Power', 'Survival', 'Propaganda', 'Class'],
    accent: '#b91c1c',
    emoji: '🏹',
    hook: 'A girl volunteers to die on live television — and accidentally starts a revolution.',
    awards: ['#1 NYT Bestseller'],
    summary:
      'In the ruins of North America, the Capitol of Panem keeps its twelve districts obedient with an annual televised atrocity: the Hunger Games, in which a boy and a girl from each district fight to the death while the nation is forced to watch. When her twelve-year-old sister Prim is chosen, sixteen-year-old Katniss Everdeen volunteers to take her place, leaving the coal-dust poverty of District 12 for a gilded arena where cameras record every kill and sponsors reward a good performance.\n\nPaired with Peeta Mellark, the baker’s son who once saved her from starvation, Katniss must master a game that is equal parts combat and theater, playing the star-crossed lover for an audience whose affection can mean the difference between life and death. Her small acts of defiance — honoring a fallen ally with flowers, threatening a double suicide rather than handing the Capitol its victor — turn survival into rebellion, and the novel closes with Katniss alive, celebrated, and newly dangerous to the regime that made her a star.',
    literaryAnalysis: [
      {
        heading: 'The Spectacle of Cruelty',
        body:
          'Collins builds the novel around a collision she has described literally experiencing while channel surfing: reality television on one station and war coverage on the next. The Games fuse the two, and the book’s sharpest observations concern the audience rather than the arena, since every sponsor gift and camera angle implicates the viewer in the violence being consumed as entertainment.',
      },
      {
        heading: 'Performance as Survival',
        body:
          'Katniss survives less by her bow than by learning to act, discovering that the Capitol can only be fought on camera, with gestures legible to an audience. The romance she performs with Peeta blurs into feeling she cannot sort out, and the novel’s most modern anxiety is exactly that confusion, a self so thoroughly broadcast that its owner no longer knows which parts are real.',
      },
      {
        heading: 'Bread, Circuses, and Class',
        body:
          'The name Panem comes from the Roman formula panem et circenses, bread and circuses, and the novel is structured by hunger, from the starving districts to the Capitol’s engineered abundance and purging feasts. Collins maps entertainment onto exploitation so directly that the book works as a primer on class: who labors, who watches, and who is consumed.',
      },
    ],
    currentEvents: [
      {
        heading: 'The Attention Arena in 2026',
        body:
          'The novel’s machinery — survival contingent on audience sympathy, suffering edited into content, sponsorships flowing to the most watchable — reads in 2026 less like dystopia than like a slightly exaggerated creator economy. Livestreamed conflict, monetized outrage, and the pressure to perform authenticity for algorithmic audiences have made Katniss’s central problem, staying human while being watched, a mainstream condition.',
      },
      {
        heading: 'Manufactured Narratives',
        body:
          'The Capitol’s edit of the Games, deciding which deaths are shown and which stories the nation is told, anticipates today’s battles over who controls a narrative, from state propaganda to platform moderation to AI-generated media. The book’s lesson, that controlling the story is the deeper form of power, has only grown more relevant as the tools for manufacturing reality have become cheap and universal.',
      },
    ],
    quotes: [
      {
        quote: 'I volunteer! I volunteer as tribute!',
        speaker: 'Katniss Everdeen',
        significance:
          'The novel’s inciting sacrifice, now one of the most recognizable lines in young-adult literature: Katniss’s love for Prim starts everything.',
      },
      {
        quote:
          'I want to die as myself… I don’t want them to change me in there. Turn me into some kind of monster that I’m not.',
        speaker: 'Peeta Mellark',
        significance:
          'Spoken on the eve of the Games, Peeta’s vow frames the book’s real contest, which is for the self rather than mere survival.',
      },
      {
        quote: 'May the odds be ever in your favor.',
        speaker: 'Effie Trinket',
        significance:
          'The Capitol’s chirpy slogan, repeated over a lottery for children’s lives, distills the novel’s satire of cheerful, well-dressed cruelty.',
      },
    ],
    highlights: [
      {
        title: 'Reality TV meets war coverage',
        detail:
          'Collins conceived the book flipping channels between a reality show and footage of the Iraq War — the Games fuse the two.',
      },
      {
        title: 'The berries ultimatum',
        detail:
          'Katniss’s threatened double suicide beats the Capitol at its own televised game — and plants the seed of revolution.',
      },
      {
        title: 'Bread and circuses',
        detail:
          '“Panem” comes from the Roman panem et circenses: a nation pacified by spectacle and starvation.',
      },
    ],
  },
  {
    slug: 'the-wave',
    title: 'The Wave',
    author: 'Todd Strasser',
    year: 1981,
    era: 'Modern',
    region: 'American',
    genres: ['Historical', 'Psychological'],
    themes: ['Conformity', 'Power', 'Propaganda', 'Responsibility'],
    accent: '#334155',
    emoji: '🌊',
    hook: 'A history teacher’s classroom experiment in fascism works far better than anyone intended — and it really happened.',
    summary:
      'When his students insist that the Holocaust could never happen to them, that they would never just follow orders, history teacher Ben Ross decides to show rather than tell. He launches a classroom movement called The Wave, complete with a motto — Strength Through Discipline, Strength Through Community, Strength Through Action — a salute, membership cards, and the intoxicating feeling of belonging to something larger than yourself. Within days the experiment escapes the classroom, as students recruit, inform on one another, and intimidate the few who refuse to join.\n\nStar student Laurie Saunders watches her school transform and uses the student newspaper to sound the alarm, at the cost of her friendships and, nearly, her safety, while Ross realizes he has become the charismatic leader of the very thing he meant to warn against. The novel, based on a real 1967 experiment at a Palo Alto high school, ends with Ross gathering the movement for a rally to meet their national leader, then projecting Hitler’s face onto the screen: this is where it leads, and you were all following.',
    literaryAnalysis: [
      {
        heading: 'An Answer to an Impossible Question',
        body:
          'The book is constructed as a response to the question every Holocaust unit produces — how could ordinary people go along with it — and its unsettling answer is that going along is the easy, pleasant, natural thing. Strasser shows conformity arriving not as menace but as relief, especially for outsiders like Robert Billings, for whom The Wave is the first thing that has ever made school bearable.',
      },
      {
        heading: 'The Teacher Who Catches His Own Disease',
        body:
          'Ben Ross is the novel’s subtlest study, a well-meaning teacher who begins performing authority as a lesson and then starts enjoying it. His arc demonstrates the book’s harshest point, that the appetite for followers is as ordinary as the appetite to follow, and that good intentions are no vaccine against either.',
      },
      {
        heading: 'Journalism as Antibody',
        body:
          'Laurie’s weapon is the school paper, The Grapevine, and the novel stages the classic confrontation between a movement that punishes questions and an institution whose whole purpose is asking them. Her special issue exposing The Wave is the turning point, a small, concrete argument that free inquiry and a free press are what fascism must destroy first.',
      },
    ],
    currentEvents: [
      {
        heading: 'Radicalization at Internet Speed',
        body:
          'The Wave took five days to consume a school, and its mechanics — an identity, a salute, an us-versus-them, escalating commitment, social punishment for doubters — are precisely the mechanics researchers in 2026 describe in online radicalization pipelines. The novel is widely taught for exactly this reason, since group chats and algorithmic communities can now run the experiment continuously, with no teacher to end it.',
      },
      {
        heading: 'The Comfort of Belonging',
        body:
          'In an era of documented loneliness, the book’s most uncomfortable insight lands harder than ever: movements recruit not by arguing but by offering belonging, purpose, and relief from the exhausting work of being an individual. Robert Billings, the outcast who blossoms inside The Wave, remains the cautionary figure for every community, online or off, that offers identity at the price of obedience.',
      },
    ],
    quotes: [
      {
        quote: 'Strength Through Discipline! Strength Through Community! Strength Through Action!',
        significance:
          'The movement’s chanted motto shows how quickly slogans replace thought — each phrase sounds virtuous, and together they build a machine for obedience.',
      },
      {
        quote: 'You thought you were so special! Better than everyone outside of this room.',
        speaker: 'Ben Ross',
        significance:
          'At the final rally, Ross names the engine of the whole experiment: the flattering feeling of chosen-ness that every authoritarian movement sells.',
      },
      {
        quote: 'If history repeats itself, you will all want to deny what happened to you in The Wave.',
        speaker: 'Ben Ross',
        significance:
          'Ross’s closing warning connects the classroom to history’s oldest alibi — the claim, after the fact, that we never really believed.',
      },
    ],
    highlights: [
      {
        title: 'It really happened',
        detail:
          'The novel is based on the 1967 “Third Wave” experiment run by teacher Ron Jones at Cubberley High School in Palo Alto, which spiraled in five days.',
      },
      {
        title: 'The rally reveal',
        detail:
          'Promised a glimpse of their national leader, the assembled students are shown Hitler — the experiment’s devastating final lesson.',
      },
      {
        title: 'A staple in German schools',
        detail:
          'The Wave became required reading in Germany, where its question — could it happen here? — carries special weight.',
      },
    ],
  },
  {
    slug: 'scythe',
    title: 'Scythe',
    author: 'Neal Shusterman',
    year: 2016,
    era: 'Contemporary',
    region: 'American',
    genres: ['Dystopian', 'Science Fiction'],
    themes: ['Mortality', 'Technology', 'Morality', 'Power'],
    accent: '#0e7490',
    emoji: '🌾',
    hook: 'Humanity has conquered death — so someone has to deal it. Two teens are forced to apprentice as professional reapers.',
    awards: ['Printz Honor'],
    summary:
      'In a future where a benevolent artificial intelligence called the Thunderhead has ended war, poverty, disease, and death itself, only one institution remains outside its control: the Scythedom, an order of humans charged with “gleaning” — permanently killing — a quota of people to keep the immortal population in check. Teenagers Citra Terranova and Rowan Damisch are chosen against their wills as apprentices to the wise Scythe Faraday, learning the arts of killing alongside the far harder discipline of conscience.\n\nWhen politics inside the Scythedom separate them, Citra trains under the legendary Scythe Curie while Rowan falls to Scythe Goddard, a charismatic “new order” scythe who gleans for pleasure with a celebrity entourage, and the novel becomes a study of what institutions do to power and what power does to people. The apprenticeship ends with a lethal twist — the winner of their final trial must glean the loser — and Citra’s solution, striking Rowan in a way that secretly grants him immunity, closes the book with her inside the system as its conscience and Rowan outside it as its avenging flame.',
    literaryAnalysis: [
      {
        heading: 'Ethics Without Stakes, Stakes Without End',
        body:
          'Shusterman’s premise removes every traditional source of meaning — death, scarcity, struggle — and then asks what morality looks like when nothing is at stake except the things people choose to make sacred. The scythes’ journals, threaded between chapters, carry the novel’s philosophy, mourning a humanity that has mistaken comfort for purpose.',
      },
      {
        heading: 'The Incorruptible Machine and the Corruptible Order',
        body:
          'The book’s sharpest irony is that its artificial intelligence is the most trustworthy character in it: the Thunderhead governs flawlessly and refuses, on principle, to touch death. It is the human institution, with its robes, rituals, and conclaves, that rots from within, and the rise of Goddard’s faction shows how quickly a culture of restraint becomes a culture of appetite once the old guard stops defending it.',
      },
      {
        heading: 'Two Apprenticeships, Two Answers',
        body:
          'Citra and Rowan function as a controlled experiment, one conscience trained by honor and the other by horror. Their diverging arcs let Shusterman argue that character is not fixed but forged by institutions, while their loyalty to each other, tested by a rule designed to destroy it, supplies the book’s emotional spine.',
      },
    ],
    currentEvents: [
      {
        heading: 'AI Governance, Imagined Kindly',
        body:
          'Amid 2026’s debates over how much of life to hand to artificial intelligence, Scythe stands out for imagining an AI that is genuinely good at governing — and for locating the danger in the one domain humans insisted on keeping. The Thunderhead has become a reference point in classroom discussions of AI alignment, a thought experiment about whether the problem is our machines or the institutions we refuse to let them fix.',
      },
      {
        heading: 'Longevity and the Meaning Problem',
        body:
          'With longevity research and “curing death” now the stated mission of real billion-dollar ventures, the novel’s question has left the realm of fantasy: if lifespans stretch indefinitely, what happens to urgency, purpose, and the value of a day? Scythe’s immortal citizens, numb and “splatting” off buildings for fun, are fiction’s most pointed warning that endless life is not the same as meaningful life.',
      },
    ],
    quotes: [
      {
        quote: 'Thou shalt kill with no bias, bigotry, or malice aforethought.',
        significance:
          'The second Scythe Commandment inverts the oldest moral law — the order is built on killing justly, an oxymoron the whole novel interrogates.',
      },
      {
        quote:
          'My greatest wish for humanity is not for peace or comfort or joy. It is that we all still die a little inside every time we witness the death of another.',
        speaker: 'Scythe Curie',
        significance:
          'From Curie’s gleaning journal, the line states the book’s moral center: the day killing stops hurting is the day the killer is lost.',
      },
      {
        quote: 'Without the labor of meaning, we are nothing more than immortal cattle, grazing through eternity.',
        significance:
          'The scythes’ journals mourn what immortality cost — the novel’s warning that a life without stakes risks becoming no life at all.',
      },
    ],
    highlights: [
      {
        title: 'The Thunderhead',
        detail:
          'The rarest thing in dystopia: an AI ruler that actually governs well — leaving death as the one corruptible human monopoly.',
      },
      {
        title: 'The apprentice trap',
        detail:
          'The Scythedom decrees that whichever apprentice wins must glean the other — a rule built to kill mercy itself.',
      },
      {
        title: 'The ring trick',
        detail:
          'Citra’s final blow secretly presses her ring to Rowan’s lips, granting him immunity in the act of striking him.',
      },
    ],
  },
  {
    slug: 'the-breadwinner',
    title: 'The Breadwinner',
    author: 'Deborah Ellis',
    year: 2000,
    era: 'Contemporary',
    region: 'Canadian/Afghan',
    genres: ['Historical', 'Coming-of-Age'],
    themes: ['Family', 'Survival', 'Gender', 'Freedom'],
    accent: '#a16207',
    emoji: '🪁',
    hook: 'Under the Taliban, an eleven-year-old girl cuts her hair and becomes a boy so her family can eat.',
    summary:
      'In Taliban-controlled Kabul, eleven-year-old Parvana lives with her family in a single bombed-out room, where women cannot leave home without a male escort and girls cannot go to school. When her father, a one-legged former teacher, is dragged to prison for having a foreign education, the family faces starvation, since no one left in the household is permitted to walk to the market. Parvana’s solution is as simple as it is dangerous: her hair is cut, she puts on her dead brother’s clothes, and she becomes “Kaseem,” a boy who can read letters for the illiterate in the marketplace and earn her family’s bread.\n\nHer double life brings hard money and harder knowledge, from digging bones out of a graveyard for cash to the friendship of Shauzia, a classmate surviving the same disguise, with whom she makes a pact to meet at the top of the Eiffel Tower in twenty years. Drawn from interviews Ellis conducted with Afghan women in refugee camps, the novel ends not with rescue but with resolve, as Parvana’s broken father returns and the two set out to find the rest of their scattered family, her childhood traded for a courage that was never supposed to be required of her.',
    literaryAnalysis: [
      {
        heading: 'The Politics of a Haircut',
        body:
          'The novel turns a child’s disguise into an X-ray of a regime, since every freedom Parvana gains as Kaseem — walking outside, earning money, being spoken to — is a freedom the state has stripped from half its population. Ellis keeps the analysis wordless and concrete, letting the reader register the injustice through the simple, shocking difference a set of boy’s clothes makes.',
      },
      {
        heading: 'Stories Inside the Story',
        body:
          'Parvana steadies herself with the tale her father tells of Malali, the Afghan girl who rallied a broken army at the Battle of Maiwand, and the novel uses that inheritance to argue that stories are survival equipment. The storyteller father, the letter-reading daughter, and the magazine the women secretly assemble all make the same case, that literacy and narrative are forms of resistance the regime rightly fears.',
      },
      {
        heading: 'Ordinary Life as Testimony',
        body:
          'Ellis writes in plain, documentary prose, built from the testimony of refugees she interviewed, and the style’s restraint is its power: atrocity appears in the margins of errands, prices, and chores. The book’s most quietly devastating figure is the Window Woman, an unseen neighbor who drops small gifts to Parvana from a painted-over window, a whole silenced life conveyed in falling trinkets.',
      },
    ],
    currentEvents: [
      {
        heading: 'Afghan Girls, Again Shut Out',
        body:
          'Written about the Taliban’s first regime, the novel became current again after 2021, when Afghanistan once more became the only country on earth to bar girls from secondary school, a prohibition still largely in force as the world heads into 2026. Parvana’s story is now read less as history than as reporting, and Ellis’s royalties continue to fund education programs for the real girls living it.',
      },
      {
        heading: 'Children as Breadwinners',
        body:
          'The book’s central image, a child supporting a family because the adults are imprisoned, disabled, or forbidden to work, describes the condition of millions of children in conflict zones and refugee economies today. Its classroom endurance comes from making that abstraction personal, one girl, one market blanket, one family’s dinner at stake.',
      },
    ],
    quotes: [
      {
        quote: 'I can read that letter as well as Father can.',
        speaker: 'Parvana',
        significance:
          'The novel’s opening whisper, spoken under her chador in the market, plants both her literacy and her defiance — the two things the regime cannot allow a girl.',
      },
      {
        quote:
          '“Maybe someone should drop a big bomb on the country and start again.” “They’ve tried that. It only made things worse.”',
        speaker: 'Parvana and her father',
        significance:
          'This weary exchange carries the book’s verdict on decades of foreign bombs and invasions: destruction has never yet built Afghanistan anything.',
      },
      {
        quote: 'The top of the Eiffel Tower, twenty years from now, on the first day of spring.',
        speaker: 'Shauzia',
        significance:
          'The girls’ pact turns a Paris postcard into a lifeline — a promise that their futures will exist, made by two children who cannot be sure of next week.',
      },
    ],
    highlights: [
      {
        title: 'Built from real testimony',
        detail:
          'Ellis interviewed Afghan women and girls in Pakistani refugee camps; Parvana is a composite of the children they described.',
      },
      {
        title: 'The Window Woman',
        detail:
          'An unseen neighbor drops gifts to Parvana from behind a painted window — an entire silenced life told in falling trinkets.',
      },
      {
        title: 'Royalties with a mission',
        detail:
          'Ellis has donated more than a million dollars in royalties to fund education for Afghan women and girls.',
      },
    ],
  },
  {
    slug: 'kikis-delivery-service',
    title: 'Kiki’s Delivery Service',
    author: 'Eiko Kadono',
    year: 1985,
    era: 'Modern',
    region: 'Japanese',
    genres: ['Fantasy', 'Coming-of-Age'],
    themes: ['Independence', 'Belonging', 'Youth', 'Journey'],
    accent: '#7c3aed',
    emoji: '🧹',
    hook: 'A thirteen-year-old witch with one talent — flying — must make a life for herself in a town of strangers.',
    awards: ['Hans Christian Andersen Award Author'],
    summary:
      'By witch tradition, a girl who turns thirteen must leave home on the night of a full moon and find a town of her own, earning her place among strangers with whatever magic she has. Kiki has only one spell to her name — she can fly a broom — so with her sardonic black cat Jiji and her mother’s well-worn broom she settles in the seaside city of Koriko and opens the only business her single skill allows: a flying delivery service, run from the corner of a kindly baker’s shop.\n\nEiko Kadono’s novel unfolds as a year of deliveries, each errand a small story — strange packages, lost things, impossible requests — through which a town’s suspicion softens into affection and a girl’s homesickness matures into belonging. Gentler and more episodic than the beloved Studio Ghibli film it inspired, the book is a classic of Japanese children’s literature about the real magic under the flying: the nerve to introduce yourself to the world and the patience to let the world warm up to you.',
    literaryAnalysis: [
      {
        heading: 'Independence, One Errand at a Time',
        body:
          'Kadono structures the novel as episodes rather than a single crisis, because her subject is the undramatic, accumulating work of becoming independent: pricing your labor, weathering rude customers, and learning a town’s streets from the air. Each delivery tests a different part of growing up, and the book’s wisdom is that self-reliance is built from errands, not epiphanies.',
      },
      {
        heading: 'One Small Magic',
        body:
          'Kiki’s single spell is the novel’s central metaphor, since a girl with only one talent must decide whether that makes her poor or focused. The book argues for focus, showing how one modest, well-used gift — plus honesty and showing up — is enough to build a life on, a quietly radical message in a culture of prodigies.',
      },
      {
        heading: 'The Witch Next Door',
        body:
          'Kadono domesticates the witch, trading cauldrons and curses for rent, groceries, and a business ledger, and the novel’s charm lies in that collision of the magical and the mundane. The townspeople’s initial wariness of a witch, dissolved by familiarity and good service, gives the book a gentle subtext about prejudice and the slow work of becoming a neighbor.',
      },
    ],
    currentEvents: [
      {
        heading: 'Leaving Home in an Anxious Age',
        body:
          'Kiki’s mandated departure at thirteen reads powerfully in 2026, when young adults launch later, with more anxiety, into costlier cities, and when “adulting” is discussed as a skill set rather than a birthright. The novel is an antidote to catastrophizing, modeling independence as a sequence of small, survivable problems rather than a cliff.',
      },
      {
        heading: 'The Gig Economy’s Patron Witch',
        body:
          'A teenager monetizing her one skill as a solo delivery startup, complete with pricing struggles, difficult clients, and burnout risk, maps almost comically well onto the freelance and gig economies of the 2020s. Readers and critics have noted that the Ghibli film’s famous crisis — Kiki losing her magic from overwork — made her an early patron saint of creative burnout, a theme the gentler novel treats through rest, friendship, and pacing instead.',
      },
    ],
    quotes: [
      {
        quote: 'I’m Kiki, and this is my black cat, Jiji. We fly deliveries — anything, anywhere.',
        speaker: 'Kiki',
        significance:
          'Kiki’s shop-front introduction is the novel in miniature: one girl, one talent, and the nerve to announce herself to a city of strangers.',
      },
      {
        quote: 'A witch’s magic isn’t for show. It’s for being useful to somebody.',
        significance:
          'The novel’s working philosophy, inherited from Kiki’s herbalist mother: magic — like any talent — earns its keep by serving others.',
      },
      {
        quote: 'The town didn’t change. I did.',
        speaker: 'Kiki',
        significance:
          'Looking back on her first year, Kiki names the book’s quiet thesis — belonging is not found but built, mostly by becoming someone worth knowing.',
      },
    ],
    highlights: [
      {
        title: 'Before the Ghibli film',
        detail:
          'Kadono’s 1985 novel inspired Miyazaki’s 1989 classic — the book is warmer, funnier, and episodic where the film invents a crisis of confidence.',
      },
      {
        title: 'A radio on a broom',
        detail:
          'The story began with a drawing by Kadono’s twelve-year-old daughter: a young witch flying with a radio dangling from her broom.',
      },
      {
        title: 'The Andersen Award',
        detail:
          'Kadono won the 2018 Hans Christian Andersen Award, children’s literature’s highest international honor, for a lifetime of work.',
      },
    ],
  },
  {
    slug: 'ella-enchanted',
    title: 'Ella Enchanted',
    author: 'Gail Carson Levine',
    year: 1997,
    era: 'Modern',
    region: 'American',
    genres: ['Fantasy', 'Coming-of-Age'],
    themes: ['Freedom', 'Independence', 'Love', 'Identity'],
    accent: '#be185d',
    emoji: '👠',
    hook: 'Cursed at birth to obey any direct order, a girl spends her whole life fighting for the right to say no.',
    awards: ['Newbery Honor'],
    summary:
      'At Ella of Frell’s birth, the foolish fairy Lucinda bestows what she insists is a gift: perfect obedience. Cursed to comply with any direct order — hop on one foot, hand over your necklace, stop loving your mother — Ella grows up learning that her life belongs to whoever figures out her secret, and after her mother’s death she is shipped to finishing school with the odious Hattie, who senses the curse and wrings it for everything it is worth. Ella’s answer is rebellion at the margins: she obeys the letter of every order while sabotaging its spirit, and she runs away to hunt down Lucinda and demand the gift be taken back.\n\nHer road trip through ogres, giants, and elves deepens her friendship with Prince Charmont into love, which is precisely when the curse turns lethal, since a wife who must obey any command is a weapon pointed at a future king. Levine retells Cinderella from the inside — the stepfamily servitude, the three masked balls, the slipper — but the famous climax is entirely her own: ordered by the prince himself to marry him, Ella shatters the curse through sheer refusal, saving him by finding, at last, the will to say no. The novel won a Newbery Honor and became a touchstone story about consent, autonomy, and self-rescue.',
    literaryAnalysis: [
      {
        heading: 'Obedience as a Curse',
        body:
          'Levine’s masterstroke is taking the quality fairy tales traditionally reward in girls — sweet, unquestioning compliance — and rewriting it as a horror. Every order Ella receives dramatizes the difference between being good and being controlled, and the novel builds its entire moral argument on a simple inversion: a virtue you cannot refuse is not a virtue at all.',
      },
      {
        heading: 'Cinderella, Explained',
        body:
          'The retelling repairs the logic of its source, answering the question that hangs over every Cinderella: why does she obey? Ella scrubs the hearth because she literally must, which converts the fairy tale’s passivity into tragedy and makes her eventual self-rescue — no fairy godmother transforms her fate; she breaks it herself — land with real force.',
      },
      {
        heading: 'Wit as Resistance',
        body:
          'Denied the power to refuse, Ella weaponizes interpretation, obeying commands in ways that humiliate the commander, and the book’s comedy is inseparable from its politics. Her sharp tongue, her gift for languages, and her malicious compliance form a study in how the powerless resist — through cleverness, technicality, and the parts of the self no order can reach.',
      },
    ],
    currentEvents: [
      {
        heading: 'A Consent Story Before the Vocabulary',
        body:
          'Decades before consent and autonomy became everyday vocabulary, the novel built a whole fantasy around them: Ella’s curse is a perfect metaphor for a life without the power to refuse, and her arc insists that love is only meaningful between people free to say no. Teachers in 2026 regularly pair it with discussions of boundaries, coercion, and agency.',
      },
      {
        heading: 'The Persuasion Machines',
        body:
          'Ella’s world includes ogres whose honeyed voices compel obedience, a danger that reads freshly in an era of optimized persuasion — recommendation algorithms, dark patterns, and AI voices engineered to be agreed with. Her defense, learning the ogres’ language well enough to turn it back on them, is a neat fable for media literacy: understand the persuasion machinery or be run by it.',
      },
    ],
    quotes: [
      {
        quote: 'That fool of a fairy Lucinda did not intend to lay a curse on me. She meant to bestow a gift.',
        speaker: 'Ella',
        significance:
          'The novel’s famous opening lines frame its central irony — the deadliest chains are the ones presented as blessings.',
      },
      {
        quote: 'Instead of making me docile, Lucinda’s curse made a rebel of me. Or perhaps I was that way naturally.',
        speaker: 'Ella',
        significance:
          'Ella’s self-assessment captures the book’s spirit: a story about compelled obedience narrated by the least obedient soul in Frell.',
      },
      {
        quote: 'No! I won’t marry you. I won’t do it. No one can force me!',
        speaker: 'Ella',
        significance:
          'The curse-shattering refusal — ordered to accept the thing she wants most, Ella saves the prince by discovering the power to say no.',
      },
    ],
    highlights: [
      {
        title: 'Cinderella, repaired',
        detail:
          'The retelling finally explains why Cinderella obeys — and lets her break the spell herself, no godmother required.',
      },
      {
        title: 'The refusal climax',
        detail:
          'Ella breaks a lifelong curse at the exact moment obedience would give her everything she wants — saying no to protect the man she loves.',
      },
      {
        title: 'Two decades to overnight success',
        detail:
          'Levine wrote through roughly twenty years of rejections before her first published novel won a Newbery Honor.',
      },
    ],
  },
  {
    slug: 'the-martian',
    title: 'The Martian',
    author: 'Andy Weir',
    year: 2014,
    era: 'Contemporary',
    region: 'American',
    genres: ['Science Fiction', 'Survival'],
    themes: ['Survival', 'Science', 'Knowledge', 'Isolation'],
    accent: '#c2410c',
    emoji: '🚀',
    hook: 'Stranded alone on Mars and presumed dead, an astronaut decides to science his way home — one solved problem at a time.',
    awards: ['#1 NYT Bestseller'],
    summary:
      'Six days into NASA’s third crewed Mars mission, a freak storm forces an emergency evacuation, and astronaut Mark Watney — impaled by debris, his biosensors dead — is left behind as a casualty. He wakes to find himself the sole inhabitant of a planet, with a habitat built for thirty-one days, food for a fraction of the four years until the next mission, and no way to tell Earth he is alive. What follows is a survival epic told mostly in Watney’s mission logs, as the crew’s botanist-engineer attacks each lethal problem in sequence: he farms potatoes in Martian soil fertilized with his own waste, manufactures water from rocket fuel, and resurrects the decades-dead Pathfinder probe to re-establish contact with a stunned NASA.\n\nEvery solution breeds a new catastrophe — a blown airlock kills his crop, a resupply rocket explodes on launch — until a disposable orbital maneuver dreamed up by an unnoticed NASA astrodynamicist offers one audacious option: his own crew, kept ignorant of his survival and already homeward bound, can slingshot around Earth and come back for him. The novel climaxes with a cross-planet rover trek and a launch in a stripped, canvas-covered ascent vehicle, and it closes on the thesis Watney has been proving all along, that human beings, at their best, reflexively spend enormous effort to bring one stranger home.',
    literaryAnalysis: [
      {
        heading: 'Competence as Drama',
        body:
          'Weir strips the survival story of villains and mysticism, leaving a single engine: a problem, a mind, and the laws of physics. The suspense is procedural — will the math work — and the novel proved that showing someone think clearly under pressure can be as gripping as any chase, founding a whole modern genre of “competence porn” in the process.',
      },
      {
        heading: 'Humor as Life Support',
        body:
          'Watney’s log entries run on jokes, profane cheerfulness, and mock outrage at his crewmates’ abandoned disco music, and the comedy is structural rather than decorative. It is how a man alone on a planet keeps despair outside the airlock, and it lets Weir write total isolation without writing misery, which is why readers finish a book about starving on Mars feeling buoyant.',
      },
      {
        heading: 'Two Narratives, One Species',
        body:
          'The novel alternates Watney’s first-person logs with third-person chapters at NASA and aboard the Hermes, widening a one-man survival tale into a portrait of institutions improvising under impossible constraints. The structure carries the book’s argument about cooperation, since every fix on Mars is matched by bureaucrats, engineers, and rival nations on Earth deciding a single life is worth their budgets and their rockets.',
      },
    ],
    currentEvents: [
      {
        heading: 'The Commercial Space Race Caught Up',
        body:
          'Written when Mars travel was a paper exercise, the novel now reads alongside actual cargo landers, crewed lunar programs, and billion-dollar private Mars roadmaps heading into the late 2020s. Its insistence on boring, unglamorous engineering — margins, redundancy, potatoes — has made it a cultural touchstone for the people building the real thing, and NASA itself has used the book and film for outreach.',
      },
      {
        heading: 'Problem-Solving as a Creed',
        body:
          'Watney’s method — break the catastrophe into the next solvable problem, solve it, repeat — has been adopted far beyond aerospace, cited in classrooms, engineering culture, and resilience training as a model for functioning amid overwhelm. In an anxious decade, the book’s stubborn rationalism doubles as self-help: panic is optional, and arithmetic is a form of hope.',
      },
    ],
    quotes: [
      {
        quote: 'Everything went great right up to the explosion.',
        speaker: 'Mark Watney',
        significance:
          'A classic Watney log line, compressing the book’s whole voice — catastrophe reported with the deadpan timing of a stand-up comedian.',
      },
      {
        quote: 'Mars will come to fear my botany powers.',
        speaker: 'Mark Watney',
        significance:
          'Declared over a crop of potatoes grown in Martian soil, the boast captures the novel’s joyful core: expertise wielded as defiance.',
      },
      {
        quote: 'Every human being has a basic instinct: to help each other out.',
        speaker: 'Mark Watney',
        significance:
          'The closing meditation — after half the world spends billions to retrieve one man — states the book’s surprisingly warm thesis about our species.',
      },
    ],
    highlights: [
      {
        title: 'Self-published at 99 cents',
        detail:
          'Weir posted the novel free on his blog, then sold the Kindle version at Amazon’s minimum price — it outsold everything he ever expected.',
      },
      {
        title: 'Fact-checked by the internet',
        detail:
          'Readers with aerospace day jobs corrected his chemistry and orbital math chapter by chapter as he serialized it.',
      },
      {
        title: 'The Rich Purnell maneuver',
        detail:
          'The rescue hinges on an unnoticed astrodynamicist’s slingshot trajectory — and on a crew willing to mutiny to fly it.',
      },
    ],
  },
  {
    slug: 'little-women',
    title: 'Little Women',
    author: 'Louisa May Alcott',
    year: 1868,
    era: '19th Century',
    region: 'American',
    genres: ['Coming-of-Age', 'Family Saga'],
    themes: ['Family', 'Love', 'Dreams', 'Identity'],
    accent: '#9d174d',
    emoji: '🧵',
    hook: 'Four sisters grow up poor, ambitious, and devoted to each other — and Jo March became the patron saint of every girl who wanted more.',
    summary:
      'In Civil War–era New England, the four March sisters — responsible Meg, tomboyish writer Jo, gentle Beth, and artistic, status-hungry Amy — grow up genteel and poor with their beloved Marmee while their father serves as a Union chaplain. The first half of the novel follows a year of their small wars and economies: private theatricals, burned manuscripts, quarrels and reconciliations, the friendship of wealthy, lonely Laurie next door, and Beth’s scarlet fever, contracted while nursing a destitute family, which leaves her health permanently broken.\n\nThe second half sends the sisters into adulthood, where the book famously refuses its expected shape: Meg chooses a poor man’s household over society, Amy grows from brat into a self-possessed woman who marries Laurie, Beth dies with a quietness that has devastated readers for a century and a half, and Jo — having turned down Laurie’s proposal in one of literature’s most argued-over refusals — sells her stories, keeps her independence, and builds an unconventional life with the middle-aged Professor Bhaer. Drawn closely from Alcott’s own sisters, the novel invented the American girlhood story, and Jo March, ink-stained and furious with ambition, remains its immortal center.',
    literaryAnalysis: [
      {
        heading: 'Ambition in a Woman’s Hand',
        body:
          'Jo March wants fame, money, and greatness in an era that offered women none of the three, and the novel takes her wanting seriously, neither punishing nor prettifying it. Her struggle to write honestly, to sell her work, and to reconcile ambition with love made her the template for generations of artist heroines, and the book’s tension between Jo’s dreams and her duties remains its living nerve.',
      },
      {
        heading: 'The Moral Education Plot',
        body:
          'Alcott structures the first half on Pilgrim’s Progress, with each sister carrying her “burden” — vanity, temper, shyness, selfishness — toward a celestial city of character. What saves the machinery from preachiness is honesty: Marmee confesses to a lifelong temper, Jo’s anger nearly drowns Amy, and goodness in this book is not a disposition but a daily, failing, renewed effort.',
      },
      {
        heading: 'Domestic Life as Epic',
        body:
          'The novel’s radical move was treating a household of women as sufficient subject for literature, giving jam-making, amateur theatricals, and sickroom vigils the narrative weight other novels reserved for battlefields. Its episodic warmth conceals real structural daring, a war novel in which the war stays offstage and the home front is the whole of the world.',
      },
    ],
    currentEvents: [
      {
        heading: 'The Work-and-Love Question, Still Open',
        body:
          'Every era refights Little Women because every era is still negotiating Jo’s problem: how a woman’s ambition, art, and economic independence fit alongside love and family. The 2026 versions of the debate — career versus caregiving, the unpaid labor of home, the “having it all” discourse — map directly onto Meg’s, Jo’s, and Amy’s diverging choices, which is why each new adaptation becomes a referendum.',
      },
      {
        heading: 'Amy’s Rehabilitation',
        body:
          'Recent readings and adaptations have re-centered Amy, recasting the sister long dismissed as a brat into the novel’s cold-eyed realist, the one who understands that marriage, for a nineteenth-century woman, was an economic proposition. Her modern rehabilitation reflects a broader 2020s habit of rereading classic “unlikable” women as the clearest thinkers in their books.',
      },
    ],
    quotes: [
      {
        quote: 'Christmas won’t be Christmas without any presents.',
        speaker: 'Jo March',
        significance:
          'The novel’s famous opening grumble instantly establishes both the family’s poverty and Jo’s unvarnished, irrepressible voice.',
      },
      {
        quote:
          'I want to do something splendid before I go into my castle, something heroic or wonderful that won’t be forgotten after I’m dead.',
        speaker: 'Jo March',
        significance:
          'Jo’s castle-in-the-air speech is the book’s beating heart — female ambition stated plainly, a century and a half ahead of its welcome.',
      },
      {
        quote: 'I am not afraid of storms, for I am learning how to sail my ship.',
        significance:
          'One of the novel’s most quoted lines, it compresses Alcott’s whole philosophy of character: maturity is seamanship, learned in weather.',
      },
    ],
    highlights: [
      {
        title: 'Written in ten weeks',
        detail:
          'Alcott dashed off Part 1 at her publisher’s request for a “girls’ book” — a genre she privately doubted, having “never liked girls” except her sisters.',
      },
      {
        title: 'Jo refuses Laurie',
        detail:
          'The most argued-over refusal in American fiction: Alcott would not marry Jo to Laurie, despite an avalanche of fan demand.',
      },
      {
        title: 'The real Marches',
        detail:
          'The sisters are the Alcotts barely disguised — including Lizzie, the real Beth, whose early death the novel memorializes.',
      },
    ],
  },
];
