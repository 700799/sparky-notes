import type { TimelineBeat } from './types';

/** Story timelines, keyed by slug. Merged into each book's deepDive in books.ts. */
export const timelinesBySlug: Record<string, TimelineBeat[]> = {
  '1984': [
    {
      stage: 'Setup',
      beat: 'Winston Smith lives in Airstrip One under the Party’s total surveillance, rewriting history at the Ministry of Truth while privately despising Big Brother.',
    },
    {
      stage: 'Inciting event',
      beat: 'Winston buys a forbidden diary and writes "DOWN WITH BIG BROTHER", committing the thoughtcrime that makes his eventual arrest a matter of when, not if.',
    },
    {
      stage: 'Rising action',
      beat: 'He begins a secret love affair with Julia in the room above Mr. Charrington’s shop, and the two pledge themselves to O’Brien, who claims to serve the rebel Brotherhood.',
    },
    {
      stage: 'The dilemma',
      beat: 'Winston must choose between the safety of obedience and the human need for truth and love, knowing that rebellion in Oceania ends only one way. He chooses Julia and the Brotherhood anyway.',
    },
    {
      stage: 'The climax',
      beat: 'Arrested in a trap set by O’Brien and Charrington, Winston is broken in the Ministry of Love; faced with the rats of Room 101, he screams "Do it to Julia!" and his last loyalty collapses.',
    },
    {
      stage: 'Resolution',
      beat: 'Released and hollowed out, Winston sits in the Chestnut Tree Café, traces 2 + 2 = 5 in the dust, and realizes he loves Big Brother.',
    },
  ],
  'crime-and-punishment': [
    {
      stage: 'Setup',
      beat: 'Rodion Raskolnikov, a destitute ex-student in St. Petersburg, nurses a theory that extraordinary men may step over moral law for the greater good.',
    },
    {
      stage: 'Inciting event',
      beat: 'Testing his theory, Raskolnikov murders the pawnbroker Alyona Ivanovna with an axe — and is forced to kill her innocent sister Lizaveta when she walks in on the crime.',
    },
    {
      stage: 'Rising action',
      beat: 'Guilt ravages him with fever and near-confessions while the detective Porfiry Petrovich plays a patient psychological cat-and-mouse game, certain of his guilt but lacking proof.',
    },
    {
      stage: 'The dilemma',
      beat: 'Raskolnikov must decide whether to keep living behind the lie of his "great man" theory or confess and accept suffering, a choice crystallized by the devout, self-sacrificing Sonya.',
    },
    {
      stage: 'The climax',
      beat: 'After Sonya reads him the raising of Lazarus and urges him to bow to the earth he has wronged, Raskolnikov kisses the crossroads and confesses the murders at the police station.',
    },
    {
      stage: 'Resolution',
      beat: 'Sentenced to Siberia with Sonya following, Raskolnikov finally drops his pride in the epilogue, and love opens the door to his slow regeneration.',
    },
  ],
  'the-great-gatsby': [
    {
      stage: 'Setup',
      beat: 'Nick Carraway rents a cottage in West Egg next to the mysterious millionaire Jay Gatsby, whose lavish parties mask an unknown purpose.',
    },
    {
      stage: 'Inciting event',
      beat: 'Nick learns that Gatsby built his entire fortune to win back Daisy Buchanan, Nick’s cousin, and arranges the reunion over tea that Gatsby has dreamed of for five years.',
    },
    {
      stage: 'Rising action',
      beat: 'Gatsby and Daisy rekindle their affair while her husband Tom grows suspicious, digging into the bootlegging behind Gatsby’s money.',
    },
    {
      stage: 'The dilemma',
      beat: 'In the sweltering Plaza Hotel suite, Gatsby demands that Daisy say she never loved Tom; Daisy must choose between her dream-self with Gatsby and the careless security of her old world, and she cannot.',
    },
    {
      stage: 'The climax',
      beat: 'Driving Gatsby’s car home, Daisy strikes and kills Myrtle Wilson; Gatsby takes the blame, and Tom points the grieving George Wilson toward Gatsby, who shoots him in his pool.',
    },
    {
      stage: 'Resolution',
      beat: 'Almost no one attends Gatsby’s funeral; the Buchanans retreat into their money, and Nick leaves the East, reflecting that we beat on, boats against the current.',
    },
  ],
  'to-kill-a-mockingbird': [
    {
      stage: 'Setup',
      beat: 'Scout and Jem Finch grow up in Depression-era Maycomb, Alabama, fascinated by their reclusive neighbor Boo Radley and guided by their lawyer father, Atticus.',
    },
    {
      stage: 'Inciting event',
      beat: 'Atticus agrees to defend Tom Robinson, a Black man falsely accused of raping Mayella Ewell, and the children begin to feel the town’s hostility.',
    },
    {
      stage: 'Rising action',
      beat: 'Atticus faces down a lynch mob at the jail, and at trial he proves Tom physically could not have caused Mayella’s injuries, exposing Bob Ewell’s lies.',
    },
    {
      stage: 'The dilemma',
      beat: 'The jury must choose between plain evidence and racial caste — and Maycomb’s children must decide what to believe about their town when it convicts an innocent man anyway.',
    },
    {
      stage: 'The climax',
      beat: 'Seeking revenge on Atticus, Bob Ewell attacks Scout and Jem on Halloween night, and the unseen Boo Radley kills him to save the children.',
    },
    {
      stage: 'Resolution',
      beat: 'Sheriff Tate insists Ewell fell on his own knife to shield Boo, Scout agrees that exposing him would be like killing a mockingbird, and she walks Boo home, finally seeing from his porch.',
    },
  ],
  hamlet: [
    {
      stage: 'Setup',
      beat: 'Prince Hamlet returns to Elsinore to find his father dead, his uncle Claudius crowned, and his mother Gertrude remarried within a month.',
    },
    {
      stage: 'Inciting event',
      beat: 'His father’s ghost appears on the battlements and charges Hamlet to avenge his "most foul and unnatural murder" by Claudius.',
    },
    {
      stage: 'Rising action',
      beat: 'Feigning madness, Hamlet stages "The Mousetrap" to catch the king’s conscience; Claudius’s guilty reaction confirms the ghost’s story.',
    },
    {
      stage: 'The dilemma',
      beat: 'Hamlet agonizes over whether to act — he spares the praying Claudius, questions whether "to be or not to be", and then rashly kills Polonius through the arras, setting revenge against his own damnation and doubt.',
    },
    {
      stage: 'The climax',
      beat: 'In the rigged fencing match, Laertes wounds Hamlet with the poisoned blade, Gertrude drinks the poisoned cup, and the dying Hamlet finally kills Claudius with both sword and wine.',
    },
    {
      stage: 'Resolution',
      beat: 'Hamlet dies in Horatio’s arms — "the rest is silence" — charging his friend to tell his story as Fortinbras arrives to claim the emptied Danish throne.',
    },
  ],
  macbeth: [
    {
      stage: 'Setup',
      beat: 'Macbeth, Scotland’s most honored general, returns victorious from battle alongside Banquo, loyal servant to King Duncan.',
    },
    {
      stage: 'Inciting event',
      beat: 'Three witches hail Macbeth as future king, and when Duncan names him Thane of Cawdor moments later, the prophecy takes root in his ambition — and in Lady Macbeth’s.',
    },
    {
      stage: 'The dilemma',
      beat: 'With Duncan sleeping under his own roof, Macbeth must choose between loyalty to the king who has just honored him and the crown the witches promised; goaded by Lady Macbeth, he follows the hallucinated dagger to murder.',
    },
    {
      stage: 'Rising action',
      beat: 'Crowned but sleepless, Macbeth kills Banquo, is haunted by his ghost at the banquet, slaughters Macduff’s family, and clings to new prophecies that no man born of woman can harm him.',
    },
    {
      stage: 'The climax',
      beat: 'As Birnam Wood marches on Dunsinane, Macduff confronts Macbeth and reveals he was "from his mother’s womb untimely ripped", voiding the prophecy and beheading the tyrant.',
    },
    {
      stage: 'Resolution',
      beat: 'Lady Macbeth, undone by sleepwalking guilt, dies offstage; Malcolm is proclaimed king, and order returns over the wreck of "a tale told by an idiot".',
    },
  ],
  'romeo-and-juliet': [
    {
      stage: 'Setup',
      beat: 'In Verona, the ancient feud between the Montagues and Capulets keeps erupting into street brawls that the Prince threatens to punish with death.',
    },
    {
      stage: 'Inciting event',
      beat: 'Romeo crashes the Capulet ball, falls instantly in love with Juliet, and the two exchange vows at her balcony despite learning they are born enemies.',
    },
    {
      stage: 'Rising action',
      beat: 'Friar Laurence secretly marries them, but Tybalt kills Mercutio, Romeo kills Tybalt in rage, and the Prince banishes Romeo from Verona.',
    },
    {
      stage: 'The dilemma',
      beat: 'With her parents forcing a marriage to Paris, Juliet must choose between betraying her secret husband and a desperate gamble: drinking the Friar’s potion that counterfeits death.',
    },
    {
      stage: 'The climax',
      beat: 'The Friar’s letter never reaches Romeo, who finds Juliet "dead" in the tomb, drinks poison beside her, and wakes her only to watch her stab herself with his dagger.',
    },
    {
      stage: 'Resolution',
      beat: 'Over the lovers’ bodies, Montague and Capulet end the feud, and the Prince closes on the woe of Juliet and her Romeo.',
    },
  ],
  'pride-and-prejudice': [
    {
      stage: 'Setup',
      beat: 'The Bennet family of Longbourn, with five daughters and an entailed estate, is electrified when wealthy Mr. Bingley — and his prouder friend Mr. Darcy — arrive in the neighborhood.',
    },
    {
      stage: 'Inciting event',
      beat: 'At the Meryton assembly Darcy slights Elizabeth as "tolerable, but not handsome enough to tempt me", fixing her prejudice just as her wit begins to fix his interest.',
    },
    {
      stage: 'Rising action',
      beat: 'Wickham’s lies blacken Darcy’s name, Darcy separates Bingley from Jane, and at Hunsford Darcy proposes in terms so insulting that Elizabeth refuses him with relish.',
    },
    {
      stage: 'The dilemma',
      beat: 'Darcy’s letter forces Elizabeth to weigh her cherished first impressions against the truth about Wickham and her own family’s conduct — "Till this moment I never knew myself."',
    },
    {
      stage: 'The climax',
      beat: 'When Lydia elopes with Wickham and ruin looms, Darcy secretly buys the marriage that saves the Bennets, proving his transformation where words could not.',
    },
    {
      stage: 'Resolution',
      beat: 'Bingley returns to Jane, Elizabeth refuses Lady Catherine’s demand to renounce Darcy, and the second proposal at Longbourn unites two people who have earned each other.',
    },
  ],
  'the-catcher-in-the-rye': [
    {
      stage: 'Setup',
      beat: 'Sixteen-year-old Holden Caulfield, flunking out of Pencey Prep and still grieving his brother Allie, narrates from a rest home in California.',
    },
    {
      stage: 'Inciting event',
      beat: 'After a fistfight with his roommate Stradlater over Jane Gallagher, Holden leaves school days early and slips into New York City alone.',
    },
    {
      stage: 'Rising action',
      beat: 'Three days of drifting — nightclubs, a humiliating encounter with the prostitute Sunny and her pimp Maurice, failed connections with Sally Hayes and old teachers — deepen his loneliness and disgust with "phonies".',
    },
    {
      stage: 'The dilemma',
      beat: 'Holden wants to flee west and live as a deaf-mute hermit, but his sister Phoebe demands to come with him, forcing him to choose between escaping the corrupt adult world and protecting the child he loves.',
    },
    {
      stage: 'The climax',
      beat: 'Watching Phoebe ride the Central Park carousel in the rain, reaching for the gold ring, Holden accepts that children must be allowed to fall — and feels so happy he could cry.',
    },
    {
      stage: 'Resolution',
      beat: 'Holden breaks off the story in the rest home, missing everyone he told about, even Maurice, and unsure what comes next.',
    },
  ],
  'lord-of-the-flies': [
    {
      stage: 'Setup',
      beat: 'A planeload of British schoolboys crashes on an uninhabited tropical island during wartime, with no adults surviving.',
    },
    {
      stage: 'Inciting event',
      beat: 'Ralph blows the conch to assemble the boys and is elected chief over Jack, who takes the choir as hunters — planting the rivalry that will split the island.',
    },
    {
      stage: 'Rising action',
      beat: 'Fear of a "beast" spreads, Jack’s hunters let the signal fire die for a pig hunt, and Simon confronts the sow’s head — the Lord of the Flies — which tells him the beast is inside the boys themselves.',
    },
    {
      stage: 'The dilemma',
      beat: 'The boys must choose between Ralph’s discipline of shelters and rescue fire and Jack’s feast of meat, paint, and fearless savagery; one by one, nearly all of them choose the tribe.',
    },
    {
      stage: 'The climax',
      beat: 'In the frenzy of the dance, the boys beat Simon to death as he crawls from the forest with the truth; soon after, Roger levers the boulder that kills Piggy and shatters the conch.',
    },
    {
      stage: 'Resolution',
      beat: 'Hunted across the burning island, Ralph collapses at the feet of a naval officer and weeps for the end of innocence and the darkness of man’s heart.',
    },
  ],
  'of-mice-and-men': [
    {
      stage: 'Setup',
      beat: 'Migrant workers George Milton and Lennie Small head to a Salinas Valley ranch, sharing a dream of a little farm where Lennie will tend the rabbits.',
    },
    {
      stage: 'Inciting event',
      beat: 'At the new ranch they meet the boss’s combative son Curley and his lonely wife — exactly the kind of trouble George fears for the immensely strong, childlike Lennie.',
    },
    {
      stage: 'Rising action',
      beat: 'The dream grows real when old Candy offers his savings, but warning signs mount: Lennie crushes Curley’s hand, and his puppy dies under his petting.',
    },
    {
      stage: 'The climax',
      beat: 'Alone in the barn, Curley’s wife lets Lennie stroke her hair; panicking when she screams, he breaks her neck and flees to the riverside hiding place George chose in the opening scene.',
    },
    {
      stage: 'The dilemma',
      beat: 'With Curley’s lynch mob closing in, George must choose between letting Lennie face a brutal death at strangers’ hands and ending his friend’s life himself, mercifully.',
    },
    {
      stage: 'Resolution',
      beat: 'Retelling the farm dream one last time, George shoots Lennie as he gazes across the river; only Slim understands what the act cost him.',
    },
  ],
  'the-grapes-of-wrath': [
    {
      stage: 'Setup',
      beat: 'Released from prison, Tom Joad finds his family’s Oklahoma farm abandoned, tractored out by the banks amid the Dust Bowl.',
    },
    {
      stage: 'Inciting event',
      beat: 'Lured by handbills promising work, the Joads load everything onto a truck and join the great migration down Route 66 toward California, with the ex-preacher Jim Casy along.',
    },
    {
      stage: 'Rising action',
      beat: 'Grampa and Granma die on the road, and California greets the "Okies" with hostile deputies, starvation wages, and burned camps instead of the promised plenty.',
    },
    {
      stage: 'The dilemma',
      beat: 'The family must keep choosing between survival and solidarity — taking scab wages at the Hooper ranch while strikers starve outside the gate, the very strike Casy now leads.',
    },
    {
      stage: 'The climax',
      beat: 'When a vigilante crushes Casy’s skull, Tom kills the man in fury and must hide; he leaves the family with his vow to be there "wherever there’s a fight so hungry people can eat".',
    },
    {
      stage: 'Resolution',
      beat: 'Flood drives the family to a dry barn where Rose of Sharon, having delivered a stillborn child, breastfeeds a starving stranger — the novel’s final gesture of humanity outlasting ruin.',
    },
  ],
  'brave-new-world': [
    {
      stage: 'Setup',
      beat: 'In the World State of 632 A.F., humans are hatched and conditioned into castes, pacified by soma, promiscuity, and engineered happiness.',
    },
    {
      stage: 'Inciting event',
      beat: 'Bernard Marx takes Lenina to a New Mexico Savage Reservation, where they discover John — the Shakespeare-quoting natural son of the Director and the castaway Linda — and bring him back to London.',
    },
    {
      stage: 'Rising action',
      beat: 'John becomes a sensation and a mirror for the World State’s emptiness, recoiling from Lenina’s advances and erupting when his mother dies in a soma haze.',
    },
    {
      stage: 'The dilemma',
      beat: 'Summoned before World Controller Mustapha Mond, John must choose between comfort without meaning and meaning with suffering; he claims "the right to be unhappy" — to God, poetry, danger, and pain.',
    },
    {
      stage: 'The climax',
      beat: 'John’s attempt to free the Deltas by hurling away their soma sparks a riot, and his exile to a lighthouse becomes a spectacle, ending in an orgiastic crowd that drags him into the very degradation he fled.',
    },
    {
      stage: 'Resolution',
      beat: 'Waking to what he has done, John hangs himself — his slowly turning feet the book’s final image of a world with no place for a whole human being.',
    },
  ],
  'fahrenheit-451': [
    {
      stage: 'Setup',
      beat: 'Fireman Guy Montag burns books for a living in a society sedated by wall-sized screens and Seashell radios, and "it was a pleasure to burn".',
    },
    {
      stage: 'Inciting event',
      beat: 'His young neighbor Clarisse McClellan asks whether he is happy, and an old woman chooses to burn alive with her books — two shocks that crack Montag’s certainty open.',
    },
    {
      stage: 'Rising action',
      beat: 'Montag reveals his hidden stash of stolen books to his numbed wife Mildred, seeks out the old professor Faber, and reads "Dover Beach" aloud to her horrified friends.',
    },
    {
      stage: 'The dilemma',
      beat: 'Betrayed by Mildred’s alarm, Montag is brought by Captain Beatty to burn his own house; he must choose between surrendering to the system he served and destroying it.',
    },
    {
      stage: 'The climax',
      beat: 'Montag turns the flamethrower on Beatty, disables the Mechanical Hound, and flees the televised manhunt into the river while the city watches an innocent scapegoat die in his place.',
    },
    {
      stage: 'Resolution',
      beat: 'Downriver, Montag joins Granger’s book people, each a living text; as jets annihilate the city behind them, they walk back toward it carrying the phoenix’s lesson and the memory of books.',
    },
  ],
  'the-scarlet-letter': [
    {
      stage: 'Setup',
      beat: 'In Puritan Boston, Hester Prynne stands on the scaffold with her infant Pearl, condemned to wear a scarlet "A" for adultery while refusing to name the father.',
    },
    {
      stage: 'Inciting event',
      beat: 'Her long-lost husband appears in the crowd, takes the name Roger Chillingworth, and swears Hester to secrecy while he hunts her unnamed partner.',
    },
    {
      stage: 'Rising action',
      beat: 'Chillingworth fastens on the saintly minister Arthur Dimmesdale, whose hidden guilt eats him alive as Hester’s quiet charity slowly turns her "A" from "Adultery" toward "Able".',
    },
    {
      stage: 'The dilemma',
      beat: 'Meeting in the forest, Hester and Dimmesdale must choose between fleeing to Europe for a new life together and the confession Dimmesdale believes his soul requires.',
    },
    {
      stage: 'The climax',
      beat: 'After his triumphant Election Day sermon, Dimmesdale mounts the scaffold in daylight, confesses with Hester and Pearl beside him, bares his breast, and dies — robbing Chillingworth of his revenge.',
    },
    {
      stage: 'Resolution',
      beat: 'Chillingworth withers and leaves Pearl a fortune; Hester eventually returns to her cottage wearing the letter by choice, and she and Dimmesdale share one tombstone and one "A".',
    },
  ],
  'the-adventures-of-huckleberry-finn': [
    {
      stage: 'Setup',
      beat: 'Huck Finn, half-civilized by the Widow Douglas after Tom Sawyer’s adventure made him rich, is kidnapped by his violent drunkard father, Pap.',
    },
    {
      stage: 'Inciting event',
      beat: 'Huck fakes his own murder to escape Pap’s cabin and, on Jackson’s Island, joins Jim, Miss Watson’s enslaved man, who has run rather than be sold down the river.',
    },
    {
      stage: 'Rising action',
      beat: 'Rafting the Mississippi, Huck and Jim survive feuds, a wrecked steamboat, and the con-artist "King" and "Duke", while Huck’s conscience — trained by a slaveholding society — keeps telling him helping Jim is sin.',
    },
    {
      stage: 'The dilemma',
      beat: 'When the King sells Jim, Huck writes the letter that would return Jim to Miss Watson and weighs his society’s heaven against his friend; he tears it up, saying "All right, then, I’ll go to hell."',
    },
    {
      stage: 'The climax',
      beat: 'At the Phelps farm Tom Sawyer turns Jim’s rescue into a romantic game that nearly kills them all; Tom is shot in the escape, and Jim sacrifices his freedom to help the doctor save him.',
    },
    {
      stage: 'Resolution',
      beat: 'Tom reveals Jim was freed in Miss Watson’s will all along, Pap is dead, and Huck resolves to "light out for the Territory" before anyone can civilize him again.',
    },
  ],
  frankenstein: [
    {
      stage: 'Setup',
      beat: 'Arctic explorer Robert Walton rescues a dying Victor Frankenstein from the ice, who tells how his obsession with the spark of life began in Geneva and Ingolstadt.',
    },
    {
      stage: 'Inciting event',
      beat: 'Victor assembles and animates a creature from dead matter, then flees in horror from the yellow-eyed being he has made, abandoning it on its first night of life.',
    },
    {
      stage: 'Rising action',
      beat: 'Rejected by everyone — including the De Lacey family he secretly loved and learned language from — the creature murders Victor’s little brother William and frames Justine, who hangs for it.',
    },
    {
      stage: 'The dilemma',
      beat: 'On the glacier, the eloquent creature demands a female companion as the price of peace; Victor must weigh one being’s claim to love against his terror of a "race of devils", and he destroys the half-finished bride.',
    },
    {
      stage: 'The climax',
      beat: 'The creature keeps his promise to be with Victor on his wedding night — strangling Elizabeth — after killing Clerval, and Victor vows to pursue him to the ends of the earth.',
    },
    {
      stage: 'Resolution',
      beat: 'Victor dies on Walton’s ship still urging both ambition and caution; the creature weeps over his maker’s body and vanishes onto the ice to build his own funeral pyre.',
    },
  ],
  'jane-eyre': [
    {
      stage: 'Setup',
      beat: 'Orphaned Jane Eyre endures cruelty at Gateshead and the deadly Lowood charity school, where her friend Helen Burns dies, before advertising as a governess.',
    },
    {
      stage: 'Inciting event',
      beat: 'At Thornfield Hall, Jane meets her sardonic employer Edward Rochester, and an unlikely intimacy grows between master and plain governess amid strange laughter and a mysterious fire in the night.',
    },
    {
      stage: 'Rising action',
      beat: 'Rochester proposes under the chestnut tree and Jane accepts — but at the altar a stranger declares the marriage impossible: Rochester’s living wife, the mad Bertha Mason, is locked in the attic.',
    },
    {
      stage: 'The dilemma',
      beat: 'Rochester begs Jane to live with him as his mistress in the south of France; torn between passion and self-respect, she answers that she must care for herself, and flees Thornfield with nothing.',
    },
    {
      stage: 'The climax',
      beat: 'Rescued by the Rivers family and offered a loveless missionary marriage by St. John, Jane hears Rochester’s voice call across the moors and returns — to find Thornfield burned, Bertha dead, and Rochester blinded and maimed.',
    },
    {
      stage: 'Resolution',
      beat: '"Reader, I married him": now an heiress and his equal, Jane weds Rochester at Ferndean, and he recovers sight enough to see their firstborn.',
    },
  ],
  'animal-farm': [
    {
      stage: 'Setup',
      beat: 'Old Major, the prize boar of Manor Farm, gives the animals a vision of rebellion against Man before he dies, and the pigs shape it into Animalism.',
    },
    {
      stage: 'Inciting event',
      beat: 'The starving animals drive out the drunken farmer Jones, rename the farm Animal Farm, and paint Seven Commandments on the barn — above all, "All animals are equal."',
    },
    {
      stage: 'Rising action',
      beat: 'The pigs Napoleon and Snowball vie for leadership until Napoleon’s dogs chase Snowball off; the windmill rises and falls, rations shrink for everyone but pigs, and every failure is blamed on the exiled "traitor".',
    },
    {
      stage: 'The dilemma',
      beat: 'The animals sense each betrayal — the altered commandments, the show-trial slaughters, the deal-making with humans — but must choose between trusting their own memories and the official story that things were always worse under Jones; terrified and trusting, they submit.',
    },
    {
      stage: 'The climax',
      beat: 'When the faithful horse Boxer collapses, Napoleon sells him to the knacker for whisky money, and Squealer spins the glue-truck into a hospital van — loyalty’s reward laid bare.',
    },
    {
      stage: 'Resolution',
      beat: 'Years later one commandment remains — "All animals are equal, but some animals are more equal than others" — and the creatures outside look from pig to man and cannot tell which is which.',
    },
  ],
  'the-odyssey': [
    {
      stage: 'Setup',
      beat: 'Ten years after Troy’s fall, Odysseus languishes on Calypso’s island while suitors devour his household in Ithaca and pressure his wife Penelope to remarry.',
    },
    {
      stage: 'Inciting event',
      beat: 'Athena wins Zeus’s leave to free Odysseus, and sends Telemachus abroad for news of his father while Calypso is ordered to release her captive.',
    },
    {
      stage: 'Rising action',
      beat: 'Shipwrecked among the Phaeacians, Odysseus recounts his wanderings — the Cyclops blinded under the name "Nobody", Circe, the Sirens, Scylla and Charybdis, and the crew’s fatal feast on the Sun God’s cattle.',
    },
    {
      stage: 'The dilemma',
      beat: 'Home at last but alone against a hundred suitors, Odysseus must choose patience over pride, entering his own hall disguised as a beggar and enduring its abuse until the moment is right.',
    },
    {
      stage: 'The climax',
      beat: 'Only Odysseus can string the great bow in Penelope’s contest; he sends an arrow through the twelve axes, then turns the bow on Antinous and, with Telemachus, slaughters the suitors.',
    },
    {
      stage: 'Resolution',
      beat: 'Penelope tests him with the secret of their immovable olive-tree bed, the reunion is sealed, and Athena halts the blood feud to restore peace to Ithaca.',
    },
  ],
  'things-fall-apart': [
    {
      stage: 'Setup',
      beat: 'Okonkwo, a self-made wrestling champion and warrior of Umuofia, builds his life as a repudiation of his gentle, indebted father Unoka.',
    },
    {
      stage: 'Inciting event',
      beat: 'The boy-hostage Ikemefuna comes to live in Okonkwo’s household and grows beloved as a son — until the Oracle decrees his death, and Okonkwo, fearing to seem weak, strikes the killing blow himself.',
    },
    {
      stage: 'Rising action',
      beat: 'Okonkwo’s gun bursts at a funeral and kills a clansman, exiling him to his motherland for seven years — the very years in which white missionaries and their government take root, winning converts like his own son Nwoye.',
    },
    {
      stage: 'The dilemma',
      beat: 'Returning to a changed Umuofia, Okonkwo must choose between war against the colonizers and his clan’s drift toward accommodation; after the church is burned and the leaders are humiliated in jail, he chooses war even if he wars alone.',
    },
    {
      stage: 'The climax',
      beat: 'At the great meeting, Okonkwo beheads the court messenger sent to stop it — and knows Umuofia will not fight when the crowd lets the other messengers escape.',
    },
    {
      stage: 'Resolution',
      beat: 'Okonkwo hangs himself, an abomination his clansmen cannot touch, and the District Commissioner muses that the man might merit a paragraph in his book, The Pacification of the Primitive Tribes of the Lower Niger.',
    },
  ],
  beloved: [
    {
      stage: 'Setup',
      beat: 'In 1873 Cincinnati, the formerly enslaved Sethe and her daughter Denver live at 124 Bluestone Road, a house haunted by the furious spirit of Sethe’s dead baby.',
    },
    {
      stage: 'Inciting event',
      beat: 'Paul D, a fellow survivor of the Sweet Home plantation, arrives, drives out the ghost, and begins to make a family — until a mysterious young woman who calls herself Beloved walks out of the water.',
    },
    {
      stage: 'Rising action',
      beat: 'Beloved attaches herself to Sethe with bottomless hunger, seduces and displaces Paul D, and the past surfaces: schoolteacher’s tortures, the stolen milk, and the escape that ended in the woodshed.',
    },
    {
      stage: 'The dilemma',
      beat: 'The book’s center is Sethe’s impossible choice, revealed in full: with the slave catchers at the gate, she tried to kill her children rather than let them be taken back — succeeding with the baby whose tombstone says only "Beloved".',
    },
    {
      stage: 'The climax',
      beat: 'As Beloved swells and Sethe wastes away in expiation, thirty neighborhood women gather to exorcise the house; seeing a white man ride up, Sethe relives the old moment but this time attacks him instead of her child, and Beloved vanishes.',
    },
    {
      stage: 'Resolution',
      beat: 'Denver steps into the world and work, Paul D returns to put his story next to Sethe’s — "You your best thing" — and the community agrees this is not a story to pass on, even as the novel passes it on.',
    },
  ],
  'their-eyes-were-watching-god': [
    {
      stage: 'Setup',
      beat: 'Janie Crawford returns to Eatonville in overalls, and the porch-sitters’ gossip frames the story she tells her friend Pheoby — a life measured against the blossoming pear tree of her girlhood.',
    },
    {
      stage: 'Inciting event',
      beat: 'Her grandmother Nanny, born in slavery, marries sixteen-year-old Janie off to the safe, loveless landowner Logan Killicks, and Janie learns that marriage does not make love.',
    },
    {
      stage: 'Rising action',
      beat: 'Janie runs off with ambitious Joe Starks, who makes her the muzzled trophy of his Eatonville mayorship for twenty years; freed by his death, she scandalizes the town by taking up with the young drifter Tea Cake.',
    },
    {
      stage: 'The dilemma',
      beat: 'In the Everglades hurricane, Tea Cake is bitten saving Janie from a rabid dog; weeks later, mad with rabies, he aims a pistol at her, and Janie must choose between her life and the man who gave her love.',
    },
    {
      stage: 'The climax',
      beat: 'Janie shoots Tea Cake dead in self-defense and is tried for murder the same day, acquitted by a white jury while her Black community turns against her.',
    },
    {
      stage: 'Resolution',
      beat: 'Janie buries Tea Cake like a king, comes home with her story told, and pulls in her horizon "like a great fish-net" — at peace with a life fully lived.',
    },
  ],
  'the-crucible': [
    {
      stage: 'Setup',
      beat: 'In Salem, 1692, Reverend Parris finds his daughter Betty and niece Abigail dancing in the woods, and whispers of witchcraft spread through a village already split by grudges.',
    },
    {
      stage: 'Inciting event',
      beat: 'Cornered, Abigail Williams and the girls begin naming witches, and Tituba’s coerced confession turns accusation into a machine that feeds on itself.',
    },
    {
      stage: 'Rising action',
      beat: 'Abigail, dropped by her former lover John Proctor, accuses his wife Elizabeth; Proctor brings Mary Warren to court to expose the fraud, but the girls’ screaming performance breaks her.',
    },
    {
      stage: 'The dilemma',
      beat: 'Proctor must destroy his own name to stop Abigail, confessing his adultery in open court — and the court tests it on Elizabeth, who tells her first lie to save him, damning them both.',
    },
    {
      stage: 'The climax',
      beat: 'Offered his life for a signed confession, Proctor recants at the sight of his name on the paper — "Because it is my name!" — tears it, and goes to the gallows with Rebecca Nurse.',
    },
    {
      stage: 'Resolution',
      beat: 'Elizabeth refuses to beg him back from the rope — "He have his goodness now" — while Hale weeps, Abigail has fled, and Salem’s court collapses under the weight of what it hanged.',
    },
  ],
  'wuthering-heights': [
    {
      stage: 'Setup',
      beat: 'The tenant Lockwood meets the snarling household of Wuthering Heights and a ghost at the window crying "Let me in", and the housekeeper Nelly Dean unwinds the story behind it.',
    },
    {
      stage: 'Inciting event',
      beat: 'Old Mr. Earnshaw brings home the foundling Heathcliff, whom his daughter Catherine comes to love as her own soul while her brother Hindley degrades him to a servant.',
    },
    {
      stage: 'The dilemma',
      beat: 'Catherine must choose between Heathcliff — "I am Heathcliff" — and the gentility of Edgar Linton; declaring it would degrade her to marry Heathcliff, she chooses Linton, and Heathcliff vanishes into the night.',
    },
    {
      stage: 'Rising action',
      beat: 'Heathcliff returns rich and bent on ruin: he beggars Hindley, elopes with Isabella Linton to torment Edgar, and his last wild reunion with the dying Catherine ends with her death bearing Cathy.',
    },
    {
      stage: 'The climax',
      beat: 'His revenge complete — both houses in his grip, young Cathy forced to marry his dying son Linton — Heathcliff finds he can no longer raise his hand against the second generation, in whose faces he sees only Catherine.',
    },
    {
      stage: 'Resolution',
      beat: 'Starving toward his ghost with strange joy, Heathcliff dies and is buried beside Catherine; Hareton and Cathy, teaching and taming one another, prepare to marry and leave the Heights to its sleepers.',
    },
  ],
  'the-handmaids-tale': [
    {
      stage: 'Setup',
      beat: 'In the Republic of Gilead, the theocracy that replaced the United States, Offred serves as a Handmaid — a fertile woman assigned to bear children for the Commander and his wife Serena Joy.',
    },
    {
      stage: 'Inciting event',
      beat: 'The Commander begins summoning Offred for forbidden private evenings of Scrabble and magazines, small transgressions that crack the household’s official order.',
    },
    {
      stage: 'Rising action',
      beat: 'Serena Joy, desperate for a child, arranges secret nights with the chauffeur Nick, and Offred’s friend Ofglen reveals the Mayday resistance — while flashbacks reconstruct the coup, the frozen bank accounts, and the daughter torn from her arms.',
    },
    {
      stage: 'The dilemma',
      beat: 'Offred must weigh survival through invisibility against the risks of resistance and of her affair with Nick, which has become something dangerously like love; when Serena discovers the Commander’s betrayal, every path narrows at once.',
    },
    {
      stage: 'The climax',
      beat: 'A black van comes for Offred, and Nick tells her it is Mayday in disguise; unable to know whether she faces rescue or the end, she steps up into the darkness — "and so I step up, into the darkness within; or else the light."',
    },
    {
      stage: 'Resolution',
      beat: 'The Historical Notes leap centuries ahead to scholars analyzing her recovered tapes, proving Gilead fell — and that Offred’s voice, at least, escaped.',
    },
  ],
  'the-kite-runner': [
    {
      stage: 'Setup',
      beat: 'In 1970s Kabul, wealthy Amir and his servant’s son Hassan — a Hazara boy of fierce loyalty — grow up as inseparable kite-fighting partners under the eye of Amir’s formidable Baba.',
    },
    {
      stage: 'Inciting event',
      beat: 'After winning the kite tournament, Hassan runs the last kite for Amir — "For you, a thousand times over" — and Amir hides in an alley and watches Assef rape Hassan without intervening.',
    },
    {
      stage: 'Rising action',
      beat: 'Drowning in guilt, Amir frames Hassan for theft to drive him away; the Soviet invasion sends Amir and Baba to America, where Amir marries Soraya and becomes a novelist while the past stays buried.',
    },
    {
      stage: 'The dilemma',
      beat: 'Rahim Khan calls from Pakistan with "a way to be good again": Hassan — revealed as Baba’s secret son and Amir’s brother — is dead, and his boy Sohrab is in Taliban Kabul; Amir must choose his safe life or his chance at atonement.',
    },
    {
      stage: 'The climax',
      beat: 'Amir finds Sohrab enslaved by Assef, now a Taliban official, and takes the beating of his life until Sohrab’s slingshot — his father’s weapon — takes Assef’s eye and frees them.',
    },
    {
      stage: 'Resolution',
      beat: 'After adoption battles and Sohrab’s despairing silence, a kite catches the boy’s eye in a California park, and Amir runs it for him — "For you, a thousand times over."',
    },
  ],
  night: [
    {
      stage: 'Setup',
      beat: 'In 1941 Sighet, the devout teenager Eliezer studies Kabbalah and dismisses — like everyone — the warnings of Moishe the Beadle, who escaped a massacre no one believes.',
    },
    {
      stage: 'Inciting event',
      beat: 'In spring 1944 the Jews of Sighet are ghettoized and deported; at Birkenau, in one night of fire and selection, Eliezer is separated forever from his mother and little sister Tzipora.',
    },
    {
      stage: 'Rising action',
      beat: 'Through Auschwitz and Buna, Eliezer survives selections, beatings, and hangings — including a child’s slow death that a voice says is God on the gallows — while his faith turns to rebellion against a silent heaven.',
    },
    {
      stage: 'The dilemma',
      beat: 'As the camps are death-marched through snow to Gleiwitz and Buchenwald, Eliezer must fight the survivor’s temptation the book keeps witnessing in others — sons abandoning fathers — and chooses again and again to hold on to his failing father.',
    },
    {
      stage: 'The climax',
      beat: 'Beaten and sick with dysentery, his father calls Eliezer’s name through the night; an officer silences the old man with a truncheon, and by morning he is gone — and Eliezer, to his lasting shame, feels something like release.',
    },
    {
      stage: 'Resolution',
      beat: 'Liberated at Buchenwald in April 1945, Eliezer looks into a mirror for the first time since the ghetto, and a corpse gazes back — the image that closes the memoir and never leaves him.',
    },
  ],
  'a-raisin-in-the-sun': [
    {
      stage: 'Setup',
      beat: 'Three generations of the Younger family share a cramped, roach-worn apartment on Chicago’s South Side, waiting on a $10,000 life-insurance check from Big Walter’s death.',
    },
    {
      stage: 'Inciting event',
      beat: 'The check arrives, and the family’s deferred dreams collide: Walter Lee wants a liquor store, Beneatha needs medical school, and Mama wants a house with a garden.',
    },
    {
      stage: 'Rising action',
      beat: 'Mama puts a down payment on a house in all-white Clybourne Park and entrusts the rest to Walter, while Mr. Lindner of the "welcoming committee" politely offers to buy the family out of the neighborhood.',
    },
    {
      stage: 'The climax',
      beat: 'Walter learns his partner Willy Harris has run off with all the money — including Beneatha’s school fund — and, broken, plans to grovel before Lindner and take the buyout.',
    },
    {
      stage: 'The dilemma',
      beat: 'With Lindner in the room and his son Travis watching, Walter must choose between cash offered for his family’s dignity and a pride that now costs everything they have lost; Mama insists Travis witness whatever his father decides.',
    },
    {
      stage: 'Resolution',
      beat: 'Walter rises into his manhood, telling Lindner the family will move into their house because his father earned it brick by brick; the Youngers carry Mama’s plant out of the apartment toward an uncertain, chosen future.',
    },
  ],
  'the-house-on-mango-street': [
    {
      stage: 'Setup',
      beat: 'Esperanza Cordero moves with her family to a small red house on Mango Street in a Latino neighborhood of Chicago — a house that is theirs, but not the house she dreamed of.',
    },
    {
      stage: 'Inciting event',
      beat: 'Ashamed when a nun points at her house — "You live there?" — Esperanza resolves to have a real house one day, and begins observing her street in the vignettes that become the book.',
    },
    {
      stage: 'Rising action',
      beat: 'Through neighbors like Marin, Alicia, and Sally, Esperanza studies the women trapped at their windows by fathers and husbands, while her own womanhood arrives with hips, a first job, and her Papa weeping for his dead father.',
    },
    {
      stage: 'The dilemma',
      beat: 'Esperanza must reconcile her hunger to escape Mango Street with what she owes it; after she is assaulted at the carnival while waiting for Sally, leaving feels less like a dream than a necessity — yet the street is still hers.',
    },
    {
      stage: 'The climax',
      beat: 'The three aged sisters at the baby’s wake read Esperanza’s palm and name her truth: she will go far, but she must come back for the ones who cannot leave — "You will always be Mango Street."',
    },
    {
      stage: 'Resolution',
      beat: 'Esperanza claims writing as her way out and her way back, promising to return for the women left behind; she has gone away to come back, "for the ones I left behind".',
    },
  ],
  persepolis: [
    {
      stage: 'Setup',
      beat: 'Ten-year-old Marjane Satrapi, child of leftist intellectuals in Tehran and great-granddaughter of an emperor, talks with God at night and dreams of being a prophet.',
    },
    {
      stage: 'Inciting event',
      beat: 'The 1979 Revolution topples the Shah, and the Islamic Republic that follows veils the girls, purges the schools, and fills the prisons its supporters had just emptied.',
    },
    {
      stage: 'Rising action',
      beat: 'Marji’s beloved uncle Anoosh is executed as a Russian spy, the Iran–Iraq war brings bombing raids to Tehran, and a neighbor’s house is hit — with her friend Neda inside.',
    },
    {
      stage: 'The dilemma',
      beat: 'Marji’s defiance — punk jackets, black-market tapes, talking back to teachers — grows lethal in a state that executes girls; her parents must choose between keeping their daughter and keeping her safe, and they put her alone on a plane to Vienna.',
    },
    {
      stage: 'The climax',
      beat: 'After exile’s humiliations in Vienna and a homecoming depression, Marji claims her own life in Tehran — art school, a marriage entered and honestly ended — but the regime’s grip makes a whole life impossible.',
    },
    {
      stage: 'Resolution',
      beat: 'In 1994 Marjane leaves Iran for good; at the airport her grandmother — jasmine in her bra, integrity intact — turns away in the final panels, and this goodbye proves to be their last.',
    },
  ],
  'the-joy-luck-club': [
    {
      stage: 'Setup',
      beat: 'After Suyuan Woo’s death, her daughter Jing-mei takes her mother’s seat at the Joy Luck Club mahjong table, among three "aunties" whose own American daughters barely know their Chinese lives.',
    },
    {
      stage: 'Inciting event',
      beat: 'The aunties reveal that Suyuan’s twin daughters — the babies she was forced to abandon on the road from wartime Kweilin — have been found alive in China, and Jing-mei must go to them.',
    },
    {
      stage: 'Rising action',
      beat: 'In interlocking stories, the mothers’ pasts (An-mei’s disgraced mother, Lindo’s escaped child-marriage, Ying-ying’s drowned spirit) mirror the daughters’ American struggles with marriages, chess, pianos, and self-worth.',
    },
    {
      stage: 'The dilemma',
      beat: 'Each daughter must choose between dismissing her mother’s "Chinese superstition" and accepting the hard-won knowledge it carries — Jing-mei above all, who fears she never knew her mother well enough to tell the twins who Suyuan was.',
    },
    {
      stage: 'The climax',
      beat: 'Jing-mei travels to Shanghai with her father and embraces her half-sisters; seeing their shared face develop in a Polaroid, she finally recognizes her mother — and the Chinese part of herself.',
    },
    {
      stage: 'Resolution',
      beat: 'The long-deferred wish of the Joy Luck Club is fulfilled: Suyuan’s story crosses the ocean, and the broken thread between mothers and daughters is knotted again.',
    },
  ],
  'fight-club': [
    {
      stage: 'Setup',
      beat: 'A nameless insomniac narrator numbs his IKEA-catalog life with support groups for diseases he does not have, until the tourist Marla Singer mirrors his fraud.',
    },
    {
      stage: 'Inciting event',
      beat: 'He meets the soap salesman Tyler Durden; after his condo explodes, they fight in a bar parking lot, and fight club is born in the basement of Lou’s Tavern.',
    },
    {
      stage: 'Rising action',
      beat: 'Fight club spreads city to city and hardens into Project Mayhem, an anonymous army of space monkeys committing escalating acts of anti-corporate sabotage while Tyler sleeps with Marla and slips beyond the narrator’s control.',
    },
    {
      stage: 'The climax',
      beat: 'Chasing Tyler across the country, the narrator discovers the truth: he is Tyler — the anarchist is his own dissociated self, acting while he "sleeps", and Project Mayhem answers to him.',
    },
    {
      stage: 'The dilemma',
      beat: 'Knowing Bob has died for the project and skyscrapers are wired to fall, the narrator must destroy Tyler without being him — an impossible fight against his own mind, with Marla the one tie to reality worth keeping.',
    },
    {
      stage: 'Resolution',
      beat: 'The narrator shoots himself through the cheek to kill Tyler and wakes in an institution he calls heaven, while devoted space monkeys whisper that everything is going according to plan.',
    },
  ],
  'the-alchemist': [
    {
      stage: 'Setup',
      beat: 'Santiago, an Andalusian shepherd boy who chose wandering over the seminary, sleeps in a ruined church under a sycamore and dreams twice of treasure at the Egyptian pyramids.',
    },
    {
      stage: 'Inciting event',
      beat: 'The old king Melchizedek names the dream Santiago’s Personal Legend and teaches him about omens, and the boy sells his flock to cross to Africa.',
    },
    {
      stage: 'Rising action',
      beat: 'Robbed in Tangier, Santiago rebuilds with a crystal merchant, joins a caravan across the Sahara, and at the Al-Fayoum oasis finds love with Fatima and a teacher in the two-hundred-year-old alchemist.',
    },
    {
      stage: 'The dilemma',
      beat: 'Santiago must choose between staying at the oasis with Fatima and the unfinished Legend the alchemist warns will poison his remaining years; he rides on, and desert chieftains make the price mortal — turn himself into the wind or die.',
    },
    {
      stage: 'The climax',
      beat: 'Speaking with the desert, the wind, the sun, and "the hand that wrote all", Santiago becomes the wind in the book’s mystical set piece — and at the pyramids, beaten by thieves, he hears the leader mock a dream of treasure buried under a sycamore in a ruined Spanish church.',
    },
    {
      stage: 'Resolution',
      beat: 'Santiago digs beneath the tree where he first dreamed, finds the chest of gold, and laughs at the long way the Legend required; he will return across the desert to Fatima.',
    },
  ],
  'the-book-thief': [
    {
      stage: 'Setup',
      beat: 'Death introduces himself as narrator and recalls the girl Liesel Meminger, who steals her first book — The Grave Digger’s Handbook — at her little brother’s burial in 1939.',
    },
    {
      stage: 'Inciting event',
      beat: 'Fostered by Hans and Rosa Hubermann on Himmel Street in Molching, Liesel learns to read in midnight basement lessons with her accordion-playing Papa.',
    },
    {
      stage: 'Rising action',
      beat: 'Liesel steals from Nazi book bonfires and the mayor’s library, befriends the lemon-haired Rudy Steiner, and the Hubermanns hide Max Vandenburg, a Jewish fist-fighter who writes her stories over painted-out pages of Mein Kampf.',
    },
    {
      stage: 'The dilemma',
      beat: 'The household must weigh Max’s life against its own each day of the hiding; when Hans publicly gives bread to a marched Jew, the family’s cover cracks, and Max must walk back into the dangerous world so they are not destroyed together.',
    },
    {
      stage: 'The climax',
      beat: 'While Liesel writes her life story in the basement, bombs fall without warning on Himmel Street, killing Hans, Rosa, Rudy, and the neighbors as they sleep; she survives only because of the book.',
    },
    {
      stage: 'Resolution',
      beat: 'Liesel kisses the dead Rudy, is taken in by the mayor’s wife, and lives long enough to see Max return; when Death finally collects her, he carries her book and confesses he is "haunted by humans".',
    },
  ],
  'the-hate-u-give': [
    {
      stage: 'Setup',
      beat: 'Sixteen-year-old Starr Carter moves daily between Garden Heights, her poor Black neighborhood, and Williamson, her mostly white prep school, keeping two versions of herself.',
    },
    {
      stage: 'Inciting event',
      beat: 'Driving home from a party, Starr watches Officer One-Fifteen shoot her unarmed childhood friend Khalil dead over a hairbrush mistaken for a gun.',
    },
    {
      stage: 'Rising action',
      beat: 'As the only witness, Starr testifies to police and a grand jury while media smear Khalil as a drug dealer, the gang leader King pressures her to stay silent, and her Williamson friendships crack along racial lines.',
    },
    {
      stage: 'The dilemma',
      beat: 'Starr must choose between the protective silence that keeps her safe at school and in Garden Heights, and using her voice for Khalil when speaking puts her family in King’s crosshairs.',
    },
    {
      stage: 'The climax',
      beat: 'When the grand jury declines to indict, Garden Heights erupts; Starr climbs onto a car with a bullhorn, claims her witness publicly, and throws back a tear-gas canister as the neighborhood burns.',
    },
    {
      stage: 'Resolution',
      beat: 'The community turns King in after he torches the family store; Starr stops splitting herself in two and promises Khalil she will never be quiet — "I’ll never forget. I’ll never give up."',
    },
  ],
  'where-the-crawdads-sing': [
    {
      stage: 'Setup',
      beat: 'Abandoned piece by piece by her family in the 1950s North Carolina marsh, young Kya Clark raises herself among the gulls, shunned by Barkley Cove as "the Marsh Girl".',
    },
    {
      stage: 'Inciting event',
      beat: 'In 1969, the town golden boy Chase Andrews is found dead below the fire tower with no footprints around him, and suspicion turns at once to Kya.',
    },
    {
      stage: 'Rising action',
      beat: 'In the braided past, Tate Walker teaches Kya to read and leaves her for college; Chase courts her with a secret and a shell necklace, then assaults her when she ends it after learning of his engagement.',
    },
    {
      stage: 'The dilemma',
      beat: 'Arrested and on trial for her life, Kya must decide whether to trust the town that cast her out — accepting counsel, enduring the courtroom’s gaze — or retreat into the wildness that has always been her only safety.',
    },
    {
      stage: 'The climax',
      beat: 'Tom Milton’s defense dismantles the circumstantial case — the alibi in Greenville, the missing necklace, the impossible timing — and the jury returns not guilty.',
    },
    {
      stage: 'Resolution',
      beat: 'Kya lives out a full life with Tate as a celebrated naturalist; after her death he finds the firefly poems and Chase’s shell necklace hidden beneath the floor, and drops the shell on the sand.',
    },
  ],
  pachinko: [
    {
      stage: 'Setup',
      beat: '"History has failed us, but no matter": in Japanese-occupied Korea, the boardinghouse daughter Sunja grows up cherished by her cleft-lipped father Hoonie in Yeongdo.',
    },
    {
      stage: 'Inciting event',
      beat: 'Teenage Sunja becomes pregnant by the wealthy fish broker Koh Hansu, then learns he has a wife and children in Japan and refuses to be his kept woman.',
    },
    {
      stage: 'The dilemma',
      beat: 'Sunja must choose shame at home or a stranger’s rescue: the tubercular young minister Baek Isak offers marriage and a name for her son, and she follows him to Osaka, trading her homeland for survival among hostile strangers.',
    },
    {
      stage: 'Rising action',
      beat: 'In the Ikaino ghetto Sunja sells kimchi to keep her sons Noa and Mozasu alive after Isak dies from imperial imprisonment, while the unseen Hansu — a yakuza power — guards the family through war and famine.',
    },
    {
      stage: 'The climax',
      beat: 'Noa, the scholar who built his identity on Isak’s goodness, discovers Hansu is his real father; he erases himself into a pachinko manager’s life under a Japanese name, and when Sunja finds him years later, he kills himself.',
    },
    {
      stage: 'Resolution',
      beat: 'Mozasu prospers in pachinko and his son Solomon, fired from Western banking, chooses the family business with open eyes; at Isak’s grave, Sunja learns Noa had visited it all along, and buries her keepsakes of both fathers.',
    },
  ],
  homegoing: [
    {
      stage: 'Setup',
      beat: 'In eighteenth-century Gold Coast, two half-sisters who never meet are divided by fire and water: Effia is married to the British governor of Cape Coast Castle, while Esi is imprisoned in its dungeons below.',
    },
    {
      stage: 'Inciting event',
      beat: 'Esi is shipped through the castle’s Door of No Return into American slavery, and the novel splits into two bloodlines — one chapter per generation, alternating Ghana and America.',
    },
    {
      stage: 'Rising action',
      beat: 'Effia’s line reckons with complicity in the slave trade through Quey and James and the Asante wars, while Esi’s line endures plantations, Ness’s scars, convict leasing that swallows H, Harlem’s color lines, and Sonny’s heroin years.',
    },
    {
      stage: 'The dilemma',
      beat: 'Each generation faces the same choice in new clothes — flee, pass, fight, or remember — as when Akua, haunted by the firewoman, must live with having burned her children, or when Willie must choose Harlem’s truth over passing with her husband.',
    },
    {
      stage: 'The climax',
      beat: 'In the present, the two lines finally touch: Marjorie, Effia’s descendant, gives her black stone pendant to Marcus, Esi’s descendant, at Cape Coast Castle — the first homegoing across the door their ancestors were split by.',
    },
    {
      stage: 'Resolution',
      beat: 'Marcus swims past his fear in the Ghanaian surf wearing the stone, and the inheritance of fire and water closes its circle in the country where it began.',
    },
  ],
  'the-outsiders': [
    {
      stage: 'Setup',
      beat: 'Fourteen-year-old greaser Ponyboy Curtis lives with his brothers Darry and Sodapop on the poor side of Tulsa, where Socs in Mustangs jump greasers for sport.',
    },
    {
      stage: 'Inciting event',
      beat: 'After Ponyboy and Johnny befriend the Soc girls Cherry and Marcia at the drive-in, a carload of drunk Socs corners them in the park and holds Ponyboy under the fountain.',
    },
    {
      stage: 'Rising action',
      beat: 'Johnny kills Bob Sheldon to save Ponyboy, and the two flee with Dally’s help to an abandoned church in Windrixville, reading Gone with the Wind and watching sunrises — "Nothing gold can stay."',
    },
    {
      stage: 'The dilemma',
      beat: 'Resolved to turn themselves in, the boys find the church burning with children inside; they choose to run into the fire, and Johnny’s back is broken by a falling beam.',
    },
    {
      stage: 'The climax',
      beat: 'The greasers win the rumble against the Socs, but Johnny dies telling Ponyboy to "stay gold", and a shattered Dally robs a store and raises an unloaded gun so the police will shoot him down.',
    },
    {
      stage: 'Resolution',
      beat: 'Cleared at the hearing but failing English, Ponyboy finds Johnny’s letter in the book and begins his theme for class — the novel itself, starting "When I stepped out into the bright sunlight…".',
    },
  ],
  'the-giver': [
    {
      stage: 'Setup',
      beat: 'Eleven-year-old Jonas lives in a community that has traded color, weather, memory, and pain for Sameness, where every family, job, and feeling is assigned.',
    },
    {
      stage: 'Inciting event',
      beat: 'At the Ceremony of Twelve, Jonas is singled out as the new Receiver of Memory, trained by the old Giver who carries all the world’s remembered joy and suffering alone.',
    },
    {
      stage: 'Rising action',
      beat: 'Through transmitted memories Jonas discovers snow, sunshine, color, love — and warfare and grief — and begins to see his tidy community as a life without depth, asking why everyone else must live without it.',
    },
    {
      stage: 'The climax',
      beat: 'Jonas watches a recording of his own father calmly "releasing" the smaller of newborn twins — lethal injection and a waste chute — and understands what his world does to the inconvenient.',
    },
    {
      stage: 'The dilemma',
      beat: 'When the toddler Gabriel is scheduled for release, Jonas must choose between the escape plan that would free the memories gradually and safely, and fleeing that night with the child — sacrificing the Giver’s guidance and possibly both their lives.',
    },
    {
      stage: 'Resolution',
      beat: 'Jonas rides through snow to Elsewhere with Gabriel, and on a sled from his first memory he hears music and sees lights below — an ending left open between arrival and dying dream.',
    },
  ],
  'the-perks-of-being-a-wallflower': [
    {
      stage: 'Setup',
      beat: 'Charlie, a freshman reeling from his friend Michael’s suicide and his beloved Aunt Helen’s long-ago death, writes anonymous letters to a stranger about starting high school alone.',
    },
    {
      stage: 'Inciting event',
      beat: 'At a football game Charlie befriends the seniors Patrick and Sam, who fold him into a found family of misfits, mixtapes, and Rocky Horror nights — where he first feels infinite in the tunnel.',
    },
    {
      stage: 'Rising action',
      beat: 'Charlie "participates" through a first relationship with Mary Elizabeth that implodes, protects Patrick after Brad’s father discovers their relationship, and loves Sam from the wallflower’s distance while his blackouts and dissociation quietly worsen.',
    },
    {
      stage: 'The dilemma',
      beat: 'Charlie must choose between staying the passive observer whose calm hides something broken and actually living — telling Sam the truth of what he wants — knowing that feeling everything means facing whatever his mind has buried.',
    },
    {
      stage: 'The climax',
      beat: 'Sam’s touch on the night before she leaves for college unlocks the buried memory: Aunt Helen sexually abused him as a child, and Charlie collapses into a breakdown that lands him in the hospital.',
    },
    {
      stage: 'Resolution',
      beat: 'With treatment, family, and friends who visit, Charlie stops blaming himself, decides "we can’t choose where we come from but we can choose where we go", and writes his last letter — done watching, ready to participate.',
    },
  ],
  'the-color-purple': [
    {
      stage: 'Setup',
      beat: 'In rural Georgia, fourteen-year-old Celie writes letters to God about the abuse she suffers from the man she calls Pa, who takes away the two babies she bears.',
    },
    {
      stage: 'Inciting event',
      beat: 'Celie is married off to the widower Mister, who wanted her pretty sister Nettie; when Nettie flees his advances, he separates the sisters and hides every letter Nettie sends for decades.',
    },
    {
      stage: 'Rising action',
      beat: 'The blues singer Shug Avery — Mister’s great love — comes to recuperate, and against all expectation she and Celie fall into a tenderness that teaches Celie her body and worth; meanwhile Sofia’s refusal to "sass" a white mayor’s wife costs her years of prison and servitude.',
    },
    {
      stage: 'The dilemma',
      beat: 'Discovering Nettie’s hidden letters — alive, a missionary in Africa, raising Celie’s lost children — Celie must choose between the murderous rage she aims at Mister’s razor and Shug’s harder path: claiming her own life and leaving him standing.',
    },
    {
      stage: 'The climax',
      beat: 'At the family dinner Celie finds her voice and curses Mister — "until you do right by me, everything you touch will crumble" — and leaves for Memphis, where her folkspants business makes her independent.',
    },
    {
      stage: 'Resolution',
      beat: 'Celie inherits her real father’s house, a humbled Albert earns ordinary friendship, and Nettie returns with Adam and Olivia; Celie’s last letter opens "Dear God" to the stars, trees, and everything, and she has never felt so young.',
    },
  ],
  'the-underground-railroad': [
    {
      stage: 'Setup',
      beat: 'On the Randall plantation in Georgia, Cora is an outcast among the enslaved — her mother Mabel ran and was never caught — tending the garden plot that is her only inheritance.',
    },
    {
      stage: 'Inciting event',
      beat: 'After she shields a boy from a beating and takes the whip herself, Cora accepts Caesar’s invitation to flee, and they descend to a literal underground railroad — engines and boxcars beneath the Southern earth.',
    },
    {
      stage: 'Rising action',
      beat: 'Each state is its own dark experiment: South Carolina’s benevolence hides sterilization and syphilis studies, North Carolina has outlawed Black life entirely and hangs its "Freedom Trail" with bodies while Cora watches from an attic crawl space.',
    },
    {
      stage: 'The dilemma',
      beat: 'Hunted by the slave catcher Ridgeway — still shamed by Mabel, his one escaped quarry — Cora must decide, at the Valentine farm in Indiana, whether a Black community can afford to stand still and visible, or must keep running forever.',
    },
    {
      stage: 'The climax',
      beat: 'White neighbors massacre the Valentine farm, and Ridgeway takes Cora to a ghost station; on the stairs she embraces him and drags him down into the dark, leaving him broken, and pumps a handcar alone into the tunnel.',
    },
    {
      stage: 'Resolution',
      beat: 'Cora emerges to daylight and joins a wagon train west; only the reader learns Mabel never abandoned her — she turned back for her daughter and died of a snakebite in the swamp, unfound.',
    },
  ],
  'the-road': [
    {
      stage: 'Setup',
      beat: 'Years after an unnamed cataclysm burned the world gray, a father and his young son push a shopping cart south through ash, cold, and starvation.',
    },
    {
      stage: 'Inciting event',
      beat: 'Winter forces them onto the road with a pistol holding two bullets — kept not for enemies but for themselves — following the map toward a coast that may hold nothing.',
    },
    {
      stage: 'Rising action',
      beat: 'They dodge road agents and a cellar of captives kept as food, find brief grace in an underground bunker of canned plenty, and the boy keeps asking whether they are still the good guys who "carry the fire".',
    },
    {
      stage: 'The dilemma',
      beat: 'The father’s love keeps narrowing to survival — refusing the starving old man, stripping the thief naked on the road — while the boy insists on mercy; the man must choose what to keep alive in his son: the fire, or merely the body.',
    },
    {
      stage: 'The climax',
      beat: 'Wounded by an arrow and coughing blood, the father reaches the gray sea and can go no farther; refusing to take his son with him, he dies telling the boy to keep the fire and talk to him in his mind.',
    },
    {
      stage: 'Resolution',
      beat: 'A shotgun-carrying stranger — a father with children of his own — takes the boy in, and the novel closes on the memory of brook trout in mountain streams, maps of a world that cannot be put back.',
    },
  ],
  'life-of-pi': [
    {
      stage: 'Setup',
      beat: 'In Pondicherry, young Piscine "Pi" Patel — son of a zookeeper, practicing Hindu, Christian, and Muslim at once — grows up among animals and arguments about God.',
    },
    {
      stage: 'Inciting event',
      beat: 'Emigrating to Canada with the zoo’s animals, the family’s cargo ship Tsimtsum sinks in the Pacific, leaving sixteen-year-old Pi on a lifeboat with a zebra, a hyena, an orangutan — and Richard Parker, a 450-pound Bengal tiger.',
    },
    {
      stage: 'Rising action',
      beat: 'The hyena kills the zebra and Orange Juice before the tiger kills the hyena; alone with Richard Parker, Pi builds a raft, fishes, marks territory, and tames the tiger with whistle and sea turtle, enduring 227 days of storm, blindness, and a carnivorous algae island.',
    },
    {
      stage: 'The dilemma',
      beat: 'To survive, the gentle vegetarian must become a killer and keeper of the very beast that could end him — sustaining Richard Parker because the fear and the caring are what keep Pi himself alive.',
    },
    {
      stage: 'The climax',
      beat: 'The lifeboat reaches Mexico and Richard Parker walks into the jungle without a backward glance — the unceremonious goodbye that breaks Pi’s heart more than the ocean did.',
    },
    {
      stage: 'Resolution',
      beat: 'To the disbelieving Japanese investigators Pi offers a second, animal-less story of murder and cannibalism, then asks which is the better story; they choose the one with the tiger — "and so it goes with God."',
    },
  ],
  'never-let-me-go': [
    {
      stage: 'Setup',
      beat: 'Kathy H., a thirty-one-year-old "carer", remembers Hailsham, the idyllic English boarding school where she grew up with Ruth and Tommy under the guardians’ strange emphasis on art and health.',
    },
    {
      stage: 'Inciting event',
      beat: 'Miss Lucy breaks the school’s veil of euphemism: the students are clones, created to donate their vital organs as young adults, and none of them will have the futures they imagine.',
    },
    {
      stage: 'Rising action',
      beat: 'At the Cottages, Ruth claims Tommy while knowing he and Kathy belong together, rumors spread of "deferrals" for couples truly in love, and Kathy leaves to begin her years as a carer.',
    },
    {
      stage: 'The dilemma',
      beat: 'Reunited when Ruth is a failing donor, the three face the only choice their world leaves them: whether to spend what time remains pursuing the deferral rumor — hope — or accept completion quietly; dying Ruth confesses her betrayal and begs Kathy and Tommy to try.',
    },
    {
      stage: 'The climax',
      beat: 'Kathy and Tommy find Madame and Miss Emily, who reveal there are no deferrals and never were — the Gallery existed only to prove clones had souls, and even that cause has failed; Tommy screams his child’s rage into the dark field.',
    },
    {
      stage: 'Resolution',
      beat: 'Tommy completes after his fourth donation; Kathy, soon to begin her own, stands at a Norfolk fence where the rubbish catches and lets herself imagine Tommy waving — then drives off to wherever she is supposed to be.',
    },
  ],
  'all-the-light-we-cannot-see': [
    {
      stage: 'Setup',
      beat: 'Blind Marie-Laure LeBlanc navigates Paris by her father’s wooden model of the neighborhood, while in a German mining town the orphan Werner Pfennig teaches himself radio from a crystal set.',
    },
    {
      stage: 'Inciting event',
      beat: 'War scatters them: Marie-Laure and her father flee to great-uncle Etienne’s house in Saint-Malo carrying what may be the cursed Sea of Flames diamond, and Werner’s gift wins him a place at a brutal Nazi academy.',
    },
    {
      stage: 'Rising action',
      beat: 'Marie-Laure and Etienne broadcast resistance codes from the attic transmitter; Werner, triangulating illegal radios across Russia, hears the same science broadcasts that lit his childhood — while the dying jeweler Sergeant Major von Rumpel hunts the diamond to Saint-Malo.',
    },
    {
      stage: 'The dilemma',
      beat: 'Werner must choose between duty and conscience: having watched his silence help kill innocents — including a child in Vienna — he conceals Marie-Laure’s transmissions from his unit, deciding at last whom his gift will serve.',
    },
    {
      stage: 'The climax',
      beat: 'During the August 1944 bombardment, von Rumpel corners Marie-Laure in the house; guided by her broadcast, Werner kills him and frees her, and they share one morning of peaches and Clair de Lune before parting.',
    },
    {
      stage: 'Resolution',
      beat: 'Werner, a prisoner, walks onto a German mine and dies; decades later his sister Jutta brings Marie-Laure the little model house, inside which the Sea of Flames’ story closes, and light goes on traveling invisibly between the living and the dead.',
    },
  ],
  'the-brief-wondrous-life-of-oscar-wao': [
    {
      stage: 'Setup',
      beat: 'Narrated mostly by Yunior, the novel introduces Oscar de León, an overweight Dominican-American "ghetto nerd" in Paterson, New Jersey, who dreams of being the Dominican Tolkien and of being loved.',
    },
    {
      stage: 'Inciting event',
      beat: 'The story frames Oscar’s troubles as fukú — the curse loosed on the family when Trujillo’s regime destroyed his grandfather Abelard for hiding a daughter from the dictator’s appetite.',
    },
    {
      stage: 'Rising action',
      beat: 'Across generations and footnotes, the curse repeats: his mother Beli, in love with the Gangster — a man married to Trujillo’s sister — is nearly beaten to death in a cane field and saved by the mongoose with golden eyes; Oscar’s own loves end in humiliation and a suicide leap he survives.',
    },
    {
      stage: 'The dilemma',
      beat: 'In Santo Domingo, Oscar falls for Ybón, girlfriend of a brutal police captain; warned, beaten in the cane field like his mother, and sent home alive, he must choose between the safe half-life he has always lived and returning for love that will probably kill him.',
    },
    {
      stage: 'The climax',
      beat: 'Oscar goes back, spends his brief wondrous days with Ybón, and faces the captain’s gunmen in the canefields, telling them what he has learned about love before they shoot him.',
    },
    {
      stage: 'Resolution',
      beat: 'His last letter arrives after his death describing "the little intimacies" at last — "The beauty! The beauty!" — while Yunior keeps the archive against the fukú, waiting for Oscar’s niece Isis to come asking.',
    },
  ],
  'station-eleven': [
    {
      stage: 'Setup',
      beat: 'On a Toronto stage, the famous actor Arthur Leander dies mid-performance of King Lear the same night the Georgia Flu lands — a pandemic that collapses civilization within weeks.',
    },
    {
      stage: 'Inciting event',
      beat: 'Twenty years later, Kirsten Raymonde — the child actress from that night, now carrying two Station Eleven comics — tours the Great Lakes with the Traveling Symphony under the motto "Survival is insufficient".',
    },
    {
      stage: 'Rising action',
      beat: 'In the town of St. Deborah by the Water the Symphony crosses the Prophet, a cult leader who claims the pandemic was judgment; members vanish, a child stowaway marked as his "bride" hides in their wagons, and the troupe flees toward the rumored Museum of Civilization.',
    },
    {
      stage: 'The dilemma',
      beat: 'Interwoven pasts pose the book’s question — Arthur’s squandered life, Miranda’s comics, Jeevan’s choice to act — while Kirsten must decide whether art and memory are worth dying for when the Prophet’s men take her friends and hold her at gunpoint in the woods.',
    },
    {
      stage: 'The climax',
      beat: 'The Prophet — revealed as Tyler, Arthur’s son, raised on the same Station Eleven comics Kirsten carries — is shot by his own disillusioned boy-sentry a breath before executing her, their shared scripture quoted between them.',
    },
    {
      stage: 'Resolution',
      beat: 'At the Severn City Airport, Kirsten meets Clark’s Museum of Civilization and sees, through a telescope, an impossible grid of electric light on the horizon — a town with power, and the world beginning again.',
    },
  ],
  'aesops-fables': [
    {
      stage: 'Setup',
      beat: 'The collection assembles the short animal tales attributed to Aesop, a Greek slave of the sixth century BCE, each staging a single human folly in the bodies of foxes, lions, mice, and crows.',
    },
    {
      stage: 'Inciting event',
      beat: 'A representative thread opens with appetite and boasting: the hare mocks the tortoise’s crawl, and the race is set that will define both forever.',
    },
    {
      stage: 'Rising action',
      beat: 'Tale by tale the patterns accumulate — the fox declares the unreachable grapes sour, the boy cries wolf once too often, the ant works while the grasshopper sings — each ending compressed into a moral.',
    },
    {
      stage: 'The dilemma',
      beat: 'The collection’s recurring dilemma is the choice between the easy immediate gain and the slower good — flattery or truth, shortcut or steady work, freedom with hunger (the wolf) or comfort with a collar (the dog).',
    },
    {
      stage: 'The climax',
      beat: 'The turning insight lands with the tortoise crossing the line while the hare sleeps: character outruns talent, and "slow and steady wins the race" becomes the collection’s most famous verdict.',
    },
    {
      stage: 'Resolution',
      beat: 'Read together, the fables resolve into a practical ethics older than philosophy — brief, sharp mirrors in which every generation of readers, beginning with children, recognizes its neighbors and finally itself.',
    },
  ],
  siddhartha: [
    {
      stage: 'Setup',
      beat: 'Siddhartha, a gifted Brahmin’s son in ancient India, masters every ritual and pleases everyone but himself, sensing that doctrine alone will never reach the Self.',
    },
    {
      stage: 'Inciting event',
      beat: 'He leaves home with his friend Govinda to join the ascetic Samanas, and later meets Gotama the Buddha — whose perfection he reveres but whose teaching he declines, insisting wisdom cannot be taught.',
    },
    {
      stage: 'Rising action',
      beat: 'Crossing the river into the city, Siddhartha learns love from the courtesan Kamala and riches from the merchant Kamaswami, until decades of pleasure rot into disgust and he flees to the river to drown himself.',
    },
    {
      stage: 'The dilemma',
      beat: 'Saved by the holy syllable Om rising in him, he faces his hardest test when Kamala dies and leaves him their spoiled son, who hates him; Siddhartha must choose between clutching the boy and letting him go to live his own errors — the same freedom Siddhartha once demanded.',
    },
    {
      stage: 'The climax',
      beat: 'Beside the ferryman Vasudeva, Siddhartha finally hears the river whole — every voice, joy, and grief at once, flowing into the single word Om — and his wound closes as his self dissolves into the unity of all things.',
    },
    {
      stage: 'Resolution',
      beat: 'The aged Govinda visits the ferryman and asks for his doctrine; Siddhartha offers a kiss on the forehead instead, and Govinda sees all forms and faces streaming in his friend’s smile.',
    },
  ],
  'zen-and-the-art-of-motorcycle-maintenance': [
    {
      stage: 'Setup',
      beat: 'A father and his eleven-year-old son Chris ride a motorcycle from Minnesota toward California with friends John and Sylvia Sutherland, whose romantic distaste for technology opens the narrator’s roadside lectures — his "Chautauquas".',
    },
    {
      stage: 'Inciting event',
      beat: 'The narrator begins disclosing Phaedrus, the brilliant teacher he used to be — a self annihilated by electroshock therapy after a philosophical obsession drove him into madness — whose ghost the journey keeps approaching.',
    },
    {
      stage: 'Rising action',
      beat: 'Between valve adjustments and mountain camps, the Chautauquas reconstruct Phaedrus’s hunt for Quality — the undefinable source prior to subject and object — through his classrooms in Bozeman and his war with the University of Chicago’s dialecticians.',
    },
    {
      stage: 'The dilemma',
      beat: 'As Chris grows troubled and the ghost grows stronger, the narrator must choose between protecting the sane, diminished self the hospital left him and letting Phaedrus return — risking madness again to become whole for his son.',
    },
    {
      stage: 'The climax',
      beat: 'At the California cliffs, planning to send Chris home, the narrator breaks: Chris sobs that his father is not really here, and Phaedrus surfaces to answer him — the voice Chris has missed all along — reuniting the split selves.',
    },
    {
      stage: 'Resolution',
      beat: 'Helmets off, Chris standing on the footpegs to see over the windshield, father and son ride on with the book’s last words: "We’ve won it. It’s going to get better now. You can sort of tell these things."',
    },
  ],
  'the-tao-of-pooh': [
    {
      stage: 'Setup',
      beat: 'Benjamin Hoff proposes an unlikely thesis over tea: Winnie-the-Pooh, the bear of very little brain, is a master of Taoism, the Chinese way of effortless harmony.',
    },
    {
      stage: 'Inciting event',
      beat: 'The book opens with the painting of the Vinegar Tasters — Confucius sour, Buddha bitter, Lao-tse smiling — and asks why the Taoist alone finds the vinegar of life sweet.',
    },
    {
      stage: 'Rising action',
      beat: 'Chapter by chapter, Pooh embodies the principles — P’u the Uncarved Block, wu wei’s effortless action — while Owl’s cleverness, Rabbit’s busyness, and Eeyore’s gloom show how knowledge, hustle, and worry miss the point.',
    },
    {
      stage: 'The dilemma',
      beat: 'The book’s central confrontation is with the "Bisy Backson", the modern person who mistakes constant striving for living; the reader must choose between saving time and inhabiting it.',
    },
    {
      stage: 'The climax',
      beat: 'The turning insight arrives with Pooh’s simplest habits: the things that matter — finding Eeyore’s tail, being rescued with an umbrella — are done not by the cleverest but by the one calm enough to notice, because an empty mind is the one that sees.',
    },
    {
      stage: 'Resolution',
      beat: 'Hoff closes on Pooh as the model sage — nothing special, doing nothing much, missing nothing — and invites the reader to stop, like the bear, and just be.',
    },
  ],
  'zen-mind-beginners-mind': [
    {
      stage: 'Setup',
      beat: 'Shunryu Suzuki’s talks to his San Francisco students open with the book’s thesis: "In the beginner’s mind there are many possibilities, but in the expert’s mind there are few."',
    },
    {
      stage: 'Inciting event',
      beat: 'The first section, Right Practice, grounds everything in the body — posture, the breath as a swinging door — insisting that to sit zazen correctly already is enlightenment, not a means to it.',
    },
    {
      stage: 'Rising action',
      beat: 'Right Attitude works through the weeds of practice — boredom, pride, discouragement, the hunger for special experiences — teaching students to give the mind a large meadow rather than a tight pen.',
    },
    {
      stage: 'The dilemma',
      beat: 'The book’s central problem is the "gaining idea": the student cannot help meditating in order to get something, yet that very wanting is the disturbance; practice must somehow continue while ambition wears away.',
    },
    {
      stage: 'The climax',
      beat: 'The turning insight, drawn from Dogen, is that practice and enlightenment are one — firewood does not become ash, each moment is complete — so there is nothing to attain and nothing missing from the present sitting.',
    },
    {
      stage: 'Resolution',
      beat: 'Right Understanding closes the circle: the goal is only to keep beginner’s mind, empty and ready for anything — advice the reader can never outgrow, which is why the small book is reread for decades.',
    },
  ],
  'the-way-of-zen': [
    {
      stage: 'Setup',
      beat: 'Alan Watts frames his task as translation between civilizations: Zen has become a Western fashion, and the West needs an account of it that is neither academic embalming nor beatnik fog.',
    },
    {
      stage: 'Inciting event',
      beat: 'The history begins in India with Buddhism’s insight that the self is a process, then crosses into China, where Taoism’s feeling for water, spontaneity, and wu-wei transforms it into something earthier — Ch’an.',
    },
    {
      stage: 'Rising action',
      beat: 'Watts traces the lineage through the Tang and Song masters — Hui-neng’s sudden awakening, Lin-chi’s shouts — whose stories show a teaching transmitted "outside scriptures", then turns from history to principles: emptiness as openness, the ego as social fiction.',
    },
    {
      stage: 'The dilemma',
      beat: 'The book’s central problem is the backwards law: the harder the mind grasps at security and enlightenment, the more they recede — so how can anyone seek what seeking itself drives away?',
    },
    {
      stage: 'The climax',
      beat: 'The answer arrives in the chapters on practice: the koan exhausts the reasoning mind until it lets go, and liberation turns out to be not an attainment but the recognition of what was always so — just to peel the potatoes.',
    },
    {
      stage: 'Resolution',
      beat: 'The book ends among the Zen arts — haiku, tea, gardens, the "controlled accident" — where the unforced life becomes visible as beauty, the most persuasive evidence Watts can offer.',
    },
  ],
  'peace-is-every-step': [
    {
      stage: 'Setup',
      beat: 'Thich Nhat Hanh opens with the claim the title compresses: peace is not a destination after the errands are done but something available in every breath and step.',
    },
    {
      stage: 'Inciting event',
      beat: 'The first section plants practice in the most ordinary ground — a tangerine eaten section by section, dishes washed just to wash them, red lights and ringing phones recast as bells calling the reader back to the present.',
    },
    {
      stage: 'Rising action',
      beat: 'The middle section turns to the difficult passengers, above all anger, which the reader learns to hold "like a mother holding a crying baby" — neither vented nor suppressed, but soothed and understood.',
    },
    {
      stage: 'The dilemma',
      beat: 'The book’s central problem is the one its author lived: how to oppose violence without hating anyone — whether peace in oneself and peace in the world can really be one project when enemies are burning your villages.',
    },
    {
      stage: 'The climax',
      beat: 'The turning insight is interbeing, taught through a sheet of paper that contains a cloud: nothing exists separately, so harming what you inter-are with is simply a failure to see — and compassion becomes accuracy, not charity.',
    },
    {
      stage: 'Resolution',
      beat: 'The final pages fuse the scales: a tangerine attentively eaten and a conflict patiently de-escalated are the same skill at different magnitudes, and the reader is sent off with five words — smile, breathe, and go slowly.',
    },
  ],
  'the-dharma-bums': [
    {
      stage: 'Setup',
      beat: 'Ray Smith, a drifting writer practicing his own homemade Buddhism, lands in 1955 San Francisco among the poets of the renaissance — including the Gallery Six night where Alvah Goldbook premieres "Wail".',
    },
    {
      stage: 'Inciting event',
      beat: 'Ray meets Japhy Ryder, a wiry poet-mountaineer who translates Han Shan’s Cold Mountain poems and lives whole-heartedly out of a rucksack — the living Buddhism Ray’s books have only described.',
    },
    {
      stage: 'Rising action',
      beat: 'Japhy leads Ray up Matterhorn Peak, where Ray freezes near the summit while Japhy bounds past — "you can’t fall off a mountain" — and around campfires Japhy preaches a rucksack revolution of wandering seekers.',
    },
    {
      stage: 'The dilemma',
      beat: 'Ray must close the gap between admiring a sage and becoming one: his Buddhism keeps dissolving into wine, parties, and loneliness, and with Japhy sailing for a Japanese monastery, no one will carry him any farther.',
    },
    {
      stage: 'The climax',
      beat: 'Alone for sixty-three days as a fire lookout on Desolation Peak, without wine or company, Ray faces boredom, fear, and the void until the borrowed teachings settle into something briefly and genuinely his own.',
    },
    {
      stage: 'Resolution',
      beat: 'Coming down the trail, Ray turns to thank the shack and the mountain — the closest Kerouac ever wrote to arrival — while Japhy, across the ocean, lives out the disciplined path the novel has split between its two heroes.',
    },
  ],
};
