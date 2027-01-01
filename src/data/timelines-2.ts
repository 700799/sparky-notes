import type { TimelineBeat } from './types';

// Story timelines for the newest batches, keyed by slug. Every timeline marks
// "The dilemma" (the central impossible choice or problem) and "The climax".
// For nonfiction, the beats trace the arc of the argument or the life.

/** Story timelines for the newest batches, keyed by slug. */
export const timelinesBySlug2: Record<string, TimelineBeat[]> = {
  meditations: [
    {
      stage: 'Setup',
      beat: 'Marcus Aurelius, emperor of Rome, spends his last decade commanding legions on the Danube frontier amid plague, war, and court intrigue.',
    },
    {
      stage: 'Inciting event',
      beat: 'Rather than write for an audience, he begins a private notebook — "To Himself" — to hold his own conduct to the Stoic standard he was taught.',
    },
    {
      stage: 'Rising action',
      beat: 'Across twelve books he returns to the same drills: expect difficult people at dawn, do the task in front of you, and remember how small fame looks from the stars.',
    },
    {
      stage: 'The dilemma',
      beat: 'His central problem is living as absolute ruler and disciplined philosopher at once — wielding total power over an empire while claiming power over nothing but his own mind.',
    },
    {
      stage: 'The climax',
      beat: 'The notes crest in his hardest acceptance: death is nature’s ordinary work, loss is only change, and the obstacle in the path can itself become the way forward.',
    },
    {
      stage: 'Resolution',
      beat: 'Marcus dies on campaign in 180 CE without finishing anything, because the notebook was never meant to end — only to keep him honest until the last entry.',
    },
    {
      stage: 'Aftermath',
      beat: 'The private journal he never titled survives by luck and becomes the most read work of Stoic philosophy in history.',
    },
  ],

  'the-apology': [
    {
      stage: 'Setup',
      beat: 'Athens, 399 BCE: seventy-year-old Socrates stands trial before roughly five hundred jurors, charged with impiety and corrupting the young.',
    },
    {
      stage: 'Inciting event',
      beat: 'He traces the hatred against him to the Delphic oracle’s claim that no one is wiser, which launched his lifelong habit of publicly examining men who thought they knew.',
    },
    {
      stage: 'Rising action',
      beat: 'Socrates cross-examines his accuser Meletus into contradiction and defends his role as a gadfly stinging the great, lazy horse of Athens awake.',
    },
    {
      stage: 'The dilemma',
      beat: 'He could save his life by begging, promising silence, or accepting exile, but to abandon philosophy would betray the god and make life worthless — the unexamined life is not worth living.',
    },
    {
      stage: 'The climax',
      beat: 'Found guilty, and invited to propose his own penalty, he suggests free meals in the Prytaneum like an Olympic victor; the insulted jury votes for death.',
    },
    {
      stage: 'Resolution',
      beat: 'Socrates accepts the sentence calmly, reasoning that death is either a dreamless sleep or a chance to question the heroes of old, and parts with the line that only the god knows who fares better.',
    },
  ],

  'nicomachean-ethics': [
    {
      stage: 'Setup',
      beat: 'Aristotle opens with the observation that every human action aims at some good, and asks what the highest good — the target of a whole life — could be.',
    },
    {
      stage: 'Inciting event',
      beat: 'He names it eudaimonia, flourishing: not pleasure or honor but the activity of the soul in accordance with virtue, sustained over a complete life.',
    },
    {
      stage: 'Rising action',
      beat: 'The middle books build the machinery — virtue as habit, the golden mean between excess and deficiency, responsibility for voluntary acts, and the great treatment of friendship.',
    },
    {
      stage: 'The dilemma',
      beat: 'The work’s deepest tension is between two candidate best lives: the active life of moral and political virtue among others, and the solitary life of pure contemplation.',
    },
    {
      stage: 'The climax',
      beat: 'Book X renders the verdict: contemplation is the highest and most divine activity, the most continuous and self-sufficient happiness available to human beings.',
    },
    {
      stage: 'Resolution',
      beat: 'Because character is formed by habit and habit by law, the Ethics hands off to the Politics — good lives require good cities to train them.',
    },
  ],

  'tao-te-ching': [
    {
      stage: 'Setup',
      beat: 'Legend places Laozi as an archivist of the declining Zhou court, watching ambition and ceremony strangle the natural order.',
    },
    {
      stage: 'Inciting event',
      beat: 'Despairing, he rides west to leave civilization, and the gatekeeper Yin Xi refuses him passage until he writes down his wisdom — eighty-one short chapters.',
    },
    {
      stage: 'Rising action',
      beat: 'The poems build a vision from humble images: water that wears down stone, the empty hub that makes the wheel useful, the uncarved block.',
    },
    {
      stage: 'The dilemma',
      beat: 'The central paradox confronts every leader and striver: forcing outcomes destroys them, yet doing nothing seems like surrender — how can one act without forcing?',
    },
    {
      stage: 'The climax',
      beat: 'The answer is wu wei, effortless action: the sage leads by yielding, wins by not contending, and the soft overcomes the hard as water overcomes rock.',
    },
    {
      stage: 'Resolution',
      beat: 'The text closes on the practical scale of its wisdom — a journey of a thousand miles begins beneath one’s feet — and Laozi, the story says, passes through the gate and vanishes.',
    },
  ],

  'politics-and-the-english-language': [
    {
      stage: 'Setup',
      beat: 'Writing in 1946, Orwell argues that modern English prose — especially political prose — is in collapse, and exhibits five genuinely bad passages as evidence.',
    },
    {
      stage: 'Inciting event',
      beat: 'He names the diseases: dying metaphors, verbal false limbs, pretentious diction, and meaningless words that let writers assemble sentences like prefabricated henhouses.',
    },
    {
      stage: 'Rising action',
      beat: 'His demonstration lands hardest — the concrete poetry of Ecclesiastes rewritten as modern bureaucratic sludge, losing all meaning while sounding more official.',
    },
    {
      stage: 'The dilemma',
      beat: 'The essay’s core problem is a vicious circle: sloppy language makes foolish thought easier, and foolish thought further corrupts language — can a writer break a spiral the whole culture feeds?',
    },
    {
      stage: 'The climax',
      beat: 'Orwell’s darkest turn: political language is designed to defend the indefensible, so pacification means burned villages, and euphemism is how atrocity gets a clean conscience.',
    },
    {
      stage: 'Resolution',
      beat: 'He ends with six famous rules for honest writing, and a characteristic escape hatch — break any of them sooner than say anything outright barbarous.',
    },
  ],

  'mans-search-for-meaning': [
    {
      stage: 'Setup',
      beat: 'Viktor Frankl, a Viennese psychiatrist already developing a theory that meaning is life’s primary drive, is deported with his family in 1942.',
    },
    {
      stage: 'Inciting event',
      beat: 'At Auschwitz the manuscript of his life’s work is taken with his clothes, and he resolves to reconstruct it — and to observe the camps as a psychologist from the inside.',
    },
    {
      stage: 'Rising action',
      beat: 'He charts the prisoner’s psychological phases — shock, apathy, and the inner battle — and finds that memory and love endure: contemplating his wife’s face in the dark sustains him on frozen marches.',
    },
    {
      stage: 'The dilemma',
      beat: 'The book’s central question is whether anything remains when everything is taken: can a person whose circumstances are total suffering still be free in any sense that matters?',
    },
    {
      stage: 'The climax',
      beat: 'Frankl’s answer is the famous last freedom — to choose one’s attitude in any given set of circumstances — crystallized when he pictures himself lecturing, someday, on the psychology of the camps.',
    },
    {
      stage: 'Resolution',
      beat: 'Liberated, numbed, and bereaved, he dictates the book in nine days; its second half presents logotherapy, the school of healing built on the will to meaning.',
    },
  ],

  'the-hunger-games': [
    {
      stage: 'Setup',
      beat: 'In the ruins of North America, the Capitol punishes its twelve districts with an annual televised fight to the death between child "tributes."',
    },
    {
      stage: 'Inciting event',
      beat: 'At the reaping, twelve-year-old Prim’s name is drawn, and Katniss screams that she volunteers — District 12 answers not with applause but a silent three-finger salute.',
    },
    {
      stage: 'Rising action',
      beat: 'Katniss survives the Capitol’s makeover machine and the arena’s opening bloodbath, allies with little Rue, and weaponizes the cameras with Peeta’s star-crossed-lovers story.',
    },
    {
      stage: 'The dilemma',
      beat: 'The Games are built to make her choose between survival and humanity — win by becoming the Capitol’s killer, or keep her soul and die, a choice sharpened when the rule change pits her against Peeta.',
    },
    {
      stage: 'The climax',
      beat: 'Katniss produces the poison berries and offers a double suicide on live television, calling the Gamemakers’ bluff and forcing two victors for the first time.',
    },
    {
      stage: 'Resolution',
      beat: 'She wins the Games but not safety: President Snow reads the berries as defiance, and the victory tour ahead carries the first spark of rebellion.',
    },
  ],

  'the-wave': [
    {
      stage: 'Setup',
      beat: 'A high-school history class watches footage of the Holocaust and asks the question their teacher cannot answer: how could ordinary Germans have gone along with it?',
    },
    {
      stage: 'Inciting event',
      beat: 'Teacher Ben Ross answers with an experiment, founding a classroom movement — The Wave — with a salute, membership cards, and the slogan "Strength Through Discipline."',
    },
    {
      stage: 'Rising action',
      beat: 'The movement spreads through the school in days, minting belonging for outsiders and informers for rule-breakers, while student editor Laurie Saunders begins collecting troubling reports.',
    },
    {
      stage: 'The dilemma',
      beat: 'Laurie must choose between belonging — her boyfriend, her friends, the safety of the group — and publishing the truth; Ross must choose between the intoxicating control he enjoys and ending what he started.',
    },
    {
      stage: 'The climax',
      beat: 'Ross summons The Wave to a rally to meet their national leader, then projects Hitler onto the screen: this is where the movement leads, and they would have made good Nazis.',
    },
    {
      stage: 'Resolution',
      beat: 'The movement collapses in shame and relief, and the students learn the lesson no textbook had managed — fascism is not a German mystery but a human recipe.',
    },
  ],

  scythe: [
    {
      stage: 'Setup',
      beat: 'Humanity has conquered death, and a benevolent AI called the Thunderhead runs a perfected world — except for the Scythedom, the order of reapers who must cull the population.',
    },
    {
      stage: 'Inciting event',
      beat: 'Honorable Scythe Faraday takes two reluctant teenagers, Citra and Rowan, as apprentices, precisely because neither of them wants the power to kill.',
    },
    {
      stage: 'Rising action',
      beat: 'The corrupt faction led by Scythe Goddard, who gleans in gleeful massacres, gains ground; Faraday apparently dies, and the apprentices are split between opposing masters.',
    },
    {
      stage: 'The dilemma',
      beat: 'Conclave decrees that the winning apprentice must glean the loser, forcing Citra and Rowan to compete for a ring whose prize is killing the person each has come to love.',
    },
    {
      stage: 'The climax',
      beat: 'At the final conclave Citra wins the ring, and ordered to glean Rowan, she defies the Scythedom by pressing his hand to her ring — granting him a year of immunity no scythe can revoke.',
    },
    {
      stage: 'Resolution',
      beat: 'Citra becomes Scythe Anastasia, gleaning with compassion from within the system, while Rowan escapes to burn the corrupt from outside as the rogue Scythe Lucifer.',
    },
  ],

  'the-breadwinner': [
    {
      stage: 'Setup',
      beat: 'In Taliban-ruled Kabul, eleven-year-old Parvana lives in one bombed room with her family, where women cannot work, shop, or leave home uncovered and unescorted.',
    },
    {
      stage: 'Inciting event',
      beat: 'Soldiers beat and arrest her educated father, leaving a household of women and children with no legal way to buy food.',
    },
    {
      stage: 'The dilemma',
      beat: 'The family faces an impossible arithmetic: Parvana can disguise herself as a boy — punishable if discovered — or everyone slowly starves.',
    },
    {
      stage: 'Rising action',
      beat: 'Her hair cut, renamed Kaseem, Parvana earns bread reading letters in the market, digs bones from a graveyard with her disguised friend Shauzia, and witnesses the regime’s daily cruelties.',
    },
    {
      stage: 'The climax',
      beat: 'Her father is suddenly released, broken but alive, just as war in the north scatters the family she has been feeding — her mother and siblings gone to a wedding that becomes a war zone.',
    },
    {
      stage: 'Resolution',
      beat: 'Father and daughter set out together to find the others, and Parvana plants flowers before leaving — an open-ended ending that trusts her endurance rather than promising safety.',
    },
  ],

  'kikis-delivery-service': [
    {
      stage: 'Setup',
      beat: 'By witch tradition, a girl who turns thirteen must leave home for a year and make her own way in a town that has no witch, taking only her broom and her black cat.',
    },
    {
      stage: 'Inciting event',
      beat: 'Kiki chooses the seaside town of Koriko, where the welcome is cold and her only talent — flying — must somehow become a living.',
    },
    {
      stage: 'Rising action',
      beat: 'From a room above a bakery she opens a delivery service, and each job becomes an adventure, including the lost stuffed toy her cat Jiji must impersonate until she can swap him back.',
    },
    {
      stage: 'The dilemma',
      beat: 'Her quiet, constant choice is whether to hide what she is or live openly as a witch in a modern town that has forgotten magic — earning trust one errand at a time without losing herself.',
    },
    {
      stage: 'The climax',
      beat: 'By the New Year, the deliveries have woven her into Koriko’s life, and the town that once eyed her broom now counts its young witch as its own.',
    },
    {
      stage: 'Resolution',
      beat: 'Her year complete, Kiki flies home to visit her parents — and chooses to return to Koriko, no longer a visitor but a townsperson who happens to fly.',
    },
  ],

  'ella-enchanted': [
    {
      stage: 'Setup',
      beat: 'At Ella’s birth, the fairy Lucinda bestows a "gift" of obedience: Ella must obey any direct order, from "hop on one foot" to commands that could ruin her life.',
    },
    {
      stage: 'Inciting event',
      beat: 'Her beloved mother dies, and her indifferent father delivers her to finishing school and, eventually, to the scheming Dame Olga and stepsisters who discover how useful an obedient girl can be.',
    },
    {
      stage: 'Rising action',
      beat: 'Ella runs away to find Lucinda and undo the curse, charming ogres with their own language, befriending Prince Char, and growing from cursed girl into the wittiest rebel in the kingdom.',
    },
    {
      stage: 'The dilemma',
      beat: 'Char proposes, and Ella faces the curse’s cruelest trap: marrying the man she loves would hand every enemy a weapon — order the queen, and the kingdom obeys — so love itself becomes the danger.',
    },
    {
      stage: 'The climax',
      beat: 'Commanded and begged to say yes, Ella breaks two decades of compulsion with a single refusal — "I won’t!" — shattering the curse by an act of pure will.',
    },
    {
      stage: 'Resolution',
      beat: 'Free at last, she accepts Char on her own terms, declining a title and choosing the marriage as the first great decision that is entirely hers.',
    },
  ],

  'the-martian': [
    {
      stage: 'Setup',
      beat: 'Six days into the Ares 3 mission, a monster dust storm forces an evacuation, and astronaut Mark Watney — struck by debris and presumed dead — is left behind on Mars.',
    },
    {
      stage: 'Inciting event',
      beat: 'Watney wakes impaled and alone, patches himself up, and does the arithmetic: the food runs out years before any rescue could arrive.',
    },
    {
      stage: 'Rising action',
      beat: 'He farms potatoes in Martian soil fertilized with his own waste, resurrects the Pathfinder probe to contact Earth, and survives the Hab breach that destroys his crop.',
    },
    {
      stage: 'The dilemma',
      beat: 'After the resupply rocket explodes, NASA must choose between another rushed launch and the Rich Purnell maneuver — an unauthorized plan to sling the Ares 3 crew back around Earth, risking six lives for one.',
    },
    {
      stage: 'The climax',
      beat: 'Watney rides a stripped-down ascent vehicle into orbit, and as the intercept falls short, punctures his own glove to steer "like Iron Man" until Commander Lewis hauls him in.',
    },
    {
      stage: 'Resolution',
      beat: 'Safe aboard the Hermes, Watney closes his log on why it all worked: when one person is in trouble, enormous numbers of strangers decide to help.',
    },
  ],

  'little-women': [
    {
      stage: 'Setup',
      beat: 'With their father serving as a Union chaplain, the four March sisters — Meg, Jo, Beth, and Amy — and their mother make a rich life out of genteel poverty in Civil War New England.',
    },
    {
      stage: 'Inciting event',
      beat: 'The girls give their Christmas breakfast to a starving family and befriend lonely Laurie next door, setting the book’s engine running: character is built choice by choice.',
    },
    {
      stage: 'Rising action',
      beat: 'Jo sells stories and then her hair to fund her mother’s journey to their wounded father; Amy burns Jo’s manuscript and nearly drowns; Beth survives scarlet fever with her health broken.',
    },
    {
      stage: 'The dilemma',
      beat: 'Laurie proposes, and Jo must choose between the marriage every reader wants for her — wealth, friendship, belonging — and the independent writing life she cannot explain wanting more.',
    },
    {
      stage: 'The climax',
      beat: 'Jo refuses him, and the cost of growing up arrives in full when gentle Beth dies, grief that turns Jo’s writing from sensation stories toward the truth of her own family.',
    },
    {
      stage: 'Resolution',
      beat: 'Amy marries Laurie abroad, and Jo — on her own terms and to her readers’ eternal argument — marries Professor Bhaer and turns Aunt March’s estate into a school full of boys.',
    },
  ],

  open: [
    {
      stage: 'Setup',
      beat: 'In a Las Vegas backyard, Andre’s father wires a ball machine — "the dragon" — to fire 2,500 balls a day at his seven-year-old son, who is told he will be number one in the world.',
    },
    {
      stage: 'Inciting event',
      beat: 'Shipped at thirteen to the Bollettieri academy, which he describes as a prison, Andre turns pro at sixteen with a game built on rage and a persona built by marketers.',
    },
    {
      stage: 'Rising action',
      beat: 'Slams arrive along with disasters — the wig he feared losing during the 1990 French Open final, the "image is everything" years, a collapsing marriage, and a failed drug test he lies about.',
    },
    {
      stage: 'The dilemma',
      beat: 'Ranked 141st and emptied out, Agassi faces the question under the whole book: he hates tennis and always has, but it is his identity, his livelihood, and his father’s dream — quit, or choose it freely for the first time.',
    },
    {
      stage: 'The climax',
      beat: 'Rebuilt through satellite tournaments and charity work that gives the game a purpose, he completes the career Grand Slam at the 1999 French Open, winning on his own terms.',
    },
    {
      stage: 'Resolution',
      beat: 'He marries Steffi Graf, pours himself into his Las Vegas school, and retires in 2006 to a standing ovation, telling the crowd they saved his life.',
    },
  ],

  'born-a-crime': [
    {
      stage: 'Setup',
      beat: 'Under apartheid, the union of Trevor’s white Swiss father and Black Xhosa mother is literally criminal, so his existence is evidence — a child kept indoors and hidden from the state.',
    },
    {
      stage: 'Inciting event',
      beat: 'His mother Patricia, the book’s true hero, throws them both from a moving minibus to escape a threatening driver, then tells her stunned son to thank God they got out.',
    },
    {
      stage: 'Rising action',
      beat: 'Trevor survives by becoming a chameleon — fluent in six languages, at home in no group — hustling bootleg CDs in Soweto and learning his mother’s fearless, Bible-armed love.',
    },
    {
      stage: 'The dilemma',
      beat: 'As his stepfather Abel’s drinking and violence escalate and the police shrug, mother and son face the trap the book refuses to soften: endure the danger at home, or leave with nowhere the law will protect them.',
    },
    {
      stage: 'The climax',
      beat: 'Abel shoots Patricia in the head; she survives by what doctors call luck and she calls God, and jokes from her hospital bed that Trevor is now officially the best-looking one in the family.',
    },
    {
      stage: 'Resolution',
      beat: 'The memoir closes as a love letter: the comedy, the languages, the escape into a global career — all of it traced back to the woman who launched her son like an arrow out of the circle of fire.',
    },
  ],

  'what-i-talk-about-when-i-talk-about-running': [
    {
      stage: 'Setup',
      beat: 'At twenty-nine, Murakami owns a Tokyo jazz bar and has never written a word — until, watching a baseball game in April 1978, the crack of a double convinces him, inexplicably, that he can write a novel.',
    },
    {
      stage: 'Inciting event',
      beat: 'He sells the bar to write full time, and in 1982 starts running every day, reasoning that a novelist’s real capital is physical endurance.',
    },
    {
      stage: 'Rising action',
      beat: 'The memoir braids training logs with a writing life: the original marathon route run alone from Athens in brutal heat, New York preparation, and his creed that pain is inevitable but suffering is optional.',
    },
    {
      stage: 'The dilemma',
      beat: 'Entering his late fifties, his times decline no matter how he trains, and he confronts the long-distance runner’s real question: how to keep faith with a practice the body will lose — to age without quitting.',
    },
    {
      stage: 'The climax',
      beat: 'The 62-mile ultramarathon at Lake Saroma takes him through the wall into a trance on the far side of exhaustion, an experience that changes his relationship to running — and leaves the "runner’s blues" in its wake.',
    },
    {
      stage: 'Resolution',
      beat: 'He emerges a triathlete and a lifer, settling for the only victory that matters — never walking — and drafts his epitaph: at least he never walked.',
    },
  ],

  'steve-jobs': [
    {
      stage: 'Setup',
      beat: 'Given up for adoption and raised in Silicon Valley, Jobs grows up at the junction Isaacson makes the book’s thesis: the humanities and the sciences, counterculture and circuit boards.',
    },
    {
      stage: 'Inciting event',
      beat: 'With Steve Wozniak he founds Apple in his parents’ garage, and the Macintosh project reveals both the visionary and the tyrant — the "reality distortion field" at full power.',
    },
    {
      stage: 'Rising action',
      beat: 'Exiled from his own company in 1985, he stumbles with NeXT, strikes gold with Pixar, and returns in 1997 to an Apple ninety days from bankruptcy.',
    },
    {
      stage: 'The dilemma',
      beat: 'The biography’s enduring question is whether the cruelty and the genius were separable: could the man who reduced employees to tears, denied his daughter, and demanded the impossible have built the same company kindly?',
    },
    {
      stage: 'The climax',
      beat: 'The decade of iPod, iPhone, and iPad remakes four industries while cancer advances — and Jobs, who delayed surgery nine months for alternative diets, races his own body to finish the work.',
    },
    {
      stage: 'Resolution',
      beat: 'He dies in 2011, having authorized the unvarnished book so his children would know him, leaving Isaacson’s final scene: Jobs wondering whether death is an off switch — and hoping it isn’t.',
    },
  ],

  outliers: [
    {
      stage: 'Setup',
      beat: 'Gladwell opens with a question our success myths cannot answer: why do the best Canadian hockey players share a birthday season?',
    },
    {
      stage: 'Inciting event',
      beat: 'The answer — age cutoffs compound tiny early advantages — cracks open the book’s thesis that achievement is manufactured by circumstance as much as talent.',
    },
    {
      stage: 'Rising action',
      beat: 'Case by case he builds it: the Beatles forged by Hamburg’s all-night sets, Bill Gates with unlimited teenage computer time, and genius Chris Langan undone by a childhood without advocates.',
    },
    {
      stage: 'The dilemma',
      beat: 'The argument corners the reader on meritocracy itself: if timing, culture, and accumulated advantage decide who rises, what do we owe the equally talented people history never called on?',
    },
    {
      stage: 'The climax',
      beat: 'The Korean Air chapter delivers the proof of concept — a deadly cockpit culture was fixed by retraining communication, showing that the hidden inputs of success can be engineered.',
    },
    {
      stage: 'Resolution',
      beat: 'Gladwell ends with his own grandmother’s improbable Jamaican story, arguing that societies can mass-produce opportunity the way they once rationed it.',
    },
  ],

  'the-tipping-point': [
    {
      stage: 'Setup',
      beat: 'Gladwell proposes that ideas, products, and behaviors spread exactly like epidemics — slowly, then all at once, when they cross a threshold.',
    },
    {
      stage: 'Inciting event',
      beat: 'Hush Puppies, a dead brand revived by a handful of downtown Manhattan kids, becomes the founding case of a social contagion no one planned.',
    },
    {
      stage: 'Rising action',
      beat: 'He builds the three rules: the Law of the Few (connectors, mavens, salesmen), the Stickiness Factor (Sesame Street’s engineered memorability), and the Power of Context.',
    },
    {
      stage: 'The dilemma',
      beat: 'The context chapters pose the uncomfortable question under the whole book: if tiny environmental cues can tip thousands of people into crime or virtue, who should hold the levers — and what happens when the story behind a lever is wrong?',
    },
    {
      stage: 'The climax',
      beat: 'The New York crime chapter makes the maximal claim — graffiti cleanup and broken-windows policing tipping a metropolis — the book’s most famous and, later, most disputed argument.',
    },
    {
      stage: 'Resolution',
      beat: 'The epidemic lens becomes a planning tool for marketers, educators, and officials, and decades later Gladwell himself returns to revise the parts the evidence outgrew.',
    },
  ],

  'made-to-stick': [
    {
      stage: 'Setup',
      beat: 'The Heath brothers open with the kidney-heist urban legend — false, yet unforgettable — against a true, worthy mission statement no one can recall.',
    },
    {
      stage: 'Inciting event',
      beat: 'The contrast frames their project: stickiness is not an accident of content but a set of design properties any honest idea can borrow.',
    },
    {
      stage: 'Rising action',
      beat: 'They assemble the SUCCESs checklist — Simple, Unexpected, Concrete, Credible, Emotional, Stories — through cases from Southwest Airlines’ "THE low-fare airline" to Nordstrom legends.',
    },
    {
      stage: 'The dilemma',
      beat: 'The villain of the book is the Curse of Knowledge: once you know something you cannot imagine not knowing it, as the tappers-and-listeners study proves, so experts are structurally doomed to communicate badly.',
    },
    {
      stage: 'The climax',
      beat: 'The framework closes the loop — beating the curse is a craft, not a gift, and anyone can make an idea stick by rebuilding it to be concrete, surprising, and story-shaped.',
    },
    {
      stage: 'Resolution',
      beat: 'The book ends as a toolkit, with checklists and symptom tables that turned it into a standing reference for teachers, founders, and anyone whose good ideas keep dying in meetings.',
    },
  ],

  range: [
    {
      stage: 'Setup',
      beat: 'Epstein opens with the two paths to greatness: Tiger Woods, specialized from toddlerhood, and Roger Federer, who sampled a dozen sports before committing late.',
    },
    {
      stage: 'Inciting event',
      beat: 'The surprise is the data: across elite performers, the Federer path — a broad sampling period before specialization — is the rule, not the exception.',
    },
    {
      stage: 'Rising action',
      beat: 'He distinguishes kind learning environments (golf, chess), where repetition rules, from the wicked ones of real life, and follows late bloomers from Van Gogh to career-switching scientists.',
    },
    {
      stage: 'The dilemma',
      beat: 'The book’s central tension is a genuine trade-off: a head start compounds, but match quality — fit between who you are and what you do — is found only by sampling, so efficiency now wars with fit later.',
    },
    {
      stage: 'The climax',
      beat: 'In wicked domains the verdict lands: breadth wins, as outsiders solve InnoCentive problems that stump specialists and Kepler cracks planetary motion by analogy from distant fields.',
    },
    {
      stage: 'Resolution',
      beat: 'Epstein closes with permission to wander — compare yourself to yesterday, not to younger specialists — and the case that range is a strategy, not a failure to commit.',
    },
  ],

  'the-art-of-thinking-clearly': [
    {
      stage: 'Setup',
      beat: 'After his own costly errors as a novelist-entrepreneur, Dobelli begins cataloging the systematic mistakes of human judgment, one short chapter apiece.',
    },
    {
      stage: 'Inciting event',
      beat: 'Survivorship bias opens the collection: we study the winners and never visit the graveyard of identical failures, so our models of success are built on invisible missing data.',
    },
    {
      stage: 'Rising action',
      beat: 'Ninety-nine errors accumulate — sunk costs, social proof, confirmation bias, authority bias — each dressed in a story sharp enough to recognize in yourself by the last paragraph.',
    },
    {
      stage: 'The dilemma',
      beat: 'The project faces its own paradox: the instrument we must use to correct thinking is the same biased brain producing the errors, so can self-debiasing ever really work?',
    },
    {
      stage: 'The climax',
      beat: 'Dobelli’s answer is the via negativa: stop seeking brilliance and systematically avoid the big, predictable mistakes, because in an unclear world, removing error is the reliable path to better outcomes.',
    },
    {
      stage: 'Resolution',
      beat: 'The book settles into a practice — checklists, a defined circle of competence, and the humility to let the list, not the mood, make the call.',
    },
  ],

  grit: [
    {
      stage: 'Setup',
      beat: 'At West Point, the cadets who survive the brutal first summer are not the ones with the highest entrance scores, and Duckworth wants to know what the predictor actually is.',
    },
    {
      stage: 'Inciting event',
      beat: 'Her simple questionnaire — the Grit Scale, measuring passion and perseverance for long-term goals — outpredicts talent metrics at Beast Barracks, spelling bees, and sales floors.',
    },
    {
      stage: 'Rising action',
      beat: 'She builds the theory: effort counts twice (talent × effort = skill; skill × effort = achievement), and interviews "grit paragons" from coaches to CEOs about sustained passion.',
    },
    {
      stage: 'The dilemma',
      beat: 'The argument confronts the talent myth and its trap: if we worship natural gifts, we excuse ourselves from effort — but if grit decides, is character now one more thing struggling kids can be blamed for lacking?',
    },
    {
      stage: 'The climax',
      beat: 'The turn is that grit is growable — from the inside through interest, practice, purpose, and hope, and from the outside through families and cultures that normalize hard things.',
    },
    {
      stage: 'Resolution',
      beat: 'Duckworth ends with her father — who called her no genius before she won the MacArthur "genius" award — and with caveats about measurement that the book’s critics would soon amplify.',
    },
  ],

  'the-inner-game-of-tennis': [
    {
      stage: 'Setup',
      beat: 'Tennis pro Tim Gallwey notices that his corrections make students worse, and that every player on his courts is muttering at someone — themselves.',
    },
    {
      stage: 'Inciting event',
      beat: 'He names the two selves: Self 1, the nagging commentator issuing orders, and Self 2, the gifted body-mind that learns like a child when left alone.',
    },
    {
      stage: 'Rising action',
      beat: 'His experiments build the method — nonjudgmental awareness, watching the ball’s seams, saying "bounce" and "hit" — and beginners learn in minutes what lessons couldn’t teach.',
    },
    {
      stage: 'The dilemma',
      beat: 'The book’s core problem is the paradox of trying: conscious effort to control the swing is precisely what destroys it, yet simply "not trying" feels like abandoning the very will to improve.',
    },
    {
      stage: 'The climax',
      beat: 'The resolution is trust — quiet Self 1, let Self 2 play, and performance equals potential minus interference, the equation that escaped tennis and founded modern coaching.',
    },
    {
      stage: 'Resolution',
      beat: 'Gallwey widens the frame: the opponent is a partner who reveals your limits, and the inner game — focus without judgment — turns out to be a way of doing anything.',
    },
  ],

  'talk-like-ted': [
    {
      stage: 'Setup',
      beat: 'Gallo analyzes more than five hundred TED talks, plus interviews with their speakers and neuroscientists, to reverse-engineer why a few short presentations reach millions.',
    },
    {
      stage: 'Inciting event',
      beat: 'Jill Bolte Taylor’s stroke talk — a brain scientist narrating her own hemorrhage, human brain in hand — becomes the template case of passion, story, and spectacle fused.',
    },
    {
      stage: 'Rising action',
      beat: 'Nine "secrets" accumulate in three movements — emotional (passion, stories, conversation), novel (teach something new, jaw-dropping moments, humor), memorable (18 minutes, multisensory, authenticity).',
    },
    {
      stage: 'The dilemma',
      beat: 'The book must answer its own tension: if charisma can be engineered by checklist, does following the formula produce the canned performance audiences instantly distrust?',
    },
    {
      stage: 'The climax',
      beat: 'Gallo’s resolution is that the techniques only amplify substance — passion cannot be faked, and the 18-minute constraint forces the discipline that makes real ideas portable.',
    },
    {
      stage: 'Resolution',
      beat: 'The book closes as a practice manual: rehearse like the masters, measure the talk in ideas per minute, and treat public speaking as a learnable craft rather than a gift.',
    },
  ],

  'the-art-of-war': [
    {
      stage: 'Setup',
      beat: 'In China’s Warring States era, when rival kingdoms bled each other for centuries, the text opens by declaring war a matter of life and death for the state — to be studied, never romanticized.',
    },
    {
      stage: 'Inciting event',
      beat: 'The first chapter lays down the method: victory is calculated before battle through five factors, and all warfare is based on deception.',
    },
    {
      stage: 'Rising action',
      beat: 'The middle chapters count the costs — prolonged war bankrupts nations, so speed is precious — and build the hierarchy of excellence: attack plans first, alliances second, armies last, cities never.',
    },
    {
      stage: 'The dilemma',
      beat: 'The treatise’s central problem is when to fight at all: the supreme excellence is winning without battle, so every engagement is an admission that cheaper victories have already been lost.',
    },
    {
      stage: 'The climax',
      beat: 'The philosophical peak is self-knowledge as strategy — know the enemy and know yourself, and in a hundred battles you will never be in peril; be formless, so the enemy prepares everywhere and is strong nowhere.',
    },
    {
      stage: 'Resolution',
      beat: 'The closing chapters descend to craft — terrain, fire, spies — grounding the philosophy in the intelligence work that makes foreknowledge, not courage, the decisive weapon.',
    },
  ],

  confessions: [
    {
      stage: 'Setup',
      beat: 'Augustine recalls his North African boyhood — the schoolroom beatings, his mother Monica’s prayers, and the famous pear tree he robbed with friends for no reason except the thrill of sinning.',
    },
    {
      stage: 'Inciting event',
      beat: 'At Carthage, a "cauldron of illicit loves," Cicero’s Hortensius sets him on fire for wisdom — beginning a decade-long detour through the Manichees’ fashionable answers.',
    },
    {
      stage: 'Rising action',
      beat: 'Ambition carries him to Rome and Milan, where Ambrose’s preaching dismantles his objections; his mother arranges a marriage, and the faithful concubine of fifteen years, mother of his son, is sent away.',
    },
    {
      stage: 'The dilemma',
      beat: 'Intellectually convinced but unable to act, Augustine is a will divided against itself — "Lord, make me chaste, but not yet" — certain of the truth and unable to choose it.',
    },
    {
      stage: 'The climax',
      beat: 'In a Milan garden he hears a child chanting "tolle lege" — take up and read — opens Paul at random, and the war ends in a sentence: the divided will is healed in an instant he spent thirty years approaching.',
    },
    {
      stage: 'Resolution',
      beat: 'Baptized by Ambrose, he shares a final mystical vision with Monica at Ostia days before her death, the book’s emotional summit.',
    },
    {
      stage: 'Aftermath',
      beat: 'The last books turn from story to philosophy — memory, time, and creation — because for Augustine the examined life does not end at conversion; it begins there.',
    },
  ],

  'the-interior-castle': [
    {
      stage: 'Setup',
      beat: 'In 1577, ill, sixty-two, and ordered by her superiors to write about prayer, Teresa of Ávila begins a book she claims she has no idea how to start.',
    },
    {
      stage: 'Inciting event',
      beat: 'The image arrives whole: the soul is a castle cut from a single diamond, with seven concentric dwelling places and the King at the center — and prayer is the door.',
    },
    {
      stage: 'Rising action',
      beat: 'The outer mansions map the beginner’s life — self-knowledge, humility, and perseverance while the "reptiles" of distraction and attachment still slip in through the walls.',
    },
    {
      stage: 'The dilemma',
      beat: 'In the middle dwellings the stakes sharpen: consolations and visions may be God, imagination, or deception, and a woman teaching discernment under the Inquisition’s eye must thread truth past suspicion.',
    },
    {
      stage: 'The climax',
      beat: 'The seventh mansion reaches spiritual marriage — the silkworm’s cocoon opens and the butterfly emerges — union so complete that, in her image, two candles’ flames become one light.',
    },
    {
      stage: 'Resolution',
      beat: 'Teresa’s last word is practical: Martha and Mary must work together, for the fruit of the deepest contemplation is not ecstasy but good works done with greater love.',
    },
  ],

  'the-seven-storey-mountain': [
    {
      stage: 'Setup',
      beat: 'Born in France to artist parents and orphaned young, Merton drifts through a cosmopolitan, privileged, and increasingly empty youth in Europe and America.',
    },
    {
      stage: 'Inciting event',
      beat: 'At Columbia, amid jazz, politics, and ambition, a chance book — Étienne Gilson’s philosophy of God — cracks open a hunger his pleasures have been failing to feed.',
    },
    {
      stage: 'Rising action',
      beat: 'He is baptized a Catholic in 1938, tries and fails to join the Franciscans, teaches, writes, and serves in Harlem, circling a calling he is afraid to name.',
    },
    {
      stage: 'The dilemma',
      beat: 'The war closes in and Merton faces his fork: a life of writing, teaching, and service in the world, or total renunciation behind the walls of the strictest silence in Western monasticism.',
    },
    {
      stage: 'The climax',
      beat: 'Days after Pearl Harbor, he arrives at the Abbey of Gethsemani in Kentucky and the gate closes behind him — the ambitious young writer becomes Brother Louis, vowed to silence.',
    },
    {
      stage: 'Resolution',
      beat: 'The monastery orders the silenced writer to write, and the book ends on its famous Latin paradox: this is the end of the book, but not the end of the seeking.',
    },
  ],

  'the-brothers-karamazov': [
    {
      stage: 'Setup',
      beat: 'The buffoonish sensualist Fyodor Karamazov has three sons — hot-blooded Dmitri, icy intellectual Ivan, and gentle novice Alyosha — plus Smerdyakov, the servant rumored to be his fourth.',
    },
    {
      stage: 'Inciting event',
      beat: 'Dmitri and his father collide over an inheritance and the same woman, Grushenka, and the elder Zosima’s inexplicable bow to Dmitri forewarns of great suffering.',
    },
    {
      stage: 'Rising action',
      beat: 'Ivan recites his "Grand Inquisitor" to Alyosha — Christ arrested by the Church that corrected him — while Smerdyakov absorbs Ivan’s creed that without God, everything is permitted.',
    },
    {
      stage: 'The dilemma',
      beat: 'The novel’s double bind tightens: Dmitri, wild with jealousy and debt, has motive and opportunity on the night of the murder, while Ivan must face whether his ideas armed the actual killer’s hand.',
    },
    {
      stage: 'The climax',
      beat: 'Fyodor is murdered and Dmitri arrested; Smerdyakov confesses to Ivan that he did it, taking Ivan’s philosophy as permission, then hangs himself — and Ivan, visited by a shabby devil, collapses into brain fever.',
    },
    {
      stage: 'Resolution',
      beat: 'The jury convicts the innocent Dmitri anyway, and the novel ends with Alyosha at Ilyusha’s stone, telling the boys that one good memory of love may be enough to save a whole life.',
    },
  ],

  'the-imitation-of-christ': [
    {
      stage: 'Setup',
      beat: 'In the early 1400s, out of the Dutch "Modern Devotion" movement’s turn from academic religion to inner life, a monastery compiles four small books of counsel.',
    },
    {
      stage: 'Inciting event',
      beat: 'Book One begins with demolition: learning without love is vanity, and it is better to feel contrition than to be able to define it.',
    },
    {
      stage: 'Rising action',
      beat: 'The counsels turn inward — avoid the crowd, welcome being unknown, distrust feelings of superiority — building a spirituality of small rooms and honest self-knowledge.',
    },
    {
      stage: 'The dilemma',
      beat: 'Book Three stages the struggle as a dialogue between Christ and the disciple: comfort is withdrawn, and the soul must learn to love God for himself rather than for the consolations he gives.',
    },
    {
      stage: 'The climax',
      beat: 'The surrender completes itself in the famous counsel of the royal road of the cross — peace is found not in escaping suffering but in carrying it willingly.',
    },
    {
      stage: 'Resolution',
      beat: 'Book Four descends to the altar, grounding the whole inner journey in the humble, concrete act of communion — the imitation made flesh in ordinary practice.',
    },
  ],

  'its-kind-of-a-funny-story': [
    {
      stage: 'Setup',
      beat: 'Craig Gilner grinds his way into Manhattan’s elite Executive Pre-Professional High School — and then discovers that getting in was the easy part, as classmates outpace him and food loses its taste.',
    },
    {
      stage: 'Inciting event',
      beat: 'Under the weight of fallen grades, lost sleep, and his "Tentacles" — the obligations strangling him — Craig reaches a crisis night when the future feels unsurvivable.',
    },
    {
      stage: 'The dilemma',
      beat: 'His choice is the book’s reason for existing: keep performing the successful student everyone expects while sinking, or say the unsayable out loud and ask for help.',
    },
    {
      stage: 'Rising action',
      beat: 'Craig calls a hotline and checks himself into the hospital, where five days on the adult psychiatric ward — among patients like Bobby and fellow teen Noelle — begin to untangle what school could not, as he rediscovers drawing and maps imaginary cities like brains.',
    },
    {
      stage: 'The climax',
      beat: 'Near the end of his stay comes what Craig calls the Shift: the moment things move inside him, he realizes he wants to live, and he decides to leave his pressure-cooker school for one where he can make art.',
    },
    {
      stage: 'Resolution',
      beat: 'Discharged, Craig is not cured and says so; he has a plan instead — art school, honesty, and the closing vow that he is living, breathing, and not done.',
    },
  ],

  'the-suicidal-mind': [
    {
      stage: 'Setup',
      beat: 'Shneidman, who founded American suicidology after encountering an archive of notes at the Los Angeles coroner’s office, sets out to explain suicide from the inside rather than from statistics.',
    },
    {
      stage: 'Inciting event',
      beat: 'He poses the clinician’s question directly: not "what disorder does this person have" but "where do you hurt, and what is the pain trying to accomplish?"',
    },
    {
      stage: 'Rising action',
      beat: 'Through three extended case studies he develops his ten commonalities — constriction of options, the search for a solution, unbearable pain — built on Henry Murray’s catalog of psychological needs.',
    },
    {
      stage: 'The dilemma',
      beat: 'The book’s core problem is the sufferer’s narrowed world, where thinking collapses to an either/or — and the field’s parallel choice between treating a diagnosis and treating the pain itself.',
    },
    {
      stage: 'The climax',
      beat: 'His thesis lands as the reframe that changed clinical practice: suicide is an attempt to end psychache, so reduce the pain even a little, widen the options even slightly, and the wish to die recedes.',
    },
    {
      stage: 'Resolution',
      beat: 'Shneidman closes with prevention as the book’s purpose — address the frustrated needs behind the pain, and treat every expression of despair as the communication it is.',
    },
  ],

  'reasons-to-stay-alive': [
    {
      stage: 'Setup',
      beat: 'At twenty-four, living in Spain, Matt Haig is ambushed by a depression and anxiety so severe that ordinary acts — walking to the corner shop — become expeditions.',
    },
    {
      stage: 'Inciting event',
      beat: 'At his lowest point he comes to the edge of ending his life, and chooses to stay — the decision the entire book exists to explain, honor, and repay.',
    },
    {
      stage: 'Rising action',
      beat: 'Back in England on his parents’ sofa, recovery comes in unglamorous inches: books, running, love, and the slow discovery that the illness lies about being permanent.',
    },
    {
      stage: 'The dilemma',
      beat: 'The struggle at the book’s center is epistemic: depression insists it is forever and that he is alone, and he must decide whether to believe the illness or the evidence of time and the people who stay.',
    },
    {
      stage: 'The climax',
      beat: 'The proof arrives as the conversations between Now Matt and Then Matt — the recovered self reaching back to tell the suffering self that joy will one day match the pain, and being right.',
    },
    {
      stage: 'Resolution',
      beat: 'The book resolves into its famous lists — things that help, things depression says, reasons to stay — a survivor’s toolkit offered to whoever needs it next.',
    },
  ],

  'the-reason-i-jump': [
    {
      stage: 'Setup',
      beat: 'Naoki Higashida, a thirteen-year-old autistic boy in Japan who cannot hold spoken conversation, is widely presumed to have no rich inner life at all.',
    },
    {
      stage: 'Inciting event',
      beat: 'Trained on a paper alphabet grid, he begins spelling out his thoughts character by character — and agrees to answer the questions people always ask about him.',
    },
    {
      stage: 'Rising action',
      beat: 'Fifty-eight answers accumulate, interleaved with his short fables: why he echoes questions, why he lines up toys, why eye contact hurts, what panic feels like from inside.',
    },
    {
      stage: 'The dilemma',
      beat: 'The book’s central struggle is the gap between mind and body — being fully present inside a body that will not obey, and having to prove an inner life to people who assume its absence.',
    },
    {
      stage: 'The climax',
      beat: 'The title question gets its answer: he jumps because his feelings rise toward the sky, the motion shaking loose the ropes that bind his body — the image that taught readers to reread every "behavior" as meaning.',
    },
    {
      stage: 'Resolution',
      beat: 'Novelist David Mitchell and KA Yoshida, parents of an autistic son, translate the book for the world, and its closing plea — for patience, and the presumption that someone is home — becomes its legacy.',
    },
  ],
};
