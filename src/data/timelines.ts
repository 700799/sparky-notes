import type { TimelineBeat } from './types';

/**
 * Story timelines, keyed by slug: the whole arc in 10–12 beats, opening with
 * "The setting" and marking exactly one "The dilemma" and one "The climax"
 * per book (the guide page highlights those stages). Merged into each book's
 * deepDive in `books.ts`.
 */
export const timelinesBySlug: Record<string, TimelineBeat[]> = {
  '1984': [
    {
      stage: 'The setting',
      beat: 'Airstrip One, once London, in the superstate of Oceania: a city of rotting Victorian housing, rationed Victory Gin, and two-way telescreens, where the Party watches everyone and the war with Eurasia — or is it Eastasia? — never ends.',
    },
    {
      stage: 'Inciting event',
      beat: 'In the one alcove of his flat the telescreen cannot see, Winston Smith opens an illegal diary and writes DOWN WITH BIG BROTHER, a crime he knows already carries a death sentence.',
    },
    {
      stage: 'Rising action',
      beat: 'Julia, a colleague he had taken for a Party zealot, slips him a note reading "I love you," and the two begin meeting in crowded squares and country clearings beyond the microphones.',
    },
    {
      stage: 'Rising action',
      beat: 'They rent the room above Mr. Charrington’s junk shop in the prole district — no telescreen, a glass paperweight, an old rhyme about church bells — and Winston reads Goldstein’s forbidden book aloud in bed.',
    },
    {
      stage: 'Turning point',
      beat: 'The Inner Party official O’Brien invites them to his flat, switches off his telescreen, pours real wine, and swears them into the Brotherhood, a resistance they must take entirely on faith.',
    },
    {
      stage: 'Crisis',
      beat: 'A voice speaks from behind the room’s picture: the shop was a trap and kindly Mr. Charrington is Thought Police. Boots on the stairs, the paperweight smashed on the hearth, the lovers seized mid-embrace.',
    },
    {
      stage: 'Complication',
      beat: 'In the white cells of the Ministry of Love, O’Brien reveals himself as interrogator and breaks Winston by degrees on the machines, holding up four fingers until Winston can honestly see five.',
    },
    {
      stage: 'The dilemma',
      beat: 'Winston will say anything they want, sign anything, accuse anyone — but inwardly he has not stopped loving Julia, and that last unconfiscated loyalty is the only self he has left to defend.',
    },
    {
      stage: 'The climax',
      beat: 'In Room 101, as the cage of starving rats is fitted toward his face, Winston screams "Do it to Julia!" — and the inner fortress falls.',
    },
    {
      stage: 'Falling action',
      beat: 'Released, plumped, and hollow, he meets Julia once in the bare March park; each admits betraying the other, and there is nothing further to say.',
    },
    {
      stage: 'Resolution',
      beat: 'At the Chestnut Tree Café a victory bulletin blares from the telescreen, and Winston, tracing 2 + 2 = 5 in the table dust, feels the long-resisted feeling finally arrive: he loves Big Brother.',
    },
  ],
  'crime-and-punishment': [
    {
      stage: 'The setting',
      beat: 'St. Petersburg in a stifling July of the 1860s: tenement staircases reeking of cabbage, taverns full of ruined clerks, and in a coffin-sized garret a brilliant ex-student, Rodion Raskolnikov, hiding from his landlady and his own ideas.',
    },
    {
      stage: 'Inciting event',
      beat: 'Pawning his father’s watch with the moneylender Alyona Ivanovna, Raskolnikov overhears a student in a tavern argue that killing the "vile" old woman would be arithmetic, not sin — his own secret theory spoken aloud by a stranger.',
    },
    {
      stage: 'Rising action',
      beat: 'A letter from his mother announces that his sister Dunya will marry the calculating lawyer Luzhin to fund Rodion’s career; the sacrifice enrages him, and the murder stops being a thought experiment.',
    },
    {
      stage: 'Turning point',
      beat: 'Learning Alyona will be alone the next evening, he takes an axe slung in a coat loop and kills her — then her meek sister Lizaveta, who walks in carrying a bundle, and who dies without raising a hand.',
    },
    {
      stage: 'Complication',
      beat: 'He grabs trinkets he never counts, buries them under a stone, and collapses into days of fever while his friend Razumikhin, his mother, and Dunya gather at his bedside and the painter Mikolka is arrested for his crime.',
    },
    {
      stage: 'Rising action',
      beat: 'The examining magistrate Porfiry Petrovich, who has read Raskolnikov’s article on extraordinary men, begins a smiling, evidence-free interrogation, while the predatory Svidrigailov arrives in the city trailing Dunya.',
    },
    {
      stage: 'Turning point',
      beat: 'Raskolnikov seeks out Sonya Marmeladova, driven to prostitution to feed her stepmother’s children, and asks her to read him the raising of Lazarus from her battered New Testament by candlelight.',
    },
    {
      stage: 'The dilemma',
      beat: 'Porfiry tells him plainly that he knows and that voluntary confession will soften the sentence: Raskolnikov must choose between carrying the theory to its icy end and conceding that he is not a Napoleon but a feverish young man who killed two women.',
    },
    {
      stage: 'The climax',
      beat: 'He confesses to Sonya, who tells him to kiss the crossroads earth and bow to the world he wronged; when Svidrigailov’s suicide closes his last bolt-hole, he climbs the police-station stairs and says, "It was I."',
    },
    {
      stage: 'Falling action',
      beat: 'The court, crediting his confession and his strange charities, gives him eight years in Siberia; through the first prison winter he remains proud, despised by the other convicts, sick with vanity rather than remorse.',
    },
    {
      stage: 'Resolution',
      beat: 'Sonya has followed him east, and one raw spring morning on the riverbank he falls weeping at her feet; seven years remain, but the stone has rolled from the tomb.',
    },
  ],
  'the-great-gatsby': [
    {
      stage: 'The setting',
      beat: 'Long Island, summer 1922: new money in West Egg facing old money in East Egg across the bay, jazz and bootleg gin in between, and halfway to the city a valley of ashes watched by the billboard eyes of Doctor T. J. Eckleburg.',
    },
    {
      stage: 'Inciting event',
      beat: 'Nick Carraway, renting the cottage beside an anonymous millionaire’s mansion, dines with his cousin Daisy and her husband Tom Buchanan — and that night sees his neighbor stretch both arms toward a green light across the water.',
    },
    {
      stage: 'Rising action',
      beat: 'At one of the mansion’s enormous parties Nick finally meets Jay Gatsby, and Jordan Baker supplies the key: Gatsby bought the house to be near Daisy, whom he loved as a penniless officer five years before.',
    },
    {
      stage: 'Turning point',
      beat: 'Gatsby arranges a reunion over tea at Nick’s cottage — rain, rehearsed casualness, a clock nearly knocked off the mantel — and then the tour of his house, where Daisy sobs into the heap of English shirts.',
    },
    {
      stage: 'Complication',
      beat: 'The affair blooms: Gatsby stops the parties, fires the staff for discretion, and tells Nick his plan to erase five years; Tom, who keeps Myrtle Wilson in a city flat, starts investigating where "Mr. Nobody from Nowhere" got his money.',
    },
    {
      stage: 'Crisis',
      beat: 'On the hottest day of the year the whole party takes two cars into Manhattan, and in a Plaza suite Tom names Gatsby’s bootlegging while Gatsby demands Daisy say she never loved her husband.',
    },
    {
      stage: 'The dilemma',
      beat: 'Daisy is caught between the man who asks for her whole past and the man who owns her whole world; "I did love him once — but I loved you too" is as far as she can go, and it is not far enough.',
    },
    {
      stage: 'Crisis',
      beat: 'Driving Gatsby’s yellow car home, Daisy hits and kills Myrtle outside Wilson’s garage without stopping; Gatsby resolves to take the blame and keeps vigil under Daisy’s window while, inside, the Buchanans sit over cold chicken, conspiring by instinct.',
    },
    {
      stage: 'The climax',
      beat: 'Pointed toward the yellow car by Tom, the unhinged George Wilson walks to West Egg and shoots Gatsby floating in his pool — the pool’s first use all summer — then kills himself in the grass.',
    },
    {
      stage: 'Falling action',
      beat: 'Nick cannot raise a funeral party: the Buchanans leave no forwarding address, Wolfsheim sends regrets, and only Gatsby’s father, clutching a boyhood self-improvement schedule, and one drunken party guest stand in the rain.',
    },
    {
      stage: 'Resolution',
      beat: 'Nick ends it with Jordan, shakes Tom’s hand rather than explain, and goes back West — closing with the green light, the orgastic future, and the boats borne back ceaselessly into the past.',
    },
  ],
  'to-kill-a-mockingbird': [
    {
      stage: 'The setting',
      beat: 'Maycomb, Alabama, in the mid-1930s: a tired cotton town where everybody knows everybody’s folks, the Depression keeps farmers paying in hickory nuts, and the Radley house stands shuttered on the Finches’ street.',
    },
    {
      stage: 'Inciting event',
      beat: 'Scout, Jem, and summer visitor Dill make a game of luring out the unseen Boo Radley — while their father Atticus accepts the case Maycomb will not forgive: defending Tom Robinson, a Black man accused of raping Mayella Ewell.',
    },
    {
      stage: 'Rising action',
      beat: 'Gifts appear in the Radley oak’s knothole — soap dolls, a watch, twine — until Nathan Radley cements it shut; the night Miss Maudie’s house burns, someone silently wraps a blanket around Scout’s shoulders.',
    },
    {
      stage: 'Complication',
      beat: 'The children learn what the town calls their father; Atticus shoots a rabid dog in the street with one round, and Mrs. Dubose, who insulted him from her porch, dies free of morphine with Jem unknowingly reading her through withdrawal.',
    },
    {
      stage: 'Turning point',
      beat: 'The night before trial, a mob from Old Sarum surrounds the jail where Atticus sits guard; Scout bursts in, picks out Walter Cunningham’s father, and talks to him about his boy until the men shuffle to their trucks.',
    },
    {
      stage: 'Rising action',
      beat: 'From the colored balcony beside Reverend Sykes, the children watch Atticus establish that Mayella was beaten on her right side, that Bob Ewell is left-handed, and that Tom’s left arm — mangled in a cotton gin — is useless.',
    },
    {
      stage: 'The dilemma',
      beat: 'Twelve white farmers must weigh what they saw proved against what Maycomb requires of them — a Black man’s word standing above a white family’s — and Atticus’s closing argument asks them, in the name of the court, to do the unthinkable.',
    },
    {
      stage: 'Crisis',
      beat: 'Guilty. Jem cries all the way home; the balcony rises in silence as Atticus passes below; and before the appeal is heard, Tom is shot seventeen times climbing the prison fence.',
    },
    {
      stage: 'Complication',
      beat: 'Though he won, Bob Ewell leaves the trial a public joke: he spits in Atticus’s face on the post-office corner, prowls Judge Taylor’s porch, and follows Tom’s widow Helen down the road.',
    },
    {
      stage: 'The climax',
      beat: 'Walking home from the Halloween pageant, Scout in her ham costume and Jem are attacked in the dark; there is a scuffle, a crunch of bone, and a stranger carries the unconscious Jem home — the pale man behind the door is Boo Radley.',
    },
    {
      stage: 'Falling action',
      beat: 'Ewell lies dead under the tree with a kitchen knife in his ribs, and Sheriff Tate closes the question over Atticus’s objections: Bob Ewell fell on his knife, because dragging Boo into the limelight would be a sin — like killing a mockingbird, Scout agrees.',
    },
    {
      stage: 'Resolution',
      beat: 'Scout walks Boo home, never to see him again, and standing on the Radley porch she sees two years of her own story from his window — as close as a child gets to climbing into another man’s skin.',
    },
  ],
  hamlet: [
    {
      stage: 'The setting',
      beat: 'Elsinore castle, Denmark, on a freezing midnight watch: the old king two months dead, his widow already remarried to his brother Claudius, young Fortinbras of Norway rattling the borders — and a silent armored ghost walking the battlements.',
    },
    {
      stage: 'Inciting event',
      beat: 'The ghost speaks to Prince Hamlet alone: Claudius poured poison in the sleeping king’s ear, and the son is sworn to revenge — "Remember me."',
    },
    {
      stage: 'Rising action',
      beat: 'Hamlet puts on an "antic disposition" that bewilders the court; Polonius diagnoses thwarted love for Ophelia, and the king imports Hamlet’s school friends Rosencrantz and Guildenstern as spies.',
    },
    {
      stage: 'The dilemma',
      beat: 'The spirit may be a devil baiting him toward damnation, and regicide on a ghost’s word is either sacred duty or mortal sin; between an oath he cannot drop and a certainty he cannot get, Hamlet stalls — "To be, or not to be" is the deadlock thinking out loud.',
    },
    {
      stage: 'Turning point',
      beat: 'Hamlet has traveling players perform "The Mousetrap," a restaging of the orchard murder, and Claudius rises white-faced and calls for lights — the confession Hamlet and Horatio were watching for.',
    },
    {
      stage: 'Complication',
      beat: 'Finding Claudius apparently at prayer, Hamlet sheathes his sword rather than send a shriven soul to heaven; minutes later, hearing a movement behind his mother’s arras, he stabs through the cloth and kills Polonius.',
    },
    {
      stage: 'Crisis',
      beat: 'Claudius ships Hamlet to England carrying sealed orders for his own beheading; Ophelia, her father killed by the man she loved, hands out rue and rosemary in her madness and drowns beneath the willow.',
    },
    {
      stage: 'Rising action',
      beat: 'Hamlet forges a new commission that sends Rosencrantz and Guildenstern to the English axe, returns via a pirate ship, and meets a gravedigger tossing up Yorick’s skull — just as Ophelia’s funeral procession arrives.',
    },
    {
      stage: 'Complication',
      beat: 'Claudius and the enraged Laertes fix a fencing exhibition: an unbated rapier, venom on its point, and a poisoned cup of wine as insurance.',
    },
    {
      stage: 'The climax',
      beat: 'Gertrude drinks the cup meant for her son; the poisoned blade cuts both duelists as they grapple and exchange weapons; dying, Laertes names the king, and Hamlet at last runs Claudius through and forces the dregs down his throat.',
    },
    {
      stage: 'Falling action',
      beat: 'Hamlet wrestles the poisoned cup from Horatio — "Absent thee from felicity awhile" — and commands him to live and report the story truly, giving his dying voice to Fortinbras.',
    },
    {
      stage: 'Resolution',
      beat: 'Fortinbras marches in to an emptied throne room, orders four captains to bear Hamlet like a soldier, and the rest is silence — except for Horatio’s telling, which is the play itself.',
    },
  ],
  macbeth: [
    {
      stage: 'The setting',
      beat: 'Scotland in civil war under King Duncan: thunder over blasted heaths, rebel heads on pikes, and a battlefield report of one general’s almost supernatural savagery in the king’s cause — Macbeth, Thane of Glamis.',
    },
    {
      stage: 'Inciting event',
      beat: 'Crossing the heath with Banquo, Macbeth meets three witches who hail him Glamis, Cawdor, and "king hereafter" — and promise Banquo his sons will reign; minutes later Duncan’s messengers confirm the second title.',
    },
    {
      stage: 'Rising action',
      beat: 'Lady Macbeth reads her husband’s letter, fears his nature is "too full o’ the milk of human kindness," and calls on spirits to unsex her — then learns Duncan sleeps under her roof that very night.',
    },
    {
      stage: 'The dilemma',
      beat: 'Duncan is Macbeth’s king, kinsman, and guest, a gracious man who has just honored him; weighing a murder that has "no spur but only vaulting ambition," Macbeth calls it off — and is scorched back into it by his wife’s contempt.',
    },
    {
      stage: 'Turning point',
      beat: 'Led by an air-drawn dagger, Macbeth kills the sleeping king, returns clutching the grooms’ daggers he was meant to plant, and cannot say "Amen"; Lady Macbeth smears the sleeping servants with blood herself.',
    },
    {
      stage: 'Complication',
      beat: 'Duncan’s sons flee and draw suspicion, Macbeth is crowned at Scone — and promptly hires murderers for Banquo and his boy Fleance, since the witches promised the crown to Banquo’s line; Fleance escapes into the night.',
    },
    {
      stage: 'Crisis',
      beat: 'Banquo’s gory ghost takes the king’s chair at the coronation banquet, and Macbeth’s raving before the assembled thanes cracks the regime open; Macduff refuses the summons and rides for the English court.',
    },
    {
      stage: 'Rising action',
      beat: 'The witches’ apparitions promise that none of woman born shall harm him and that he is safe till Birnam Wood comes to Dunsinane; thus insured, Macbeth has Macduff’s castle stormed and his wife and children slaughtered.',
    },
    {
      stage: 'Falling action',
      beat: 'Lady Macbeth sleepwalks through the castle rubbing invisible blood from her hands — "Out, damned spot" — and dies offstage, news her husband greets with "She should have died hereafter" and the tomorrow-and-tomorrow soliloquy.',
    },
    {
      stage: 'The climax',
      beat: 'Malcolm’s army advances behind cut branches — Birnam Wood walking — and in the last fight Macduff answers the charm: he was "from his mother’s womb untimely ripped," and Macbeth, refusing to yield, dies fighting a prophecy fulfilled.',
    },
    {
      stage: 'Resolution',
      beat: 'Macduff presents the usurper’s head, Malcolm is hailed king and promotes his thanes to earls, and Scotland files out to a coronation — over the bodies of "this dead butcher and his fiend-like queen."',
    },
  ],
  'romeo-and-juliet': [
    {
      stage: 'The setting',
      beat: 'Verona, where the Capulet and Montague households have been feuding so long nobody remembers why: servants bite thumbs in the square, brawls ignite on sight, and the Prince has run out of patience.',
    },
    {
      stage: 'Inciting event',
      beat: 'After a third street battle, the Prince decrees death for the next man who breaks the peace; that night Romeo, mooning over an indifferent Rosaline, is talked into crashing the Capulets’ masked feast.',
    },
    {
      stage: 'Turning point',
      beat: 'Across the crowded hall Romeo sees Juliet, and their first exchange falls naturally into a shared sonnet ending in a kiss; only afterward does each learn the other’s surname.',
    },
    {
      stage: 'Rising action',
      beat: 'From her balcony Juliet asks the dark why Romeo must be Romeo, he answers from the garden below, and by next afternoon Friar Laurence — hoping the match will bury the feud — marries them in secret.',
    },
    {
      stage: 'Crisis',
      beat: 'An hour into the marriage, Tybalt comes hunting Romeo, who refuses to fight his new kinsman; Mercutio takes up the challenge and is killed under Romeo’s restraining arm, cursing both houses as he dies.',
    },
    {
      stage: 'Complication',
      beat: 'Romeo kills Tybalt in fury and is banished on pain of death; after one hidden wedding night, he flees to Mantua while Lord Capulet, misreading his daughter’s grief, moves her marriage to Count Paris up to Thursday.',
    },
    {
      stage: 'The dilemma',
      beat: 'Juliet can commit bigamy with Paris, defy a father threatening to throw her into the street, or swallow the Friar’s vial — forty-two hours of counterfeit death in the family tomb, staked entirely on a letter reaching Romeo in time.',
    },
    {
      stage: 'Rising action',
      beat: 'She drinks alone, is mourned and entombed on her wedding morning — but plague quarantine stops the Friar’s letter, and the only news that reaches Mantua is Balthasar’s: Juliet is dead.',
    },
    {
      stage: 'The climax',
      beat: 'Romeo buys poison from a starving apothecary, kills the grieving Paris at the tomb door, drinks beside his warm, waking wife, and dies on a kiss — moments before Juliet stirs, finds the empty vial, and falls on his dagger.',
    },
    {
      stage: 'Falling action',
      beat: 'Summoned by the watch, Friar Laurence confesses the whole chain of good intentions over three bodies, and the Prince pronounces the verdict on the fathers: "all are punished."',
    },
    {
      stage: 'Resolution',
      beat: 'Capulet and Montague clasp hands in the tomb and pledge golden statues of each other’s child — the feud ended at exactly the price the Prologue named, a pair of star-crossed lovers.',
    },
  ],
  'pride-and-prejudice': [
    {
      stage: 'The setting',
      beat: 'Rural Hertfordshire around 1800, where the Bennets of Longbourn have five daughters, no son, and an estate entailed to a cousin — so a single man in possession of a good fortune moving into Netherfield Park is front-page news.',
    },
    {
      stage: 'Inciting event',
      beat: 'At the Meryton assembly the amiable Mr. Bingley is smitten with Jane Bennet, while his friend Mr. Darcy refuses to be introduced to Elizabeth, judging her "tolerable, but not handsome enough to tempt me" — inside her hearing.',
    },
    {
      stage: 'Rising action',
      beat: 'Thrown together at Netherfield while Jane lies ill, Elizabeth spars with Darcy, whose interest grows against his will; the charming militia officer Wickham then feeds her a history of Darcy’s cruelty that her stung pride swallows whole.',
    },
    {
      stage: 'Complication',
      beat: 'Bingley’s whole party decamps to London without farewell, breaking Jane’s heart; the oily heir Mr. Collins, refused by Elizabeth in a single excruciating scene, is accepted within days by her pragmatic friend Charlotte Lucas.',
    },
    {
      stage: 'Turning point',
      beat: 'Visiting Charlotte at Hunsford, Elizabeth receives Darcy’s first proposal — passionate love delivered alongside an itemized account of her family’s unsuitability — and refuses him, charging him with Jane’s misery and Wickham’s ruin.',
    },
    {
      stage: 'Rising action',
      beat: 'His letter the next morning turns her world over: he did detach Bingley, believing Jane indifferent, but Wickham squandered his legacy and tried to elope with Darcy’s fifteen-year-old sister for her thirty thousand pounds.',
    },
    {
      stage: 'Complication',
      beat: 'Touring Derbyshire with the Gardiners, Elizabeth is caught at Pemberley by its returning owner — who is courteous to her merchant aunt and uncle, glowing in his housekeeper’s account, and visibly altered toward her.',
    },
    {
      stage: 'Crisis',
      beat: 'An express arrives: Lydia has bolted from Brighton with Wickham and they are living unmarried in London, a scandal poised to sink all five sisters; Elizabeth blurts the news to Darcy and assumes she has lost him in the same hour.',
    },
    {
      stage: 'The dilemma',
      beat: 'Darcy can guard his name and let the Bennets be ruined, or hunt down the man he has every reason to despise, pay his debts, buy his commission, and chain his own family to Wickham forever; he does it all and swears the Gardiners to silence.',
    },
    {
      stage: 'The climax',
      beat: 'Lady Catherine descends on Longbourn to make Elizabeth renounce her nephew and is magnificently refused — and her furious report gives Darcy hope: he proposes again, to a woman who now knows about Lydia, and is accepted.',
    },
    {
      stage: 'Resolution',
      beat: 'Jane takes Bingley, Elizabeth becomes mistress of Pemberley, Mr. Bennet gets his library back, and Kitty improves by keeping better company — both pride and prejudice having paid their accounts in full.',
    },
  ],
  'the-catcher-in-the-rye': [
    {
      stage: 'The setting',
      beat: 'December 1949, told a year later from a California rest home: Pencey Prep, one more boarding school about to expel sixteen-year-old Holden Caulfield, who stands alone on Thomsen Hill watching a football game he cannot bring himself to join.',
    },
    {
      stage: 'Inciting event',
      beat: 'Flunked out of everything but English and sick of his dorm — the pimply Ackley, the handsome user Stradlater — Holden explodes when Stradlater returns from a date with Jane Gallagher, loses the fight, and decides to leave that night.',
    },
    {
      stage: 'Rising action',
      beat: 'He sells his typewriter, boards a late train to New York, and checks into the shabby Edmont Hotel, where the view from his window is a peep show of other people’s strangeness.',
    },
    {
      stage: 'Complication',
      beat: 'The adult city takes his money and gives nothing back: the Lavender Room, three tourists from Seattle, a hired visit from the young prostitute Sunny that ends in talk, and a beating from her elevator-man pimp Maurice over five dollars.',
    },
    {
      stage: 'Rising action',
      beat: 'A date with Sally Hayes collapses when his sudden plan — run away tonight, a cabin in Massachusetts, marriage — meets her sensible refusal and his own cruelty; drunk and soaked, he wanders Central Park looking for the ducks.',
    },
    {
      stage: 'Turning point',
      beat: 'Sneaking into the family apartment, he wakes his little sister Phoebe, who sees through him instantly — "You don’t like anything that’s happening" — and demands he name one thing he likes.',
    },
    {
      stage: 'The dilemma',
      beat: 'All he can name is Allie, his dead brother, and a fantasy: children playing in a rye field beside a cliff, and himself the only grown-up, catching them before they go over — a job that would mean never letting anyone fall, including himself.',
    },
    {
      stage: 'Crisis',
      beat: 'He flees to his old teacher Mr. Antolini, who warns him he is riding for a terrible fall; Holden wakes in the night to the man stroking his hair and bolts into the street, no longer sure what he escaped or whether he misread a kindness.',
    },
    {
      stage: 'Rising action',
      beat: 'Feverish and broke, he resolves to hitchhike west and live as a deaf-mute in a cabin; he leaves a note at Phoebe’s school — where someone has scrawled an obscenity he cannot rub out — telling her to meet him at the museum to say goodbye.',
    },
    {
      stage: 'The climax',
      beat: 'Phoebe arrives dragging her suitcase, dead set on coming along, and her stubbornness breaks the plan: he promises to go home, buys her a carousel ticket, and stands in the cloudburst watching her reach for the gold ring, suddenly so happy he could cry.',
    },
    {
      stage: 'Resolution',
      beat: 'The story snaps back to the rest home — "I got pretty run-down" is all he concedes — and to the line that closes the book like a trap: don’t ever tell anybody anything, because if you do, you start missing everybody.',
    },
  ],
  'lord-of-the-flies': [
    {
      stage: 'The setting',
      beat: 'An uninhabited Pacific island during an atomic war: coral reef, fruit trees, pink granite, and a long scar of smashed jungle where a plane evacuating English schoolboys has crashed, leaving no adult alive.',
    },
    {
      stage: 'Inciting event',
      beat: 'Ralph blows a conch shell Piggy spots in the lagoon, the scattered survivors assemble — including Jack Merridew’s black-caped choir — and the boys elect Ralph chief, with Jack mollified by command of the hunters.',
    },
    {
      stage: 'Rising action',
      beat: 'Using Piggy’s glasses as a burning-lens they light a signal fire on the mountain, which promptly runs wild into the jungle; in the confusion the small boy with the mulberry birthmark, who spoke of a "beastie," is never seen again.',
    },
    {
      stage: 'Turning point',
      beat: 'Jack lets the signal fire die at the exact hour a ship crawls along the horizon, because the hunters were off killing their first pig; they return chanting while Ralph stares at cold ashes, and the island’s two religions — rescue and blood — face off.',
    },
    {
      stage: 'Complication',
      beat: 'A dead parachutist settles onto the mountaintop in the night, rising and bowing with the wind; Sam and Eric’s garbled report makes the beast real, and Jack splits off with most of the boys to a painted camp at Castle Rock.',
    },
    {
      stage: 'Crisis',
      beat: 'Alone in a clearing, Simon faces the fly-crowned sow’s head the hunters left as an offering and hears it say what he already knows — the beast is inside them — then climbs the mountain and finds only a tangled corpse on strings.',
    },
    {
      stage: 'The climax',
      beat: 'Simon staggers out of the forest into the storm-lit frenzy of Jack’s feast to say the beast is human and harmless, and the chanting circle — Ralph and Piggy at its edge — kills him on the wet sand with teeth and broken spears.',
    },
    {
      stage: 'The dilemma',
      beat: 'In the gray morning Ralph says the word "murder" and Piggy shouts it down as accident and dark and fear; Ralph must either name what they did and lose the last fiction of order, or join the forgetting and admit the island has no innocents.',
    },
    {
      stage: 'Crisis',
      beat: 'Jack’s raiders storm the shelters by night and steal Piggy’s glasses; at the parley on Castle Rock, Roger tips the great rock that bursts the conch to powder and throws Piggy forty feet onto the rocks, and the twins are bound and tortured into the tribe.',
    },
    {
      stage: 'Falling action',
      beat: 'The tribe sharpens a stick at both ends and fires the whole island to smoke Ralph out; he runs and hides and runs again through burning jungle toward the beach, a pig with the pack behind him.',
    },
    {
      stage: 'Resolution',
      beat: 'Ralph falls at the feet of a white-uniformed naval officer drawn by the smoke, who surveys the painted savages and says he would have expected "a better show" from British boys — and Ralph weeps for the end of innocence and the fall of his true, wise friend Piggy.',
    },
  ],
  'of-mice-and-men': [
    {
      stage: 'The setting',
      beat: 'Depression-era California, the Salinas Valley: itinerant ranch hands drifting job to job with everything they own in a bindle, and a green pool by the river where two travelers camp the night before starting at a new ranch.',
    },
    {
      stage: 'Inciting event',
      beat: 'George Milton and huge, childlike Lennie Small arrive running from trouble in Weed, where Lennie’s urge to pet soft things — a girl’s dress, that time — nearly got them lynched; George makes him memorize this riverbank as the place to hide if it happens again.',
    },
    {
      stage: 'Rising action',
      beat: 'At the ranch they collect allies and hazards in a day: the old swamper Candy and his ancient dog, the skilled mule-driver Slim, the boss’s bantam son Curley spoiling for a fight, and Curley’s restless, unnamed wife.',
    },
    {
      stage: 'Rising action',
      beat: 'George recites the dream once more — a little place, rabbits for Lennie, living off the fat of the land — and Candy, who has three hundred and fifty dollars and no future, buys in; for one evening the farm is almost arithmetic.',
    },
    {
      stage: 'Complication',
      beat: 'Carlson bullies Candy into letting him shoot his old dog, and Candy later confides the regret that shadows the whole book: he should have done it himself.',
    },
    {
      stage: 'Turning point',
      beat: 'Curley attacks Lennie in the bunkhouse and Lennie, on George’s order, catches the fist mid-swing and crushes every bone in the hand; Slim makes Curley swear it was a machine accident, and the balance of fear on the ranch shifts.',
    },
    {
      stage: 'Crisis',
      beat: 'Alone in the barn over his dead puppy, Lennie is joined by Curley’s wife, who lets him stroke her hair; when she panics and screams, he hushes her the only way his hands know, and her neck breaks like the puppy’s.',
    },
    {
      stage: 'The dilemma',
      beat: 'Candy finds the body and George sees the whole ending at once: Curley’s lynch mob or a state asylum for Lennie, or else an act only George can perform because only George loves him — the choice Candy’s dog already taught him.',
    },
    {
      stage: 'The climax',
      beat: 'At the riverbank hideout, George sits Lennie down facing the water, tells the rabbit story one last time — "Ever’body gonna be nice to you" — and shoots him with Carlson’s Luger as the mob crashes through the brush.',
    },
    {
      stage: 'Resolution',
      beat: 'Only Slim understands what happened and walks George up toward a drink, while Carlson asks the closing question of the uncomprehending world: "Now what the hell ya suppose is eatin’ them two guys?"',
    },
  ],
  'the-grapes-of-wrath': [
    {
      stage: 'The setting',
      beat: 'Dust Bowl Oklahoma in the 1930s: topsoil blowing off tenant farms, tractors crushing empty houses for the banks, and handbills everywhere promising orange-grove wages out west on Route 66.',
    },
    {
      stage: 'Inciting event',
      beat: 'Paroled after four years for homicide, Tom Joad walks home with the lapsed preacher Jim Casy and finds the farm abandoned — the family is at Uncle John’s, loading a secondhand Hudson truck for California.',
    },
    {
      stage: 'Rising action',
      beat: 'Twelve Joads and Casy roll west among thousands of others; Grampa dies of a stroke the first night out and is buried by the road with a note so no one thinks he was killed, and Granma fails as the desert nears.',
    },
    {
      stage: 'Complication',
      beat: 'Camps fill with rumors running the other way — too many hands, starvation wages, burned squatter settlements — and a ragged man laughs at their handbill; Noah drifts away down a river, and Connie abandons the pregnant Rose of Sharon.',
    },
    {
      stage: 'Turning point',
      beat: 'Crossing the desert at night, Ma lies beside Granma’s body until the inspection station waves them through — California at dawn, bought with a death she kept secret so the family would not stop.',
    },
    {
      stage: 'Rising action',
      beat: 'In a roadside Hooverville a contractor and a deputy provoke a fight, Casy takes the blame and the jail time for Tom, and the family finds one island of dignity: the government camp at Weedpatch, with hot water, dances, and self-rule.',
    },
    {
      stage: 'Crisis',
      beat: 'Hunger drives them to the Hooper ranch, where the whole family picking peaches all day cannot buy a day’s food — and Tom slips under the fence to find the strike they are unknowingly breaking, led by Casy.',
    },
    {
      stage: 'The climax',
      beat: 'Vigilantes ambush the strikers in the dark; Casy’s last words — "You don’ know what you’re a-doin’" — end under a pick handle, and Tom kills the man who killed him, taking a blow that marks his face for any deputy to read.',
    },
    {
      stage: 'The dilemma',
      beat: 'Hiding in a culvert as the family picks cotton, Tom weighs staying hidden — every mouthful he eats taken from the children — against leaving Ma, to carry Casy’s idea; he goes, promising to be wherever people fight to eat: "I’ll be there."',
    },
    {
      stage: 'Falling action',
      beat: 'Rains flood the boxcar camp; the family builds a dike that the river takes anyway, and Rose of Sharon’s baby is born dead, sent downstream in an apple crate like a message.',
    },
    {
      stage: 'Resolution',
      beat: 'Flooded out and starving, the Joads shelter in a hillside barn with a boy and his father, who is dying of hunger; Ma and Rose of Sharon exchange a look, and the girl nurses the stranger with the milk meant for her child, smiling mysteriously.',
    },
  ],
  'brave-new-world': [
    {
      stage: 'The setting',
      beat: 'London, six centuries After Ford: the World State decants its citizens from bottles in hatcheries, sorts them from Alpha to Epsilon before birth, and keeps them docile with conditioning, consumer sports, recreational sex, and a drug called soma.',
    },
    {
      stage: 'Inciting event',
      beat: 'Bernard Marx — an Alpha rumored to have had alcohol in his blood-surrogate, too short and too moody for his caste — secures a permit to visit the Savage Reservation in New Mexico with the pneumatic Lenina Crowne.',
    },
    {
      stage: 'Rising action',
      beat: 'Among the mesas they find a pale young man named John, raised on a stray volume of Shakespeare, and his mother Linda — a Beta lost on a visit twenty years before and marooned into live birth, the State’s one obscenity.',
    },
    {
      stage: 'Turning point',
      beat: 'Bernard, facing exile to Iceland, flies mother and son back to London, where the Director’s public shaming of him collapses the instant Linda shrieks "my little Tommy" — and John kneels to a father who flees in disgrace.',
    },
    {
      stage: 'Complication',
      beat: 'The Savage becomes the season’s sensation and Bernard its impresario, while John recoils from everything shown him: the feelies, the identical Bokanovsky twins, the soma-fed retirement of Linda dying in a haze of holiday.',
    },
    {
      stage: 'Crisis',
      beat: 'Lenina, reading John’s devotion by the only grammar she knows, undresses in his apartment; he erupts into Shakespearean fury — "impudent strumpet" — just as the hospital phones: his mother is dying.',
    },
    {
      stage: 'The climax',
      beat: 'Mad with grief at Linda’s deathbed, John hurls a crowd of Delta workers’ soma ration out the window, calling them to freedom; the riot ends in police fog, and John, Bernard, and Helmholtz are marched to the Controller.',
    },
    {
      stage: 'The dilemma',
      beat: 'In Mustapha Mond’s study the argument is laid bare: comfort without truth or truth with suffering, and no third option on the menu; John claims "the right to be unhappy," and Mond, half in admiration, grants the friends exile but keeps John for the experiment.',
    },
    {
      stage: 'Falling action',
      beat: 'John retreats to an abandoned lighthouse in Surrey to purify himself with labor and the whip — and the helicopters find him anyway, reporters first, then paying crowds chanting for the whip as entertainment.',
    },
    {
      stage: 'Resolution',
      beat: 'After one last orgy of the civilization he fled dissolves his solitude — and Lenina steps from a helicopter into the mob — John is found the next evening hanging in the lighthouse archway, his feet turning slowly like a compass needle.',
    },
  ],
  'fahrenheit-451': [
    {
      stage: 'The setting',
      beat: 'An American city in a near future of wall-sized television "families," Seashell radio buds, and two atomic wars won since 1990: here firemen do not put out fires — they start them, burning the books a distracted population long ago stopped reading.',
    },
    {
      stage: 'Inciting event',
      beat: 'Walking home, fireman Guy Montag meets seventeen-year-old Clarisse McClellan, who tastes the rain, asks whether firemen once extinguished fires, and leaves him with the question that unravels him: "Are you happy?"',
    },
    {
      stage: 'Rising action',
      beat: 'The answer arrives the same night: his wife Mildred has emptied her sleeping-pill bottle, and the technicians who pump her out treat it as routine plumbing; by morning she remembers nothing and wants a fourth TV wall.',
    },
    {
      stage: 'Turning point',
      beat: 'At a book-hoarder’s house on Elm Street, an old woman strikes the match herself and burns with her library rather than leave it — and Montag, shaken, carries a stolen book home under his coat to join the others hidden in the air vent.',
    },
    {
      stage: 'Complication',
      beat: 'Clarisse vanishes — run down by a car, Mildred mentions days late — and Captain Beatty delivers his velvet lecture: books died of speed, mass taste, and the wish never to be offended, and a fireman may keep one for twenty-four hours before burning it.',
    },
    {
      stage: 'Rising action',
      beat: 'Montag reads aloud to Mildred’s uncomprehending friends — the poem "Dover Beach," which sends one woman out sobbing — and seeks out Faber, a retired professor who equips him with a two-way ear radio and a plan to reprint books.',
    },
    {
      stage: 'Crisis',
      beat: 'The alarm bell rings and the salamander stops at Montag’s own house: Mildred and her friends have turned him in, and Beatty orders him to burn his home with a flamethrower, room by room.',
    },
    {
      stage: 'The dilemma',
      beat: 'With Faber’s voice in his ear and Beatty goading him — quoting books at him while promising to trace the radio to its owner — Montag must choose between surrendering to arrest and turning the flamethrower on a man.',
    },
    {
      stage: 'The climax',
      beat: 'Montag burns Beatty where he stands, clubs the other firemen, and is savaged by the Mechanical Hound before destroying it; lamed and hunted, he plants books in a fellow fireman’s house, pulls the alarm, and runs.',
    },
    {
      stage: 'Falling action',
      beat: 'With the televised chase behind him — helicopters, a second Hound, twenty million viewers — Montag rides the river out of the city while the broadcast, needing an ending, executes an innocent stroller in his name.',
    },
    {
      stage: 'Resolution',
      beat: 'Downriver he finds Granger’s campfire of hobo intellectuals, each a living book waiting for the world to want reading again; at dawn the bombers finally come, the city falls in on itself, and the memorizers walk back toward the ruins carrying Ecclesiastes.',
    },
  ],
  'the-scarlet-letter': [
    {
      stage: 'The setting',
      beat: 'Puritan Boston in the 1640s, a settlement whose founders’ first public works were a prison and a cemetery: iron-gray piety, public punishment as civic theater, and a wild rosebush blooming incongruously by the jail door.',
    },
    {
      stage: 'Inciting event',
      beat: 'Hester Prynne is led to the scaffold carrying an infant, sentenced to stand three hours and wear forever a scarlet A for adultery; from the crowd’s edge, a misshapen stranger — her long-lost husband — sees her, and signals silence.',
    },
    {
      stage: 'Rising action',
      beat: 'The husband takes the name Roger Chillingworth and a new vocation: physician to the town and private inquisitor of its beloved, ailing young minister, Arthur Dimmesdale, whose health fails in exact proportion to his fame for holiness.',
    },
    {
      stage: 'Complication',
      beat: 'Hester, exiled to a cottage by the sea, supports Pearl — her beautiful, lawless "elf-child" — with her needle; when the governor moves to take Pearl away, Dimmesdale’s sudden eloquent plea saves them, and Chillingworth files the detail.',
    },
    {
      stage: 'Turning point',
      beat: 'One midnight Dimmesdale mounts the scaffold alone in a parody of confession, and Hester and Pearl join him hand in hand as a meteor scrawls a dull red A across the sky; Pearl asks whether he will stand with them at noon, and he will not.',
    },
    {
      stage: 'Rising action',
      beat: 'Seeing the minister rotting under her husband’s care, Hester breaks her oath and tells Dimmesdale who Chillingworth is; in the forest she loosens her hair, casts off the letter, and plans their escape to Europe on a Bristol ship.',
    },
    {
      stage: 'The dilemma',
      beat: 'Dimmesdale must choose between the voyage — life, love, and a lie that leaves his congregation worshiping a fraud — and a confession that will destroy his name and probably kill him; he walks back from the forest so changed he frightens himself.',
    },
    {
      stage: 'Crisis',
      beat: 'On the eve of departure Hester learns Chillingworth has booked passage on the same ship: there will be no escaping him, on either side of the ocean.',
    },
    {
      stage: 'The climax',
      beat: 'After preaching his greatest Election Day sermon, Dimmesdale climbs the scaffold in front of all New England, calls Hester and Pearl to him, bares his breast — where many swear they see a letter — and dies confessing, as Pearl finally kisses him.',
    },
    {
      stage: 'Falling action',
      beat: 'Cheated of his object, Chillingworth withers and dies within the year — leaving, in the book’s driest irony, his fortune to Pearl, who becomes the richest heiress in the New World and vanishes into Europe.',
    },
    {
      stage: 'Resolution',
      beat: 'Years later Hester returns alone to the cottage and resumes the letter by choice, counseling wounded women until her death; she is buried beside Dimmesdale under one slate tombstone: on a field, sable, the letter A, gules.',
    },
  ],
  'the-adventures-of-huckleberry-finn': [
    {
      stage: 'The setting',
      beat: 'St. Petersburg, Missouri, on the Mississippi around the 1840s: a slaveholding river town where Huck Finn, flush with treasure from the last book, is being "sivilized" by the Widow Douglas and chafing in his new clothes.',
    },
    {
      stage: 'Inciting event',
      beat: 'Huck’s father Pap — river trash with a thirst and a legal claim — reappears for the money, kidnaps Huck to a log cabin across the river, and beats him until the boy stages his own murder with pig’s blood and slips away to Jackson’s Island.',
    },
    {
      stage: 'Rising action',
      beat: 'On the island Huck finds Miss Watson’s slave Jim, who has run rather than be sold down to New Orleans away from his family; they join fortunes, find a raft, and start drifting nights toward the free-state junction at Cairo.',
    },
    {
      stage: 'Complication',
      beat: 'The river deals omens and disasters: a floating house with a shot man inside Jim won’t let Huck see, a fog that makes them miss Cairo entirely, and a steamboat that smashes the raft and throws Huck into the feuding Grangerfords — until the Shepherdsons gun down his friend Buck at the riverbank.',
    },
    {
      stage: 'Complication',
      beat: 'Two confidence men, the self-styled Duke and Dauphin, commandeer the raft and work the shore towns — the Royal Nonesuch swindle, a camp-meeting grift — until they go too far, impersonating English uncles to strip the orphaned Wilks girls, and Huck sabotages them from inside.',
    },
    {
      stage: 'Crisis',
      beat: 'The Dauphin sells Jim for forty dollars to the Phelps farm, and Huck, alone on the raft, writes the letter to Miss Watson that would set everything right with heaven and the law.',
    },
    {
      stage: 'The dilemma',
      beat: 'Holding the letter, Huck weighs everything he was taught — that helping Jim is theft and damnation — against the remembered warmth of the man on the raft; the choice is between his conscience as the South built it and his own eyes.',
    },
    {
      stage: 'The climax',
      beat: '"All right, then, I’ll go to hell" — he tears the letter up and sets out to steal Jim out of slavery, choosing damnation over betrayal in the most famous moral decision in American fiction.',
    },
    {
      stage: 'Falling action',
      beat: 'At the Phelps farm he is mistaken for Tom Sawyer — who then arrives and, to Huck’s disgust, turns the rescue into a romance-novel "evasion" of rope ladders and journal-keeping that ends with Tom shot in the calf and Jim recaptured helping the doctor save him.',
    },
    {
      stage: 'Resolution',
      beat: 'Tom reveals the joke he sat on for weeks — Miss Watson freed Jim in her will two months ago — and Jim reveals the floating house’s secret: the dead man was Pap; Aunt Sally talks of adopting Huck, who plans to light out for the Territory ahead of the rest.',
    },
  ],
  frankenstein: [
    {
      stage: 'The setting',
      beat: 'The Arctic pack ice, where explorer Robert Walton’s letters home frame the tale: his crew has just pulled aboard a dying man who has chased a gigantic figure by dogsled across the frozen sea — Victor Frankenstein, with a story to tell.',
    },
    {
      stage: 'Inciting event',
      beat: 'Rewinding to Geneva and the University of Ingolstadt: young Victor, fed on alchemists and electrified by his mother’s death, discovers the principle of life and builds a creature from charnel-house pieces, eight feet tall for ease of assembly.',
    },
    {
      stage: 'Turning point',
      beat: 'On a rainy November night the yellow eye opens — and the maker flees his workshop in horror, abandoning the newborn on sight; when he returns the creature is gone, and Victor collapses into months of fever.',
    },
    {
      stage: 'Rising action',
      beat: 'News from home: Victor’s little brother William has been strangled, and the gentle servant Justine hangs for it on planted evidence; on the glacier at Chamonix the creature finds Victor and demands to be heard.',
    },
    {
      stage: 'Complication',
      beat: 'The creature tells his own story — a year hidden beside the De Lacey cottage, learning speech and reading Paradise Lost, then beaten and driven off the one time he showed himself; cursed on sight by all mankind, he murdered William and framed Justine to wound his maker.',
    },
    {
      stage: 'The dilemma',
      beat: 'His demand: a female companion as deformed as himself, in exchange for vanishing to the wilds of South America forever. Victor must weigh one more monstrous creation against the creature’s promise — and the threat folded inside it.',
    },
    {
      stage: 'Crisis',
      beat: 'In a hut in the Orkneys, with the creature watching at the window, Victor imagines a race of devils propagated from his second experiment and tears the half-finished female to pieces; the creature’s answer is a vow — "I shall be with you on your wedding-night."',
    },
    {
      stage: 'Rising action',
      beat: 'The vengeance ladder climbs: Victor’s friend Henry Clerval is found strangled and Victor jailed for it in Ireland; acquitted and half-mad, he marries Elizabeth at last and patrols the wedding inn with pistols, guarding the wrong door.',
    },
    {
      stage: 'The climax',
      beat: 'The scream from the bridal chamber tells him the riddle’s answer: the threat was never for him. Elizabeth lies strangled on the bed, the creature leers from the window — and Victor’s father dies of grief within days.',
    },
    {
      stage: 'Falling action',
      beat: 'Victor devotes what is left of himself to pursuit — Russia, the Black Sea, the frozen north, his quarry leaving taunting messages and caches of food to keep the chase alive — until the ice breaks and Walton’s ship finds him.',
    },
    {
      stage: 'Resolution',
      beat: 'Victor dies aboard, urging Walton to seek happiness in tranquility — advice Walton heeds by turning the ship home; the creature appears over the body, grieving the maker he destroyed, and steps onto the ice to build his own funeral pyre, "borne away by the waves and lost in darkness and distance."',
    },
  ],
  'jane-eyre': [
    {
      stage: 'The setting',
      beat: 'Gateshead Hall in the north of England, early 1800s: the orphan Jane Eyre, poor relation in a rich household, reads Bewick’s birds behind a curtain while her aunt Reed’s children torment her as something less than a servant.',
    },
    {
      stage: 'Inciting event',
      beat: 'After striking back at her bullying cousin John, Jane is locked in the red-room where her uncle died, panics at his ghost, and is shipped off to Lowood Institution, branded a liar by her aunt on the way out.',
    },
    {
      stage: 'Rising action',
      beat: 'Lowood starves and freezes its charity girls under the sanctimonious Mr. Brocklehurst; Jane’s friend Helen Burns teaches her a patience she cannot share, then dies of consumption in Jane’s arms during the typhus spring.',
    },
    {
      stage: 'Turning point',
      beat: 'Eight years later, now a teacher, Jane advertises and lands at Thornfield Hall as governess to little Adèle — meeting the master, Mr. Rochester, when she spooks his horse on a frozen lane before either knows the other’s name.',
    },
    {
      stage: 'Rising action',
      beat: 'Their fireside sparring deepens into something neither names, while the house keeps its noises: a demonic laugh in the attic, Rochester’s bed set ablaze in the night and doused by Jane, a houseguest stabbed and bitten on the mysterious third floor.',
    },
    {
      stage: 'Complication',
      beat: 'Rochester stages a courtship of the glittering Blanche Ingram, and Jane, believing herself about to be dismissed, declares her equality — "I am not talking to you now through the medium of custom… it is my spirit that addresses your spirit" — and he proposes under the chestnut tree, which lightning splits that night.',
    },
    {
      stage: 'Crisis',
      beat: 'At the altar a stranger speaks: the marriage cannot proceed, for Rochester has a living wife — Bertha Mason, mad and violent, kept fifteen years in the attic under Grace Poole’s watch; he shows the wedding party the snarling proof.',
    },
    {
      stage: 'The dilemma',
      beat: 'Rochester begs her to live with him as his love in the south of France — unmarried, unknown, adored; penniless Jane, loving him completely, must choose between that warmth and the one law she has: "I will respect myself."',
    },
    {
      stage: 'Rising action',
      beat: 'She slips out before dawn, spends her last coin on the coach, and nearly dies on the moors before the Rivers siblings take her in; a hidden inheritance then makes her independent, and her cousin St. John presses her to marry him as a missionary’s dutiful tool in India.',
    },
    {
      stage: 'The climax',
      beat: 'On the edge of yielding to St. John’s loveless summons, Jane hears Rochester’s voice calling her name across the night air — and answers it, returning to find Thornfield a burned shell: Bertha dead from the roof, Rochester blinded and maimed rescuing his servants.',
    },
    {
      stage: 'Resolution',
      beat: '"Reader, I married him": at Ferndean, on equal terms at last — she with fortune, he humbled — they build the marriage of true minds, and Rochester recovers sight enough to see their firstborn son.',
    },
  ],
  'animal-farm': [
    {
      stage: 'The setting',
      beat: 'Manor Farm, England: run-down fields, a drunken farmer named Jones who forgets to feed his animals, and a barn where, one March night, the ancient boar Old Major gathers every beast to describe a dream.',
    },
    {
      stage: 'Inciting event',
      beat: 'Major dies three nights after teaching them "Beasts of England" and the doctrine that Man is the only enemy; when Jones forgets the feed once too often, the starving animals rout him off the farm in a five-minute uprising nobody planned.',
    },
    {
      stage: 'Rising action',
      beat: 'The pigs, who have taught themselves to read, paint the Seven Commandments on the barn wall — "All animals are equal" last — and the first harvest, worked by honest trotters and hooves, is the best the farm has ever brought in.',
    },
    {
      stage: 'Complication',
      beat: 'Power splits between Snowball, planner of committees and a great windmill, and Napoleon, who argues against everything Snowball proposes and quietly raises nine puppies behind a loft door; the milk and apples, meanwhile, go to the pigs alone.',
    },
    {
      stage: 'Turning point',
      beat: 'At the decisive windmill vote, Napoleon gives a strange whimper and nine enormous dogs burst into the barn and run Snowball off the farm; there will be no more Sunday debates, and Squealer explains why this is for everyone’s good.',
    },
    {
      stage: 'Rising action',
      beat: 'The animals build the windmill through two brutal winters on shrinking rations — Boxer the cart-horse rising earlier and earlier under his motto "I will work harder" — while every setback, including the windmill’s collapse in a storm, is blamed on the invisible traitor Snowball.',
    },
    {
      stage: 'Crisis',
      beat: 'Napoleon convenes the farm and the dogs drag out "confessing" animals — four pigs, three hens, a goose — who are slaughtered on the spot where Jones once hung his knives; the survivors huddle on the knoll, and Clover cannot say why this is not what they fought for.',
    },
    {
      stage: 'The dilemma',
      beat: 'The animals can still read, barely, and remember, dimly: each time a commandment contradicts the pigs — beds, whisky, killing — they find the wall subtly amended and must choose between their own memories and the official past. Memory loses.',
    },
    {
      stage: 'The climax',
      beat: 'Boxer’s lung gives out rebuilding the windmill, and the van that comes for him reads "Horse Slaughterer and Glue Boiler"; Benjamin the donkey reads it aloud too late, Boxer’s weakened hooves cannot break the door, and Squealer reports a peaceful hospital death two days later.',
    },
    {
      stage: 'Falling action',
      beat: 'Years pass; the farm is richer and the animals are not. The pigs emerge from the farmhouse walking on two legs, whips in trotters, while the sheep bleat the revised slogan: "Four legs good, two legs better."',
    },
    {
      stage: 'Resolution',
      beat: 'One commandment remains on the wall, amended to declare some animals more equal than the rest, and through the farmhouse window the creatures watch pigs and men playing cards, looking from face to face, already unable to say which is which.',
    },
  ],
  'the-odyssey': [
    {
      stage: 'The setting',
      beat: 'Ten years after Troy’s fall, the Greek world has gone home — except Odysseus of Ithaca, held on Calypso’s island, while in his palace a hundred suitors eat his herds, court his wife Penelope, and plot to kill his son.',
    },
    {
      stage: 'Inciting event',
      beat: 'Athena wins Zeus’s leave to intervene: she sends Telemachus to Pylos and Sparta for news of his father and a spine of his own, and Hermes to Calypso with an order seven years overdue — release him.',
    },
    {
      stage: 'Rising action',
      beat: 'Odysseus sails on a raft, which Poseidon smashes; he washes up naked in Phaeacia, where the princess Nausicaa finds him and the court of King Alcinous asks the stranger for his name and his story.',
    },
    {
      stage: 'Complication',
      beat: 'The famous backstory pours out: the Lotus-Eaters’ forgetfulness, the Cyclops Polyphemus blinded under the name "Nobody" — and the fatal boast of his true name that brought Poseidon’s curse — Circe’s pigsty, the bag of winds opened in sight of home.',
    },
    {
      stage: 'Complication',
      beat: 'Deeper trials follow: the voyage to the dead where his mother’s ghost slips through his arms three times, the Sirens heard from the mast, Scylla’s six heads taking six men, and the crew’s starving sacrilege — eating the Sun’s cattle — which sinks the last ship and drowns every companion.',
    },
    {
      stage: 'Turning point',
      beat: 'The Phaeacians land him, asleep, on Ithaca at last; Athena disguises him as an old beggar, and in the swineherd Eumaeus’s hut father and returned son meet, weep, and plan the reckoning.',
    },
    {
      stage: 'Rising action',
      beat: 'The beggar enters his own hall to be mocked and pelted by the suitors; his old dog Argos knows him and dies on the dung heap, the nurse Eurycleia knows the boar-scar on his thigh, and Penelope — to a stranger she cannot quite place — announces a contest.',
    },
    {
      stage: 'The dilemma',
      beat: 'One man against a hundred and eight: reveal himself too soon and die, wait too long and lose wife, son, and kingdom. The beggar must choose his moment inside a locked hall with nothing but a bow no suitor can bend.',
    },
    {
      stage: 'The climax',
      beat: 'Odysseus strings the great bow like a bard tuning a lyre, sends an arrow through twelve axe-heads, and turns the next on Antinous’s throat; with Telemachus, Eumaeus, and Athena beside him, he slaughters the suitors to the last man.',
    },
    {
      stage: 'Falling action',
      beat: 'Penelope tests the blood-soaked stranger with one secret — she orders their bed moved, and his outrage at the impossibility (he built it around a living olive tree) is the proof twenty years waited for.',
    },
    {
      stage: 'Resolution',
      beat: 'Odysseus reclaims his father Laertes in the orchard, and when the suitors’ kinsmen come armed for vendetta, Athena stops the spiral of revenge with an imposed peace — the long war and the long voyage both, finally, over.',
    },
  ],
  'things-fall-apart': [
    {
      stage: 'The setting',
      beat: 'Umuofia, a cluster of nine Igbo villages in what is not yet called Nigeria, in the 1890s: yam farms and wrestling festivals, the Oracle of the Hills and Caves, a world complete in itself — with no idea the white man is coming.',
    },
    {
      stage: 'Inciting event',
      beat: 'Okonkwo, famed wrestler and self-made man driven by terror of resembling his lazy, debt-ridden father Unoka, receives into his household the boy Ikemefuna, handed over by a neighboring village in settlement of a killing.',
    },
    {
      stage: 'Rising action',
      beat: 'For three years Ikemefuna calls Okonkwo father and becomes the elder brother who draws out his son Nwoye; the household thrives through the Week of Peace (which Okonkwo breaks by beating a wife) and the yam harvests.',
    },
    {
      stage: 'Turning point',
      beat: 'The Oracle decrees Ikemefuna’s death, and old Ezeudu warns Okonkwo to take no hand in it; when the boy runs to him crying "My father, they have killed me!", Okonkwo, afraid of being thought weak, cuts him down himself.',
    },
    {
      stage: 'Complication',
      beat: 'The cost is paid inward: Nwoye feels something snap in him, and at Ezeudu’s funeral Okonkwo’s gun explodes and kills the dead man’s son — a "female" crime of inadvertence that exiles him to his motherland, Mbanta, for seven years.',
    },
    {
      stage: 'Rising action',
      beat: 'During the exile the missionaries arrive: first in Mbanta, where the despised and outcast join them — Nwoye among the first — and the church built in the Evil Forest refuses to die, then in Umuofia, where a government follows the gospel.',
    },
    {
      stage: 'Crisis',
      beat: 'Okonkwo returns to a changed Umuofia of church, court, and trading store; when the zealot Enoch unmasks an egwugwu spirit, the masked ancestors burn the church, and the District Commissioner invites the six leaders to a "meeting" — where they are handcuffed, shaved, and whipped.',
    },
    {
      stage: 'The dilemma',
      beat: 'Ransomed and humiliated, the village gathers to decide the one question left: war against the white man — which now means war against their own kinsmen in his service — or submission that ends Umuofia as itself; Okonkwo has already chosen.',
    },
    {
      stage: 'The climax',
      beat: 'When court messengers arrive to break up the assembly, Okonkwo beheads the lead messenger in the square — and hears, in the silence instead of war cries, the question "Why did he do it?"; he wipes his machete and walks away.',
    },
    {
      stage: 'Falling action',
      beat: 'The Commissioner comes to arrest him and is led to a tree behind the compound: Okonkwo has hanged himself — an abomination against the Earth, so his own people cannot touch the body of the man who died rather than watch the old world end.',
    },
    {
      stage: 'Resolution',
      beat: 'The Commissioner, musing that the episode might make "a reasonable paragraph" in his planned book, gives the novel its final cut: its title will be The Pacification of the Primitive Tribes of the Lower Niger.',
    },
  ],
  beloved: [
    {
      stage: 'The setting',
      beat: 'Cincinnati, 1873: eight years after the war, the house at 124 Bluestone Road is "spiteful, full of a baby’s venom" — home to the formerly enslaved Sethe, her daughter Denver, and the furious ghost of a baby whose headstone bought one word: Beloved.',
    },
    {
      stage: 'Inciting event',
      beat: 'Paul D, one of the enslaved men from the Kentucky farm ironically named Sweet Home, arrives after eighteen years of wandering, drives the ghost out of the house in a fit of rage, and moves in — and shortly after, a young woman in new shoes walks out of the creek, calling herself Beloved.',
    },
    {
      stage: 'Rising action',
      beat: 'Beloved attaches to Sethe with bottomless hunger — for sweets, for stories Sethe has never told anyone, for her attention entire — while memory keeps surfacing: the theft of Sethe’s milk by schoolteacher’s nephews, the whipping that made a chokecherry tree of her back, Halle broken by what he saw.',
    },
    {
      stage: 'Complication',
      beat: 'Beloved moves Paul D out of the house room by room like a tide, and compels him in the cold house against his will; he resolves to tell Sethe — and instead asks her to have his child.',
    },
    {
      stage: 'Turning point',
      beat: 'Stamp Paid shows Paul D a newspaper clipping: when the slave-catchers came in 1855, Sethe gathered her children into the woodshed and cut her crawling-already baby’s throat rather than let them be taken back; Paul D tells her she has two feet, not four, and leaves.',
    },
    {
      stage: 'Crisis',
      beat: 'Sethe recognizes the scar under Beloved’s chin and surrenders completely: she quits her job, spends everything on ribbons and fancy food, and shrinks while the pregnant-seeming girl swells, mother and revenant locked in a devouring circle Denver watches from the edge.',
    },
    {
      stage: 'The dilemma',
      beat: 'Denver — raised inside the yard, afraid of the world that produced her mother’s act — must either watch Beloved consume Sethe to the bone or walk off the porch alone into the community that has shunned the house for eighteen years and ask for help.',
    },
    {
      stage: 'Rising action',
      beat: 'Denver steps off the porch; food begins appearing on the stump, work is found, and the women of the neighborhood — led by Ella, who knows about unspeakable things coming back — gather thirty strong at 124 to pray and holler the thing out.',
    },
    {
      stage: 'The climax',
      beat: 'As the women’s voices break over the house like a wave, white Mr. Bodwin rides up to fetch Denver for work — and Sethe, seeing schoolteacher coming again, flies at the white man with an ice pick instead of at her child: the same scene, the opposite choice.',
    },
    {
      stage: 'Falling action',
      beat: 'In the commotion Beloved vanishes — naked, smiling, gone — and is deliberately forgotten by everyone, "disremembered and unaccounted for," like weather.',
    },
    {
      stage: 'Resolution',
      beat: 'Paul D returns to find Sethe in Baby Suggs’s bed, done with living, mourning "my best thing"; he puts his hand on her face and offers the book’s quiet counter-verdict — "You your best thing, Sethe. You are" — while the last pages repeat: this is not a story to pass on.',
    },
  ],
  'their-eyes-were-watching-god': [
    {
      stage: 'The setting',
      beat: 'Eatonville, Florida — the first incorporated Black town in America — at sundown: Janie Crawford walks back into town in muddy overalls, the porch-sitters pass judgment, and she tells her friend Pheoby the whole story, which becomes the book.',
    },
    {
      stage: 'Inciting event',
      beat: 'At sixteen, under a blossoming pear tree alive with bees, Janie receives her image of what love should be — and is promptly married off by her grandmother Nanny, born in slavery, to old Logan Killicks and his sixty acres, because security is the only dream Nanny can afford.',
    },
    {
      stage: 'Rising action',
      beat: 'When Logan starts talking about a second mule so Janie can plow, she runs off with the ambitious, big-talking Joe Starks, who carries her to Eatonville, buys land, builds the store, strings the first street lamp, and gets himself elected mayor.',
    },
    {
      stage: 'Complication',
      beat: 'Twenty years as Mrs. Mayor Starks turn out to be their own kind of plowing: Jody silences her in public, ties her hair up in head-rags out of jealousy, and slaps her over burned dinners, until she learns to keep an inside and an outside and never mix them.',
    },
    {
      stage: 'Turning point',
      beat: 'Mocked once too often about her age, Janie cuts Jody down in front of the store porch — "When you pull down yo’ britches, you look lak de change uh life" — a public unmanning he never recovers from; on his deathbed she finally tells him what living with him cost her.',
    },
    {
      stage: 'Rising action',
      beat: 'A rich widow at forty, Janie burns her head-rags — and scandalizes the town by taking up with Tea Cake, a laughing gambler twelve years younger who teaches her checkers, takes her fishing at midnight, and asks her opinion as if it were money.',
    },
    {
      stage: 'Complication',
      beat: 'They marry and go "on de muck" of the Everglades, picking beans and living in a shack full of music; the life is real enough to survive its flaws — Tea Cake once gambles her hidden two hundred dollars, and once whips her to show possession — and Janie, for the first time, is living her own dream rather than someone else’s.',
    },
    {
      stage: 'Crisis',
      beat: 'The 1928 hurricane comes while the white folks’ Seminole neighbors flee east; the lake bursts its dikes, and in the flood a mad dog riding a swimming cow bites Tea Cake as he saves Janie from it.',
    },
    {
      stage: 'The dilemma',
      beat: 'Weeks later rabies claims Tea Cake’s mind: he cannot swallow water, hides a pistol under his pillow, and levels it at the woman he loves; Janie, holding the rifle Tea Cake himself taught her to shoot, has a breath to choose between dying as devotion and living as herself.',
    },
    {
      stage: 'The climax',
      beat: 'She fires. Tea Cake falls with his teeth in her forearm, and the same day an all-white jury — against the muck’s Black community, which wants her hanged — acquits her, reading her grief correctly.',
    },
    {
      stage: 'Resolution',
      beat: 'Janie buries Tea Cake in Palm Beach like a pharaoh, in her overalls because mourning "didn’t suit her grief," and comes home to Eatonville at peace: she has been to the horizon and back, and pulls it in now like a great fish-net around her shoulders.',
    },
  ],
  'the-crucible': [
    {
      stage: 'The setting',
      beat: 'Salem, Massachusetts, 1692: a theocratic village of land feuds and watched reputations, where dancing is a crime — and where a knot of girls has just been caught doing exactly that, in the forest at night, around a kettle.',
    },
    {
      stage: 'Inciting event',
      beat: 'Reverend Parris’s daughter Betty will not wake, witchcraft talk races through the village, and his niece Abigail Williams — ringleader in the woods, former servant dismissed by the Proctors, and John Proctor’s cast-off lover — discovers that accusation is power: the slave Tituba "confesses" under threat, and the girls begin naming names.',
    },
    {
      stage: 'Rising action',
      beat: 'The court arrives with Deputy Governor Danforth, and arrests climb the social ladder exactly along old grudges: the Putnams’ enemies, then saintly Rebecca Nurse, then — after a poppet with a needle in it is found in the Proctor house — John’s wife Elizabeth, accused by Abigail to take her place.',
    },
    {
      stage: 'Complication',
      beat: 'Proctor drags the servant girl Mary Warren to court to confess the fraud; Abigail answers with theatrical shivering and a "yellow bird" in the rafters, and the girls’ performance begins to swallow Mary’s recantation alive.',
    },
    {
      stage: 'Turning point',
      beat: 'To break Abigail’s credibility Proctor detonates his own name — "I have known her, sir" — confessing lechery in open court; but Elizabeth, summoned to confirm it and lying for the first time in her life to save his honor, says no, and the trap closes.',
    },
    {
      stage: 'Crisis',
      beat: 'Mary Warren, screeching that Proctor is "the Devil’s man," recants her recantation; Proctor is arrested crying "God is dead!", Reverend Hale quits the court, and through the autumn the hangings proceed — Rebecca Nurse among the condemned, Giles Corey pressed to death answering only "More weight."',
    },
    {
      stage: 'The dilemma',
      beat: 'On execution morning, with Abigail fled and the province seething, Danforth needs one famous confession to justify the rest; Proctor, who wants to live and does not feel entitled to die beside saints, must choose between a lie that saves his life and a truth that keeps his name.',
    },
    {
      stage: 'The climax',
      beat: 'Proctor confesses, signs — and then cannot hand the paper over to be nailed to the church door: "Because it is my name!" He tears the confession and chooses the rope.',
    },
    {
      stage: 'Falling action',
      beat: 'Hale begs Elizabeth to plead him out of it; she refuses, watching from the window: "He have his goodness now. God forbid I take it from him."',
    },
    {
      stage: 'Resolution',
      beat: 'The drums roll as Proctor, Rebecca, and Martha go to the gallows reciting psalms — and Miller’s appended note records the afterward: the court discredited, compensation paid to survivors, and the Puritan theocracy broken on the thing it built.',
    },
  ],
  'wuthering-heights': [
    {
      stage: 'The setting',
      beat: 'The Yorkshire moors, 1801: the southern gentleman Lockwood rents Thrushcross Grange, pays a disastrous social call on his landlord Heathcliff at storm-lashed Wuthering Heights, and spends a night there that ends with a child-ghost’s wrist dragged across broken window glass: "Let me in — I’ve been a waif for twenty years."',
    },
    {
      stage: 'Inciting event',
      beat: 'The housekeeper Nelly Dean unwinds the story: decades earlier, old Mr. Earnshaw walked back from Liverpool with a starving, dark orphan boy under his coat and named him Heathcliff — beloved of his daughter Catherine, hated by his son Hindley from the first hour.',
    },
    {
      stage: 'Rising action',
      beat: 'When Earnshaw dies, Hindley degrades Heathcliff to a field servant; Catherine and Heathcliff grow wild together on the moors until a dog bite strands her five weeks at Thrushcross Grange, from which she returns a polished young lady attached to genteel Edgar Linton.',
    },
    {
      stage: 'Turning point',
      beat: 'Catherine tells Nelly it would degrade her to marry Heathcliff now — he slips out at exactly those words, missing her next ones: "I am Heathcliff" — and vanishes for three years, returning rich, hardened, and methodical just after she has become Mrs. Edgar Linton.',
    },
    {
      stage: 'Complication',
      beat: 'Heathcliff’s revenge runs on two rails: he lends Hindley gambling money against the Heights itself, and elopes with Edgar’s infatuated sister Isabella — whom he openly despises — to seize a claim on the Grange.',
    },
    {
      stage: 'Crisis',
      beat: 'Torn between husband and returned soulmate, Catherine starves herself into brain fever; in the last wild embrace before her death — "You have killed me, and thriven on it" — she and Heathcliff forgive and accuse each other in the same breath, and she dies giving birth to young Cathy.',
    },
    {
      stage: 'The dilemma',
      beat: 'Heathcliff’s choice is the book’s hinge: grieve and release her, or refuse — he begs her ghost to haunt him, "take any form, drive me mad, only do not leave me in this abyss where I cannot find you," and dedicates what remains of his life to possessing both houses and breaking both bloodlines.',
    },
    {
      stage: 'Rising action',
      beat: 'The second generation pays the bill: Hindley dies owing Heathcliff everything, his son Hareton is raised illiterate as deliberate revenge, Isabella’s sickly boy Linton is used as bait, and young Cathy is kidnapped and forced to marry the dying Linton so the Grange falls to Heathcliff too.',
    },
    {
      stage: 'The climax',
      beat: 'With total victory in hand, Heathcliff finds he cannot swing the demolition: Hareton and Cathy — her teaching him to read among the primroses, his eyes Catherine’s eyes — wear the faces of the dead, and he loses the will to lift his hand against them, wanting only the grave he bribed the sexton to open toward Catherine’s.',
    },
    {
      stage: 'Falling action',
      beat: 'Heathcliff stops eating, walks the moors all night smiling at something no one else sees, and is found dead at the open casement with rain on the sill — buried, as arranged, beside Catherine with the adjoining coffin-sides removed.',
    },
    {
      stage: 'Resolution',
      beat: 'Hareton and Cathy plan their New Year’s wedding and a move to the Grange; shepherd boys swear they see a man and a woman on the moor, but Lockwood, standing over the three headstones in the heath, wonders how anyone could imagine unquiet slumbers for the sleepers in that quiet earth.',
    },
  ],
  'the-handmaids-tale': [
    {
      stage: 'The setting',
      beat: 'The Republic of Gilead, lately the United States: after an attack that killed the government, a theocratic junta has suspended the Constitution, stripped women of jobs, money, and reading, and sorted them into Wives in blue, Marthas in green, and — fertility having collapsed — Handmaids in red.',
    },
    {
      stage: 'Inciting event',
      beat: 'The narrator, renamed Offred — "of Fred," her Commander — is posted to his household for her third and final chance: conceive within two years under the monthly, scripture-framed Ceremony, or be declared an Unwoman and shipped to the Colonies.',
    },
    {
      stage: 'Rising action',
      beat: 'Between shopping trips with her watchful partner Ofglen and memories of the time before — her husband Luke, their daughter torn from her at the border, her firebrand friend Moira, the day her bank card simply stopped working — Offred maps the household: the bitter Wife, Serena Joy, once a televangelist for exactly this world.',
    },
    {
      stage: 'Complication',
      beat: 'The Commander begins summoning her at night for forbidden intimacies odder than sex: Scrabble, old magazines, hand lotion, a kiss "as if you meant it" — small crimes that would hang her and cost him nothing.',
    },
    {
      stage: 'Turning point',
      beat: 'Ofglen reveals herself as Mayday resistance and asks Offred to spy; Serena Joy, wanting a baby at any theological price, arranges secret nights with the chauffeur Nick — and offers a photograph of Offred’s lost daughter as payment.',
    },
    {
      stage: 'Rising action',
      beat: 'The regime shows its machinery: a birth ceremony for Janine’s doomed baby, a brothel night at Jezebel’s where Moira — last seen escaping in a stolen Aunt’s uniform — has been broken into compliance, and a Salvaging where Handmaids are given a traitor to tear apart with their hands.',
    },
    {
      stage: 'Crisis',
      beat: 'Ofglen is replaced mid-week by a stranger who utters the password and then the warning — the old Ofglen hanged herself as the black vans came — and Serena Joy finds the sequined costume from Jezebel’s: "Slut," she says. "Just like the other one."',
    },
    {
      stage: 'The dilemma',
      beat: 'Waiting in her room — knife, rope, chandelier hook, all the catalogued exits — Offred, probably pregnant by Nick, must decide between the resistance’s risks, the regime’s punishments, and mere survival, knowing she no longer even wants to choose: "I want to keep on living, in any form."',
    },
    {
      stage: 'The climax',
      beat: 'The black van comes for her that night — but Nick steps in first with one word, "Mayday," and she walks out between the Eyes past Serena’s fury and the Commander’s fear, "into the darkness within; or else the light," not knowing which.',
    },
    {
      stage: 'Resolution',
      beat: 'The story stops mid-escape — and the epilogue leaps two centuries to an academic conference on "Gileadean Studies," where a droll professor, having found her story on cassette tapes, cautions against judging Gilead too harshly and asks, of the woman herself, "Are there any questions?"',
    },
  ],
  'the-kite-runner': [
    {
      stage: 'The setting',
      beat: 'Kabul in the early 1970s, a city of pomegranate trees, cinema Zainab, and winter kite tournaments: in a wealthy Wazir Akbar Khan house live the merchant Baba and his son Amir, and in the mud hut in the yard the Hazara servant Ali and his son Hassan — Amir’s first word was Baba; Hassan’s was Amir.',
    },
    {
      stage: 'Inciting event',
      beat: 'Amir wins the 1975 kite tournament at last — the one feat that makes his unreachable father look at him — and Hassan, the neighborhood’s best kite runner, races off to claim the trophy kite with his standing vow: "For you, a thousand times over."',
    },
    {
      stage: 'Turning point',
      beat: 'In a blind alley Amir finds Hassan cornered by the sociopath Assef and his friends, holding the blue kite he will not surrender; Amir watches the rape from behind a wall, weighs the kite against the boy, and runs.',
    },
    {
      stage: 'Complication',
      beat: 'Unable to live beside what he did, Amir plants his new watch and a fistful of cash under Hassan’s mattress; Hassan, understanding everything, confesses to the theft he did not commit — a last loyalty — and Ali and Hassan leave the household over Baba’s weeping protest.',
    },
    {
      stage: 'Rising action',
      beat: 'The Soviets invade; Baba and Amir escape in a fuel truck to Pakistan and then to Fremont, California, where the great man sells flea-market junk and dies proud, and Amir marries Soraya and becomes the novelist Hassan always said he would be.',
    },
    {
      stage: 'Inciting event',
      beat: 'In 2001 the dying family friend Rahim Khan calls from Pakistan with the sentence that reopens everything — "There is a way to be good again" — and the truth: Hassan was Baba’s son, Amir’s brother, and he and his wife were executed by the Taliban in the street, leaving a boy, Sohrab, in a Kabul orphanage.',
    },
    {
      stage: 'The dilemma',
      beat: 'Amir, safe in California with a green card and a gentle life, must choose between wiring money from a distance and walking into Taliban Kabul himself for his brother’s son — between remaining the boy who ran from the alley and becoming someone who stands in it.',
    },
    {
      stage: 'Crisis',
      beat: 'Disguised under a false beard, Amir finds Kabul a ruin of beggars and public stonings — and Sohrab in the hands of a bacha-toy-keeping Talib official who turns out to be Assef himself, delighted to settle accounts.',
    },
    {
      stage: 'The climax',
      beat: 'Assef beats Amir nearly to death with brass knuckles — Amir laughing through broken ribs at the relief of finally being punished — until Sohrab, with his father’s slingshot, puts a brass ball through Assef’s eye, and they escape.',
    },
    {
      stage: 'Falling action',
      beat: 'The rescue nearly breaks the boy anyway: a bureaucratic adoption dead-end makes Amir mention the word "orphanage," and Sohrab opens his wrists in a Islamabad hotel bathtub, surviving into a year of total silence in California.',
    },
    {
      stage: 'Resolution',
      beat: 'At an Afghan New Year picnic in Fremont, a kite catches Sohrab’s eye; Amir runs it for him, cuts a rival with Hassan’s old lift-and-dive, sees half a smile — and takes off after the falling kite with his brother’s words: "For you, a thousand times over."',
    },
  ],
  night: [
    {
      stage: 'The setting',
      beat: 'Sighet, Transylvania, 1941–44: a close-knit Jewish town where twelve-year-old Eliezer studies Talmud by day and begs the beadle Moshe to teach him Kabbalah by night, while the war remains someone else’s news on the radio.',
    },
    {
      stage: 'Inciting event',
      beat: 'Moshe is deported with the foreign Jews, survives a mass shooting in a Galician forest, and crawls back to warn the town; he is dismissed as a madman, and Sighet keeps reassuring itself right up until the ghettos, the yellow star, and the cattle cars of spring 1944.',
    },
    {
      stage: 'Rising action',
      beat: 'In the packed wagon Madame Schächter screams of fire no one else can see — until the train stops at a place the passengers have never heard of, Auschwitz-Birkenau, where chimneys turn her visions literal.',
    },
    {
      stage: 'Turning point',
      beat: 'On the ramp, an inmate’s whispered coaching — say eighteen, say forty — and Mengele’s flicking baton separate Eliezer and his father from his mother and little sister Tzipora forever; that first night of smoke and burning children, he writes, murdered his God and turned his life into one long night.',
    },
    {
      stage: 'Complication',
      beat: 'Buna work camp grinds the prisoners down by inventory: a gold crown extracted with a rusty spoon, a whipping for witnessing a Kapo’s liaison, hangings after roll call — including a child with an angel’s face, at which a voice behind Eliezer asks where God is, and a voice inside him answers: hanging on that gallows.',
    },
    {
      stage: 'Crisis',
      beat: 'As the Red Army nears in January 1945, the camp is driven west through a blizzard — a death march at a run, fifty miles, where boys who stop are trampled — and in a snow-buried shed the violinist Juliek plays a fragment of Beethoven to the dying before being crushed in his sleep.',
    },
    {
      stage: 'The dilemma',
      beat: 'In the open cattle car and the Buchenwald barracks, the camps pose their final question through other men’s sons — one murders his father for a crust of bread on the train; Rabbi Eliahou’s son deliberately outruns his failing father on the march — and Eliezer prays for the strength never to make that choice, while a voice in him has begun to whisper the arithmetic of survival.',
    },
    {
      stage: 'The climax',
      beat: 'In Buchenwald his father, wasted by dysentery, calls "Eliezer" through the night while an SS officer clubs him quiet; Eliezer, afraid of the blows, does not move — and wakes on January 29 to another invalid in the bunk, no grave, no tears, and, in his shattering honesty, something like "free at last."',
    },
    {
      stage: 'Falling action',
      beat: 'The boy lives on in a children’s block, beyond feeling, until the camp resistance rises on April 10 and American tanks arrive the next day; the freed prisoners think not of revenge but of bread, and Eliezer nearly dies of food poisoning in the first week of freedom.',
    },
    {
      stage: 'Resolution',
      beat: 'Recovering, he finally looks into a mirror — the first since Sighet — and the book ends on what he sees and never forgot: a corpse gazing back at him.',
    },
  ],
  'a-raisin-in-the-sun': [
    {
      stage: 'The setting',
      beat: 'The South Side of Chicago, around 1950: the Younger family — Mama Lena, her grown children Walter Lee and Beneatha, Walter’s wife Ruth and son Travis — five people in a two-bedroom kitchenette apartment with a hallway bathroom shared down the hall, waiting on a ten-thousand-dollar check.',
    },
    {
      stage: 'Inciting event',
      beat: 'The check is the insurance on Big Walter’s worked-to-death life, and everyone has a dream for it: Mama wants a house with a yard, Beneatha needs medical school tuition, and Walter — a chauffeur who hates the word "yes, sir" — wants to buy into a liquor store with his street-smart friends.',
    },
    {
      stage: 'Rising action',
      beat: 'The apartment becomes a battlefield of deferred dreams: Ruth discovers she is pregnant and quietly puts five dollars down on an abortion, Beneatha entertains the rich assimilationist George Murchison and the Nigerian student Asagai, and Walter comes home drunk to dance on the table to Yoruba drums.',
    },
    {
      stage: 'Turning point',
      beat: 'Mama makes her move: three thousand five hundred down on a house in Clybourne Park — a white neighborhood, because the same money bought twice the house there — and Walter, his dream overruled again, stops going to work.',
    },
    {
      stage: 'Complication',
      beat: 'Seeing her son dying inside, Mama hands Walter the remaining sixty-five hundred dollars — Beneatha’s schooling included — and tells him to be the head of the family; Walter, transformed, promises Travis the world and hands every cent to his partner Willy Harris.',
    },
    {
      stage: 'Rising action',
      beat: 'Clybourne Park sends a smiling emissary, Karl Lindner of the "welcoming committee," to buy the Youngers out at a profit; the family laughs him out of the apartment — the same afternoon Bobo arrives sweating to say Willy has vanished with all the money.',
    },
    {
      stage: 'Crisis',
      beat: 'The loss detonates the household: Mama beats Walter across the face with her fists, Beneatha pronounces her brother no brother of hers, and Walter, at bottom, phones Lindner to come back and buy the house — ready to play the shuffling role white Chicago wants, for cash.',
    },
    {
      stage: 'The dilemma',
      beat: 'With Lindner en route and the furniture half-packed, the family faces its measure: take the payoff that confirms everything the world says about them, or move where they are hated, poorer than ever, on a chauffeur’s wages — and Mama insists Travis stay in the room to watch what his father teaches him.',
    },
    {
      stage: 'The climax',
      beat: 'With his son’s eyes on him, Walter cannot say the words; he tells Lindner that the Youngers are a proud people, that his father earned this house "brick by brick," and that they will move in — "We don’t want your money."',
    },
    {
      stage: 'Resolution',
      beat: 'The movers carry out the furniture, Beneatha chatters about Asagai and Africa, Mama tells Ruth her son finally "came into his manhood today" — and walks out last, returning once for the scraggly plant that survived the kitchenette’s one window.',
    },
  ],
  'the-house-on-mango-street': [
    {
      stage: 'The setting',
      beat: 'A Latino neighborhood in Chicago: the red, swollen-windowed house on Mango Street that the Cordero family finally owns — and that is nothing like the white house with real stairs that Esperanza was promised every time they moved.',
    },
    {
      stage: 'Inciting event',
      beat: 'A nun from her school points at the third-floor flat over the laundromat — "You live there?" — and the shame of that pointed finger plants the book’s engine: Esperanza will have "a real house, one I could point to."',
    },
    {
      stage: 'Rising action',
      beat: 'In vignettes like snapshots, she maps her world: a name inherited from a great-grandmother who looked out the window all her life; Cathy "queen of cats" moving out as families like Esperanza’s move in; buying a rusty bike with Lucy and Rachel; four skinny trees that grow despite concrete and teach her how.',
    },
    {
      stage: 'Complication',
      beat: 'Womanhood arrives with instructions she distrusts: high heels that make men circle, hips that come one day "ready and waiting like a new Buick," a first job where an old man asks for a birthday kiss and grabs her mouth — and all around her, women at windowsills.',
    },
    {
      stage: 'Turning point',
      beat: 'The trapped women accumulate into a pattern she can finally read: Marin waiting under a streetlight for a life to drive by, Rafaela leaning out on Tuesdays for coconut juice on a rope, Minerva writing poems between beatings — and Sally, who marries a marshmallow salesman before eighth grade and sits home because he won’t let her look out the window.',
    },
    {
      stage: 'Crisis',
      beat: 'Sally is also the wound: she leaves Esperanza alone in the monkey garden to laugh with boys, and at the carnival abandons her again — to the boys who pin her by the red clowns, in the fragmented chapter that says only what it can bear to: "Sally, you lied."',
    },
    {
      stage: 'The dilemma',
      beat: 'Esperanza wants out so badly she practices hardness — "I have begun my own quiet war" — but leaving reads like betrayal: can she escape Mango Street without becoming someone who, like the fathers and husbands around her, simply abandons it?',
    },
    {
      stage: 'The climax',
      beat: 'At a funeral, the three aged sisters "who did not seem related to anything but the moon" read her palms and deliver the book’s commission: when you leave, you must remember to come back for the ones who cannot leave — "You will always be Mango Street."',
    },
    {
      stage: 'Falling action',
      beat: 'Her friend Alicia completes the lesson on the front steps: like it or not, she is Mango Street, and if anyone is going to make it better, it will have to be her — because the mayor is not coming.',
    },
    {
      stage: 'Resolution',
      beat: 'In the closing vignette Esperanza claims her real house — "a house all my own… quiet as snow" — and her real instrument: she writes Mango Street down, which lets her go and binds her to come back for the ones who cannot get out.',
    },
  ],
  persepolis: [
    {
      stage: 'The setting',
      beat: 'Tehran, 1980: ten-year-old Marjane Satrapi, great-granddaughter of an emperor and daughter of Marxist intellectuals, is drawn in the first panel sitting unsmiling in the veil her school made mandatory that year — one revolution old and already split between God and Marx.',
    },
    {
      stage: 'Inciting event',
      beat: 'The Islamic Revolution that her parents demonstrated for devours its allies: schools are segregated and veiled, her beloved uncle Anoosh — nine years a political prisoner under the Shah — is rearrested by the new regime, chooses Marji for his one permitted visit, and is executed as a Russian spy.',
    },
    {
      stage: 'Rising action',
      beat: 'That night Marji dismisses God from her bedroom forever — and then Iraq attacks: air-raid sirens over Tehran, keys to paradise handed to poor boys before minefields, and her sharp-tongued grandmother teaching her the family rule of integrity.',
    },
    {
      stage: 'Complication',
      beat: 'Marji grows into exactly the teenager the regime cannot tolerate: Nike shoes and a denim jacket with a Michael Jackson pin bought from black-market dealers on Gandhi Avenue, punk tapes, and a mouth that corrects her religion teacher in class about the regime’s prisons.',
    },
    {
      stage: 'Crisis',
      beat: 'A missile flattens the neighbors’ house on her street — the Baba-Levys, a Jewish family — and Marji sees her friend Neda’s bracelet in the rubble, an image the book renders as a blacked-out panel because some things cannot be drawn.',
    },
    {
      stage: 'The dilemma',
      beat: 'Her parents face the choice the whole book has been building: keep their fourteen-year-old with them in a war under a regime that executes girls like her, or send her alone to Austria — safety purchased with the family itself.',
    },
    {
      stage: 'Turning point',
      beat: 'At the airport her grandmother’s jasmine-scented advice — keep your dignity, forgive nothing that costs it — and her parents’ composure hold exactly until Marji turns for a last look and sees her mother collapsed in her father’s arms.',
    },
    {
      stage: 'Rising action',
      beat: 'Vienna delivers exile’s accounting: four years of boarding houses and borrowed identities, pretending to be French at parties, a first love that ends badly — and finally two months homeless on winter streets, coughing blood, nearly dying a continent from anyone who knows her name.',
    },
    {
      stage: 'The climax',
      beat: 'She returns to Tehran at eighteen — and finds she fits nowhere: a "Westerner in Iran, an Iranian in the West"; after a depression, a suicide attempt she survives against the odds, she decides the verdict means live, and remakes herself — aerobics, art school, defiance of the morality police over lipstick and drawing class.',
    },
    {
      stage: 'Falling action',
      beat: 'A marriage at twenty-one to fellow student Reza fails inside three years, as her grandmother predicted it might; after a party raid in which a fleeing friend dies on the rooftops, Marji and her parents agree she must leave Iran for good.',
    },
    {
      stage: 'Resolution',
      beat: 'At the same airport in 1994 she leaves for France — this time, she writes, it is freedom and not escape; her grandmother, who came to say goodbye, died the following year, and the book closes on the cost of every such departure: "Freedom had a price."',
    },
  ],
  'the-joy-luck-club': [
    {
      stage: 'The setting',
      beat: 'San Francisco’s Chinese-American community, late 1980s: four immigrant mothers have met for forty years over mah jong, dim sum, and stock picks at the Joy Luck Club — a name carried from wartime Kweilin, where founding it was an act of defiance against despair.',
    },
    {
      stage: 'Inciting event',
      beat: 'Suyuan Woo has died, and her daughter Jing-mei ("June") is asked to take her mother’s East corner at the table — where the "aunties" reveal the secret Suyuan carried: the twin baby daughters she was forced to abandon on the road from Kweilin in 1944 have been found, alive, in Shanghai.',
    },
    {
      stage: 'Rising action',
      beat: 'The novel opens into sixteen interlocked stories, the mothers’ Chinese lives first: An-mei watching her disgraced mother cut flesh from her own arm for a dying grandmother’s soup; Lindo, married off at twelve, outwitting the Huang household with an invented ancestral curse to escape with her dignity and two tickets to America.',
    },
    {
      stage: 'Complication',
      beat: 'Ying-ying, married young to a man who abandoned her, drowns her grief so deep she becomes a ghost in her own American marriage; and each mother, watching her American daughter, sees the same thing — "I wanted my children to have the best combination: American circumstances and Chinese character. How could I know these two things do not mix?"',
    },
    {
      stage: 'Rising action',
      beat: 'The daughters’ chapters answer: Waverly, a childhood chess champion whose gift curdled in the war with her mother’s pride; Lena, whose marriage splits every expense down a ledger while her mother reads the failure in a wobbly vase; Rose, whose husband asks for a divorce because she never once expressed a preference.',
    },
    {
      stage: 'Turning point',
      beat: 'The mothers intervene, each with her own history as the instrument: An-mei tells Rose about her mother’s sacrifice so Rose will learn to shout; Ying-ying resolves to break her own ghostliness against her daughter; Lindo and Waverly discover, over a haircut, the two-faced likeness they share.',
    },
    {
      stage: 'The dilemma',
      beat: 'June’s thread carries the central ache: a lifetime of feeling like her mother’s disappointment — the failed piano prodigy, the unfinished degrees — against the aunties’ terror that she will go to China knowing nothing of her own mother to tell the twins; she must find what of Suyuan lives in her.',
    },
    {
      stage: 'Crisis',
      beat: 'The answer arrives in inventory: the jade "life’s importance" pendant her mother pressed on her at a Chinese New year dinner, and the belated understanding of two childhood lessons — the best-quality crab given away, the difference between following and knowing your own worth.',
    },
    {
      stage: 'The climax',
      beat: 'June and her father fly to China; at the Shanghai airport her half-sisters come running, and in the Polaroid the three of them watch develop together, their blended faces resolve into the person all of them were looking for: "Together we look like our mother."',
    },
    {
      stage: 'Resolution',
      beat: 'The frame closes where it opened — a daughter taking her mother’s empty seat and finding it full; the feathers from the swan the immigrant woman once carried across the ocean have finally been handed on, in "perfect American English."',
    },
  ],
  'fight-club': [
    {
      stage: 'The setting',
      beat: 'Anywhere, U.S.A., in the flat fluorescence of the 1990s: a nameless narrator flies weekly to automobile crash sites as a recall coordinator, furnishes his condo from the IKEA catalog like filling out a test, and has not slept in months.',
    },
    {
      stage: 'Inciting event',
      beat: 'His doctor refuses pills and points him at real suffering; the narrator discovers that weeping against strangers at support groups for diseases he does not have — testicular cancer, brain parasites — lets him sleep like a baby, until a chain-smoking tourist named Marla Singer starts faking the same meetings and her lie reflects his.',
    },
    {
      stage: 'Rising action',
      beat: 'On a nude beach he meets Tyler Durden — soap salesman, film projectionist splicing single frames into family movies, banquet waiter with a grudge — and when the condo mysteriously explodes, the narrator moves into Tyler’s collapsing house on Paper Street after granting one favor in a parking lot: "I want you to hit me as hard as you can."',
    },
    {
      stage: 'Complication',
      beat: 'The parking-lot fight becomes fight club in a bar basement — first rule: you do not talk about it — and white-collar men line up to be punched awake; meanwhile Tyler begins sleeping with Marla, renders stolen liposuction fat into boutique soap, and burns a lye kiss into the narrator’s hand as a lesson in hitting bottom.',
    },
    {
      stage: 'Turning point',
      beat: 'Fight club metastasizes into Project Mayhem: shaved-headed "space monkeys" fill the house, homework assignments escalate from vandalized billboards to human sacrifices at gunpoint, and the narrator realizes he has become a passenger in an organization that recites his own words back at him.',
    },
    {
      stage: 'Crisis',
      beat: 'When gentle Big Bob — the narrator’s old support-group embrace — is shot dead on a Mayhem operation and the space monkeys chant "his name is Robert Paulson," the narrator sets out to shut it all down, chasing Tyler city to city through franchise fight clubs where bartenders greet him with a title he does not understand: "Welcome back, sir."',
    },
    {
      stage: 'The climax',
      beat: 'Marla supplies the missing frame — she has been with him all along — and Tyler confirms it in a hotel room: they share a body; the narrator is Tyler Durden every time he "sleeps," and the insomnia, the condo bomb, the whole architecture was his own other hand working.',
    },
    {
      stage: 'The dilemma',
      beat: 'Knowing the plans are his, the narrator must kill the part of himself the space monkeys worship — but Tyler holds every advantage: the followers have orders ("cut off the balls of anyone who stops the plan"), the police chief is compromised, and you cannot stay awake forever.',
    },
    {
      stage: 'Falling action',
      beat: 'The endgame diverges from the movie: atop the Parker-Morris building with a gun in his mouth and Tyler narrating, the narrator waits for the bomb below — which fails, because Tyler’s paraffin recipe never worked — while Marla and the support groups climb toward him to save him.',
    },
    {
      stage: 'Resolution',
      beat: 'He pulls the trigger anyway, shooting through his cheek to kill the voice — and wakes in a psychiatric hospital he calls heaven, where attendants with black eyes whisper, "We miss you, Mr. Durden. Everything’s going according to the plan."',
    },
  ],
  'the-alchemist': [
    {
      stage: 'The setting',
      beat: 'The hills of Andalusia: a shepherd boy named Santiago, who chose wandering over the seminary, beds down with his flock in a ruined church where a sycamore grows out of the sacristy — and dreams, for the second time, of treasure at the Egyptian pyramids.',
    },
    {
      stage: 'Inciting event',
      beat: 'A Gypsy dream-reader claims a tenth of a treasure she merely repeats back to him; then an old man on a plaza bench — Melchizedek, king of Salem — reads Santiago’s life, names his dream a Personal Legend, and sells him, for a tithe of his flock, the first lesson: when you want something, all the universe conspires to help you.',
    },
    {
      stage: 'Rising action',
      beat: 'With two stones, Urim and Thummim, in his pouch, Santiago sells the sheep and crosses to Tangier — where a thief with a friendly smile relieves him of every coin within the day, leaving him weeping in an empty marketplace.',
    },
    {
      stage: 'Complication',
      beat: 'He climbs back by work: a year restocking a hillside crystal shop whose pious, risk-shy merchant teaches him the counter-lesson — the man dreams of Mecca but will never go, because "the dream is what keeps me alive" — and by the time the shop flourishes, Santiago has money enough to go home, and does not.',
    },
    {
      stage: 'Turning point',
      beat: 'He joins a caravan into the Sahara beside an Englishman hunting a two-hundred-year-old alchemist; tribal wars lock the caravan into the oasis of Al-Fayoum, where Santiago meets Fatima at the well and learns that love, the real kind, never keeps a man from his Legend.',
    },
    {
      stage: 'Rising action',
      beat: 'Watching two hawks over the palms, Santiago sees an army in a flash of omen; his warning saves the oasis from the raid, wins him gold and an offered life as counselor — and summons the black-robed horseman who tests his eyes for courage: the Alchemist himself.',
    },
    {
      stage: 'The dilemma',
      beat: 'The choice is set out in the dunes: stay with gold, standing, and Fatima — and watch the omens fade year by year into regret — or ride into a war zone after a treasure that may not exist, on the Alchemist’s terms: "Tell your heart that the fear of suffering is worse than the suffering itself."',
    },
    {
      stage: 'Crisis',
      beat: 'Days from the pyramids, a war party seizes them; the Alchemist hands over all of Santiago’s money and promises the chiefs that the boy will turn himself into the wind in three days — a feat Santiago has no idea how to perform.',
    },
    {
      stage: 'The climax',
      beat: 'On the third day, in conversation with the desert, the wind, the sun, and "the hand that wrote all," Santiago reaches the Soul of the World and the simún buries the camp in sand with him standing in the middle of it; the tribesmen let them pass in awe.',
    },
    {
      stage: 'Falling action',
      beat: 'At the pyramids his digging draws refugee robbers who beat him and, leaving, hand him the key by accident: their leader sneers at a recurring dream he was too sensible to follow — treasure buried in a ruined Spanish church where a sycamore grows through the sacristy.',
    },
    {
      stage: 'Resolution',
      beat: 'Santiago laughs at the joke the universe took two continents to tell, returns to Andalusia, and digs up a chest of gold under his own sycamore — the treasure was at home, but only the journey could reveal it — and the wind from Africa brings a kiss from Fatima: "I’m coming, Fatima."',
    },
  ],
  'the-book-thief': [
    {
      stage: 'The setting',
      beat: 'Nazi Germany, 1939, narrated by Death — overworked that decade — who first notices a nine-year-old girl on a train outside Munich as her little brother dies; the place she is bound for is Himmel Street ("Heaven Street"), in the poor end of Molching.',
    },
    {
      stage: 'Inciting event',
      beat: 'At her brother’s snowy burial, Liesel Meminger steals her first book — The Grave Digger’s Handbook, dropped by an apprentice — and carries it, unreadable to her, into the foster home of foul-mouthed Rosa and silver-eyed, accordion-playing Hans Hubermann.',
    },
    {
      stage: 'Rising action',
      beat: 'Hans teaches her letters in midnight basement sessions after her nightmares; she befriends lemon-haired Jesse Owens-worshipping Rudy Steiner; and at a Führer’s-birthday book burning she rescues a smoldering copy of The Shoulder Shrug from the embers — watched, it turns out, by the mayor’s wife.',
    },
    {
      stage: 'Complication',
      beat: 'A debt from the last war arrives at the door: Max Vandenburg, the Jewish son of the man who saved Hans’s life, hides in the Hubermann basement, where he and Liesel trade nightmares and words — and he paints over Mein Kampf’s pages to write her a fable, "The Standover Man."',
    },
    {
      stage: 'Rising action',
      beat: 'Liesel becomes the book thief in earnest, climbing through the mayor’s library window with Rudy as lookout; when Rosa loses the mayor’s laundry business, Liesel’s revenge is to keep stealing the books Ilsa Hermann quietly leaves for her — and during air raids she reads aloud to the whole shelter.',
    },
    {
      stage: 'The dilemma',
      beat: 'Kindness in the Reich is a capital allocation problem: when a column of Jews is marched through Molching to Dachau, Hans steps out and gives an old man bread — and the whipping that follows means the Gestapo may come, so Max, endangered by one decent act, must leave the basement into the freezing dark.',
    },
    {
      stage: 'Crisis',
      beat: 'The penalties arrive askew: Hans is conscripted into an air-raid recovery unit, Rudy’s father is taken in his place for refusing to give up his son to a Nazi elite school — and months later Liesel finds Max among the marched prisoners, walks into the column calling his words back to him, and takes the whip alongside him.',
    },
    {
      stage: 'Turning point',
      beat: 'Wrecked by that day, Liesel smashes a book in the mayor’s library and calls words the regime’s poison; Ilsa answers with a blank black notebook, and in the basement, night after night, Liesel writes her own life: The Book Thief.',
    },
    {
      stage: 'The climax',
      beat: 'She is in the basement editing at 2 a.m. when the bombs fall on Himmel Street with no siren: Rosa, Hans, and Rudy die in their sleep — Liesel, dug out alive, kisses Rudy’s dust-covered lips too late and drops her finished book in the rubble, where Death, collecting souls, picks it up.',
    },
    {
      stage: 'Falling action',
      beat: 'Liesel is taken in by the mayor and his wife; Max, having survived Dachau, walks into the shop where she works in 1945 and the two of them hold each other among the fallen customers.',
    },
    {
      stage: 'Resolution',
      beat: 'Death skips ahead: Liesel dies old in Sydney, her soul sitting up to meet him, and he returns her battered black book and confesses the sentence he has carried through the whole novel about her species: "I am haunted by humans."',
    },
  ],
  'the-hate-u-give': [
    {
      stage: 'The setting',
      beat: 'Garden Heights and Williamson Prep, an hour and a world apart: sixteen-year-old Starr Carter lives in the Black neighborhood her father refuses to leave and attends the mostly white private school where she runs "Starr Version Two" — no slang, no anger, nothing that reads as ghetto.',
    },
    {
      stage: 'Inciting event',
      beat: 'Leaving a spring-break party broken up by gunfire, Starr rides with her childhood best friend Khalil — the boy she learned to swim with, Harry Potter summers — until a traffic stop for a broken taillight ends with Officer One-Fifteen shooting him dead beside the car for reaching toward a hairbrush.',
    },
    {
      stage: 'Rising action',
      beat: 'Starr is the only witness, and the machinery starts immediately: detectives ask more about Khalil’s possible drug dealing than about the shooting, the news runs "suspected drug dealer" under his photo, and at Williamson her boyfriend Chris and friend Hailey have no idea she was even there.',
    },
    {
      stage: 'Complication',
      beat: 'Garden Heights itself is a second front: Khalil had been dealing for the feared King Lords to pay his mother’s debt, and King — whose former "queen" is Starr’s half-brother Seven’s mother — makes clear what happens to witnesses who talk about the operation.',
    },
    {
      stage: 'Turning point',
      beat: 'Coached by activist-lawyer April Ofrah, Starr testifies before the grand jury and then gives a televised interview — voice disguised, face hidden — in which she says what Khalil was: THUG LIFE, Tupac’s acronym, the hate given to little infants coming back on everybody.',
    },
    {
      stage: 'The dilemma',
      beat: 'Every step toward speaking costs her a cover: staying silent protects Starr Version Two, her family’s safety from King, and her uncle Carlos’s police career — speaking means becoming, publicly, the girl from Garden Heights who was in that car, and staying silent means having a voice and wasting it.',
    },
    {
      stage: 'Crisis',
      beat: 'The grand jury declines to indict; Garden Heights burns, and Starr — done hiding — climbs onto a car in the middle of the riot with a bullhorn, announces herself as the witness, and throws the first gas canister back at the police line before the crowd scatters.',
    },
    {
      stage: 'The climax',
      beat: 'That night King firebombs her father’s grocery store with Starr and Seven inside; the neighborhood that watched for years finally flips — witnesses line up to put King away — and the family decides the store will be rebuilt, bigger.',
    },
    {
      stage: 'Falling action',
      beat: 'The ledger of the spring gets settled at human scale: Hailey’s friendship ends over what it always was, Chris stays after learning everything, Seven graduates, and DeVante — the King Lord runaway the Carters sheltered — gets the second chance Khalil never did.',
    },
    {
      stage: 'Resolution',
      beat: 'Standing in the gutted store, Starr makes Khalil the book’s closing promise — she will never forget, never be quiet, never stop; "It ends with us" — with the unspoken understanding that her voice is now permanently out of its case.',
    },
  ],
  'where-the-crawdads-sing': [
    {
      stage: 'The setting',
      beat: 'The North Carolina marsh, 1950s: miles of waterways, gulls, and firefly lagoons beyond the town of Barkley Cove, where the shack-dwelling Clark family is dismissed as "marsh trash" — and where, in 1969, two boys find the body of golden-boy quarterback Chase Andrews at the base of the fire tower.',
    },
    {
      stage: 'Inciting event',
      beat: 'Back in 1952, six-year-old Kya Clark watches her mother walk down the sandy lane in her alligator heels and not look back; one by one her siblings follow, until a drunken, violent father is all that remains — and then he disappears too, leaving a ten-year-old alone in the marsh.',
    },
    {
      stage: 'Rising action',
      beat: 'Kya survives on mussels she sells to Jumpin’, the Black dock owner whose wife Mabel clothes her through church donations; one day of school (they laugh at her spelling of "dog") teaches her to hide from truant officers, and the marsh itself becomes her school — feathers, shells, the habits of every creature in it.',
    },
    {
      stage: 'Turning point',
      beat: 'Tate Walker, her brother’s old friend, starts leaving rare feathers on a stump and then teaches her to read — the gates of biology books swing open — but when he leaves for university at Chapel Hill, he judges the marsh girl impossible to carry into his world and breaks his promise to return.',
    },
    {
      stage: 'Complication',
      beat: 'Into that wound steps Chase Andrews, who courts Kya in secret, takes the shell necklace she makes him, promises marriage — and is revealed by a newspaper engagement announcement to another woman; when she ends it, he tries to rape her on a remote beach and is driven off, shouting that she belongs to him.',
    },
    {
      stage: 'Rising action',
      beat: 'The timelines braid: Kya, now a published naturalist whose books fund the family land at last, reconciles warily with a returned, repentant Tate — while in 1969 the sheriff builds his case: red wool fibers on Chase’s jacket, an open tower grate, a missing necklace, and a marsh woman the town has always wanted to blame.',
    },
    {
      stage: 'Crisis',
      beat: 'Kya is arrested and jailed for two months; the trial fills with the town’s lifetime of prejudice as testimony, and the prosecution’s case fits neatly — except for the night clerks and bus drivers who place her in Greenville at a publisher’s meeting when Chase fell.',
    },
    {
      stage: 'The dilemma',
      beat: 'The jury must weigh the alibi against the fibers and the grudge — and decide whether the Marsh Girl on trial is the predator of the town’s imagination or the woman its own neglect created; Kya, who learned mercy from nobody, waits with the detachment of something wild in a cage.',
    },
    {
      stage: 'The climax',
      beat: 'Not guilty. Tom Milton’s closing — the town failed her, not the reverse — lands, and Kya goes home to the marsh, marries no one, publishes on, and grows old with Tate on her own terms.',
    },
    {
      stage: 'Falling action',
      beat: 'Decades later Kya dies quietly in her boat at sixty-four, and Tate, sorting her things, finds the hidden floorboard cache: her poems under the pen name Amanda Hamilton — including one describing the fire tower death from inside — and, beneath them, Chase’s shell necklace.',
    },
    {
      stage: 'Resolution',
      beat: 'Tate burns the poems and drops the necklace into the surf, and the novel closes on its own unsettled verdict: the firefly’s lesson from Kya’s notebooks — that some females must end their mates to survive — offered without apology, where the crawdads sing.',
    },
  ],
  pachinko: [
    {
      stage: 'The setting',
      beat: '"History has failed us, but no matter": Yeongdo, a fishing island off Busan, in Japanese-occupied Korea, where a cleft-lipped, club-footed boarding-house keeper and his wife raise one treasured daughter, Sunja, in the years after the 1910 annexation.',
    },
    {
      stage: 'Inciting event',
      beat: 'Teenage Sunja is rescued from harassment at the market by Koh Hansu, an elegant fish broker with a gold watch; their seaside meetings leave her pregnant — and only then does Hansu mention his wife and three daughters in Osaka, offering to keep Sunja as his Korean mistress.',
    },
    {
      stage: 'Turning point',
      beat: 'She refuses him outright; Isak Baek, a frail young Presbyterian minister boarding at the house en route to Japan, hears her story and offers marriage as grace — a name for the child and a new life in Osaka, where his brother Yoseb and sister-in-law Kyunghee wait.',
    },
    {
      stage: 'Rising action',
      beat: 'Osaka’s Ikaino ghetto teaches the family the occupier’s arithmetic — Koreans packed into pig-adjacent shanties, barred from most work — and Sunja bears Noa, then Isak’s son Mozasu; when debt threatens, she sells the watch Hansu gave her and, over Yoseb’s shamed objections, builds a kimchi-and-candy stall with Kyunghee.',
    },
    {
      stage: 'Complication',
      beat: 'Isak is arrested with his church sexton for resisting emperor worship and returns from prison only to die; through the war years an unseen hand smooths the family’s path — Hansu, who has never stopped watching, evacuates them to a farm before the bombing and later stands revealed as Noa’s shadow-father and a yakuza-connected power.',
    },
    {
      stage: 'Rising action',
      beat: 'The sons diverge like a parable: brilliant Noa grinds toward Waseda University and an English-literature dream of pure Japanese respectability, while Mozasu quits school for the pachinko parlors — the gray, rigged, Korean-run business where an honest man can still get rich — and thrives.',
    },
    {
      stage: 'Crisis',
      beat: 'Noa discovers who has been paying his tuition: confronting Sunja, he calls his blood "yakuza blood," abandons Waseda and his name, and vanishes to Nagano — where he passes as Japanese, manages, of all things, a pachinko parlor, and marries a Japanese woman who never learns what he is.',
    },
    {
      stage: 'The dilemma',
      beat: 'Sixteen years later Hansu finds him, and Sunja must choose between leaving her firstborn his protective lie and standing in his doorway as the proof of everything he has erased; she goes — he speaks with her kindly, promises to call — and shoots himself minutes after she leaves.',
    },
    {
      stage: 'The climax',
      beat: 'The repetition engine of the title stands exposed: like the pachinko machines Mozasu tunes nightly — fixed, yet played in hope — each generation resets the pins and plays; Mozasu’s son Solomon, polished at Columbia and a foreign bank, is fired in a Tokyo land deal precisely for his Korean usefulness, and chooses pachinko after all.',
    },
    {
      stage: 'Falling action',
      beat: 'The women settle the ledger of endurance: Kyunghee and Sunja grown old together; Mozasu’s beloved Yumi dead saving their son from a car; Hansu reduced to an ancient man tended by nurses — still insisting Sunja was the only thing he wanted.',
    },
    {
      stage: 'Resolution',
      beat: 'In 1989 Sunja visits Isak’s grave and learns from the groundskeeper that Noa visited it monthly for years — even in hiding, he never stopped being her son and Isak’s; she buries Noa’s photograph by the headstone and walks back to Kyunghee, the history that failed them outlasted by the family itself.',
    },
  ],
  homegoing: [
    {
      stage: 'The setting',
      beat: 'The Gold Coast, eighteenth century: two half-sisters who will never meet — Effia, raised in a Fante village under a fire-cursed stepmother, and Esi, an Asante chief’s daughter — on either side of the trade that is reshaping West Africa around the white fort on the coast.',
    },
    {
      stage: 'Inciting event',
      beat: 'Effia is married up to James Collins, the British governor of Cape Coast Castle, and given a black stone pendant; Esi, captured in a raid, is branded and packed into the castle’s dungeon — directly beneath her sister’s chambers — her own stone lost in the muck before the ship sails for America.',
    },
    {
      stage: 'Rising action',
      beat: 'The novel then alternates bloodlines generation by generation: Effia’s son Quey is pulled into the family slaving business he despises; Esi’s daughter Ness survives a plantation called Hell and loses her husband getting their son handed to freedom.',
    },
    {
      stage: 'Complication',
      beat: 'On the Gold Coast, Effia’s line lives the trade’s long entanglement — James defects from the business for love and a farmer’s life; his daughter Abena, unmarried and shamed, walks to a missionary church that will quietly drown her — while in America, Esi’s line meets each era’s new machinery: Kojo’s free family shattered by the Fugitive Slave Act, his son H leased back into the coal mines by Alabama’s convict system.',
    },
    {
      stage: 'Turning point',
      beat: 'The twentieth century tightens the braid: in Harlem, Willie’s light-skinned husband walks across the color line and does not come back whole; her son Sonny trades NAACP marches for heroin in the era’s open wound — until his mother’s story pulls him to its edge.',
    },
    {
      stage: 'The dilemma',
      beat: 'Each generation faces the same choice in new clothes — carry the fire and the water forward or drown in them: Akua, the "Crazy Woman" of Edweso whose dreams of the firewoman end with her children burning, must decide whether to live with what her hands did and raise the son she saved, scarred, into knowledge instead of silence.',
    },
    {
      stage: 'Rising action',
      beat: 'Akua’s son Yaw, a scarred history teacher who opens class by asking whose version of the past survives, finally visits his dying mother and receives both the family’s story and her blessing; his daughter Marjorie grows up Ghanaian-American in Alabama, wearing the black stone, belonging fully to neither shore.',
    },
    {
      stage: 'Crisis',
      beat: 'In California, Marcus — H’s great-great-grandson, a Stanford doctoral student choking on an archive too vast to write — meets Marjorie at a party; neither knows the other is the missing half of a single severed family.',
    },
    {
      stage: 'The climax',
      beat: 'The two travel to Ghana and stand in Cape Coast Castle, in the dungeon where Esi lay beneath Effia’s floor; the tour guide’s "this is where they kept the slaves" lands on the descendants of both the kept and the keepers at once.',
    },
    {
      stage: 'Resolution',
      beat: 'At the beach below the castle, Marcus — terrified of water, like the line that crossed it in chains — runs into the waves at Marjorie’s dare, and she gives him the black stone her grandmother gave her: "Welcome home"; the two halves of the severed lineage close the circle neither knew was open.',
    },
  ],
  'the-outsiders': [
    {
      stage: 'The setting',
      beat: 'Tulsa, Oklahoma, mid-1960s: a town split down the middle between greasers — long-haired east-side kids in jean jackets — and Socs, the west-side rich kids in Mustangs and madras who jump them for sport; fourteen-year-old Ponyboy Curtis, orphaned and raised by his brothers Darry and Sodapop, narrates from the bottom of the map.',
    },
    {
      stage: 'Inciting event',
      beat: 'Walking home alone from a Paul Newman movie, Ponyboy is jumped by a carful of Socs and saved by the gang; days later at the drive-in he hits it off with Cherry Valance — a Soc cheerleader who tells him "things are rough all over" — and her boyfriend Bob marks the trespass.',
    },
    {
      stage: 'Rising action',
      beat: 'After Darry, stretched to breaking as teenage parent, slaps Ponyboy in a 2 a.m. argument, the boy runs to the lot with Johnny Cade — the gang’s nervous, father-beaten pet, already carrying a switchblade since the Socs scarred him — and the same blue Mustang finds them in the park.',
    },
    {
      stage: 'Crisis',
      beat: 'Five drunk Socs hold Ponyboy under the fountain until the world goes black; he wakes beside Bob’s body — Johnny, cornered past endurance, has killed him — and the two boys run to the gang’s one dangerous fixer, Dallas Winston, who hands them a gun, money, and a hideout: an abandoned church in Windrixville.',
    },
    {
      stage: 'Rising action',
      beat: 'A week of bologna, cut and bleached hair, and Gone with the Wind in the dusty church distills the book’s lyric center: watching the dawn, Ponyboy recites Frost’s "Nothing Gold Can Stay," and Johnny tells him to stay gold without either quite knowing how.',
    },
    {
      stage: 'Turning point',
      beat: 'Dally arrives with news — Cherry is testifying for them, the gangs are headed for a rumble — and as they drive off, the church is burning with a picnicking school group inside; Johnny and Ponyboy go through the window after the children, and the roof takes Johnny’s back as he throws the last one out.',
    },
    {
      stage: 'The dilemma',
      beat: 'In the hospital the ledger is read aloud: Johnny, facing manslaughter charges or a broken back that will never walk, tells Dally that sixteen years on the streets is not enough — while Ponyboy must decide what the coming rumble, billed as justice for Johnny, can actually buy any of them.',
    },
    {
      stage: 'The climax',
      beat: 'The greasers win the rumble in the rain — proving, Ponyboy realizes mid-fight, exactly nothing — and Dally races him to the hospital in time for Johnny’s last words: "Stay gold, Ponyboy. Stay gold."',
    },
    {
      stage: 'Falling action',
      beat: 'Dally, who loved Johnny and nothing else, robs a grocery store within the hour and raises an unloaded gun under a streetlight so the police will finish what the world started; Ponyboy, concussed and grieving, drifts toward failing English and a custody hearing that could split the brothers.',
    },
    {
      stage: 'Resolution',
      beat: 'In Johnny’s copy of Gone with the Wind, Ponyboy finds the letter — "there’s still lots of good in the world… tell Dally" — and instead of a grade-saving essay he begins to write the truth of the east side, opening with the novel’s own first sentence: stepping out of the darkness of the movie house.',
    },
  ],
  'the-giver': [
    {
      stage: 'The setting',
      beat: 'The community, sometime after the adoption of Sameness: identical dwellings, climate control, matched spouses and assigned children, precision of language enforced by loudspeaker — a world without color, weather, animals, or pain, and without the word for what it gave up.',
    },
    {
      stage: 'Inciting event',
      beat: 'Eleven-year-old Jonas, whose pale eyes mark him, approaches the December Ceremony of Twelve uneasy about his Assignment; a jet overflight early in the book has already shown how the community handles anomaly — the pilot will be "released."',
    },
    {
      stage: 'Turning point',
      beat: 'At the Ceremony, Jonas is skipped — then singled out: he is selected as the next Receiver of Memory, an honor held by one person in a generation, with rules that unsettle him most by what they permit: he may lie.',
    },
    {
      stage: 'Rising action',
      beat: 'Training begins with the Giver’s hands on his back: a sled on snow, sunshine, a sunburn — the community traded all of it, memory itself, for safety, and one person must hold the archive so the rest can stay unburdened.',
    },
    {
      stage: 'Complication',
      beat: 'The memories deepen — color comes into the world through a red apple mid-flight, then love at a remembered Christmas, then warfare and a dying boy asking for water — and Jonas begins to see his kind, rule-following parents as people who have never felt anything.',
    },
    {
      stage: 'Crisis',
      beat: 'Jonas asks to watch a routine "release" of the smaller of newborn twins: on the video screen his own gentle father weighs the infant, slips a needle into its forehead, and drops the body down a chute with a cheerful "bye-bye, little guy."',
    },
    {
      stage: 'The dilemma',
      beat: 'Staying means a lifetime as the community’s solitary pain-sponge while the people he loves keep killing without knowing the word for it; leaving means the memories he holds will flood back into everyone — and means abandoning Gabriel, the fretful baby his family has been nurturing, who is scheduled for release.',
    },
    {
      stage: 'Rising action',
      beat: 'Jonas and the Giver plan a December escape staged as a drowning — but the plan dies when Jonas learns Gabriel will be released in the morning; he takes his father’s bicycle and the baby that night, with stolen leftovers instead of provisions.',
    },
    {
      stage: 'The climax',
      beat: 'The flight itself is the crucible: search planes with heat sensors that Jonas defeats by transmitting memories of cold, days of hunger he has no memory-training for, and at last a snowbound hill where, nearly finished, he finds one certainty — the sled from his first memory, waiting at the top.',
    },
    {
      stage: 'Resolution',
      beat: 'Jonas and Gabriel ride down toward lights, music, and what he believes is Elsewhere — or toward a dying hallucination; the book hands the reader the community’s own lesson in reverse: without certainty, you must choose what to believe, and Jonas chooses the music.',
    },
  ],
  'the-perks-of-being-a-wallflower': [
    {
      stage: 'The setting',
      beat: 'A Pittsburgh suburb, school year 1991–92, told in letters to an unnamed "friend": Charlie, fifteen, is starting high school alone — his best friend Michael died by suicide last spring, and the aunt he loved most, Helen, died on his seventh birthday.',
    },
    {
      stage: 'Inciting event',
      beat: 'At a football game Charlie takes a chance on the seniors from shop class: Patrick, who performs Rocky Horror and is secretly seeing the closeted quarterback Brad, and his stepsister Sam — and that night, riding through the Fort Pitt Tunnel standing up in the truck bed, Charlie feels infinite for the first time.',
    },
    {
      stage: 'Rising action',
      beat: 'The wallflower is adopted: mix tapes, Rocky Horror casts, first party (where a pot brownie makes him narrate his own milkshake), and an English teacher, Bill, who feeds him books one at a time and tells him "we accept the love we think we deserve."',
    },
    {
      stage: 'Complication',
      beat: 'Charlie watches more than he participates — his sister’s boyfriend hits her and she makes him promise silence; Sam kisses him so his first kiss will be from someone who loves him, then dates a senior named Craig — and Charlie dates Mary Elizabeth, a relationship he endures rather than chooses.',
    },
    {
      stage: 'Crisis',
      beat: 'A truth-or-dare kiss — Charlie, dared to kiss the prettiest girl in the room, chooses Sam instead of his girlfriend — detonates the group; exiled from the only friends he has, Charlie slides backward until he stops a cafeteria beating of Patrick with a violence that frightens everyone, himself included.',
    },
    {
      stage: 'Rising action',
      beat: 'Restored to the group, Charlie becomes Patrick’s companion through the wreckage of Brad — the parking-lot fight, the drives, the kiss Charlie allows out of loyalty — while the school year runs out toward the seniors’ departure: college lists, last Rocky Horror, the tunnel again.',
    },
    {
      stage: 'The dilemma',
      beat: 'On Sam’s last night, she asks Charlie why he never asked her out and names his disease: always the bystander in his own life, loving people by disappearing for them; he must finally act on a want of his own — and when they begin to, his body answers with a terror he cannot explain.',
    },
    {
      stage: 'The climax',
      beat: 'Sam’s touch unlocks what the letters have been circling all year: the memory surfaces that Aunt Helen — the person who bought him two presents every birthday — molested him as a small child, every Saturday, while the family trusted her.',
    },
    {
      stage: 'Falling action',
      beat: 'His parents find him catatonic on the couch days later; Charlie spends the summer in a psychiatric hospital, where a doctor helps him hold both facts — what Helen did to him, and what was done to Helen — without either erasing the other.',
    },
    {
      stage: 'Resolution',
      beat: 'The last letter is written after discharge: Sam and Patrick visit, the tunnel gets one more ride — standing, song on the radio — and Charlie signs off to stop writing letters, because "even if we don’t have the power to choose where we come from, we can still choose where we go from there."',
    },
  ],
  'the-color-purple': [
    {
      stage: 'The setting',
      beat: 'Rural Georgia, early 1900s: fourteen-year-old Celie writes letters to God because she has been ordered to tell nobody else — the man she believes is her father has been raping her, and has given away the two babies she bore him.',
    },
    {
      stage: 'Inciting event',
      beat: 'A widower called only Mr. ____ comes courting Celie’s bright, pretty sister Nettie; he is handed Celie instead, sight barely seen, along with a cow — and when Nettie flees to Celie’s new household and rebuffs him, he throws her out and vows Celie will never hear from her again.',
    },
    {
      stage: 'Rising action',
      beat: 'Celie survives by making herself wood — beaten, working Mr. ____’s land, raising his children — while watching two women who refuse the script: Sofia, who marries Mr. ____’s son Harpo and answers his fists with her own, and the jook-joint singer Shug Avery, whose photograph Celie keeps like an icon.',
    },
    {
      stage: 'Turning point',
      beat: 'Mr. ____ brings a sick, stranded Shug home for Celie to nurse; the mean-mouthed queen and the mute wife surprise each other into tenderness — Shug names a song after Celie, then becomes her first lover and first mirror: somebody who looks at her and sees someone there.',
    },
    {
      stage: 'Complication',
      beat: 'The world shows its teeth around them: Sofia answers the mayor’s wife’s "would you like to be my maid?" with "Hell no," is beaten nearly to death by six policemen, and serves years in prison and then in the mayor’s house — the price of being an unbowed Black woman in Georgia.',
    },
    {
      stage: 'Crisis',
      beat: 'Shug asks about Nettie, and the two women find the trunk: decades of Nettie’s letters, hidden by Mr. ____ — Nettie is alive, a missionary in Africa with the Reverend Samuel and Corrine, and the couple’s adopted children, Adam and Olivia, are Celie’s own stolen babies.',
    },
    {
      stage: 'The dilemma',
      beat: 'Celie, razor in hand behind Mr. ____’s chair, must choose what the discovery makes her: a murderer, which Shug physically prevents, or something new — and Shug’s alternative theology — a God who is everything, and who wants the purple in a field noticed — offers a third way: neither victim nor killer, but a self.',
    },
    {
      stage: 'The climax',
      beat: 'At the family dinner table Celie finds her voice at last and curses Mr. ____ with the whole ledger — "You a lowdown dog… it’s time to leave you and enter into the Creation" — and leaves for Memphis with Shug over his sputtering, prophesying her failure.',
    },
    {
      stage: 'Falling action',
      beat: 'Everything he prophesied reverses: Celie designs Folkspants, Unlimited, and sews her way to a business; her stepfather dies and the house and dry-goods store turn out to be rightfully hers; and Mr. ____, collapsed and humbled, remakes himself into Albert — a man who sews beside her and talks.',
    },
    {
      stage: 'Resolution',
      beat: 'On a Fourth of July, a car brings the ending the letters earned: Nettie — now married to Samuel — with Adam, Olivia, and Adam’s Olinka wife Tashi; embracing her sister and children after thirty years, Celie addresses her last letter to "Dear God. Dear stars, dear trees, dear sky, dear peoples. Dear Everything" and reports feeling the youngest she has ever felt.',
    },
  ],
  'the-underground-railroad': [
    {
      stage: 'The setting',
      beat: 'The Randall plantation, antebellum Georgia: cotton rows run by the sadistic Terrance Randall, where Cora — abandoned at ten or eleven by her mother Ajarry’s daughter Mabel, the only slave ever to escape Randall land — defends her three square yards of garden with a hatchet and lives among the outcast women of Hob.',
    },
    {
      stage: 'Inciting event',
      beat: 'Caesar, newly sold south from gentler Virginia, asks Cora to run with him — for luck, because her mother made it out; she refuses, then watches Terrance beat a child and take the whip to her own back for shielding him, and changes her answer.',
    },
    {
      stage: 'Rising action',
      beat: 'The escape through the swamp turns bloody when slave catchers ambush them: Cora brains a white boy who later dies, making her a murderer in Georgia’s ledger — and the novel plays its card: the underground railroad is literal, a steam engine in a tunnel beneath a station agent’s barn.',
    },
    {
      stage: 'Complication',
      beat: 'First stop, South Carolina, wears benevolence as a mask: dormitories, wages, and museum work for Cora — alongside syphilis experiments on Black men and steered sterilization for Black women; the state is curating the future of a people it pretends to uplift.',
    },
    {
      stage: 'Crisis',
      beat: 'The slave catcher Ridgeway — who never forgave Mabel for being the one who got away — arrives hunting Mabel’s daughter; Cora flees down a dead station into North Carolina, a state that has abolished Black people instead of slavery: the road into town is a mile of hanged bodies called the Freedom Trail.',
    },
    {
      stage: 'Rising action',
      beat: 'For months Cora lives in a crawlspace above Martin and Ethel Grimes’s attic, watching weekly lynching festivals through a spy hole — until the housekeeper informs, the Grimeses are stoned by their neighbors, and Ridgeway takes Cora in chains.',
    },
    {
      stage: 'Turning point',
      beat: 'Dragged west through burned-over Tennessee and made to witness her fellow captive Jasper shot mid-hymn, Cora is rescued on a dark road by Royal and armed Black freemen — and carried to Valentine farm, Indiana: a thriving free Black settlement of libraries, corn shuckings, and debate.',
    },
    {
      stage: 'The dilemma',
      beat: 'The farm argues its future through Cora’s hearing: Elijah Lander preaches a delusion worth having — a sanctuary for every runaway — while Mingo demands the farm expel fugitives like her to buy the respectable freedmen safety; Cora, pregnant with hope for the first time, is exactly the question on the table.',
    },
    {
      stage: 'The climax',
      beat: 'White riders answer the debate with rifles: Lander is shot at the lectern, Royal dies in Cora’s arms telling her the tunnel below the farm goes somewhere, and Ridgeway, risen from the ashes of her last escape, forces her to the hidden station — where she wrestles him down the stairs and pumps the handcar into the black tunnel alone.',
    },
    {
      stage: 'Falling action',
      beat: 'The book pays its withheld debt: Mabel, we learn, never abandoned Cora — she turned back for her daughter within hours of running and died of a cottonmouth bite in the swamp, unknown to everyone, including the man who spent years hunting her.',
    },
    {
      stage: 'Resolution',
      beat: 'Cora digs through to daylight, emerges in the West, and takes a seat in a wagon headed for St. Louis and California with an older Black man named Ollie — destination unknown, chains behind her, the railroad’s real question (who builds a thing like this?) answered: people like her.',
    },
  ],
  'the-road': [
    {
      stage: 'The setting',
      beat: 'America, years after an unnamed cataclysm sheared the world: ash on everything, no sun, no crops, no animals, the roads ruled by cannibal gangs — and a father and son, never named, pushing a grocery cart south with a pistol that holds two rounds.',
    },
    {
      stage: 'Inciting event',
      beat: 'Winter is the engine: they cannot survive another one where they are, so the man sets their course along the road to the southern coast, carrying the one cargo that matters — "the fire," the boy’s word for whatever goodness survives.',
    },
    {
      stage: 'Rising action',
      beat: 'Memory keeps the backstory in fragments: the clocks stopped at 1:17, the long dimming, and the boy’s mother, who chose death with a flake of obsidian rather than wait to be caught, calling herself a whore for hope and leaving without a goodbye.',
    },
    {
      stage: 'Crisis',
      beat: 'A roadagent from a passing truck seizes the boy at knifepoint; the man kills him with one of their two bullets — then teaches his son, while washing the gore from his hair, what the rest of the book enacts: "My job is to take care of you. I was appointed to do that by God."',
    },
    {
      stage: 'Complication',
      beat: 'The worst room in American fiction: in a plantation house, under a locked hatch, naked people harvested limb by limb beg for help, and the man slams the door and runs with his son — saving the boy means abandoning everyone else, every time.',
    },
    {
      stage: 'Turning point',
      beat: 'At starvation’s edge they find the other hatch: a backyard bunker stocked with canned peaches, coffee, and whiskey — a grace interval of full stomachs and haircuts in which the boy insists on thanking the absent dead who stocked it.',
    },
    {
      stage: 'The dilemma',
      beat: 'The man’s cough is painting the snow red, and he carries an arithmetic no father should hold: one bullet left, a promise to his wife that he could "do it" if the time came, and a son who asks, each time they flee someone — the thief they strip naked on the beach, the little boy glimpsed in a town — whether they are still the good guys.',
    },
    {
      stage: 'Crisis',
      beat: 'The coast, reached at last, is gray salt desolation; an arrow from a ruined house punches through the man’s leg, their cart is stolen and recovered, and the cough finishes its work in a camp under the trees, the boy begging him to stay.',
    },
    {
      stage: 'The climax',
      beat: 'Dying, the man refuses the mercy shot he always planned — "I cant hold my son dead in my arms" — and gives the boy the fire instead: it was real the whole time, it is inside him, and the goodness will find him; then the father dies in the dark.',
    },
    {
      stage: 'Falling action',
      beat: 'The boy keeps vigil three days beside the body, then walks back to the road, where a shotgun-carrying veteran with a wife and two children — watchers who had been trailing them — asks if he wants to come along, and the boy, running his father’s checklist, asks: "Are you carrying the fire?"',
    },
    {
      stage: 'Resolution',
      beat: 'The boy joins them, keeping his promise to talk to his father every day; the novel’s coda — brook trout in mountain streams that once hummed with mystery, "a thing which could not be put back" — closes the book on loss and the stubborn persistence of care in the same breath.',
    },
  ],
  'life-of-pi': [
    {
      stage: 'The setting',
      beat: 'Pondicherry, India, in the 1960s and 70s: Piscine Molitor Patel — self-renamed Pi to kill a schoolyard pun — grows up inside his father’s zoo, learning animal behavior as a household science, and practicing Hinduism, Christianity, and Islam simultaneously, to the horror of all three clergymen.',
    },
    {
      stage: 'Inciting event',
      beat: 'The Emergency sours India and Pi’s father sells the zoo: in June 1977 the family boards the Japanese cargo ship Tsimtsum for Canada, the animals crated below decks for sale in North America.',
    },
    {
      stage: 'Turning point',
      beat: 'Four days out of Manila the ship goes down in a storm with Pi’s whole family aboard; sailors throw him into a lifeboat, where the survivors assemble into a zoologist’s nightmare — a zebra with a broken leg, a hyena, an orangutan named Orange Juice, and, beneath the tarpaulin, a 450-pound Bengal tiger with a clerical error for a name: Richard Parker.',
    },
    {
      stage: 'Rising action',
      beat: 'The boat runs its brutal arithmetic: the hyena eats the zebra alive, kills Orange Juice in open combat — and is itself dispatched by the tiger, leaving one boy, one apex predator, and 227 days of Pacific between them.',
    },
    {
      stage: 'The dilemma',
      beat: 'Pi lists his options on the raft he builds from oars — outlast the tiger, kill him, or keep him alive — and chooses the unthinkable one: a starving tiger who dies leaves Pi alone with despair, so he will fish for Richard Parker, mark territory with a whistle, and tame what he cannot escape.',
    },
    {
      stage: 'Complication',
      beat: 'Survival reshapes the vegetarian boy — he kills his first flying fish weeping and apologizing, drinks turtle blood, and learns to read the sea’s moods — while the tiger becomes colleague, dependent, and the reason to stay alive, all at once.',
    },
    {
      stage: 'Crisis',
      beat: 'The voyage bends into the visionary: a temporary blindness in which Pi meets another blind castaway — a Frenchman who boards their boat to eat him and is killed by Richard Parker — and then the floating island of carnivorous algae, paradise by day, acid by night, which Pi flees upon finding a human tooth wrapped in a leaf.',
    },
    {
      stage: 'The climax',
      beat: 'The lifeboat grounds on a Mexican beach, and the companion of seven months delivers the wound that outlasts the ocean: Richard Parker bounds over Pi without a glance, pauses at the jungle’s edge without looking back, and is gone — the unceremonious goodbye Pi never stops grieving.',
    },
    {
      stage: 'Falling action',
      beat: 'In a Mexican hospital, two investigators from the Japanese Ministry of Transport press Pi for a version without animals, and he supplies one: a cook who butchered a sailor and Pi’s mother, and a boy who killed the cook — the hyena, the zebra, Orange Juice, and the tiger wearing human faces.',
    },
    {
      stage: 'Resolution',
      beat: 'Pi asks which of the two stories — neither provable, neither explaining the sinking — is the better one; the investigators choose the animals, Pi answers "and so it goes with God," and their official report dryly commends the survivor who lived 227 days at sea "in the company of an adult Bengal tiger."',
    },
  ],
  'never-let-me-go': [
    {
      stage: 'The setting',
      beat: '"England, late 1990s," reads the epigraph — but an England quietly rewritten: Kathy H., thirty-one, introduces herself as a "carer" eleven years into the work, driving motorway miles between recovery centers, looking after "donors" before she becomes one.',
    },
    {
      stage: 'Inciting event',
      beat: 'Her memories open at Hailsham, a boarding school in deep countryside where children’s artwork is mysteriously prized — the best pieces taken away by a woman called Madame for "the Gallery" — and where a test Ruth devises proves Madame shudders at the students’ touch, the way one recoils from spiders.',
    },
    {
      stage: 'Rising action',
      beat: 'The triangle forms in childhood: Kathy, the watcher; Ruth, the fabulist who claims favored status and borrowed memories; and Tommy, the boy whose rages at being untalented Kathy alone treats gently — and whose taped song, "Never Let Me Go," Kathy dances to holding a pillow, watched, weeping, by Madame.',
    },
    {
      stage: 'Turning point',
      beat: 'The guardian Miss Lucy, deciding the children have been "told and not told," breaks protocol in a rainy pavilion: their lives are fixed — they were created to donate their vital organs and will complete, all of them, before middle age; no one will go to America or work in supermarkets. She is removed from Hailsham.',
    },
    {
      stage: 'Complication',
      beat: 'At the Cottages, their between-world of aging farm buildings and secondhand gestures, Ruth claims Tommy while veterans trade a rumor worth living on: a couple who can prove they are truly in love may have their donations deferred — and a possible "original" of Ruth is spotted in a Norfolk office, a hope that curdles on inspection into "we’re modelled from trash."',
    },
    {
      stage: 'Rising action',
      beat: 'The three scatter — Kathy into caring, the others toward donation — until Kathy becomes Ruth’s carer after a bad first donation; Ruth, unrecognizably humbled, confesses her life’s project of keeping Kathy and Tommy apart and hands them her atonement: Madame’s address, for the deferral.',
    },
    {
      stage: 'The dilemma',
      beat: 'After Ruth completes, Kathy becomes Tommy’s carer and the two finally have what was always theirs; with Tommy’s fourth donation ahead, they must decide whether to spend their shred of time applying for the rumor — armed with Tommy’s animal drawings as evidence of his soul — knowing the answer could kill the only hope they have.',
    },
    {
      stage: 'The climax',
      beat: 'Madame and a wheelchair-bound Miss Emily give them the whole truth in a Littlehampton sitting room: there are no deferrals and never were; the Gallery existed to prove to a skeptical world that clones have souls at all — a campaign that failed, leaving Hailsham closed and the students’ humanity a settled, ignored question.',
    },
    {
      stage: 'Falling action',
      beat: 'On the drive back Tommy asks Kathy to stop the car and screams in a dark field — the childhood rage returned, now fully informed — and later, gently, removes her as his carer before his fourth donation, wanting her spared the end; neither rebels, neither runs: they complete the forms their world gives them.',
    },
    {
      stage: 'Resolution',
      beat: 'Weeks after Tommy completes, Kathy allows herself one indulgence: a Norfolk field where rubbish snags on a fence line — the "lost corner" of England where everything lost washes up — and imagines Tommy appearing across it; then she gets in the car and drives "to wherever it was I was supposed to be."',
    },
  ],
  'all-the-light-we-cannot-see': [
    {
      stage: 'The setting',
      beat: 'Two childhoods on a collision course in the 1930s: in Paris, Marie-Laure LeBlanc, blind since six, learns her neighborhood through the scale model her locksmith father builds her at the Museum of Natural History; in a German coal town, the orphan Werner Pfennig pulls a broken radio from the mud and teaches himself its mathematics.',
    },
    {
      stage: 'Inciting event',
      beat: 'The war arrives for each: Paris falls in June 1940 and Marie-Laure flees with her father — who may be carrying the museum’s cursed diamond, the Sea of Flames, or one of its three decoys — to her great-uncle Etienne’s tall house in Saint-Malo; Werner’s gift for circuitry wins him a place at Schulpforta, the Reich’s brutal academy, his one exit from the mines that killed his father.',
    },
    {
      stage: 'Rising action',
      beat: 'The academy teaches Werner triangulation and costs him his conscience by installments — his gentle friend Frederick, who refuses to pour water on a frozen prisoner, is beaten into permanent brain damage while Werner says nothing.',
    },
    {
      stage: 'Complication',
      beat: 'In Saint-Malo, Marie-Laure’s father is summoned back to Paris and vanishes into a German prison camp on a trumped-up charge, leaving her a model of Saint-Malo with a secret inside; she and the traumatized Etienne join the resistance anyway — coded numbers from loaves of bread, broadcast from the attic transmitter up through the chimney.',
    },
    {
      stage: 'Rising action',
      beat: 'Werner, sent east to hunt partisan radios, learns what his mathematics delivers: the equipment finds the signal, the soldiers kill whoever is near it — once, a Ukrainian woman and a child with nothing but potatoes — while the dying jewel-hunter Sergeant Major von Rumpel traces the Sea of Flames decoy by decoy toward Saint-Malo.',
    },
    {
      stage: 'Turning point',
      beat: 'Posted to Brittany, Werner isolates the partisan broadcast — and recognizes it: the same frequency, the same Frenchman’s voice on science for children that he and his sister Jutta grew up on in the orphanage; he looks at the tall house, says nothing, and files no report.',
    },
    {
      stage: 'Crisis',
      beat: 'August 1944: the Allied bombardment traps the city — Marie-Laure alone in the house at number 4 rue Vauborel with von Rumpel hunting the diamond inside it, Werner buried under the collapsed Hotel of Bees with a dying radio and Volkheimer beside him.',
    },
    {
      stage: 'The dilemma',
      beat: 'Marie-Laure, hiding in the attic with the brooding von Rumpel below, holds the transmitter switch and a can of peaches: to broadcast is to call for help and to tell every listening German exactly where she is — she plays Clair de Lune into the dark and reads Jules Verne to whoever is out there.',
    },
    {
      stage: 'The climax',
      beat: 'Her broadcast reaches the buried Werner, whose radio repairs give him back the voice of his childhood now begging for help; dug free, he crosses the burning city, shoots von Rumpel in the house of the broadcast, and walks the blind girl to safety — one shared can of peaches, one kiss goodbye, her father’s little house handed off with the stone inside.',
    },
    {
      stage: 'Falling action',
      beat: 'The war disposes of them separately: Werner, feverish in an American holding pen, walks at dawn onto a German landmine and is gone; Marie-Laure leaves the Sea of Flames in the grotto by the sea wall, choosing the curse of loving the world over the promise of outliving it.',
    },
    {
      stage: 'Resolution',
      beat: 'Decades close the circuit: in 1974 Volkheimer delivers Werner’s effects — the little model house — to Jutta, who carries it to Marie-Laure in Paris; in 2014, Marie-Laure, a museum mollusk specialist walking with her grandson, wonders about the souls traveling the crowded air like radio waves — all the light we cannot see.',
    },
  ],
  'the-brief-wondrous-life-of-oscar-wao': [
    {
      stage: 'The setting',
      beat: 'Paterson, New Jersey, and Santo Domingo, bound by the fukú — the curse of the New World that the narrator Yunior says arrived with Columbus and ran the Dominican Republic through Trujillo, the dictator whose regime (footnoted with profane scholarship) ruled by murder from 1930 to 1961.',
    },
    {
      stage: 'Inciting event',
      beat: 'Oscar de León — fat, Dominican, devoted to Tolkien, role-playing games, and doomed crushes — loses the childhood swagger that once made him a neighborhood "Casanova" and enters adolescence as the anti-stereotype: a ghetto nerd whose one wish, love, is the thing his world refuses him.',
    },
    {
      stage: 'Rising action',
      beat: 'The curse is traced backward through the women: his sister Lola, who rebels, runs away to the Jersey shore, and is shipped to La Inca in Santo Domingo; and his mother Belicia, whose own buried story — the third daughter of a doctor destroyed by Trujillo, sold as a child, scarred by hot oil — erupted when her affair with the Gangster, husband of Trujillo’s sister, ended in a cane field where she was beaten nearly to death and saved by a golden-eyed mongoose.',
    },
    {
      stage: 'Complication',
      beat: 'At Rutgers, Yunior — Lola’s sometime boyfriend — rooms with Oscar as a favor and a project: the makeover fails, Oscar falls catastrophically for a goth girl named Jenni, and after she moves on, he swallows pills and jumps off the New Brunswick train bridge, surviving because the divider plants broke his fall.',
    },
    {
      stage: 'Turning point',
      beat: 'Graduated, substitute-teaching at his old high school, and five years deep in loneliness, Oscar joins his family’s summer trip to Santo Domingo — and does the one thing no one predicted: falls in love with Ybón, a semi-retired prostitute whose boyfriend is a captain in the national police.',
    },
    {
      stage: 'Crisis',
      beat: 'The capitán’s men take Oscar to the cane fields — the same fields as his mother, the same script — and beat him within an inch of his life while a mongoose-faced presence waits at the edge of his vision; the family flies him home broken, and everyone exhales.',
    },
    {
      stage: 'The dilemma',
      beat: 'Healed, warned, and loved for the first time in his life, Oscar faces the curse’s oldest question: live long and safe without Ybón, or go back to the island where the beating was a promissory note — he borrows money from Yunior under false pretenses and buys the ticket.',
    },
    {
      stage: 'The climax',
      beat: 'Twenty-seven days of stubborn courtship later, the men come again, and in the cane Oscar refuses to beg: he tells his killers that love is real, that they will have to answer for it, and takes the bullets — dying, Yunior insists, not as a punchline but as a man who finally got the girl, however briefly.',
    },
    {
      stage: 'Falling action',
      beat: 'The aftermath distributes the inheritance: Belicia dies of her cancer within the year, Lola marries and has a daughter who wears three azabaches against the fukú, and Yunior — haunted by dreams of Oscar holding up a blank book — becomes the curse’s archivist, keeping Oscar’s manuscripts for the day Lola’s daughter comes asking.',
    },
    {
      stage: 'Resolution',
      beat: 'A final package arrives after Oscar’s death: chapters of his space opera and a letter describing a weekend with Ybón — her eyes, the beach, "the little intimacies" — and his last written words stand as the book’s counter-spell to everything Trujillo built: "The beauty! The beauty!"',
    },
  ],
  'station-eleven': [
    {
      stage: 'The setting',
      beat: 'Toronto, a winter night in our own era: the actor Arthur Leander is playing King Lear at the Elgin Theatre while, unnoticed, a flu from the Republic of Georgia is already in the city’s hospitals — a strain that kills within forty-eight hours and will end civilization inside weeks.',
    },
    {
      stage: 'Inciting event',
      beat: 'Arthur dies of a heart attack mid-performance, chest-compressed in the fake snow by trainee paramedic Jeevan Chaudhary while eight-year-old cast member Kirsten Raymonde watches from the wings; hours later Jeevan’s doctor friend calls from a filling ER with the warning that buys him his life: get out now.',
    },
    {
      stage: 'Rising action',
      beat: 'The collapse is rendered in curated fragments — Jeevan’s grocery carts and his brother’s high-rise apartment, an incomplete list of what is gone (no more internet, no more flight, no more pharmaceuticals) — and the novel announces its method: Year One, Year Two, Year Twenty, memory and aftermath braided.',
    },
    {
      stage: 'Turning point',
      beat: 'Year Twenty: Kirsten, now an actress with a knife tattoo for each person she has killed, walks the Great Lakes territories with the Traveling Symphony under its motto, lifted from Star Trek onto the lead caravan — "Survival is insufficient" — performing Shakespeare for lamp-lit settlements.',
    },
    {
      stage: 'Complication',
      beat: 'At St. Deborah by the Water the Symphony finds their friends Charlie and Jeremy gone, grave markers standing for the living, and a town run by a luminous young "prophet" who preaches the flu as cleansing and claims brides; they leave quickly — with a stowaway girl promised to him.',
    },
    {
      stage: 'Rising action',
      beat: 'Interleaved chapters assemble Arthur’s orbit: his first wife Miranda, who spent the marriage drawing her private comic Station Eleven — Dr. Eleven on a flooded space station, the Undersea longing to go home — and died of the flu on a Malaysian beach; his friend Clark, who landed in quarantine at the Severn City Airport and began the Museum of Civilization with a bowl of useless credit cards and smartphones.',
    },
    {
      stage: 'Crisis',
      beat: 'The prophet’s men stalk the Symphony down the lakeshore road: scouts vanish, an ambush takes hostages, and Kirsten — separated from everyone but her friend August — walks toward the rumored airport settlement through territory where her two treasured Station Eleven comics mark her as connected to something she does not yet understand.',
    },
    {
      stage: 'The dilemma',
      beat: 'Cornered in the woods with a rifle on her, Kirsten faces the prophet — who quotes Revelation and, strangely, the same comic she carries — and must play for seconds with the only currency left: shared scripture, his and hers, spoken line for line.',
    },
    {
      stage: 'The climax',
      beat: 'Her recitation from Station Eleven — "We long only to go home… we dream of sunlight" — lands because the prophet is Tyler, Arthur’s son, raised on the same comic; in his hesitation, his own conscripted boy-sentry shoots him dead, and the gun’s chain of custody ends with the child weeping.',
    },
    {
      stage: 'Falling action',
      beat: 'At Severn City Airport, Clark — keeper of the museum, now ancient — recognizes Kirsten’s comics and closes the braid: Arthur’s death scene, Miranda’s art, Jeevan (alive, a settlement doctor two hundred miles south), and the paperweight Kirsten has carried for twenty years, all one constellation.',
    },
    {
      stage: 'Resolution',
      beat: 'Clark takes Kirsten to the control tower and shows her the horizon: a grid of electric light, a town that has restrung the wires — and the novel ends with the Symphony turning south toward it, and Clark imagining ships setting out on a world becoming map-shaped again.',
    },
  ],
  'aesops-fables': [
    {
      stage: 'The setting',
      beat: 'Ancient Greece, sixth century BCE by tradition: a storyteller remembered as Aesop — a slave on Samos, by legend — entertains and instructs with tales in which foxes negotiate, ants keep ledgers, and every animal speaks exactly as people do when they think no one important is listening.',
    },
    {
      stage: 'Inciting event',
      beat: 'The collection opens its long argument with hunger and wit: the fox who cannot reach the grapes declares them sour, and a whole species of self-deception gets its permanent name in two sentences.',
    },
    {
      stage: 'Rising action',
      beat: 'The foundational pairs accumulate: the tortoise’s steady plod beats the napping hare; the ant who stocked the summer turns the begging grasshopper from the winter door; the town mouse’s feast, twice interrupted by dogs, loses to the country mouse’s beans eaten in peace.',
    },
    {
      stage: 'Complication',
      beat: 'The fables complicate their own morals as often as they preach them: the lion spares a mouse and is later freed from the hunter’s net by its teeth, yet the wolf dines on the lamb anyway after exhausting his pretexts — innocence argued well is still dinner when the judge is hungry.',
    },
    {
      stage: 'Rising action',
      beat: 'A whole civics course unfolds in miniature: the frogs who demanded a king get first a log and then a stork that eats them; the belly and the rebellious members discover they starve together; the four oxen who quarrel are picked off one by one by the waiting lion.',
    },
    {
      stage: 'Turning point',
      beat: 'The collection’s sharpest instrument is consequence for deceit: the boy who twice cried wolf for sport finds his true alarm ignored while the flock dies, and the goose that laid golden eggs is butchered by owners who wanted the fortune faster than one egg a day.',
    },
    {
      stage: 'The dilemma',
      beat: 'Underneath the menagerie runs the collection’s standing problem: nature against pretension — can any creature profit by acting against what it is? The crow opens its beak to sing for the flattering fox and drops the cheese; the donkey in the lion’s skin brays; the frog puffing to bull-size bursts.',
    },
    {
      stage: 'The climax',
      beat: 'The answer crystallizes in the scorpion logic of "The Farmer and the Viper": warmed in a kind man’s coat, the snake bites him, because that is what snakes do — character, the fables conclude, is destiny, and wisdom lies in reading what a thing is before trusting what it says.',
    },
    {
      stage: 'Falling action',
      beat: 'The gentler counterweight gets the last word on power: the sun wins the wager the wind loses, warming the traveler’s cloak off when force only made him clutch it tighter — persuasion as the one dominance that works.',
    },
    {
      stage: 'Resolution',
      beat: 'Twenty-five centuries of retelling settle the verdict: attached morals may come and go, but the situations — sour grapes, wolf-criers, golden geese — remain the shared shorthand by which people catch themselves and each other being exactly the animals Aesop said we were.',
    },
  ],
  siddhartha: [
    {
      stage: 'The setting',
      beat: 'India in the age of Gautama Buddha: in a Brahmin household shaded by fig trees, the handsome, gifted Siddhartha performs the rites flawlessly, adored by his father and his friend Govinda — and is secretly, completely unsatisfied, because the teachings tell him about the Self without letting him touch it.',
    },
    {
      stage: 'Inciting event',
      beat: 'Siddhartha stands motionless in his father’s room through an entire night until the old man consents: he will join the samanas, the forest ascetics, and Govinda follows — trading silk for rags, feasts for one meal a day, and thought for the long practice of emptying the self.',
    },
    {
      stage: 'Rising action',
      beat: 'Three years of fasting and self-denial teach him a thousand ways to leave his ego and one disappointing truth — every trance ends, returning him to the same unsolved Siddhartha — and when word comes of the Buddha, the two friends leave the samanas to hear the Sublime One in the grove of Jetavana.',
    },
    {
      stage: 'Turning point',
      beat: 'Govinda takes refuge in the Buddha; Siddhartha, face to face with the one man he fully reveres, explains why he cannot follow him — the teaching is flawless, but what the Buddha attained in his own hour under the tree cannot be handed over in words — and walks away from doctrine itself, finally alone.',
    },
    {
      stage: 'Complication',
      beat: 'Awake now to the world’s colors instead of despising them, he crosses the river on a kind ferryman’s boat and enters the city: the courtesan Kamala teaches him love as an art, the merchant Kamaswami teaches him trade as a game, and for years Siddhartha plays both brilliantly, amused and untouched.',
    },
    {
      stage: 'Crisis',
      beat: 'The game stops being a game: by degrees the "child people’s" greeds become his own — dice, wine, property, disgust — until, past forty, he dreams of Kamala’s dead songbird, sees his life as the same dead thing, and leaves everything without a word, not knowing Kamala carries his child.',
    },
    {
      stage: 'The dilemma',
      beat: 'At the river he faces the arithmetic of a ruined seeker: the holy boy became an ascetic, the ascetic a rich man, the rich man a gambler who now wants only to drown — has every path been spent? Leaning over the water to let himself fall, he hears from some remote part of his soul the syllable Om.',
    },
    {
      stage: 'Turning point',
      beat: 'He wakes from a deep sleep renewed, beside Govinda — who does not recognize him — and chooses the river itself as his teacher: he becomes apprentice to the ferryman Vasudeva, who has learned from the water the two arts Siddhartha needs, listening and patience.',
    },
    {
      stage: 'Complication',
      beat: 'The world sends him a final lesson in the shape of his own past: Kamala, traveling to the dying Buddha, is bitten by a snake and dies at the ferry, leaving Siddhartha the spoiled eleven-year-old son who hates him — and who runs away, teaching Siddhartha helplessly, at last, the blind love for a child that he once inflicted on his own father.',
    },
    {
      stage: 'The climax',
      beat: 'Grieving by the river, Siddhartha hears all its voices at once — father, son, Kamala, the thousand travelers, sorrow and laughter — merge into the single word Om, perfection: time is an illusion, the river is everywhere at once, and every sinner already carries the Buddha in him; Vasudeva, his work done, walks into the forest radiant.',
    },
    {
      stage: 'Resolution',
      beat: 'Years later Govinda, still seeking, asks the famous old ferryman for one teaching; Siddhartha offers only that wisdom cannot be communicated, that love matters more than ideas — then bids his friend kiss his forehead, and Govinda sees ten thousand faces flowing through Siddhartha’s smiling one, the smile of the Perfect One himself.',
    },
  ],
  'zen-and-the-art-of-motorcycle-maintenance': [
    {
      stage: 'The setting',
      beat: 'A two-lane blacktop heading west from Minneapolis in the early 1970s: a father and his eleven-year-old son Chris on one motorcycle, friends John and Sylvia Sutherland on another, seventeen days of prairie and mountains ahead — and, stowed in the narrator’s mind, a ghost he calls Phaedrus.',
    },
    {
      stage: 'Inciting event',
      beat: 'The trip’s first argument sets the book’s engine running: John, who owns an expensive BMW, refuses to learn even to adjust his own handlebars, while the narrator tunes his machine himself — and in that split he diagnoses the modern divide between romantic understanding (surfaces, feeling) and classic understanding (systems, function).',
    },
    {
      stage: 'Rising action',
      beat: 'The "Chautauquas" — roadside lectures delivered to the reader — build a toolkit: the motorcycle as a system of concepts rather than metal, the knife of analysis that carves the world, and gumption, the psychic fuel that maintenance and life both run on, with a field guide to its traps.',
    },
    {
      stage: 'Complication',
      beat: 'The ghost gains a biography: Phaedrus is the narrator’s own former self, a precocious rhetoric teacher in Bozeman who asked his students what "Quality" in writing was, discovered no one could define it though everyone recognized it — and followed that crack in reason until it split his world.',
    },
    {
      stage: 'Turning point',
      beat: 'Phaedrus’s answer, reconstructed over mountain passes: Quality cannot be defined because it precedes definition — it is not a property of objects or a taste of subjects but the event at the knife-edge of the present from which subjects and objects are carved; the Tao, glimpsed from inside Western philosophy.',
    },
    {
      stage: 'Crisis',
      beat: 'The biography turns clinical: at the University of Chicago, dismantling Aristotle and his own committee chairman, Phaedrus drove the idea past the edge — days in a room, cigarette burns unnoticed, urine on the floor — until courts ordered electroconvulsive therapy that erased the personality, leaving the narrator: a conventional man built in the hospital’s aftermath, riding west through his predecessor’s old haunts.',
    },
    {
      stage: 'The dilemma',
      beat: 'The climbing stakes are in the sidecar of the argument: Chris — sleepwalking into his father’s tent, stomach aches with no organic cause, early signs of the same mental illness — keeps asking for the father he remembers, and the narrator must choose between the safe, flattened self that survived the hospital and the buried one his son is actually calling for.',
    },
    {
      stage: 'Rising action',
      beat: 'The Sutherlands turn back at Bozeman; father and son press on alone through Yellowstone, Oregon, and down the California coast, the Chautauquas darkening as Phaedrus surfaces in dreams — the figure behind the glass door, reaching for Chris.',
    },
    {
      stage: 'The climax',
      beat: 'On a fogged cliff above the Pacific, the narrator decides to send Chris home and commit himself — and Chris’s collapse at the news breaks the wall instead: the voice that answers the boy’s "Were you really insane?" with "No!" is Phaedrus, whole, and the father the son never stopped trusting is back.',
    },
    {
      stage: 'Resolution',
      beat: 'They ride the last miles helmetless, Chris standing on the pegs to see over his father’s shoulders, asking to have a motorcycle of his own someday and promising to take care of it; the narrator gives the book its quiet landing: "We’ve won it. It’s going to get better now. You can sort of tell these things."',
    },
  ],
  'the-tao-of-pooh': [
    {
      stage: 'The setting',
      beat: 'A writer’s study strewn with A. A. Milne and Lao-tse, sometime in the early 1980s: Benjamin Hoff proposes to an incredulous, interrupting Pooh that the Western world’s best explanation of Taoism has been sitting in a children’s book from the Hundred Acre Wood all along.',
    },
    {
      stage: 'Inciting event',
      beat: 'The thesis arrives via a Chinese scroll: in "The Vinegar Tasters," Confucius finds life sour and Buddha finds it bitter, but Lao-tse smiles — because vinegar tasted as vinegar, life met as it actually is, turns sweet; and nobody meets life more as-it-is than a bear of very little brain.',
    },
    {
      stage: 'Rising action',
      beat: 'Hoff builds his case character by contrast: Owl spells Tuesday with too many letters and misses the point of everything, Rabbit is all busyness and Captured Ideas, Eeyore frets — while Pooh, doing nothing in particular, is the one who actually finds Eeyore’s tail, gets Owl’s house moved, and rescues Piglet.',
    },
    {
      stage: 'Complication',
      beat: 'The central doctrine gets its bear: P’u, the Uncarved Block — things in their natural simplicity hold their own power, spoiled by cleverness — and Wu Wei, effortless action, the Pooh Way of working with the grain of things, demonstrated every time Pooh blunders pleasantly into the solution the thinkers engineered themselves away from.',
    },
    {
      stage: 'Turning point',
      beat: 'Hoff sharpens the polemic into the "Bisy Backson" chapter: the modern type always rushing somewhere else — exercise machines, saving time, success hunting — is diagnosed as the opposite of the woodland way, a creature who has confused motion with living and can never arrive.',
    },
    {
      stage: 'The dilemma',
      beat: 'The book’s standing problem is Piglet-shaped and reader-shaped: if you are small, timid, or limited — if you are not clever Owl or industrious Rabbit — is something wrong with you that must be fixed before life can start? Or is the flaw in the fixing itself?',
    },
    {
      stage: 'Rising action',
      beat: 'The answer assembles through Tiddely-Pom (the Snowball Principle of small persistent steps), Eeyore’s birthday — where a burst balloon and an empty honey jar turn out to be the perfect gift because one fits inside the other — and the inner-nature argument: limitations honored become strengths, as Piglet’s smallness once saved the day.',
    },
    {
      stage: 'The climax',
      beat: 'The hinge insight lands in the stillness chapters: an empty mind is not a deficient one — "while the Clear mind listens to a bird singing, the Stuffed-Full-of-Knowledge-and-Cleverness mind wonders what kind of bird is singing" — and wisdom, like Pooh’s hums, arrives only where there is room for it.',
    },
    {
      stage: 'Falling action',
      beat: 'Hoff closes the frame with Christopher Robin’s farewell question on the enchanted hilltop — what Pooh likes doing best — and Pooh’s answer, doing Nothing and then going home for something to eat, stands revealed as the practice the sages spent scrolls describing.',
    },
    {
      stage: 'Resolution',
      beat: 'The last pages hand the Way to the reader directly: the masters write it, the ordinary anxious mind resists it, and a bear demonstrates it — "within each of us there is an Owl, a Rabbit, an Eeyore, and a Pooh," and the one to follow home is the bear.',
    },
  ],
  'zen-mind-beginners-mind': [
    {
      stage: 'The setting',
      beat: 'A converted synagogue on Bush Street, San Francisco, in the 1960s: Shunryu Suzuki, a Soto Zen priest who came from Japan in 1959, gives informal talks to American students after zazen — talks his assistant Marian Derby tapes, and Trudy Dixon, dying of cancer, edits into this book.',
    },
    {
      stage: 'Inciting event',
      beat: 'The prologue plants the whole teaching in one sentence, setting the beginner’s many possibilities against the expert’s few — the point of Zen practice being not to accumulate attainments but to keep the mind that has not yet closed.',
    },
    {
      stage: 'Rising action',
      beat: 'Part One, "Right Practice," starts with the body: spine straight, hands in the cosmic mudra, breath swinging like a door between inner and outer worlds — posture not as a means to enlightenment but as its expression; "these forms are not a means of obtaining the right state of mind."',
    },
    {
      stage: 'Complication',
      beat: 'The instructions keep dissolving the student’s agenda: control people and mind alike by giving them a large pasture and watching; treat thoughts in zazen as waves that the mind itself raises and will itself settle; pull no weeds you can instead compost into spiritual nourishment.',
    },
    {
      stage: 'The dilemma',
      beat: 'Suzuki names the trap his American students bring to the cushion: they practice in order to get something — enlightenment, calm, self-improvement — and that gaining idea is precisely the dualism that practice exists to drop; how do you strive wholeheartedly for what striving spoils?',
    },
    {
      stage: 'Turning point',
      beat: 'The answer is practice without gaining mind: when you sit, just sit; when you bow, just bow — "to give your sheep or cow a large, spacious meadow is the way to control him" applies to the self too, and effort directed at no goal is the only effort that leaves nothing out.',
    },
    {
      stage: 'Rising action',
      beat: 'Part Two widens to "Right Attitude": no dualism between practice and daily life, mistakes included in the path ("a garden is never finished"), limitation accepted — "for Zen students a weed is a treasure" — and the famous frog on his rock, doing effortlessly what meditators strain at.',
    },
    {
      stage: 'The climax',
      beat: 'Part Three delivers the pivot the title promised: "strictly speaking, there are no enlightened people, there is only enlightened activity" — enlightenment is not an experience to collect but the quality of this breath, this bow; attainment finally means attaining nothing that was ever missing.',
    },
    {
      stage: 'Falling action',
      beat: 'The closing talks fold the cosmology into the ordinary: things-as-it-is, transiency as the self’s true nature, nothing special — Zen as "wherever you are, enlightenment is there," a religion before religion that asks only constant, sincere beginning.',
    },
    {
      stage: 'Resolution',
      beat: 'The book ends where it aims its reader: back at the cushion with beginner’s mind intact — and its afterlife proves the point, as the little green paperback becomes the most-read Zen book in America, pressed hand to hand by people who return to it precisely because it cannot be used up.',
    },
  ],
  'the-way-of-zen': [
    {
      stage: 'The setting',
      beat: 'The postwar West, 1957: interest in Zen is rising on both coasts, garbled between beat enthusiasm and academic caution, and Alan Watts — English ex-priest, lecturer, self-described "philosophical entertainer" — sets out to write the clear history-plus-explanation that neither camp has produced.',
    },
    {
      stage: 'Inciting event',
      beat: 'Watts opens with a warning about instruments: Western thought runs on linear alphabetic logic and either/or classification, and Zen can no more be caught in it than water in a net — so the reader must first learn what Chinese "background philosophy" assumes before Zen can make any sense at all.',
    },
    {
      stage: 'Rising action',
      beat: 'Part One builds the lineage: the Tao that cannot be spoken and wu-wei’s effortless action from Lao-tzu and Chuang-tzu; the Buddha’s diagnosis that suffering comes from grasping a self that was never a thing; and Mahayana’s radical step — nirvana and samsara are not two places, and no one is bound who could be freed.',
    },
    {
      stage: 'Complication',
      beat: 'The history turns on a migration: Bodhidharma’s "vast emptiness, nothing holy" arrives in China, Indian Buddhism marries Taoist directness, and at the famous poetry contest the illiterate kitchen-hand Hui-neng sees what the learned monk missed — there never was a mirror to polish — founding the Southern school of sudden awakening.',
    },
    {
      stage: 'Turning point',
      beat: 'The T’ang masters make the teaching behavioral: Ma-tsu shouts and strikes, Chao-chou answers "the cypress tree in the garden," Lin-chi tells students there is nothing to attain because "the true man of no rank" is already going in and out of their faces — awakening demonstrated rather than described.',
    },
    {
      stage: 'The dilemma',
      beat: 'Watts then states Zen’s built-in paradox as the book’s hinge: seeking awakening affirms the very illusion — a self apart from experience that could grab it — which awakening dissolves; yet not seeking is just as calculated. The koan and the shout exist to trap the student in this double bind until it breaks.',
    },
    {
      stage: 'The climax',
      beat: 'The resolution Watts draws from the record: satori is the moment the double bind exhausts itself and the seeker sees there was never a separate seeker — experience has no experiencer behind it, the knot unties because it was tied in imagination, and what remains is this ordinary present, complete.',
    },
    {
      stage: 'Falling action',
      beat: 'Part Two surveys practice with a critic’s eye: za-zen and the koan curriculum of Rinzai training, which Watts respects but needles — institutionalized sitting can become the very gaining-idea Zen explodes — always favoring the older, freer spirit over the monastery’s machinery.',
    },
    {
      stage: 'Resolution',
      beat: 'The book closes in the arts, where Zen shows rather than argues: the controlled accident of calligraphy and sumi-e painting, haiku’s seventeen syllables of pure attention, tea ceremony and garden design — the aimless, complete moment realized in form, which is Watts’s final definition of the Way itself.',
    },
  ],
  'peace-is-every-step': [
    {
      stage: 'The setting',
      beat: 'The early 1990s, but really anywhere a reader is sitting: Thich Nhat Hanh — Vietnamese Zen monk, exiled since the 1960s for refusing to take sides in his country’s war, nominated by Martin Luther King Jr. for the Nobel Peace Prize — offers a book assembled from his talks, to be read one short piece at a time.',
    },
    {
      stage: 'Inciting event',
      beat: 'The opening move reverses the reader’s assumptions about where peace lives: not after the to-do list, not in a retreat, but in this breath — "Breathing in, I calm my body; breathing out, I smile" — and in the dandelion-small practices the first section strings together like beads.',
    },
    {
      stage: 'Rising action',
      beat: 'Part One turns the ordinary day into a meditation hall: a ringing telephone becomes a bell of mindfulness (let it ring three times, breathing), dishes are washed to wash the dishes, red lights become friends, and walking meditation prints peace on the ground with each step.',
    },
    {
      stage: 'Complication',
      beat: 'Part Two descends from pleasant practice to hard material: feelings are a river and anger a crying baby to be held, not an enemy to be expelled; the chapter on anger teaches attending to it before acting on it — and the deeper surgery begins with "internal formations," the knots tied in us by early wounds.',
    },
    {
      stage: 'The dilemma',
      beat: 'The book’s central problem is the one its author lived: how do you oppose real harm — war, injustice, cruelty — without becoming another soldier in it? If you divide the world into perpetrators and victims and side with your anger, you feed the very division that produces the harm.',
    },
    {
      stage: 'Turning point',
      beat: 'The hinge is "interbeing," taught through a sheet of paper: look deeply and you see the cloud, the rain, the logger, and the logger’s breakfast in the page — nothing exists by itself alone; "to be" is to inter-be, and the border between self and world, friend and enemy, goes porous under attention.',
    },
    {
      stage: 'The climax',
      beat: 'Interbeing is then pressed to its hardest test, the poem "Please Call Me by My True Names": the author finds he is the twelve-year-old refugee girl raped by a sea pirate and the pirate, "my heart not yet capable of seeing and loving" — and compassion for both, without excusing the act, is the insight on which real peace work stands.',
    },
    {
      stage: 'Falling action',
      beat: 'Part Three carries the insight outward: telephone meditation becomes right speech, hugging meditation reconciles families, "suffering is not enough" licenses joy amid engagement, and the citizen’s work — ecology, peace activism, even eating mindfully — becomes practice rather than battle.',
    },
    {
      stage: 'Resolution',
      beat: 'The book ends on its title made literal: peace is every step because the future is made of this moment and nothing else; the closing image of walking meditation — each footstep kissing the earth — leaves the reader with a practice that requires no cushion, no robe, and no delay.',
    },
  ],
  'the-dharma-bums': [
    {
      stage: 'The setting',
      beat: 'California, 1955: Ray Smith — Jack Kerouac in a thin fictional coat — rides freights up the coast with a notebook of self-taught Buddhism, in a scene about to catch fire: the poets, bhikkhus, and backpack mystics of what his friend will christen the "rucksack revolution."',
    },
    {
      stage: 'Inciting event',
      beat: 'In Berkeley, Ray meets Japhy Ryder (the poet Gary Snyder): woodsman, Chinese-translating scholar of Han Shan, tea-brewer in a shack of orange crates — a new kind of American holy man, and the teacher Ray’s bookish Buddhism has been missing.',
    },
    {
      stage: 'Rising action',
      beat: 'The scene detonates at the Six Gallery reading — Alvah Goldbook (Ginsberg) wailing the poem that will become "Howl" while Ray passes the gallon jug — and the wine-dark parties, yabyum experiments, and all-night dharma debates of the San Francisco renaissance fill the foreground.',
    },
    {
      stage: 'Turning point',
      beat: 'Japhy takes Ray (with the earnest Henry Morley and his forgotten sleeping bag) up Matterhorn Peak in the Sierra: Ray learns trail-craft, haiku-walking, and boulder-hopping — and freezes short of the summit, clinging to the rock, while Japhy summits yelling; then, watching Japhy bound down, Ray gets the mountain lesson: "you can’t fall off a mountain."',
    },
    {
      stage: 'Complication',
      beat: 'The gospel has casualties the book refuses to hide: at one of the parties, Rosie, convinced the cops will destroy them all, cuts her wrists and later dies by suicide from a rooftop — and Ray’s all-is-empty consolations are shown failing someone in real danger, the movement’s shadow printed early.',
    },
    {
      stage: 'Rising action',
      beat: 'Ray winters as a bhikkhu on the road and at home: meditating nightly in the North Carolina woods behind his mother’s house ("Twin Tree Grove"), hitchhiking west with his pack, testing whether the freight-yard vision — all beings are empty and awake — survives family dinners and cheap wine.',
    },
    {
      stage: 'The dilemma',
      beat: 'Back in Marin, in the Corte Madera shack, the two paths face each other: Japhy’s disciplined way — work, study, Japan, the monastery — against Ray’s formless ecstasies and the drinking that fuels and undoes them; Japhy says it straight, that Ray’s trouble is the bottle, and the question is whether Ray’s freedom is practice or escape.',
    },
    {
      stage: 'Falling action',
      beat: 'The farewell party for Japhy sprawls for days — bonfires, Sierra singing, a naked conga line — and ends at the dock where Japhy sails for Japan; he leaves Ray a parting gift of a job arranged through the Forest Service, and a challenge to meet him someday on some mountain of the future.',
    },
    {
      stage: 'The climax',
      beat: 'Ray spends sixty-three days alone as fire lookout on Desolation Peak in the North Cascades — no wine, no parties, only fog, Hozomeen, and his own mind — and gets his vision at last: the mountains, the void, and little Ray all one thing, gratitude where the craving was; "God, I love you… I have fallen in love with you."',
    },
    {
      stage: 'Resolution',
      beat: 'Coming down off the mountain to head back to the world, Ray turns and kneels on the trail: "Blah," he says — and thanks the shack and the mountain, praying for Japhy across the Pacific; the book closes the circle of its dedication to Han Shan, the laughing hermit both bums were chasing all along.',
    },
  ],
};
