import type { TimelineBeat } from './types';

// Story timelines for the newest batches, keyed by slug. Every timeline opens
// with "The setting" and marks "The dilemma" (the central impossible choice or
// problem) and "The climax". For nonfiction, the beats trace the arc of the
// argument or the life. Beats complement the plot summaries with chronology
// and density rather than restating them.

/** Story timelines for the newest batches, keyed by slug. */
export const timelinesBySlug2: Record<string, TimelineBeat[]> = {
  meditations: [
    {
      stage: 'The setting',
      beat: 'Rome in the late second century, the empire at its greatest extent and starting to crack: plague moving along the trade roads, war on two frontiers, and in the army camps along the Danube an emperor writing Greek by lamplight.',
    },
    {
      stage: 'Setup',
      beat: 'Marked out young by the emperor Hadrian and adopted into the succession, Marcus is schooled by the Stoic Rusticus, who puts the discourses of the ex-slave Epictetus into his hands.',
    },
    {
      stage: 'Inciting event',
      beat: 'He takes the throne in 161 CE and immediately shares it with Lucius Verus, an act with no precedent — and the good years end almost at once.',
    },
    {
      stage: 'Complication',
      beat: 'Legions returning from the east carry the Antonine plague home with them; it will kill millions across the empire, his co-emperor among them.',
    },
    {
      stage: 'Turning point',
      beat: 'Somewhere in the mud of the Marcomannic campaigns he opens a notebook addressed "To Himself," with no reader in mind but the man he is trying to become.',
    },
    {
      stage: 'Rising action',
      beat: 'The entries drill the same small disciplines from every angle: expect difficult people at dawn, do the task in front of you, waste no breath on what a good man should be, and measure fame against the stars.',
    },
    {
      stage: 'Crisis',
      beat: 'In 175 his most trusted general, Avidius Cassius, hears a false rumor that Marcus is dead and proclaims himself emperor — the notebook’s author must now practice forgiveness at the scale of civil war.',
    },
    {
      stage: 'The dilemma',
      beat: 'His standing problem is double: he holds absolute power over an empire while his philosophy grants him power over nothing but his own judgments, and he must live both truths at once.',
    },
    {
      stage: 'The climax',
      beat: 'The entries crest in his hardest acceptances — death as nature’s routine work, loss as mere change, and the obstacle in the path becoming the path.',
    },
    {
      stage: 'Falling action',
      beat: 'He plans clemency for the usurper, but Cassius’s own officers kill him first, and Marcus is said to have grieved losing the chance to pardon.',
    },
    {
      stage: 'Resolution',
      beat: 'He dies on campaign near Vindobona in 180 CE with the notebook unfinished, because it was never meant to finish — only to keep him honest to the last entry.',
    },
    {
      stage: 'Aftermath',
      beat: 'The untitled journal survives by sheer luck, picks up the name Meditations centuries later, and becomes the most read Stoic book in history.',
    },
  ],

  'the-apology': [
    {
      stage: 'The setting',
      beat: 'Athens, 399 BCE: the democracy has just been restored after defeat by Sparta and the bloody rule of the Thirty Tyrants, and the city is raw, pious, and suspicious of clever men who question things.',
    },
    {
      stage: 'Setup',
      beat: 'Before a jury of roughly five hundred citizens, seventy-year-old Socrates answers a capital indictment brought by Meletus, Anytus, and Lycon: impiety, and corrupting the young.',
    },
    {
      stage: 'Inciting event',
      beat: 'He names his real accusers first — decades of gossip and Aristophanes’ stage caricature of a sophist who makes the weaker argument the stronger.',
    },
    {
      stage: 'Rising action',
      beat: 'The trouble began, he explains, when the oracle at Delphi told his friend Chaerephon that no man was wiser, and he set out to refute the god by cross-examining everyone who claimed to know.',
    },
    {
      stage: 'Rising action',
      beat: 'Politicians, poets, and craftsmen each failed the test in turn, leaving him his one advantage: he alone knows that he does not know.',
    },
    {
      stage: 'Complication',
      beat: 'Put on the spot, Meletus tangles himself — charging Socrates with atheism in one breath and with inventing new divinities in the next — and the legal case visibly falls apart.',
    },
    {
      stage: 'Turning point',
      beat: 'Rather than flatter the jury, Socrates doubles down: he is the gadfly the god has fastened on the great, sluggish horse of Athens, and he will keep stinging whatever it costs.',
    },
    {
      stage: 'The dilemma',
      beat: 'Acquittal is purchasable — by begging, by promising silence, by proposing exile — but abandoning philosophy would betray the god and empty his life of its point: the unexamined life is not worth living.',
    },
    {
      stage: 'The climax',
      beat: 'Convicted by a narrow margin and invited to name his own penalty, he proposes free dinners in the Prytaneum like an Olympic champion; the insulted jury chooses death by a wider vote than the verdict.',
    },
    {
      stage: 'Falling action',
      beat: 'He warns the jurors that killing him silences nothing — younger, sharper examiners are already coming, and the only real escape is to live better men.',
    },
    {
      stage: 'Resolution',
      beat: 'Death, he reasons in parting, is either a dreamless sleep or an eternity of questioning heroes, and only the god knows which of them — the condemned or the jurors — goes to the better fate.',
    },
    {
      stage: 'Aftermath',
      beat: 'Plato, who puts his own name among the spectators that day, spends a lifetime answering the verdict; Western philosophy grows out of the trial it failed to stop.',
    },
  ],

  'nicomachean-ethics': [
    {
      stage: 'The setting',
      beat: 'Fourth-century BCE Athens, at the Lyceum — the school Aristotle founded after tutoring Alexander — where his lectures on how to live are taken down in the terse notes that will carry his son’s name.',
    },
    {
      stage: 'Inciting event',
      beat: 'The opening move is an observation: every craft, inquiry, and choice aims at some good — so is there a final good, wanted for itself alone, at which a whole life aims?',
    },
    {
      stage: 'Rising action',
      beat: 'He names it eudaimonia, flourishing, and pins it down by asking what humans are for: activity of the soul in accordance with virtue, over a complete life — one swallow does not make a spring.',
    },
    {
      stage: 'Rising action',
      beat: 'Virtue turns out to be a habit rather than a gift — we become just by doing just acts — and each excellence sits at a mean, the way courage lives between cowardice and recklessness.',
    },
    {
      stage: 'Complication',
      beat: 'The hard cases follow: acts done in ignorance or under compulsion, the machinery of choice and deliberation, and the old Greek puzzle of akrasia — knowingly doing the worse.',
    },
    {
      stage: 'Turning point',
      beat: 'Justice enters as excellence turned outward, virtue in our dealings with others, and the inquiry widens from the single soul toward the city.',
    },
    {
      stage: 'Complication',
      beat: 'Two full books then go to friendship — of use, of pleasure, of virtue — crowned by the thought that a true friend is another self, and that no one would choose to live without friends.',
    },
    {
      stage: 'The dilemma',
      beat: 'The deepest tension in the work is a fork between two best lives: moral and political action among other people, or the solitary, godlike life of pure contemplation.',
    },
    {
      stage: 'The climax',
      beat: 'Book X gives the verdict — contemplation stands highest, the most continuous, self-sufficient, and divine activity a human being can sustain.',
    },
    {
      stage: 'Falling action',
      beat: 'On the way out, pleasure gets its honest due: not the enemy of the good life but its bloom, completing excellent activity the way beauty completes youth.',
    },
    {
      stage: 'Resolution',
      beat: 'Because character is built by habit and habit by law, the Ethics closes by handing the problem to the Politics: good lives need good cities to train them.',
    },
  ],

  'tao-te-ching': [
    {
      stage: 'The setting',
      beat: 'China in the centuries of the Warring States, when the old Zhou order is collapsing, rival courts hire wandering philosophers by the cartload, and ambition is bleeding the land white.',
    },
    {
      stage: 'Setup',
      beat: 'Legend casts Laozi as keeper of the royal archives, a man who has read everything and watched ceremony and cleverness strangle the natural order.',
    },
    {
      stage: 'Inciting event',
      beat: 'Despairing of civilization, he rides an ox toward the western frontier, and the gatekeeper Yin Xi refuses him passage until he leaves his wisdom behind — eighty-one brief chapters.',
    },
    {
      stage: 'Rising action',
      beat: 'The book begins by disarming itself — its first line warns that no words, its own included, can capture the eternal Tao, so everything that follows can only point.',
    },
    {
      stage: 'Rising action',
      beat: 'Its vision assembles from the humblest materials — water wearing down stone, the hole at the hub that makes a wheel work, the valley that receives everything, the uncarved block.',
    },
    {
      stage: 'Complication',
      beat: 'Then the polemic: where the Tao is lost, rules and ritual multiply; cleverness breeds hypocrisy, and the cure is to drop ornament and come back to plainness.',
    },
    {
      stage: 'The dilemma',
      beat: 'Every striver and ruler meets the same paradox here: grasping ruins what it grasps, yet doing nothing looks like surrender — how does one act without forcing?',
    },
    {
      stage: 'The climax',
      beat: 'The answer is wu wei, effortless action — the sage leads by yielding and wins by not contending, as the softest thing in the world wears away the hardest.',
    },
    {
      stage: 'Falling action',
      beat: 'The politics follow the physics: the best ruler is scarcely known to exist, the sea commands ten thousand streams by lying below them, and a great state is governed the way one cooks a small fish.',
    },
    {
      stage: 'Resolution',
      beat: 'It ends at walking pace — the thousand-mile journey starting under one’s feet — and Laozi, the legend finishes, passes through the gate and is never seen again.',
    },
    {
      stage: 'Aftermath',
      beat: 'The slender text becomes one of the most translated books on earth, and bamboo strips dug up at Guodian show it still taking shape centuries before the legend hardened.',
    },
  ],

  'politics-and-the-english-language': [
    {
      stage: 'The setting',
      beat: 'London, 1946: a bombed, rationed city between catastrophes, with fascism barely dead, Stalinism very much alive, and Orwell — Animal Farm just out, 1984 gestating — reading political prose with mounting disgust.',
    },
    {
      stage: 'Inciting event',
      beat: 'He opens the essay with evidence: five genuinely bad passages by working writers, a professor and a Communist pamphleteer among them, laid out like specimens on a table.',
    },
    {
      stage: 'Rising action',
      beat: 'The diseases get names — dying metaphors nobody pictures anymore, verbal false limbs like "render inoperative," pretentious diction, and words such as "fascism" that now mean only "something not desirable."',
    },
    {
      stage: 'Turning point',
      beat: 'His most famous demonstration translates the concrete poetry of Ecclesiastes into modern bureaucratic sludge — every image gone, every syllable more official.',
    },
    {
      stage: 'Complication',
      beat: 'The deeper danger is automation: stock phrases assemble themselves like a prefabricated henhouse and do your thinking for you, numbing the very faculty that should be standing guard.',
    },
    {
      stage: 'The dilemma',
      beat: 'The essay’s engine is a vicious circle — slovenly language makes foolish thought easier, and foolish thought debases language further — and a lone writer must decide whether the spiral can be fought at all.',
    },
    {
      stage: 'The climax',
      beat: 'Then the darkest turn: political language exists largely to defend the indefensible, so "pacification" means burned villages and "transfer of population" means families trudging down roads — euphemism as atrocity’s clean conscience.',
    },
    {
      stage: 'Falling action',
      beat: 'The cure begins before the sentence does: picture the thing first, let the meaning choose the word, and never let a ready-made phrase arrive faster than a thought.',
    },
    {
      stage: 'Resolution',
      beat: 'He closes with six rules any writer can keep — plus the escape hatch that completes them: every rule is worth violating before one writes something truly barbarous.',
    },
    {
      stage: 'Aftermath',
      beat: 'Three years later the essay’s nightmare gets a proper name in his last novel: Newspeak, a language engineered so that heretical thoughts can no longer be formed.',
    },
  ],

  'mans-search-for-meaning': [
    {
      stage: 'The setting',
      beat: 'Vienna between the wars — Freud’s city, Adler’s city — where a young neurologist named Viktor Frankl is sketching a third school of psychotherapy built on meaning, as the Anschluss closes over Austria like a lid.',
    },
    {
      stage: 'Setup',
      beat: 'An American visa arrives that could save him; he lets it lapse rather than abandon his aging parents, a decision the whole book silently rests on.',
    },
    {
      stage: 'Inciting event',
      beat: 'Deported in 1942 and finally shipped to Auschwitz, he loses the manuscript of his life’s work with his confiscated coat — and resolves to rebuild it, observing the camps as a psychologist from the inside.',
    },
    {
      stage: 'Rising action',
      beat: 'Phase one is shock: the delusion of reprieve, the shower that might be gas, the discovery that a person can be stripped of everything down to what he calls the naked existence.',
    },
    {
      stage: 'Rising action',
      beat: 'Phase two is a protective deadness — yet inwardly life intensifies, and on a frozen predawn march he finds that holding his wife’s image before him is strength enough to keep walking.',
    },
    {
      stage: 'Turning point',
      beat: 'Reconstructing the lost book on stolen scraps of paper carries him through typhus, and he lands on the law Nietzsche had already named: a person with a strong enough why can withstand nearly any how.',
    },
    {
      stage: 'The dilemma',
      beat: 'The question underneath every page: when circumstances are total suffering and every external freedom is gone, does anything remain that can still be called free?',
    },
    {
      stage: 'The climax',
      beat: 'His answer is the one freedom no guard could confiscate — each man’s choice of his own stance toward what happens to him — sealed in the moment he pictures himself in a warm lecture hall, someday, teaching the psychology of the camps.',
    },
    {
      stage: 'Falling action',
      beat: 'Liberation brings numbness rather than joy; the freed must relearn feeling itself, and Frankl learns that his wife, his mother, and his brother are gone.',
    },
    {
      stage: 'Resolution',
      beat: 'In 1946 he dictates the book in nine days and wants it published without his name; the second half lays out logotherapy, healing built on the will to meaning.',
    },
    {
      stage: 'Aftermath',
      beat: 'The slim memoir outsells and outlives every fashion in psychology since, and its closing idea — tragic optimism, the yes to life in spite of everything — becomes its author’s signature.',
    },
  ],

  'the-hunger-games': [
    {
      stage: 'The setting',
      beat: 'Panem, built on the ruins of North America: a glittering Capitol ringed by twelve subjugated districts, each forced to send two children a year to a televised death match — the standing price of a crushed rebellion.',
    },
    {
      stage: 'Setup',
      beat: 'In coal-country District 12, sixteen-year-old Katniss Everdeen slips through the electrified fence to poach game with Gale Hawthorne, the only thing standing between her mother, her sister Prim, and starvation.',
    },
    {
      stage: 'Inciting event',
      beat: 'At the reaping, the impossible happens — twelve-year-old Prim’s single slip is drawn — and Katniss volunteers in her place while the square answers with a silent three-finger salute.',
    },
    {
      stage: 'Rising action',
      beat: 'On the Capitol train she inherits Haymitch, a victor pickled in drink, and gains Cinna, the stylist whose flaming chariot costume brands her "the girl on fire" before she lifts a bow.',
    },
    {
      stage: 'Complication',
      beat: 'In the live interviews, Peeta Mellark — the baker’s boy who once tossed a starving Katniss burned bread — announces he loves her, and she can no longer tell performance from confession.',
    },
    {
      stage: 'Turning point',
      beat: 'Ignored by the Gamemakers at her private session, she puts an arrow through the apple in their roast pig’s mouth and walks out; they answer with a score of eleven.',
    },
    {
      stage: 'Crisis',
      beat: 'In the arena she drops a tracker jacker nest on the career pack, teams with little Rue of District 11, and when Rue is speared, dresses her body in wildflowers — an act District 11 answers with a gift of bread.',
    },
    {
      stage: 'The dilemma',
      beat: 'The Games are engineered to make her pick between staying alive and staying human — become the Capitol’s killer or die intact — and the trap snaps shut when the two-victor rule is granted and then revoked.',
    },
    {
      stage: 'The climax',
      beat: 'She pours the nightlock berries into both their palms and offers the cameras a double suicide, calling the Gamemakers’ bluff; the trumpets blare and two victors stand for the first time.',
    },
    {
      stage: 'Falling action',
      beat: 'The crowns come with a warning from Haymitch: the berries played as defiance, and President Snow is not a forgiving audience.',
    },
    {
      stage: 'Resolution',
      beat: 'On the ride home Peeta realizes how much of the romance was staged for sponsors, and Katniss discovers she cannot say how much was not.',
    },
    {
      stage: 'Aftermath',
      beat: 'Her salute is already traveling district to district — the coming victory tour will carry a spark the Capitol cannot stamp out.',
    },
  ],

  'the-wave': [
    {
      stage: 'The setting',
      beat: 'Gordon High, an ordinary sunny American suburb of football games and student newspapers, where the gravest thing in Mr. Ross’s history period is the reading load — until the week he screens the camps.',
    },
    {
      stage: 'Inciting event',
      beat: 'After the Holocaust footage, a student asks how ordinary Germans could claim they didn’t know, and Ben Ross — finding no good answer in any book — decides to let the class feel the answer instead.',
    },
    {
      stage: 'Rising action',
      beat: 'He drills them into a movement called The Wave, with a salute, membership cards, and "Strength Through Discipline"; posture sharpens, grades tick up, and it feels — everyone agrees — surprisingly good.',
    },
    {
      stage: 'Complication',
      beat: 'Robert Billings, the class outcast, is reborn as the movement’s truest believer and appoints himself Ross’s bodyguard, while recruitment quotas and members-only bleachers spread The Wave far beyond one classroom.',
    },
    {
      stage: 'Turning point',
      beat: 'At The Grapevine, editor Laurie Saunders starts assembling the other ledger — an anonymous letter from a frightened junior told that joining was not optional, and reports of threats her classmates laugh off.',
    },
    {
      stage: 'Crisis',
      beat: 'A Jewish student is beaten, the paper runs its exposé, and Laurie’s boyfriend David — sent to shut her up — shoves her to the pavement and stares at his own hands, suddenly awake.',
    },
    {
      stage: 'The dilemma',
      beat: 'Laurie must weigh belonging — boyfriend, best friends, the safety of the crowd — against printing the truth, while Ross must weigh the intoxicating control he has discovered he enjoys against killing his own creation.',
    },
    {
      stage: 'The climax',
      beat: 'Ross calls a rally to unveil the movement’s national leader and projects Hitler onto the screen: there is your leader, this is where it ends, and you would all have made good Nazis.',
    },
    {
      stage: 'Falling action',
      beat: 'The auditorium empties in shame and relief; Ross stays behind with Robert, the boy who gained the most from The Wave and has just lost it all, and walks him out gently.',
    },
    {
      stage: 'Resolution',
      beat: 'The class finally owns the answer no textbook could hand them: fascism is not a German mystery but a human recipe, and it needed only five days.',
    },
    {
      stage: 'Aftermath',
      beat: 'The novel barely fictionalizes its source — history teacher Ron Jones ran the real Third Wave at a Palo Alto high school in 1967, and it spiraled just as fast.',
    },
  ],
  scythe: [
    {
      stage: 'The setting',
      beat: 'Earth, centuries from now, after the cloud has awakened into the Thunderhead and solved everything — death included. Nanites heal wounds, the dead are revived at "revival centers," and only one institution still kills: the Scythedom.',
    },
    {
      stage: 'Setup',
      beat: 'Because population must be thinned, licensed reapers called scythes choose who dies permanently; they answer to no government, only to their own conclave and code.',
    },
    {
      stage: 'Inciting event',
      beat: 'Honorable Scythe Faraday shocks two teenagers, Citra Terranova and Rowan Damisch, by taking them both as apprentices — selecting them precisely because neither wants the blade.',
    },
    {
      stage: 'Rising action',
      beat: 'Their year of training runs from weapons craft and poison lore to the harder curriculum: the gleaning journals scythes must keep, where the conscience of every kill is written out longhand.',
    },
    {
      stage: 'Complication',
      beat: 'At conclave, the glittering "new order" faction of Scythe Goddard — who gleans in stadium-scale massacres and calls it art — pushes through a cruelty: the winning apprentice must glean the loser.',
    },
    {
      stage: 'Turning point',
      beat: 'Faraday is reported self-gleaned, apparently to void the contest; instead the apprentices are split, Citra to the austere Scythe Curie, Rowan into Goddard’s gaudy entourage of pool parties and slaughter.',
    },
    {
      stage: 'Crisis',
      beat: 'While Citra digs into Faraday’s death and is framed for it — cleared only when the Thunderhead itself bends its rules to speak to her — Rowan’s conscience is sandpapered away one massacre at a time.',
    },
    {
      stage: 'The dilemma',
      beat: 'The final conclave restores the original decree: whoever wins the ring must glean the other, so Citra and Rowan must compete at killing for the right to kill the person each has come to love.',
    },
    {
      stage: 'The climax',
      beat: 'Citra wins, and ordered to glean Rowan, presses his hand to her ring instead — granting him a year of immunity no scythe can revoke, defiance executed inside the letter of the law.',
    },
    {
      stage: 'Resolution',
      beat: 'She takes the name Scythe Anastasia and begins gleaning with compassion from inside the system, giving her chosen a year’s notice and a say in the manner.',
    },
    {
      stage: 'Aftermath',
      beat: 'Rowan vanishes into the night as the rogue Scythe Lucifer, burning the corrupt from outside — one institution, now attacked from both ends.',
    },
  ],

  'the-breadwinner': [
    {
      stage: 'The setting',
      beat: 'Kabul under the Taliban in the late 1990s, a city of rubble where music is banned, windows are painted over so women cannot be seen, and a girl outdoors without a male escort is a crime in progress.',
    },
    {
      stage: 'Setup',
      beat: 'Eleven-year-old Parvana shares one bombed-out room with her parents and three siblings, and is the only daughter small enough to pass unnoticed helping her one-legged father at the market.',
    },
    {
      stage: 'Inciting event',
      beat: 'Soldiers burst in after dark and haul her father away to prison — his offense a university degree earned in England — taking the family’s only legal access to the street with him.',
    },
    {
      stage: 'Rising action',
      beat: 'Her mother walks hours to the prison to demand his release and is beaten back at the gates; afterward she barely rises from the mat, and the food runs out by inches.',
    },
    {
      stage: 'Complication',
      beat: 'The indomitable Mrs. Weera moves in and reorganizes the despairing household — and together the women reach the unthinkable arithmetic.',
    },
    {
      stage: 'The dilemma',
      beat: 'Someone must be able to walk to the market, and only one disguise will do: Parvana can dress as a boy and risk discovery, flogging, or worse — or the family can slowly starve within the law.',
    },
    {
      stage: 'Turning point',
      beat: 'Hair cut, wearing her dead brother Hossain’s clothes, she becomes "Kaseem" — reading letters for the illiterate in the marketplace, and finding a mysterious ally in a woman who drops gifts from a window above.',
    },
    {
      stage: 'Crisis',
      beat: 'The money is never enough, so she and Shauzia — a classmate hiding in the same disguise — dig human bones from a shelled graveyard to sell, and witness at a stadium what the regime does to those it catches.',
    },
    {
      stage: 'The climax',
      beat: 'Her father comes home broken but alive just as war in the north swallows the wedding party her mother and siblings have traveled to — the family she fed is suddenly scattered across a battlefield.',
    },
    {
      stage: 'Falling action',
      beat: 'Shauzia leaves with nomads toward the sea, and the two girls seal their promise to meet again as grown women — in Paris, on a first day of spring twenty years away.',
    },
    {
      stage: 'Resolution',
      beat: 'Parvana plants flowers where she once sold bones, then sets out beside her father to search for the others — no rescue promised, only a girl who has already proven she can carry a family.',
    },
  ],

  'kikis-delivery-service': [
    {
      stage: 'The setting',
      beat: 'A world of small seaside towns and rolling farmland where magic has dwindled to a remnant: witches still exist, but politely, and most towns have forgotten what it is like to have one.',
    },
    {
      stage: 'Setup',
      beat: 'By old custom, a witch’s daughter who turns thirteen leaves home on a full moon to support herself for twelve months somewhere no witch lives — taking only her broom and her black cat.',
    },
    {
      stage: 'Inciting event',
      beat: 'Kiki, whose single inherited talent is flying, chooses the port town of Koriko, where the welcome is wary and nobody has the faintest idea what a witch is for.',
    },
    {
      stage: 'Rising action',
      beat: 'A kindness breaks the ice: the baker Osono offers a spare room, and Kiki hangs out her shingle — a witch’s delivery service, trading the one thing she can do for a place in the town’s life.',
    },
    {
      stage: 'Complication',
      beat: 'The jobs are never simple; when the wind steals a stuffed black cat mid-flight, Jiji must sit on a child’s shelf impersonating the toy, furious and motionless, until his mistress can make the swap.',
    },
    {
      stage: 'Turning point',
      beat: 'Commission by odd commission — parcels, messages, small rescues — the town’s suspicion turns to reliance, and "the witch" becomes "our witch."',
    },
    {
      stage: 'The dilemma',
      beat: 'Kiki’s quiet, constant choice is whether to shrink what she is to fit in or to live openly as a witch among people who have forgotten magic — earning trust without trimming herself down to it.',
    },
    {
      stage: 'Crisis',
      beat: 'Winter brings the hard stretch: homesickness, thin business, and the first real doubts about whether a girl with one talent and a sharp-tongued cat can actually build a life from scratch.',
    },
    {
      stage: 'The climax',
      beat: 'By the New Year the answer is all around her — the town rings in the season counting its young witch as one of its own, and Kiki realizes the year has quietly stopped being a test.',
    },
    {
      stage: 'Resolution',
      beat: 'Her year complete, she flies home to her parents — and chooses Koriko, returning not as a visitor on probation but as a townsperson who happens to fly.',
    },
    {
      stage: 'Aftermath',
      beat: 'Kadono would follow Kiki through five more novels, and Miyazaki’s 1989 film carried the little delivery service around the world.',
    },
  ],

  'ella-enchanted': [
    {
      stage: 'The setting',
      beat: 'The kingdom of Kyrria, a fairy-tale land of finishing schools, ogres who charm before they devour, giants’ weddings, and fairies whose gifts are best politely declined.',
    },
    {
      stage: 'Inciting event',
      beat: 'At Ella’s birth the fairy Lucinda bestows the "gift" of obedience: Ella must obey any direct order, whether "hop on one foot" or something that could end her.',
    },
    {
      stage: 'Setup',
      beat: 'Her mother dies when she is nearly fifteen, leaving two protectors — the household fairy Mandy, disguised as the cook, and her mother’s necklace — against a father who sees his daughter mainly as merchandise.',
    },
    {
      stage: 'Rising action',
      beat: 'At finishing school the poisonous Hattie sniffs out the curse and turns Ella into her servant with phrased-just-so commands, until Ella flees the school to track Lucinda down and beg the curse undone.',
    },
    {
      stage: 'Complication',
      beat: 'The road tests her wits — she talks ogres down in their own oily tongue and befriends Prince Charmont at a giants’ wedding — but Lucinda, found at last, refuses to see the curse as anything but a blessing.',
    },
    {
      stage: 'Turning point',
      beat: 'Her father, bankrupt, marries Dame Olga, and Ella is demoted to scullery maid in her own house while her correspondence with Char deepens into love.',
    },
    {
      stage: 'Crisis',
      beat: 'When Char confesses his love by letter, Ella sees the trap entire — and answers as "Hattie," writing that Ella has run off and married, breaking his heart to put him out of reach.',
    },
    {
      stage: 'The dilemma',
      beat: 'Three masked balls later he knows her anyway, and proposes: marrying him would hand every enemy in the realm a weapon — order the queen, and the kingdom obeys — so the thing she wants most is the one thing she must refuse.',
    },
    {
      stage: 'The climax',
      beat: 'Commanded by everyone, begged by Char, ordered point-blank to say yes, Ella breaks fifteen years of compulsion with three words — "I won’t!" — and the curse shatters on her act of pure will.',
    },
    {
      stage: 'Falling action',
      beat: 'Free, she can finally explain everything — the curse, the false letter, the refusals — and the obedience that ruled her life becomes a story she tells rather than a leash she wears.',
    },
    {
      stage: 'Resolution',
      beat: 'She accepts Char on her own terms and declines the title of princess, filing her first great decision as a free woman under the only authority left: her own.',
    },
  ],

  'the-martian': [
    {
      stage: 'The setting',
      beat: 'Mars, a few decades from now: NASA’s Ares program has landed its third crew on the red planet, where the nearest help is 140 million miles and several years away, and the weather can kill a mission in an afternoon.',
    },
    {
      stage: 'Inciting event',
      beat: 'Six sols in, a monster dust storm forces an abort; an antenna spears botanist Mark Watney and kills his suit telemetry, and Commander Lewis launches with five crew and one body left behind.',
    },
    {
      stage: 'Setup',
      beat: 'Watney wakes face-down in the sand, pulls the antenna out of his own abdomen, staples the wound, and opens a log with the arithmetic: the food runs out years before Ares 4 arrives.',
    },
    {
      stage: 'Rising action',
      beat: 'He turns the Hab into a farm — Thanksgiving potatoes, Martian soil, and his own waste — and manufactures water by burning hydrazine, a chemistry experiment that nearly blows him through the canvas.',
    },
    {
      stage: 'Turning point',
      beat: 'A satellite analyst on Earth notices moved equipment, and NASA realizes its dead man is gardening; Watney completes the reunion by driving out to exhume the 1997 Pathfinder probe and typing to Houston in hexadecimal.',
    },
    {
      stage: 'Crisis',
      beat: 'The airlock blows out, killing every plant at a stroke, and the rushed Iris resupply rocket shreds itself on launch — the safety margins are gone on both planets at once.',
    },
    {
      stage: 'The dilemma',
      beat: 'Astrodynamicist Rich Purnell’s secret math offers one more card: sling the Ares 3 crew around Earth and back to Mars. NASA’s director refuses to bet six lives on one, the plan is leaked, and the crew votes to mutiny by trajectory.',
    },
    {
      stage: 'Rising action',
      beat: 'Watney drives 3,200 kilometers to Schiaparelli crater in a rover rebuilt like a covered wagon, survives a dust storm he cannot see and a rollover on the crater rim, and reaches the waiting Ares 4 ascent vehicle.',
    },
    {
      stage: 'The climax',
      beat: 'Launched in a ship stripped to a tarp-covered convertible, he falls short of the intercept — until he punctures his glove and steers the leak "like Iron Man," close enough for Lewis to haul him in.',
    },
    {
      stage: 'Resolution',
      beat: 'Aboard the Hermes, bleeding, reeking, and laughing, Watney closes the log with his theory of why half the planet spent billions on one botanist: when a person is in trouble, people help — it is simply what humans do.',
    },
  ],

  'little-women': [
    {
      stage: 'The setting',
      beat: 'Concord-flavored New England in the 1860s, with the Civil War offstage and Father serving as a Union chaplain, while four sisters and their mother stretch genteel poverty across a drafty, warm-hearted house.',
    },
    {
      stage: 'Setup',
      beat: 'The four are a study in contrasts — responsible Meg, boyish writer Jo, shy musical Beth, and artistic, vain Amy — steered by Marmee, the moral compass the book never pretends to hide.',
    },
    {
      stage: 'Inciting event',
      beat: 'On Christmas morning they carry their own breakfast to the starving Hummel family, and soon after, Jo drags the lonely rich boy next door, Laurie, into the family orbit for good.',
    },
    {
      stage: 'Rising action',
      beat: 'The sisters’ small wars and pilgrimages accumulate — Meg’s taste of luxury at Vanity Fair, Jo’s stories selling to the papers, Amy’s schoolroom humiliations, the attic Pickwick Club with its homemade newspaper.',
    },
    {
      stage: 'Complication',
      beat: 'Amy, left behind once too often, burns the only manuscript of Jo’s novel; days later she falls through river ice, and Jo learns what her anger could have cost.',
    },
    {
      stage: 'Turning point',
      beat: 'A telegram — Father gravely ill in Washington — upends the household, and Jo sells her one beauty, her chestnut hair, to help fund Marmee’s journey.',
    },
    {
      stage: 'Crisis',
      beat: 'Nursing the Hummels, Beth catches scarlet fever while Marmee is away; she survives, but her health never truly returns, and the family’s center of gravity quietly shifts.',
    },
    {
      stage: 'The dilemma',
      beat: 'Laurie proposes, and Jo must choose between the match every reader is rooting for — wealth, friendship, the boy she loves like a brother — and the independent writing life she cannot explain wanting more.',
    },
    {
      stage: 'Falling action',
      beat: 'She refuses him and flees to a New York boarding house, where the penniless Professor Bhaer wins her respect by telling her, kindly, that her lurid potboilers are beneath her.',
    },
    {
      stage: 'The climax',
      beat: 'Beth dies in the spring, and grief burns the sensation stories out of Jo’s pen; what she writes next, plainly and from home, is the truth of her own family — the book in our hands.',
    },
    {
      stage: 'Resolution',
      beat: 'Amy and Laurie return from Europe married, Bhaer proposes under an umbrella in the rain, and Jo turns inherited Plumfield into a school full of boys.',
    },
    {
      stage: 'Aftermath',
      beat: 'Readers have argued about Laurie ever since — by design, since Alcott, pressed to marry Jo to him, declared she would not marry Jo to anyone just to please.',
    },
  ],

  open: [
    {
      stage: 'The setting',
      beat: 'Las Vegas in the 1970s, in a backyard with a regulation tennis court and a homemade ball machine the family calls the dragon — the kingdom of Mike Agassi, an Iranian-born ex-boxer raising a champion by force.',
    },
    {
      stage: 'Setup',
      beat: 'Seven-year-old Andre hits 2,500 balls a day — a million a year, by his father’s math — and is told, not asked, that he will be number one in the world.',
    },
    {
      stage: 'Inciting event',
      beat: 'At thirteen his father sends him across the country to Nick Bollettieri’s Florida tennis academy — Andre’s word for the place is prison; he quits ninth grade, and at sixteen turns pro with a game built on rage.',
    },
    {
      stage: 'Rising action',
      beat: 'Fame arrives before wins — the mullet, the denim shorts, the "Image Is Everything" camera ad — and with it a secret: the famous hair is a wig, which nearly comes apart the night before the 1990 French Open final.',
    },
    {
      stage: 'Turning point',
      beat: 'After three lost major finals, he wins Wimbledon in 1992 — of all places, the tournament whose whites he despised — and then, with coach Brad Gilbert preaching ugly wins, takes the 1994 US Open unseeded.',
    },
    {
      stage: 'Crisis',
      beat: 'The late nineties take it all back: a celebrity marriage to Brooke Shields that feels like a role, crystal meth with his assistant "Slim," a failed drug test explained away with a lie, and a ranking of 141.',
    },
    {
      stage: 'The dilemma',
      beat: 'Emptied out, Agassi faces the question the whole book circles: he hates tennis and always has, yet it is his identity, his livelihood, and his father’s unfinished dream — walk away, or choose it freely for the first time.',
    },
    {
      stage: 'Rising action',
      beat: 'He starts over in the minor-league challengers, carrying his own bags, and builds a reason bigger than himself — a college-prep school for Las Vegas kids funded by every match he wins.',
    },
    {
      stage: 'The climax',
      beat: 'At the 1999 French Open he comes back from two sets down in the final, completes the career Grand Slam, and weeps — the first major won on purpose, for his own reasons.',
    },
    {
      stage: 'Falling action',
      beat: 'The second act outshines the first: world number one at thirty, a marriage to Steffi Graf that reads like a reward for honesty, and an Indian-summer run to the 2005 US Open final.',
    },
    {
      stage: 'Resolution',
      beat: 'He retires in 2006 to a standing ovation he answers with a confession of debt to the crowd, and pours himself into the school — the dragon’s boy, finally playing for himself.',
    },
  ],

  'born-a-crime': [
    {
      stage: 'The setting',
      beat: 'South Africa in the dying years of apartheid, a state that sorted every person by color and wrote the sorting into law — where a white Swiss father and a Black Xhosa mother could be jailed for the act that produced a son.',
    },
    {
      stage: 'Setup',
      beat: 'Because his existence is evidence of the crime, young Trevor is kept indoors in Johannesburg, walked in public by a light-skinned neighbor while his own mother follows at a distance like a stranger.',
    },
    {
      stage: 'Inciting event',
      beat: 'The book opens mid-air: his mother Patricia hurls them both from a moving minibus to escape a driver turning menacing, then stands over her bleeding son and tells him to thank God they got out.',
    },
    {
      stage: 'Rising action',
      beat: 'Raised on church three times every Sunday and his grandmother’s Soweto yard, Trevor learns the country’s real passport — language — and becomes a chameleon fluent in six tongues, at home in every group and belonging to none.',
    },
    {
      stage: 'Complication',
      beat: 'The hustles scale with him: bootleg CDs and a DJ crew in Alexandra township, a week in jail over a borrowed car he never explains to his mother — who lets him sit there to learn.',
    },
    {
      stage: 'Turning point',
      beat: 'Patricia marries Abel, a mechanic whose charm dissolves in drink, and the family acquires what the law will not name: a violent man the police keep sending home with a warning.',
    },
    {
      stage: 'Crisis',
      beat: 'The abuse escalates for years while every report dies at the station desk, and Trevor, grown, moves out carrying the guilt of leaving his mother and half-brothers inside it.',
    },
    {
      stage: 'The dilemma',
      beat: 'The book refuses to soften the trap: stay and absorb the danger, or leave with nowhere the law will protect them — a choice apartheid’s aftermath built into a million households.',
    },
    {
      stage: 'The climax',
      beat: 'Abel shoots Patricia in the head; the bullet threads nose and skull without touching brain or spine, and from her hospital bed she jokes that Trevor is now officially the best-looking one in the family.',
    },
    {
      stage: 'Falling action',
      beat: 'Abel pleads out to probation — the system failing her one last time — while Patricia, stitched and unbowed, goes back to work within the week.',
    },
    {
      stage: 'Resolution',
      beat: 'The memoir lands where it started, as a love letter: the languages, the comedy, the escape velocity — all of it launched by the woman who raised him like an arrow out of the circle of fire.',
    },
  ],

  'what-i-talk-about-when-i-talk-about-running': [
    {
      stage: 'The setting',
      beat: 'Tokyo at the turn of the 1980s: a smoky basement jazz bar in Sendagaya run by a young couple, its owner a voracious reader who has never written a word and expects to pour drinks for the rest of his life.',
    },
    {
      stage: 'Inciting event',
      beat: 'One April afternoon in 1978, watching a Yakult Swallows game, the crack of an American hitter’s double convinces Murakami — out of nowhere, with total certainty — that he can write a novel.',
    },
    {
      stage: 'Setup',
      beat: 'He writes at the kitchen table after closing time, wins a new-writer prize, and in 1982 makes the double decision the book rests on: sell the bar to write full time, and start running every day so the writing life doesn’t kill him.',
    },
    {
      stage: 'Rising action',
      beat: 'The memoir braids his training logs into a philosophy: a marathon a year, the muscles as work animals that must never be given an excuse, and the creed that pain is inevitable but suffering is optional.',
    },
    {
      stage: 'Turning point',
      beat: 'He runs the original course from Athens to Marathon alone in murderous summer heat for a magazine, counting roadkill and cursing the sun — and learns what the distance does to a body with no crowd to carry it.',
    },
    {
      stage: 'Complication',
      beat: 'Writing, he decides, runs on the same three fuels as distance running — talent, focus, endurance — and the last two can be trained, which is why a novelist of ordinary gifts keeps lacing up at 5 a.m.',
    },
    {
      stage: 'The dilemma',
      beat: 'In his late fifties the times slide no matter how he trains, and he faces the long-distance runner’s real question: how to keep faith with a practice the body is guaranteed to lose — how to age without quitting.',
    },
    {
      stage: 'The climax',
      beat: 'At the sixty-two-mile ultramarathon around Lake Saroma he runs through the wall into a trance on the far side of exhaustion — a revelation that permanently changes his relationship to running and leaves a long flatness, the runner’s blues, in its wake.',
    },
    {
      stage: 'Falling action',
      beat: 'He rebuilds enthusiasm sideways — triathlons, humiliating swim lessons, a return to the New York City Marathon — settling for effort over victory as the only contract worth signing.',
    },
    {
      stage: 'Resolution',
      beat: 'The book closes with the gravestone sentence he hopes to earn: that whatever else, he went the whole distance without ever dropping to a walk.',
    },
  ],

  'steve-jobs': [
    {
      stage: 'The setting',
      beat: 'The Santa Clara Valley before it was Silicon Valley: orchards giving way to garages and defense contractors, Homebrew hobbyists soldering in the suburbs — and in one tract house, an adopted boy being taught by his machinist father that the back of a fence deserves as much care as the front.',
    },
    {
      stage: 'Setup',
      beat: 'Jobs drifts through Reed College auditing calligraphy, drops acid, wanders India in search of a guru, and comes home convinced that intuition is as important as intellect — the liberal-arts-meets-technology creed Isaacson makes his thesis.',
    },
    {
      stage: 'Inciting event',
      beat: 'With Steve Wozniak — whose illegal "blue boxes" proved the two could build and sell mischief — he founds Apple in his parents’ garage in 1976 and prices the Apple I at $666.66.',
    },
    {
      stage: 'Rising action',
      beat: 'The Apple II makes them rich, a raid on Xerox PARC’s demos seeds the Macintosh, and Jobs runs its team under a pirate flag, demanding the impossible through what colleagues name the reality distortion field.',
    },
    {
      stage: 'Complication',
      beat: 'The gift has a shadow ledger: employees reduced to tears, a daughter, Lisa, denied for years even as a computer carries her name, and binary judgments — genius or shithead — handed down daily.',
    },
    {
      stage: 'Turning point',
      beat: 'In 1985 the board backs CEO John Sculley, the man Jobs recruited from Pepsi, and the founder is stripped of power in his own company at thirty.',
    },
    {
      stage: 'Crisis',
      beat: 'The wilderness decade nearly breaks him — NeXT builds beautiful computers nobody buys — until the animation studio he bought from George Lucas for a song releases Toy Story in 1995 and makes him a billionaire by the side door.',
    },
    {
      stage: 'Rising action',
      beat: 'Apple, ninety days from bankruptcy, buys NeXT in 1997 and gets Jobs back with it; "Think Different" airs, Jony Ive’s candy-colored iMac lands, and the turnaround begins.',
    },
    {
      stage: 'The dilemma',
      beat: 'The biography’s standing question sharpens with every triumph: were the cruelty and the genius one thing or two — could the man who made the products have made them kindly?',
    },
    {
      stage: 'The climax',
      beat: 'The devices remake four industries in a decade — iPod, iTunes, iPhone, iPad — while pancreatic cancer advances through a body whose owner spent nine crucial months fighting it with diets before consenting to surgery.',
    },
    {
      stage: 'Falling action',
      beat: 'Liver transplant, medical leaves, and a final keynote thinner each time; in August 2011 he hands Tim Cook the company and, that fall, reviews the yacht plans he knows he may never board.',
    },
    {
      stage: 'Resolution',
      beat: 'He dies in October 2011, having authorized the unvarnished book so his children would know him, and Isaacson leaves the last word to Jobs at the off switch — hoping, on balance, that it isn’t one.',
    },
  ],
  outliers: [
    {
      stage: 'The setting',
      beat: 'America at the height of its self-made mythology, where every success story is told the same way — lone genius, grit, bootstraps — and Gladwell opens somewhere unexpected: Roseto, a Pennsylvania town whose Italian immigrants barely got heart disease.',
    },
    {
      stage: 'Setup',
      beat: 'Roseto’s secret was nothing in the diet or the water; it was the community itself — and the book announces its method: to understand exceptional people, study their world, not their character.',
    },
    {
      stage: 'Inciting event',
      beat: 'Exhibit one is a roster of Canadian junior hockey stars, where a suspicious share of birthdays cluster in January through March — the cutoff-date accident that lets the relatively oldest boys get picked, coached, and compounded.',
    },
    {
      stage: 'Rising action',
      beat: 'Then the famous number: the Beatles logging brutal all-night sets in Hamburg clubs, and teenage Bill Gates with rare 1968 access to a time-shared terminal — both clearing ten thousand hours before their shot arrived.',
    },
    {
      stage: 'Complication',
      beat: 'Raw talent hits a ceiling: Chris Langan, with an IQ that embarrasses the scale, ends up on a horse farm while Robert Oppenheimer talks his way out of a poisoning attempt at Cambridge — the difference being practical intelligence, taught by class.',
    },
    {
      stage: 'Turning point',
      beat: 'Joe Flom and the Jewish takeover lawyers of New York show the full formula — demographic luck, despised work that became gold, and garment-district parents whose labor was meaningful — opportunity wearing the costume of merit.',
    },
    {
      stage: 'Complication',
      beat: 'The darkest chapter inverts the lens: Korean Air’s crash record traced not to machines but to cockpit culture, first officers hinting deferentially about fatal weather instead of saying "we are going to die."',
    },
    {
      stage: 'The dilemma',
      beat: 'If success is this dependent on hidden gifts of timing, culture, and access, the meritocratic story collapses — and the question becomes what society owes all the talent it never calls on.',
    },
    {
      stage: 'The climax',
      beat: 'The Korean Air story turns: retrained to speak English and speak up, the airline’s record becomes spotless — proof that the inputs of success can be engineered, which is the book’s real thesis.',
    },
    {
      stage: 'Falling action',
      beat: 'KIPP Academy in the Bronx applies the lesson deliberately, stretching the school year because summer vacation is where poor kids’ gains quietly evaporate.',
    },
    {
      stage: 'Resolution',
      beat: 'Gladwell closes the circle with his own grandmother’s journey out of Jamaica — a chain of lucky breaks, colonial accidents, and one store of opportunity after another, ending in his own byline.',
    },
    {
      stage: 'Aftermath',
      beat: 'The ten-thousand-hour rule escapes the book and hardens into folklore; Anders Ericsson, whose research it popularized, spends years objecting that deliberate practice was never a magic number.',
    },
  ],

  'the-tipping-point': [
    {
      stage: 'The setting',
      beat: 'The late 1990s, when New York’s crime statistics are falling off a cliff and nobody can say why — and a New Yorker writer proposes borrowing the mathematics of epidemics to explain how ideas, products, and behaviors spread.',
    },
    {
      stage: 'Inciting event',
      beat: 'The opening case is a shoe: Hush Puppies, a dying brand until a few dozen East Village kids adopted them as thrift-store chic — and the contagion reached designer runways inside two years.',
    },
    {
      stage: 'Rising action',
      beat: 'The first law: the Law of the Few. Paul Revere’s ride worked where William Dawes’s identical ride failed because Revere was a Connector; Market Mavens hoard and share information; Salesmen like Tom Gau persuade through sheer emotional contagion.',
    },
    {
      stage: 'Rising action',
      beat: 'The second law is Stickiness: Sesame Street discovered by the "distractor" screen which seconds of television children actually absorb, and Blue’s Clues out-engineered it by repeating the same episode five days straight.',
    },
    {
      stage: 'Turning point',
      beat: 'The third law, the Power of Context, claims environment trumps character — and its showpiece is New York’s subway, where scrubbing graffiti and stopping fare-beaters supposedly reversed a crime epidemic.',
    },
    {
      stage: 'Complication',
      beat: 'Context scales down too: the Rule of 150, drawn from Dunbar’s number and proved on the floor at Gore Associates, says groups lose their social glue past a hundred and fifty members.',
    },
    {
      stage: 'The dilemma',
      beat: 'The framework cuts both ways — if epidemics can be started deliberately by whoever finds the levers, who gets to pull them, and what happens when the tidy causal story turns out to be wrong?',
    },
    {
      stage: 'The climax',
      beat: 'The book stakes its biggest claim on the broken-windows account of New York’s turnaround — the most cited and, in time, most disputed passage Gladwell ever wrote.',
    },
    {
      stage: 'Falling action',
      beat: 'A closing case study on teen smoking tests the toolkit in reverse: why permanence-minded warnings fail, and why the "chippers" who smoke without addiction might hold the real lever.',
    },
    {
      stage: 'Resolution',
      beat: 'The lesson lands as an instruction: stop pushing on everything at once — find the few people, the sticky message, the small context shift, and tip the thing.',
    },
    {
      stage: 'Aftermath',
      beat: 'Criminologists spent two decades dismantling the broken-windows chapter, and in 2024 Gladwell returned with Revenge of the Tipping Point, conceding how much the original story oversimplified.',
    },
  ],

  'made-to-stick': [
    {
      stage: 'The setting',
      beat: 'Corporate America drowning in forgettable communication — mission statements, slide decks, strategy memos — while a fake story about waking up in a bathtub of ice missing a kidney travels the world without a marketing budget.',
    },
    {
      stage: 'Inciting event',
      beat: 'The Heath brothers pose the question that organizes the book: why do urban legends outcompete important truths, and can the important truths be rebuilt to win?',
    },
    {
      stage: 'Rising action',
      beat: 'Their answer is an acronym, SUCCESs, opening with Simple — finding the core the way Southwest Airlines runs everything through "THE low-fare airline," and the way commanders distill orders into a single intent that survives contact.',
    },
    {
      stage: 'Rising action',
      beat: 'Unexpected means breaking a pattern and opening a gap: the journalism teacher who lets students write dutiful leads, then announces the real lead — "There will be no school Thursday" — and Nora Ephron never forgets it.',
    },
    {
      stage: 'Complication',
      beat: 'Concrete and Credible carry the middle: Aesop’s sour grapes outliving empires, teachers explaining Velcro by its hooks and loops, and Barry Marshall, disbelieved about ulcers, drinking a beaker of the bacteria to end the argument.',
    },
    {
      stage: 'Turning point',
      beat: 'Emotional pivots on the Mother Teresa principle — "If I look at the mass I will never act" — proved by the Rokia study, where a single girl’s story opened wallets that numbing statistics had closed.',
    },
    {
      stage: 'The dilemma',
      beat: 'Against all six weapons stands one enemy: the Curse of Knowledge. In the tappers-and-listeners experiment, people tapping famous songs expected half their listeners to guess the tune; one in forty did. Once you know, you cannot imagine not knowing.',
    },
    {
      stage: 'The climax',
      beat: 'The book’s turn is that stickiness is not a gift but a craft — the curse can be beaten by anyone willing to run their message through the checklist instead of trusting their own expert ears.',
    },
    {
      stage: 'Falling action',
      beat: 'Stories close the framework as flight simulators for the mind — Jared losing weight on Subway sandwiches becomes a national campaign precisely because it is a plot, not a claim.',
    },
    {
      stage: 'Resolution',
      beat: 'The epilogue hands over the toolkit: spot the core, find the gap, make it concrete, borrow credibility, make them feel, tell the story — communication as engineering rather than inspiration.',
    },
  ],

  range: [
    {
      stage: 'The setting',
      beat: 'A culture sold on the head start: Tiger Woods putting at two, tiger parenting, ten thousand hours — and Epstein opens by setting that legend beside Roger Federer, who bounced between sports for years and touched a racket seriously late.',
    },
    {
      stage: 'Inciting event',
      beat: 'The scandal of the data arrives early: elite athletes usually sample widely and specialize late, and the Tiger path — celebrated everywhere — is statistically the exception.',
    },
    {
      stage: 'Rising action',
      beat: 'Psychologist Robin Hogarth’s distinction organizes everything: golf and chess are "kind" domains with clear rules and instant feedback, where the Polgár sisters could be engineered into grandmasters — but most of life is "wicked," with feedback that is slow, missing, or lying.',
    },
    {
      stage: 'Complication',
      beat: 'In wicked domains, breadth wins: Kepler cracked planetary motion by reasoning through analogies to light, smells, and boats, and the research shows forecasting improves with people who know a little about a lot.',
    },
    {
      stage: 'Turning point',
      beat: 'The career data lands the same way — match quality beats head starts, Van Gogh failed at five vocations before painting, and economists find late specializers catch up fast because they picked work that actually fits.',
    },
    {
      stage: 'The dilemma',
      beat: 'The book’s standing tension: early specialization visibly compounds skill while sampling looks like falling behind — so how long should a person wander when the scoreboard only rewards the head start?',
    },
    {
      stage: 'The climax',
      beat: 'The argument peaks where expertise turns lethal: NASA’s Challenger engineers, trapped inside their own quantitative culture, could not act on what their numbers failed to show — the experienced firefighters’ lesson about "dropping your tools" applied to a spacecraft.',
    },
    {
      stage: 'Falling action',
      beat: 'The counter-gallery follows — InnoCentive paying outsiders to solve problems that stumped insiders, and Nintendo’s Gunpei Yokoi building the Game Boy from deliberately dated, well-understood technology.',
    },
    {
      stage: 'Resolution',
      beat: 'Epstein’s closing counsel is Hesselbein-shaped and patient: plan short-term, experiment like a scientist, and compare yourself to yesterday, not to the prodigies who never sampled at all.',
    },
    {
      stage: 'Aftermath',
      beat: 'Range became the public rebuttal to the ten-thousand-hour gospel — Epstein and Gladwell argued it out on stage, and Gladwell partly conceded.',
    },
  ],

  'the-art-of-thinking-clearly': [
    {
      stage: 'The setting',
      beat: 'The world as a minefield of bad decisions: a Swiss novelist turned entrepreneur, tired of watching himself and everyone else step on the same mines, compiles the private checklist of reasoning errors he kept for his own use.',
    },
    {
      stage: 'Inciting event',
      beat: 'The book opens with survivorship bias — Rome’s forgotten graveyard of failed writers behind every celebrated one — announcing the method: one bias, three pages, no sermon, ninety-nine times.',
    },
    {
      stage: 'Rising action',
      beat: 'The early entries strip comforting illusions: the swimmer’s body illusion (we confuse selection criteria with results), social proof (laugh tracks work on everyone), and the it-gets-worse-before-it-gets-better lie beloved of consultants.',
    },
    {
      stage: 'Complication',
      beat: 'The middle chapters hunt costlier game — sunk cost keeping the Concorde flying at a loss for decades, authority bias marching subjects through Milgram’s shock experiments, story bias smoothing jagged facts into tidy plots.',
    },
    {
      stage: 'Turning point',
      beat: 'A theme assembles across entries: most errors are not stupidity but ancient software — heuristics tuned for the savannah misfiring in a world of statistics, markets, and news feeds.',
    },
    {
      stage: 'The dilemma',
      beat: 'The honest problem the book sets is that knowing the catalog does not disable it — the biases fire automatically, in experts as reliably as amateurs — so what good is a list you cannot obey?',
    },
    {
      stage: 'The climax',
      beat: 'Dobelli’s answer is via negativa: clear thinking is subtractive. You will not out-reason your wiring, but you can identify the few decisions that matter and eliminate the known errors from those — good judgment as the absence of folly.',
    },
    {
      stage: 'Falling action',
      beat: 'The closing entries turn practical and brisk — beware forecasts, ignore the news cycle, distrust your own reasons after the fact — less philosophy than a pilot’s pre-flight checklist.',
    },
    {
      stage: 'Resolution',
      beat: 'The epilogue concedes the limit cheerfully: use the checklist for consequential choices, and let intuition fly the rest of life unbothered.',
    },
    {
      stage: 'Aftermath',
      beat: 'The book sold in the millions across Europe — and drew a public attribution dispute in 2013, when Nassim Taleb accused it of leaning too closely on his ideas, a charge Dobelli contested.',
    },
  ],

  grit: [
    {
      stage: 'The setting',
      beat: 'West Point in July, during the initiation gauntlet called Beast Barracks, where the Army’s own admissions scores cannot predict which meticulously selected cadets will quit within weeks — the puzzle that launches Duckworth’s research.',
    },
    {
      stage: 'Inciting event',
      beat: 'A McKinsey consultant turned seventh-grade math teacher notices her most talented students are not her highest achievers, quits for a psychology PhD, and goes hunting for the trait that separates finishers from starters.',
    },
    {
      stage: 'Rising action',
      beat: 'Her Grit Scale — passion plus perseverance for long-term goals — outpredicts entrance scores at Beast Barracks, survival in the National Spelling Bee, and sales-job retention, and the effort claim gets formalized: effort counts twice.',
    },
    {
      stage: 'Complication',
      beat: 'Talent, she argues, seduces us anyway — studies show we secretly prefer "naturals" to "strivers" even when the work is identical — which is why effort’s double weight keeps getting ignored.',
    },
    {
      stage: 'Turning point',
      beat: 'Grit turns out to have an anatomy that develops in order: interest discovered through play, deliberate practice of the Ericsson kind, purpose that connects the work to other people, and hope — the learned kind that gets up again.',
    },
    {
      stage: 'The dilemma',
      beat: 'The hard question the book must answer: when is quitting wisdom rather than weakness — and how do you preach perseverance without telling people to grind forever at the wrong thing?',
    },
    {
      stage: 'The climax',
      beat: 'Duckworth’s resolution is hierarchical: goals form a pyramid, and grit applies to the top — the life philosophy — while lower goals can and should be abandoned freely whenever they stop serving it.',
    },
    {
      stage: 'Falling action',
      beat: 'The growing-grit chapters turn outward: the Hard Thing Rule at her own dinner table (everyone picks a hard thing, nobody quits mid-season), wise parenting that is demanding and supportive at once, and Pete Carroll’s Seahawks building a culture of grit.',
    },
    {
      stage: 'Resolution',
      beat: 'She closes with the finding that grit grows with age and can be cultivated from inside and out — character, in her telling, is built like a skill, not issued like a trait.',
    },
    {
      stage: 'Aftermath',
      beat: 'Grit became education policy overnight and then a replication-era battleground — later analyses found its predictive power more modest than the fame, a caveat Duckworth herself has acknowledged.',
    },
  ],

  'the-inner-game-of-tennis': [
    {
      stage: 'The setting',
      beat: 'California tennis courts in the early 1970s, where a Harvard-educated club pro keeps noticing the same strange thing: his students’ bodies already know what to do — until they start trying.',
    },
    {
      stage: 'Inciting event',
      beat: 'Gallwey stops giving corrections and starts watching: a player berating himself mid-rally is clearly two people — and the book names them Self 1, the chattering teller, and Self 2, the doer being told.',
    },
    {
      stage: 'Rising action',
      beat: 'Every match, he argues, is two games — the outer one against the opponent and the inner one against your own interference — and the inner one decides how much of your actual ability shows up.',
    },
    {
      stage: 'Complication',
      beat: 'The standard cures make it worse: trying harder tightens exactly the muscles that need to be loose, and each self-instruction ("racket back early!") adds interference in the name of removing it.',
    },
    {
      stage: 'Turning point',
      beat: 'The method emerges as redirection, not discipline: give Self 1 a harmless job — watch the ball’s seams, say "bounce" and "hit" at those instants — and Self 2, unsupervised, quietly fixes the stroke.',
    },
    {
      stage: 'The dilemma',
      beat: 'The paradox the book must resolve: improvement seems to require judgment, yet judgment is the interference — how do you get better without evaluating every shot as good or bad?',
    },
    {
      stage: 'The climax',
      beat: 'The answer is nonjudgmental awareness — observe what the ball and body actually do, the way a gardener trusts a rose seed, and change happens without being commanded; trust in Self 2 is the whole secret.',
    },
    {
      stage: 'Falling action',
      beat: 'Even competition gets reframed: the opponent is a gift, the way a surfer wants the big wave — the harder the obstacle, the more of yourself it summons, and winning matters most when it matters least.',
    },
    {
      stage: 'Resolution',
      beat: 'The inner game generalizes beyond the baseline — focus, trust, and quiet attention as a practice for any performance under pressure.',
    },
    {
      stage: 'Aftermath',
      beat: 'The little tennis book seeded an industry: Gallwey spun up Inner Game sequels for golf, music, and work, and Timothy Whitmore-school business coaching — including the GROW model — traces straight back to it.',
    },
  ],

  'talk-like-ted': [
    {
      stage: 'The setting',
      beat: 'The TED stage at its cultural peak — eighteen-minute talks drawing billions of views — and a communications coach asking what, measurably, the most-watched speakers do that the rest of us don’t.',
    },
    {
      stage: 'Inciting event',
      beat: 'Gallo analyzes more than five hundred TED talks and interviews the speakers and brain scientists behind them, distilling everything to nine secrets under three headings: emotional, novel, memorable.',
    },
    {
      stage: 'Rising action',
      beat: 'The emotional third opens with passion and story: Aimee Mullins reframing her prosthetics as superpowers, and Bryan Stevenson — the talk with the longest standing ovation — spending sixty-five percent of his time on stories about his grandmother.',
    },
    {
      stage: 'Complication',
      beat: 'Delivery gets the drill-sergeant treatment: Jill Bolte Taylor’s stroke talk rehearsed two hundred times, pacing near conversational speed, gestures matched to conviction — spontaneity, it turns out, is manufactured.',
    },
    {
      stage: 'Turning point',
      beat: 'The novelty section pivots on the brain’s hunger for the new: teach one genuinely fresh thing, then deliver a jaw-dropping moment — Bill Gates releasing live mosquitoes into the auditorium to make malaria unignorable.',
    },
    {
      stage: 'The dilemma',
      beat: 'The book’s tension is authenticity under technique: if every gesture is rehearsed and every story engineered, what separates mastery from manipulation — and can a formula produce a genuine voice?',
    },
    {
      stage: 'The climax',
      beat: 'Gallo’s resolution is the eighteen-minute constraint itself: limits force clarity, and the craft exists to free the speaker’s real passion rather than fake it — rehearse until the technique disappears.',
    },
    {
      stage: 'Falling action',
      beat: 'The memorable third closes the checklist — multisensory slides over bullet points, humor without jokes, and staying ruthlessly in your own lane.',
    },
    {
      stage: 'Resolution',
      beat: 'The final chapters send the reader off with the working formula: one idea worth spreading, wrapped in story, delivered with practiced ease inside eighteen minutes.',
    },
    {
      stage: 'Aftermath',
      beat: 'The book became the standard manual for conference speaking — even as one of its showcase talks, Amy Cuddy’s power pose, became a replication-crisis cautionary tale.',
    },
  ],

  'the-art-of-war': [
    {
      stage: 'The setting',
      beat: 'China in the era of the Warring States, when rival kingdoms bled themselves white in endless campaigns and a general’s advice could be worth more than an army — the world that produced Master Sun’s thirteen chapters.',
    },
    {
      stage: 'Setup',
      beat: 'The treatise opens by declaring war the gravest business a state can undertake, to be weighed through five factors — the Way, heaven, earth, command, and method — and never entered lightly.',
    },
    {
      stage: 'Inciting event',
      beat: 'Then the thesis that detonates everything after it: all warfare is based on deception — appear weak when strong, near when far, and win the battle before it is fought.',
    },
    {
      stage: 'Rising action',
      beat: 'The economics follow hard: prolonged war bankrupts the state, so speed beats perfection, and a clever general eats the enemy’s provisions rather than hauling his own.',
    },
    {
      stage: 'Turning point',
      beat: 'The hierarchy of victories overturns the whole heroic tradition: supreme excellence is not winning a hundred battles but breaking the enemy’s resistance without fighting — attack plans first, alliances second, armies last, cities never.',
    },
    {
      stage: 'Complication',
      beat: 'The middle chapters become a physics of conflict — direct and indirect forces combining endlessly, energy like a drawn crossbow, and the army that, like water, has no constant shape and strikes emptiness rather than fullness.',
    },
    {
      stage: 'The dilemma',
      beat: 'The text’s standing tension: a commander must know himself and know the enemy, yet war is fog and feint by definition — how do you act decisively inside a contest built on mutual deception?',
    },
    {
      stage: 'The climax',
      beat: 'The answer compounds across chapters into the formula later ages quote: know the enemy and know yourself, and in a hundred battles you will never be in peril — intelligence, not valor, is the decisive weapon.',
    },
    {
      stage: 'Falling action',
      beat: 'The closing chapters get unsentimental about means — terrain and the nine situations, when to disobey a ruler’s orders, fire attacks, and a whole chapter on spies, the cheapest instrument of victory.',
    },
    {
      stage: 'Resolution',
      beat: 'The treatise ends where it began, with restraint: move only when there is advantage, for a kingdom once destroyed cannot be restored, nor the dead brought back to life.',
    },
    {
      stage: 'Aftermath',
      beat: 'Bamboo slips unearthed at Yinqueshan in 1972 confirmed the text’s antiquity, and its afterlife keeps widening — from Mao’s campaigns to boardrooms, courtrooms, and locker rooms.',
    },
  ],
  confessions: [
    {
      stage: 'The setting',
      beat: 'Roman North Africa in the late fourth century, a provincial world of ambitious schoolmasters, fervent sects, and one relentless Christian mother — all addressed, decades later, directly to God by the bishop remembering it.',
    },
    {
      stage: 'Setup',
      beat: 'Augustine grows up in Thagaste under Monica’s prayers and his father’s ambitions, a brilliant boy beaten for preferring games to Greek, already expert at wanting the wrong things.',
    },
    {
      stage: 'Inciting event',
      beat: 'The pear tree sets the book’s deepest question: he and a gang steal fruit they don’t want and throw it to pigs, and the grown Augustine circles the memory, appalled — sin, it seems, can be loved for its own sake.',
    },
    {
      stage: 'Rising action',
      beat: 'Student Carthage is a "cauldron of illicit loves"; he takes a concubine who bears his son Adeodatus, and at nineteen a now-lost dialogue of Cicero, the Hortensius, sets him on fire for wisdom itself.',
    },
    {
      stage: 'Complication',
      beat: 'Nine years go to the Manichees and their tidy explanation of evil, until the sect’s celebrated teacher Faustus arrives and proves charming, eloquent, and empty — a decisive disappointment.',
    },
    {
      stage: 'Turning point',
      beat: 'Career moves him to Rome, where his students cheat him, then to a professorship in Milan, where he goes to hear Bishop Ambrose for the rhetoric and stays for the meaning — scripture read as depth, not crudity.',
    },
    {
      stage: 'Crisis',
      beat: 'His mother arranges a respectable marriage, and the woman who shared his life for fifteen years is dismissed to Africa — "my heart was torn and wounded and dripping blood" — while he prays the prayer he became famous for: make me chaste, but not yet.',
    },
    {
      stage: 'The dilemma',
      beat: 'Intellectually convinced and still unable to move, he diagnoses the condition precisely: not two natures warring, as the Manichees taught, but one divided will — he commands himself and is not obeyed.',
    },
    {
      stage: 'The climax',
      beat: 'In a Milan garden, weeping under a fig tree, he hears a child’s voice chanting "take and read," opens Paul’s epistle to the Romans at random, and the struggle ends in a sentence — all doubt, he writes, melted away.',
    },
    {
      stage: 'Falling action',
      beat: 'He resigns his chair, is baptized by Ambrose at Easter alongside Adeodatus and his friend Alypius, and at a window in Ostia shares with Monica a momentary ascent that touches eternal wisdom — days before her death there at fifty-six.',
    },
    {
      stage: 'Resolution',
      beat: 'The story answers the prayer of its first page — the restless heart finding at last the rest it was made for — the autobiography resolved as a single long homecoming.',
    },
    {
      stage: 'Aftermath',
      beat: 'Then the book does something no book had done: Books X through XIII leave narrative for the mysteries of memory, time, and creation — the invention of introspective autobiography, still being imitated.',
    },
  ],

  'the-interior-castle': [
    {
      stage: 'The setting',
      beat: 'Spain in 1577, the Inquisition reading over every mystic’s shoulder, where a sixty-two-year-old Carmelite reformer — foundress of a dozen convents, under obedience to write — is handed the task of explaining prayer to her nuns.',
    },
    {
      stage: 'Inciting event',
      beat: 'Teresa receives her organizing image: the soul as a crystalline castle of many rooms arranged in seven rings around the King who dwells innermost — and prayer is the only gate in.',
    },
    {
      stage: 'Rising action',
      beat: 'The first three mansions map the active life anyone can walk: getting free of the snakes and lizards that crowd the outer courtyard, persevering in prayer, and settling into disciplined, respectable virtue.',
    },
    {
      stage: 'Complication',
      beat: 'At the fourth mansion the rules change: her image of two fountains separates the consolations we can produce by effort from the spiritual water that rises at the source — which no technique can force.',
    },
    {
      stage: 'Turning point',
      beat: 'The fifth mansion gets her homeliest figure, the silkworm: the busy worm spins its own cocoon, dies inside it, and what emerges is a white butterfly that can never crawl back to being a worm.',
    },
    {
      stage: 'Crisis',
      beat: 'The sixth mansion is betrothal and ordeal together — raptures and locutions arriving alongside gossip, chronic illness, and confessors who pronounce the whole thing delusion, trials she reports from experience.',
    },
    {
      stage: 'The dilemma',
      beat: 'Running beneath every chapter is the discernment problem that could cost her everything: with the Inquisition suspicious of visionary women, how does one tell genuine favors from imagination or deception — and write about it safely?',
    },
    {
      stage: 'The climax',
      beat: 'In the seventh mansion the journey ends in spiritual marriage: the soul’s union with God like rain falling into a river, or two candles whose flames join — no longer visits, but a shared life at the castle’s center.',
    },
    {
      stage: 'Falling action',
      beat: 'Her test for all of it is ruthlessly practical: genuine union shows itself in humility and in love of neighbor you can observe, not in raptures you can only report.',
    },
    {
      stage: 'Resolution',
      beat: 'The book closes with Martha and Mary working together — contemplation feeding service — and her reminder that the Lord walks among the pots and pans.',
    },
    {
      stage: 'Aftermath',
      beat: 'Written in a few months between obediences, the Castle became the summit of Spanish mysticism, and four centuries later Teresa was named the first woman Doctor of the Church.',
    },
  ],

  'the-seven-storey-mountain': [
    {
      stage: 'The setting',
      beat: 'Europe and America between the wars, seen from a rootless artistic family — born in France in 1915 to a New Zealand painter and an American mother, Merton is orphaned young and raised in transit among schools, relatives, and borrowed homes.',
    },
    {
      stage: 'Setup',
      beat: 'By Cambridge he is clever, unmoored, and living hard; a year that ends in unnamed disgrace gets him shipped to his grandparents in New York and a fresh start at Columbia.',
    },
    {
      stage: 'Inciting event',
      beat: 'At Columbia — amid communism flirtations, jazz, and the circle around professor Mark Van Doren — a book knocks him sideways: Gilson’s explanation of God as pure being dissolves his caricature of belief.',
    },
    {
      stage: 'Rising action',
      beat: 'The reading compounds — Huxley on mysticism, Hopkins’s poems, Blake — and a Hindu monk named Bramachari gives the strange advice that redirects him: read the Christian classics, Augustine and the Imitation.',
    },
    {
      stage: 'Turning point',
      beat: 'In 1938 he is baptized a Catholic, and the hunger immediately outgrows the conversion: Mass is not enough, teaching is not enough — he wants to give everything, and begins to circle the priesthood.',
    },
    {
      stage: 'Crisis',
      beat: 'The Franciscans accept him, then turn him away after he confesses the full truth of his past; shattered, he takes a teaching post at a Franciscan college and lives like a monk without a monastery.',
    },
    {
      stage: 'The dilemma',
      beat: 'A Holy Week retreat at Gethsemani in Kentucky sets the true choice: Harlem’s Friendship House and a writer’s life in the world, or the Trappists’ silence, poverty, and anonymity — the vocation that would cost him his name.',
    },
    {
      stage: 'The climax',
      beat: 'Days after Pearl Harbor, in December 1941, he gives away everything he owns, rides the train to Kentucky, and knocks at the gatehouse of the strictest order he knows — the world closing behind him like water.',
    },
    {
      stage: 'Falling action',
      beat: 'Inside, the irony ripens: the man who renounced authorship is ordered by his abbot to write, and Brother Louis produces the autobiography of Thomas Merton, the self he thought he had buried.',
    },
    {
      stage: 'Resolution',
      beat: 'The book ends not in arrival but in deeper summons — the Latin envoi declaring the end of the book and not of the seeking.',
    },
    {
      stage: 'Aftermath',
      beat: 'Published in 1948, the memoir stunned its publisher by selling in the hundreds of thousands and sent a generation of restless veterans knocking at monastery doors across America.',
    },
  ],

  'the-brothers-karamazov': [
    {
      stage: 'The setting',
      beat: 'A shabby provincial Russian town in the 1860s, orbiting the buffoonish sensualist Fyodor Karamazov and the monastery at its edge — a world where the questions argued in taverns are God, freedom, and what everything permits.',
    },
    {
      stage: 'Setup',
      beat: 'Three sons converge on the father who neglected them all: Dmitri the soldier, all appetite and honor; Ivan the cold intellectual; Alyosha the novice monk — plus Smerdyakov, the epileptic cook rumored to be a fourth.',
    },
    {
      stage: 'Inciting event',
      beat: 'A family peace council in Elder Zosima’s cell collapses into scandal, and the old monk does the inexplicable: he kneels and bows to the ground before Dmitri — to the suffering, he later explains, that is coming.',
    },
    {
      stage: 'Rising action',
      beat: 'Father and eldest son circle the same inheritance and the same woman, Grushenka, while Dmitri is betrothed to Katerina and carrying, sewn in a rag around his neck, half of the three thousand rubles he stole from her.',
    },
    {
      stage: 'Complication',
      beat: 'In a tavern, Ivan gives Alyosha his rebellion — the catalog of tortured children and the ticket respectfully returned — and then his poem of the Grand Inquisitor, who corrects Christ’s cruel gift of freedom with bread and authority.',
    },
    {
      stage: 'Turning point',
      beat: 'Zosima dies, and his body’s premature corruption scandalizes the faithful who expected a miracle; Alyosha reels, visits Grushenka, and recovers his faith at the dreamed wedding at Cana — then Ivan, departing, leaves Smerdyakov a sentence that sounds like permission.',
    },
    {
      stage: 'Crisis',
      beat: 'On a frantic night of jealousy, Dmitri grabs a brass pestle, scales his father’s fence, and flees after striking down the old servant Grigory — then appears at Mokroe, bloodstained and suddenly flush, feasting with Grushenka as the police arrive.',
    },
    {
      stage: 'The dilemma',
      beat: 'Every visible fact convicts Dmitri of his father’s murder while the truth runs underground: Smerdyakov killed him in the window Ivan’s ideas opened — so whose crime is it, the hand’s or the argument’s?',
    },
    {
      stage: 'The climax',
      beat: 'In three visits Smerdyakov confesses to Ivan and returns the stolen money, saying he was only the instrument of "everything is permitted"; he dies by his own hand that night, and Ivan, visited by a shabby devil, breaks down testifying.',
    },
    {
      stage: 'Falling action',
      beat: 'At trial, Katerina produces Dmitri’s drunken letter and the defense’s brilliance fails; the peasants, as the chapter title says, stand up for themselves, and the innocent man is convicted.',
    },
    {
      stage: 'Resolution',
      beat: 'Dmitri accepts suffering as purification while an escape to America is quietly plotted, and the novel ends at a boy’s funeral stone with Alyosha and the schoolboys — remember this kindness, hurrah for Karamazov.',
    },
    {
      stage: 'Aftermath',
      beat: 'Dostoevsky planned a sequel with Alyosha at its center and died months after publication — the unfinished cathedral became, by wide consent, the finished masterpiece.',
    },
  ],

  'the-imitation-of-christ': [
    {
      stage: 'The setting',
      beat: 'The Low Countries in the early 1400s, among the Brethren of the Common Life — a lay revival of simple, practical piety — where Thomas à Kempis spends seventy years in one monastery at Mount St. Agnes, copying scripture and writing.',
    },
    {
      stage: 'Inciting event',
      beat: 'The book opens by picking its fight with the learned age around it: what good is lofty discourse on the Trinity if you lack humility — better to feel contrition than define it.',
    },
    {
      stage: 'Rising action',
      beat: 'Book One’s counsels strip life to essentials: distrust the world’s praise, avoid needless business, keep silence, remember death — the cell, faithfully kept, grows sweet.',
    },
    {
      stage: 'Complication',
      beat: 'Book Two moves the battlefield inward — the kingdom of God is within you — and warns how few love the cross when consolation dries up: many follow Jesus to the breaking of bread, few to the drinking of the chalice.',
    },
    {
      stage: 'Turning point',
      beat: 'Book Three changes the very form: the treatise becomes a dialogue, Christ and the disciple trading voices, doctrine dissolving into direct address — speak, Lord, for your servant is listening.',
    },
    {
      stage: 'The dilemma',
      beat: 'The conversation keeps returning to one knot: nature seeks its own comfort in everything, even in devotion — how can a self-seeking creature learn to love God for God, and not for the sweetness?',
    },
    {
      stage: 'The climax',
      beat: 'The answer is the royal road of the holy cross: take up what you would flee, and the burden carries you — the book’s hardest saying and its center of gravity.',
    },
    {
      stage: 'Falling action',
      beat: 'Grace and nature are anatomized like two currents in one heart, and the disciple is taught to stand free of consolations and desolations alike.',
    },
    {
      stage: 'Resolution',
      beat: 'Book Four ends at the altar, a devout preparation for communion — the whole interior program gathered into one concrete act of receiving.',
    },
    {
      stage: 'Aftermath',
      beat: 'Circulating anonymously at first, it became the most printed Christian book after the Bible — thousands of editions, and a five-century argument over whether à Kempis wrote or only copied it.',
    },
  ],

  'its-kind-of-a-funny-story': [
    {
      stage: 'The setting',
      beat: 'Brooklyn in the mid-2000s, in the pressure cooker of a Manhattan executive-prep high school where admission felt like winning life — until the workload, the rankings, and the future turn into what Craig Gilner calls the Tentacles.',
    },
    {
      stage: 'Setup',
      beat: 'Fifteen-year-old Craig aced the entrance exam through a year of obsessive studying, then discovered everyone at Executive Pre-Professional is just as sharp; he stops eating, stops sleeping, and starts cycling — his word — instead of living.',
    },
    {
      stage: 'Inciting event',
      beat: 'Medication had helped once, so Craig, feeling fine, quit it — and one night the despair comes back with a force that makes the future feel unsurvivable, a crisis he recognizes, barely, as an emergency.',
    },
    {
      stage: 'The dilemma',
      beat: 'The choice beneath the whole novel: keep performing the capable student while sinking, or say the unsayable out loud and ask for help — with everything his school world calls weakness riding on it.',
    },
    {
      stage: 'Turning point',
      beat: 'He chooses to live: a late-night call to a crisis hotline, a walk to the nearest emergency room, and the words said plainly to a doctor — and because the teen ward is closed, Craig is admitted to Six North, the adult psychiatric floor.',
    },
    {
      stage: 'Rising action',
      beat: 'Five days on the ward remake his scale: a roommate who barely leaves bed, Armelio the self-appointed "president" of the floor, group sessions, terrible eggs — and Bobby, a grown man terrified of a housing interview, whom Craig quietly coaches and lends his dress shirt.',
    },
    {
      stage: 'Complication',
      beat: 'The outside leaks in: his best friend Aaron’s girlfriend Nia — the crush that helped knot the Tentacles — visits for the wrong reasons, and Craig starts sorting which people in his life are Anchors and which are pulling him under.',
    },
    {
      stage: 'Rising action',
      beat: 'In art therapy the fifth-grade memory surfaces — the maps he used to draw of imaginary cities — and the brain maps he draws now, profiles with streets and bridges for minds, are the first work in years that quiets him.',
    },
    {
      stage: 'The climax',
      beat: 'Craig feels the Shift he had been waiting for: not cured, but turned — he wants things again, starting with Noelle, the sharp, funny girl from the ward, and a future he chooses himself: leaving Executive Pre-Professional for an art school.',
    },
    {
      stage: 'Falling action',
      beat: 'He tells his parents the plan, trades numbers and promises with Noelle, says his goodbyes to Bobby and the floor — five days that rearranged what a good life has to look like.',
    },
    {
      stage: 'Resolution',
      beat: 'Discharged with treatment to continue and the Tentacles still real, Craig ends on a vow in the imperative — run, eat, draw, live — because he is not better, but he is alive, and that is the start.',
    },
  ],

  'the-suicidal-mind': [
    {
      stage: 'The setting',
      beat: 'Los Angeles in 1949, in the basement of the county coroner’s office, where a young VA psychologist named Edwin Shneidman, sent to retrieve two files, stumbles onto a vault of hundreds of suicide notes — and realizes no science of this suffering exists.',
    },
    {
      stage: 'Setup',
      beat: 'That accident becomes a career: Shneidman co-founds the first suicide prevention center in Los Angeles in 1958, coins the field’s vocabulary, and spends four decades asking what the dying were actually seeking.',
    },
    {
      stage: 'Inciting event',
      beat: 'Against the era’s habit of explaining suicide by diagnosis, demographics, or brain chemistry, the book stakes its claim: the drama is psychological, and the clinician’s first question should be "Where do you hurt?"',
    },
    {
      stage: 'Rising action',
      beat: 'He names the cause psychache — unbearable psychological pain born of thwarted needs — and grounds it in Henry Murray’s catalog: frustrated love, ruptured relationships, shamed self-image, broken control.',
    },
    {
      stage: 'Complication',
      beat: 'The ten commonalities assemble the anatomy: a search for a solution to unendurable pain, constriction of the mind to a single exit, hopelessness-helplessness, and communication of intention — patterns present across wildly different lives.',
    },
    {
      stage: 'Turning point',
      beat: 'Three long case studies anchor the theory in voices — survivors and the bereaved interviewed at length — so the book reads less like a textbook than like testimony with a scientist listening.',
    },
    {
      stage: 'The dilemma',
      beat: 'The clinical crux: in the constricted state, a person’s thinking narrows until only two options remain, perfect relief or nothing — and argument alone cannot widen a mind that pain has closed.',
    },
    {
      stage: 'The climax',
      beat: 'The reframe that organizes prevention: suicide is not a wish for death but a flight from intolerable pain — so reduce the pain even slightly, widen the options even by one, and the person chooses to live.',
    },
    {
      stage: 'Falling action',
      beat: 'The practical program follows — lower the temperature of the crisis, address the frustrated need behind the pain, take every communication seriously — tools meant for clinicians and families alike.',
    },
    {
      stage: 'Resolution',
      beat: 'The book closes as a summons to attention: despair speaks, usually in advance, and the listening Shneidman taught — institutionalized in today’s crisis lines and the 988 lifeline’s lineage — is itself the intervention.',
    },
  ],

  'reasons-to-stay-alive': [
    {
      stage: 'The setting',
      beat: 'Ibiza, 1999: a twenty-four-year-old Englishman at the end of a party-season summer, in a villa near a cliff, when depression and anxiety arrive together overnight — an ambush Matt Haig describes as his mind turning into a haunted house.',
    },
    {
      stage: 'Inciting event',
      beat: 'He comes to the edge of ending his life — and chooses, barely, to stay; the book exists, he writes, because of that margin, and it is addressed to anyone standing on it.',
    },
    {
      stage: 'Setup',
      beat: 'He retreats to his parents’ house in Newark with his girlfriend Andrea, where the illness shrinks his world to a sofa: panic at the front door, a trip to the corner shop for milk becoming an expedition he narrates like a polar crossing.',
    },
    {
      stage: 'Rising action',
      beat: 'The memoir breaks into fragments on purpose — lists, dialogues, two-page chapters — because that is the shape of the recovering mind, and between them Haig smuggles in the data: how common this is, how survivable, how badly we talk about it.',
    },
    {
      stage: 'Complication',
      beat: 'The stigma chapter does its work by inversion — the things people say to depressives set beside the same sentences said to cancer patients — and his own ambivalence about medication is left honest rather than resolved.',
    },
    {
      stage: 'Turning point',
      beat: 'The turn comes through small, repeatable things: running, sleep, sunlight, and above all reading and then writing — books as proof that other minds survived themselves, words as a rope ladder out.',
    },
    {
      stage: 'The dilemma',
      beat: 'The standing battle is epistemological: depression lies with total conviction — you will always feel this way, you are a burden — and the sufferer must decide whether to believe the feeling or the evidence that it passes.',
    },
    {
      stage: 'The climax',
      beat: 'The book stages its answer as conversations between Then Matt and Now Matt — the recovered self talking back across time to the one on the floor — living proof, in dialogue form, that the illness’s forever is a lie.',
    },
    {
      stage: 'Falling action',
      beat: 'The famous lists gather the practical residue: things that make it worse, things that help, reasons to stay — none of them heroic, all of them tested.',
    },
    {
      stage: 'Resolution',
      beat: 'Haig ends married to Andrea, still sometimes anxious, permanently changed — arguing that he feels life more intensely for having nearly left it, and that talking about this out loud is how the next person finds the door.',
    },
  ],

  'the-reason-i-jump': [
    {
      stage: 'The setting',
      beat: 'Japan in the mid-2000s, where a thirteen-year-old with autism severe enough to make speech nearly impossible attends school and carries, everywhere, a paper card printed with the hiragana alphabet.',
    },
    {
      stage: 'Setup',
      beat: 'Naoki Higashida communicates by pointing, character by character, at that alphabet grid while a transcriber writes — a slow, disputed, painstaking method that nonetheless produces sentences nobody expected he contained.',
    },
    {
      stage: 'Inciting event',
      beat: 'He organizes the book as fifty-eight questions people actually ask about him — Why do you talk so loudly? Why do you line up your toys? Why do you flap your fingers in front of your eyes? — and answers each from inside.',
    },
    {
      stage: 'Rising action',
      beat: 'The answers overturn assumptions one by one: repeated questions are not emptiness but a voice he cannot steer, meltdowns are grief at his own body’s disobedience, and memory comes to him as a pool of dots he must fish, not a line he can follow.',
    },
    {
      stage: 'Complication',
      beat: 'Between the answers he plants short fables — a boy mistaken for dead, a journey to a kingdom where everyone is the same — and the closing story, "I’m Right Here," about a ghost watching his grieving family, written to show he can imagine other minds.',
    },
    {
      stage: 'The dilemma',
      beat: 'The book’s central collision is between appearance and interior: a boy who cannot reliably say good morning is assumed to understand nothing — how do you prove a rich inner life through a body that keeps contradicting it?',
    },
    {
      stage: 'The climax',
      beat: 'The title question gets its answer: he jumps because the motion shakes loose the feeling trapped in his body — the jolt travels toward the sky, and for a moment the boy and his body agree.',
    },
    {
      stage: 'Turning point',
      beat: 'Years later, in Ireland, novelist David Mitchell and his wife K.A. Yoshida — parents of an autistic son — find the Japanese text, hear in it their own child, and translate it so the rest of the world can.',
    },
    {
      stage: 'Falling action',
      beat: 'The 2013 English edition becomes an international bestseller and, in 2020, an award-winning documentary, while researchers debate facilitated methods and how far one author can speak for a spectrum.',
    },
    {
      stage: 'Resolution',
      beat: 'The request the book ends on is modest and enormous at once: be patient, stay with us, and presume there is someone home — because, as Naoki keeps writing, he is right here.',
    },
  ],
};
