'use strict';
const portraits = {
  "harry": "assets/portraits/harry-potter.webp",
  "hermione": "assets/portraits/hermione-granger.webp",
  "ron": "assets/portraits/ron-weasley.webp",
  "lucius": "assets/portraits/lucius-malfoy.webp",
  "narcissa": "assets/portraits/narcissa-malfoy.webp",
  "hagrid": "assets/portraits/rubeus-hagrid.webp",
  "sirius": "assets/portraits/sirius-black.webp",
  "draconia": "assets/portraits/draconia-malfoy.webp",
  "ginny": "assets/portraits/ginny-weasley.webp",
  "buckbeak": "assets/portraits/buckbeak.webp"
};
const fourthYearPlaces = {
  "hall": {
    "name": "Great Hall",
    "cast": [
      "harry",
      "cedric",
      "fleur",
      "viktor",
      "dumbledore",
      "hermione",
      "ron",
      "ginny",
      "barty",
      "senior"
    ]
  },
  "entrance": {
    "name": "Entrance Hall",
    "cast": [
      "harry",
      "draco",
      "barty",
      "dumbledore",
      "hermione",
      "viktor"
    ]
  },
  "mirror": {
    "name": "Mirror of Erised",
    "cast": []
  },
  "potions": {
    "name": "Potions dungeon",
    "cast": [
      "snape",
      "hermione",
      "harry",
      "ron",
      "draco",
      "rita"
    ]
  },
  "office": {
    "name": "Moody’s office",
    "cast": [
      "barty",
      "moody",
      "harry",
      "dumbledore",
      "snape",
      "winky"
    ]
  },
  "infirmary": {
    "name": "Hospital wing",
    "cast": [
      "harry",
      "hermione",
      "ron",
      "snape",
      "sirius",
      "dumbledore",
      "rita",
      "moody"
    ]
  },
  "cloisters": {
    "name": "Cloisters",
    "cast": []
  },
  "forest": {
    "name": "Forbidden Forest",
    "cast": [
      "viktor",
      "senior",
      "harry",
      "dumbledore",
      "barty",
      "hagrid"
    ]
  },
  "hut": {
    "name": "Hagrid’s hut",
    "cast": [
      "hagrid",
      "harry",
      "ron",
      "hermione",
      "dumbledore",
      "barty"
    ]
  },
  "arena": {
    "name": "Dragon enclosure",
    "cast": [
      "harry",
      "cedric",
      "fleur",
      "viktor",
      "hagrid",
      "ron",
      "hermione"
    ]
  },
  "lake": {
    "name": "Black Lake",
    "cast": [
      "harry",
      "ron",
      "hermione",
      "cedric",
      "viktor",
      "fleur",
      "dobby"
    ]
  },
  "pitch": {
    "name": "Quidditch pitch and maze",
    "cast": [
      "harry",
      "cedric",
      "viktor",
      "fleur",
      "barty"
    ]
  },
  "village": {
    "name": "Hogsmeade",
    "cast": [
      "sirius",
      "harry",
      "ron",
      "hermione",
      "rita",
      "hagrid",
      "barty"
    ]
  },
  "tower": {
    "name": "Gryffindor Tower",
    "cast": [
      "harry",
      "ron",
      "hermione",
      "sirius",
      "dobby"
    ]
  },
  "manor": {
    "name": "Malfoy Manor",
    "cast": []
  },
  "gardens": {
    "name": "Manor gardens",
    "cast": []
  },
  "gates": {
    "name": "Manor gates",
    "cast": []
  },
  "stadium": {
    "name": "World Cup stadium",
    "cast": [
      "harry",
      "viktor",
      "winky",
      "barty",
      "lucius",
      "narcissa",
      "draco",
      "ron",
      "ginny"
    ]
  },
  "camp": {
    "name": "Campsite",
    "cast": [
      "harry",
      "hermione",
      "ron",
      "senior",
      "ginny"
    ]
  },
  "edge": {
    "name": "Edge of the tents",
    "cast": []
  },
  "wood": {
    "name": "World Cup woods",
    "cast": [
      "harry",
      "winky",
      "barty",
      "senior",
      "draco",
      "ron",
      "hermione"
    ]
  },
  "riddle": {
    "name": "Riddle House",
    "cast": [
      "voldemort",
      "wormtail",
      "harry"
    ]
  },
  "grave": {
    "name": "Little Hangleton graveyard",
    "cast": [
      "harry",
      "cedric",
      "voldemort",
      "wormtail",
      "lucius"
    ]
  },
  "burrow": {
    "name": "The Burrow",
    "cast": [
      "harry",
      "ron",
      "hermione",
      "ginny"
    ]
  }
};
const fourthYearPeople = {
  "draconia": {
    "name": "Draconia Malfoy"
  },
  "harry": {
    "name": "Harry Potter",
    "line": "He spends the year trying to be believed, first about the Goblet and finally about Voldemort.",
    "beats": [
      [
        "Ch. 1–10",
        "A warning he can’t explain",
        [
          "Harry wakes at Privet Drive with a burning scar and fragments of a dream about Voldemort, Wormtail and an old man. The last time his scar hurt like this, Voldemort was close by. He thinks through the advice Ron and Hermione would give him before realising he can finally do something other children take for granted. He can write to a grown-up who cares what happens to him. He sends Hedwig to Sirius.",
          "The Weasleys arrive to collect him by Floo Powder and get stuck behind the Dursleys’ electric fire. By the time Harry leaves, Arthur has blown the fireplace open and Fred has managed to get Dudley to eat a Ton-Tongue Toffee. On the way to the Quidditch World Cup, he meets Cedric Diggory again. Cedric’s father still boasts about the day his son beat Harry. Cedric remembers the Dementors that made Harry fall. In the Top Box, Harry meets Winky, a house-elf frightened of heights who insists she must save a seat for her master. Through his new Omnioculars Harry watches Viktor Krum pull off a spectacular dive. Krum catches the Snitch, but Ireland wins the match by ten points.",
          "That night, masked wizards march through the camp with the Roberts family suspended above them. Harry flees into the woods with Ron and Hermione and finds his wand missing. A voice in the dark conjures the Dark Mark. Ministry officials nearly Stun the three friends, then find Winky holding Harry’s wand. Amos Diggory makes the wand repeat its last spell. A ghostly skull proves what it did, but Harry has no idea who held it.",
          "Arthur explains why a sign in the sky was enough to send the masked wizards running. During Voldemort’s first rise, families came home to find the Mark over houses where someone had been murdered. Back at the Burrow, Harry tells Ron and Hermione about his scar and the letter to Sirius. The pain came days before the Mark appeared."
        ],
        "wood"
      ],
      [
        "Ch. 11–20",
        "An unwanted fourth champion",
        [
          "On the train Draco hints that something is happening at Hogwarts this year and enjoys knowing more than Harry does. At the feast Dumbledore announces that the Triwizard Tournament will take the place of inter-house Quidditch. Harry soon finds himself imagining what it would be like to win, especially if Cho Chang is watching. At fourteen, he’s three years too young to enter. Sirius writes that he’s coming north, leaving Harry worried he has put his godfather in danger. There’s another reminder of Voldemort in Defence Against the Dark Arts, where Moody shows the class the curse that killed Harry’s parents and teaches him to fight the Imperius Curse. Harry is the one pupil who manages to throw it off.",
          "On Halloween, the Goblet produces Harry’s name after choosing three champions. The judges say he’s bound to compete. His own house throws a party, but Ron thinks Harry found a way in and kept it from him. By morning Hermione has worked out that Ron is jealous. Harry misses his best friend badly, especially once the badges appear and Rita Skeeter turns a brief interview into a story that all but erases the other champions.",
          "Hagrid secretly shows Harry the dragons. Sirius appears in the common room fire and warns him about Karkaroff. He’s just about to explain how he would tackle a dragon when Ron comes downstairs. Sirius vanishes, and the two friends turn on each other again. Realising Cedric is the only champion still in the dark, Harry warns him. A hint from Moody gets Harry thinking about flying. After hours of practice with Hermione, he summons his Firebolt and draws the Horntail away from her eggs. The sight of the dragon convinces Ron that somebody wants Harry dead. Harry is so relieved to have him back that he lets Ron cut the apology short."
        ],
        "arena"
      ],
      [
        "Ch. 21–26",
        "The people he refuses to leave",
        [
          "The golden egg emits an unbearable shriek. Harry puts it aside and worries instead about having to open the Yule Ball. By the time he works up the courage to ask Cho, she’s going with Cedric. He takes Parvati Patil and spends much of the evening watching Cho while Ron broods over Hermione and Krum. When Cedric offers a hint about the egg, Harry is in no mood to take advice from him.",
          "When Rita publishes Hagrid’s family history, Harry joins Ron and Hermione in coaxing him back to teaching. Hagrid’s faith that Harry will win the tournament makes him ashamed of how little he’s done about the egg. He has turned down Ludo Bagman’s offer of help, so he finally tries Cedric’s suggestion. In the prefects’ bathroom, Moaning Myrtle helps him hear the song underwater. He’ll have an hour to recover something precious from the merpeople. On his way back he spots Bartemius Crouch in Snape’s office on the Marauder’s Map. A trick stair catches him, and Moody rescues him from discovery. Harry lends him the map.",
          "With minutes to spare, Dobby wakes Harry in the library and gives him gillyweed. Harry reaches the hostages first and frees Ron. He waits for Cedric to collect Cho and Krum to collect Hermione, but Fleur never comes. Convinced the merpeople will keep anyone left behind, he takes Gabrielle too. On shore, Ron points out that Dumbledore would hardly let them drown. Harry feels foolish until the judges hear why he was late and reward his concern for the others. He and Cedric are tied for first place."
        ],
        "lake"
      ],
      [
        "Ch. 27–30",
        "A warning in the woods",
        [
          "At a cave above Hogsmeade, Sirius tells Harry how Barty Crouch sent his own son to Azkaban. Sirius was a prisoner there too. He believes the son died in custody. That leaves Harry trying to explain why a senior Ministry official who is supposedly too ill to work was prowling around Snape’s office.",
          "After the champions inspect the maze, Krum takes Harry aside to ask about Hermione. Harry assures him they’re friends. They’re talking about flying when a filthy, exhausted Mr Crouch staggers out of the trees, alternately addressing an absent Percy and begging for Dumbledore. Harry runs for help. By the time he returns, Krum is unconscious and Crouch has vanished.",
          "Another dream brings Harry to Dumbledore’s office. Asleep in Divination, Harry heard Voldemort tell Wormtail that a man was dead. He woke on the floor with his scar burning. While he waits, Harry slips into the Pensieve and witnesses old trials. He sees Karkaroff naming names to win his freedom and the younger Crouch pleading with his father. Dumbledore tells Harry that torture has left Neville’s parents unable to recognise their son. Dumbledore asks him to leave it to Neville to tell his friends. Harry comes away knowing why the Cruciatus Curse upset Neville so badly in their first lesson."
        ],
        "forest"
      ],
      [
        "Ch. 31–37",
        "The surviving witness",
        [
          "Ron and Hermione help Harry practise for the maze. Hermione finds a spell that turns his wand into a compass. Ron lets Harry Stun him over and over. On the morning of the task Rita Skeeter tells the wizarding public that Harry is dangerous, citing the pain in his scar and his ability to talk to snakes. He expects to sit alone while the other champions meet their families. Mrs Weasley and Bill have come for him. In the maze he saves Cedric from a bewitched Krum, answers a sphinx’s riddle and fights a giant spider alongside Cedric. Each thinks the other deserves to win. Harry suggests they take the Cup together.",
          "The Cup carries them to a graveyard. Wormtail kills Cedric on Voldemort’s order and takes Harry’s blood to restore Voldemort’s body. Harry hears the names of the Death Eaters who answer the summons. Forced to duel, he resists the Imperius Curse and chooses to face Voldemort on his feet. His Disarming Charm meets the Killing Curse. The wands connect, and echoes of Voldemort’s victims emerge. His parents help him time his escape. He keeps his promise to Cedric’s echo by taking the body home.",
          "Back at Hogwarts, the teacher Harry trusted draws him away from the crowd and admits arranging the entire journey. Dumbledore intervenes, and Harry sees Moody’s face give way to that of the young man from the Pensieve. When he recounts the duel to Sirius and Dumbledore, he learns that the two wands carry feathers from the same phoenix, Fawkes. He can name the Death Eaters, yet Fudge still refuses to believe him. In the hospital wing, Mrs Weasley holds him while the shock catches up with him.",
          "The Diggorys thank Harry for bringing their son home and refuse his offer of the prize money. It’s Hagrid who finally gets a smile out of him by saying that James could have done no more. At the leaving feast, Dumbledore tells the school how Cedric died and asks everyone to raise a glass to Harry too. On the train home he finally tells Ron and Hermione about the graveyard. Hermione shows them the beetle she caught at the hospital wing window, and Harry learns how Rita got her stories. Before they part at King’s Cross Harry presses the thousand Galleons on Fred and George for their joke shop. He thinks people are going to need a laugh. He asks them to buy Ron some decent dress robes and let him think they came from his brothers."
        ],
        "grave"
      ]
    ]
  },
  "barty": {
    "name": "Barty Crouch Jr. as Moody",
    "line": "The man Harry learns to trust is quietly arranging his delivery to Voldemort.",
    "beats": [
      [
        "Ch. 8–9, 27, 30, 35",
        "The stolen wand",
        [
          "The last time most people saw Barty Crouch Jr., he was begging his father to spare him Azkaban. He and the Lestranges had been convicted of torturing Frank and Alice Longbottom. His dying mother persuaded his father to arrange a final visit. Mother and son exchanged appearances using Polyjuice Potion. She died in his cell and was buried under his name.",
          "At home, Barty’s father keeps him under the Imperius Curse and hides him beneath an Invisibility Cloak. Winky cares for him and persuades his father to allow one outing. The apparently empty seat beside her in the World Cup’s Top Box is occupied. Barty has begun to resist the curse. When he sees a wand sticking out of Harry Potter’s pocket, he takes it.",
          "The masked men tormenting the Muggle family make him furious. They walked free after denying their master, and now they’re enjoying the old privileges of serving him. Winky tries to pull Barty away through the woods. He casts the Dark Mark to terrify the men below it. Ministry Stunners knock him out. Winky is found with the wand. His father discovers Barty lying unconscious under the cloak and waits for the other officials to leave before taking him home."
        ],
        "wood"
      ],
      [
        "Ch. 11–17, 33, 35",
        "The stolen face",
        [
          "Years earlier, Bertha Jorkins overheard Winky speaking to Barty. His father silenced her with a Memory Charm. In Albania, Voldemort breaks through it and learns that a loyal servant is alive and that Hogwarts will host the tournament. Voldemort and Wormtail free Barty and put his father under the very curse he used on his son.",
          "Barty and Wormtail overpower Alastor Moody before he can take up his teaching post. Barty keeps him alive in his own trunk, questions him about his habits and takes hair for the Polyjuice Potion he drinks from Moody’s flask. His performance wins Harry’s confidence. He punishes Draco for attacking Harry from behind and teaches Harry to resist the Imperius Curse, a skill Harry will use against Voldemort himself.",
          "The tournament needs to deliver Harry to Voldemort without anyone suspecting an abduction. Barty uses a powerful Confundus Charm to convince the Goblet that a fourth school is competing and submits Harry as its only entrant. When the judges demand an explanation, he gives them the correct one. By arguing that someone must be trying to kill Harry, he makes himself look like the one adult taking the danger seriously."
        ],
        "entrance"
      ],
      [
        "Ch. 14, 19–20, 23, 25–26, 28, 35",
        "A teacher who needs Harry to win",
        [
          "Harry has to reach the Cup first, and every other champion has years of schooling on him. Barty steers Hagrid towards showing Harry the dragons, then coaxes Harry into naming his strongest skill. Once Harry thinks of flying, he can work out how to get his broom into the arena himself.",
          "After a lesson that leaves Neville badly shaken, Barty lends him a book about magical water plants. He expects Harry to ask his classmates for help with the lake. Harry never asks Neville. With time running out, Barty arranges for Dobby to overhear a conversation about gillyweed. The elf goes straight to Harry’s aid.",
          "The nearest Harry comes to catching him is on the staircase. The Marauder’s Map has correctly placed Bartemius Crouch in Snape’s office, stealing potion ingredients. Harry assumes the name belongs to the father. Barty borrows the map and later uses it to spot his father, who has escaped and reached the grounds. While Harry fetches Dumbledore, Barty Stuns Krum, kills his father and conceals the body by turning it into a bone and burying it near Hagrid’s hut."
        ],
        "forest"
      ],
      [
        "Ch. 31–32, 35–36",
        "A confession the Ministry loses",
        [
          "Barty volunteers to take the Cup into the maze and turns it into a Portkey. Moody’s magical eye lets him follow the champions through the hedges. He clears obstacles from Harry’s path, Stuns Fleur and puts Krum under the Imperius Curse to eliminate Cedric. Harry intervenes on Cedric’s behalf. The two boys reach the Cup together.",
          "When Harry returns alive, Barty wants to hear every detail of Voldemort’s return, especially how he treated the followers who had abandoned him. Harry suspects Karkaroff. Barty cannot bear to let another man take credit. He tells Harry how he managed each task and prepares to kill him, convinced the act will earn him pride of place at Voldemort’s side.",
          "Taking Harry away from Dumbledore has already betrayed him. The real Moody would never have done it. Dumbledore, McGonagall and Snape arrive in time, and the Polyjuice Potion wears off. With Winky present, Barty gives the rest of his account under Veritaserum. Fudge brings a Dementor to the castle for protection. It administers the Kiss before the Minister can question Barty, destroying the chance to hear a confession that could corroborate Harry’s account."
        ],
        "office"
      ]
    ]
  },
  "hermione": {
    "name": "Hermione Granger",
    "line": "She spends the year asking who gets heard, from a dismissed house-elf to a boy nobody believes.",
    "beats": [
      [
        "Ch. 8–9, 12–14, 21, 28, 35",
        "Winky’s dismissal",
        [
          "At the World Cup, Hermione hears the voice that conjures the Dark Mark. When Ministry wizards find Winky clutching Harry’s wand, Hermione points out that the voice she heard was a man’s. Barty Crouch dismisses Winky anyway. The elf begs to stay with the household she has served, and Hermione sees how little say Winky has in what happens to her. Months later, Crouch’s son admits that he cast the spell. Winky had been left to answer for a wizard she had spent years protecting.",
          "At Hogwarts, Hermione puts down her fork when she learns who cooks and cleans for the school. She researches the history of house-elf servitude, makes badges for the Society for the Promotion of Elfish Welfare and recruits Harry and Ron as secretary and treasurer. In the kitchens she finds Dobby taking wages from Dumbledore and Winky still weeping for the family that sent her away. On a later visit, Hermione challenges the other elves for leaving Winky to grieve alone. They usher her and her friends out."
        ],
        "wood"
      ],
      [
        "Ch. 18–20, 22–23, 25–26",
        "Loyalty and independence",
        [
          "The morning after Harry’s name comes out of the Goblet, Hermione meets him with toast and takes him away from the crowd. She has seen his shock and believes him. She urges him to tell Sirius, then puts in hours of practice with him once they learn about the dragons. When Harry needs to summon his Firebolt from across the grounds, he has already spent the previous evening learning to call much smaller things to his hand.",
          "A stray jinx from Draco has given Hermione an unexpected chance to change something about herself. When Madam Pomfrey shrinks her enormous front teeth, Hermione lets her carry on a little past their old size. Her friends only notice weeks later. For the ball she spends hours smoothing her hair and pinning it up. Even Harry takes a moment to recognise her on the stairs.",
          "Hermione keeps her plans for the Yule Ball to herself. She has agreed to go with Viktor Krum by the time Ron thinks to ask her, and she joins Viktor for the champions’ opening dance. When Ron accuses her of consorting with the competition, she tells him he could have asked her first. In the weeks before the second task, she and Ron help Harry search the library for a way to breathe underwater."
        ],
        "hall"
      ],
      [
        "Ch. 24, 26–28, 31",
        "Under scrutiny",
        [
          "The tournament makes Hermione one of the hostages in the lake. She comes back to the surface with Krum, who tells her there is a beetle in her hair. He also invites her to visit him in Bulgaria. When Witch Weekly prints the invitation, Hermione wonders how Rita Skeeter could have overheard something Viktor said to her in private. She has already seen Rita drive Hagrid into seclusion by publishing his family history, and pounded on his door until Dumbledore let the trio in to see him.",
          "Rita casts Hermione as Harry’s unfaithful girlfriend and uses Pansy Parkinson’s insinuations about love potions to make the story sound plausible. Hermione reads it with more curiosity than alarm, until the letters start coming. One contains bubotuber pus that blisters her hands, and Howlers shout insults across the Great Hall. Even Mrs Weasley grows cool towards her until Harry sets her straight. Hermione asks Moody whether the reporter could have been listening under an Invisibility Cloak, but he says he hasn’t seen her."
        ],
        "lake"
      ],
      [
        "Ch. 23, 26, 29, 31, 36–37",
        "Turning the tables",
        [
          "Ron spots Draco talking into his hand while Crabbe and Goyle keep watch. Then Rita publishes details of Harry’s painful dream in Divination, a lesson she never attended. When Harry suggests the room was bugged, Hermione thinks of something small enough to fly in through an open window. She heads straight for the library.",
          "She spots a beetle at the hospital wing window on the night Harry comes back from the graveyard. The markings near its antennae are like Rita’s spectacles. She traps the unregistered Animagus in a jar and seals it with an Unbreakable Charm.",
          "On the train, Hermione hears Harry’s account of Cedric’s death and shows him and Ron why Rita has missed the story. Suddenly the beetles in Hermione’s hair by the lake and on the statue near Hagrid and Madame Maxime make sense. She plans to release the beetle in London on one condition. If Rita writes anything for publication in the next year, Hermione will tell the authorities how she has been getting her stories. At King’s Cross, Hermione kisses Harry on the cheek before they part."
        ],
        "infirmary"
      ]
    ]
  },
  "ron": {
    "name": "Ron Weasley",
    "line": "His fear of always coming second costs him weeks of friendship with Harry.",
    "beats": [
      [
        "Ch. 7–9, 28",
        "The fan at the final",
        [
          "At the campsite, Ron can hardly wait to see Viktor Krum, Bulgaria’s Seeker. He wears Irish colours for the match and still cheers when Krum catches the Snitch. Harry can afford to buy Omnioculars for himself and both his friends, and Ron accepts a pair. As soon as leprechaun gold falls into the stands, he scoops up enough to repay Harry. It takes months for him to learn that the coins vanished. What gets to him then is that Harry never even noticed.",
          "When Arthur wakes them to a mob marching through the tents, Ron runs for the woods with his brothers, Ginny, Harry and Hermione. Draco makes light of what the masked wizards might do to Hermione if they find her. Ron is furious and suspects Draco knows who is under the hoods. The three friends stay together as the others disappear into the crowd. They are still in the woods when the Dark Mark goes up and Ministry wizards arrive with their wands drawn."
        ],
        "stadium"
      ],
      [
        "Ch. 16–20",
        "Left out",
        [
          "Ron had imagined the two of them finding a way past the tournament’s Age Line together. After the Goblet chooses Harry, he waits in the dormitory and asks him how he did it. He takes Harry’s bewilderment for evasion and closes his bed curtains. For weeks he leaves Harry to face the questions and suspicion with Hermione. She explains to Harry that Ron is used to being overshadowed, at home by his brothers and at school by his best friend.",
          "The first task changes what Ron understands about the tournament. Seeing Harry face the Hungarian Horntail brings home how easily he could have died. Ron comes to the champions’ tent and says he realises someone must have put Harry’s name in the Goblet. He struggles to get the apology out, but Harry accepts it before he finishes. They walk back to the castle together, with Ron finally able to tell Harry how the other champions faced their dragons."
        ],
        "arena"
      ],
      [
        "Ch. 22–23, 25–27",
        "Jealousy and recognition",
        [
          "Ron blurts out an invitation to Fleur and flees when she stares at him. Discovering that Hermione already has a partner leaves him scrambling, so Harry finds him a date with Padma Patil. At the Ball, Ron spends much of the evening watching Hermione with Viktor Krum, the same player he was desperate to meet. He leaves Padma to find a partner from Beauxbatons and tells Hermione that going with the Durmstrang champion amounts to helping a rival. She tells him to ask her before anyone else next time.",
          "Before the second task, Ron helps look for a way Harry can breathe under water. Then McGonagall calls him and Hermione away and he wakes at the surface of the lake, where Harry has brought him back alongside Fleur’s little sister. Ron is quick to explain that Dumbledore would never have let the hostages drown. A week later he tells Padma that fifty armed merpeople had to subdue him, until Hermione teases him into dropping the story."
        ],
        "lake"
      ],
      [
        "Ch. 29, 31, 36–37",
        "Back beside Harry",
        [
          "As the third task approaches, Ron gives up a lunch break to be repeatedly stunned and revived while Harry practises. Hermione moves cushions to catch his falls. By the time Harry enters the maze, he has spent weeks working on spells with both of them.",
          "Ron waits in the hospital wing after the tournament and passes on his mother’s invitation to spend part of the summer at the Burrow. Just before leaving Hogwarts, he puts his hostility to Krum aside long enough to ask for an autograph. On the train, Harry finally tells him and Hermione what happened in the graveyard. When Draco turns up in their compartment and uses Cedric’s death to threaten them, Ron reaches for his wand. Ron casts at the same moment as Harry and Hermione, with Fred and George behind Draco in the corridor."
        ],
        "pitch"
      ]
    ]
  },
  "lucius": {
    "name": "Lucius Malfoy",
    "line": "His standing at the Ministry cannot protect him from a master who remembers his absence.",
    "beats": [
      [
        "Ch. 8–9, 33",
        "In the best seats",
        [
          "Lucius brings Narcissa and Draco to the Top Box, where Cornelius Fudge introduces them to the Bulgarian Minister. When Fudge turns the conversation to Arthur Weasley, Lucius asks what Arthur could possibly have sold to afford the seats. Fudge, who hasn’t been listening, explains that Lucius is his guest after making a generous donation to St Mungo’s. Lucius can afford to be generous. His donation has put him at the Minister’s elbow on the biggest night in British Quidditch.",
          "That night, hooded wizards parade the Roberts family above the campsite. Draco is amused by the attack and warns Hermione what might happen if the mob sees her. Harry sees no face beneath the hoods. It takes Voldemort’s account in the graveyard to connect Lucius directly to the attack and reveal that he runs when the Dark Mark appears."
        ],
        "stadium"
      ],
      [
        "Ch. 33",
        "Called to account",
        [
          "Lucius answers the summons to Little Hangleton and takes his place among the masked Death Eaters. He has just seen Voldemort torture Avery for begging forgiveness when Voldemort stops in front of him. His master knows about both his respectable public life and his part in the attack at the World Cup. In Voldemort’s eyes, the attack shows how readily Lucius will torment Muggles while doing nothing to find the master he once served.",
          "Lucius claims he has been watching for a sign and would have come at once if he had heard anything. Voldemort cuts him off by reminding him that he ran when a faithful Death Eater raised the Mark. Lucius thanks him for his mercy and, a little later, steps forward to ask how he managed to return. The question gives Voldemort an opening to make Harry the centrepiece of his story."
        ],
        "grave"
      ],
      [
        "Ch. 8, 33, 36",
        "The protection of reputation",
        [
          "From his hospital bed, Harry names Lucius as the first of the Death Eaters he can identify. In the graveyard he hears both Voldemort address Lucius by name and Lucius answer in a voice he knows. Fudge falls back on the fact that Lucius has already been cleared. To the Minister, the Malfoys’ old family name and Lucius’s record of charitable giving are grounds for dismissing the accusation.",
          "At the World Cup, Fudge is proud to have Lucius as a guest. In the hospital wing, Harry asks him to believe that the same man answers Voldemort’s summons and calls him master. Fudge’s instinct is to defend him. His refusal to accept Harry’s account leaves Lucius free of any new scrutiny from the Ministry that night."
        ],
        "infirmary"
      ]
    ]
  },
  "narcissa": {
    "name": "Narcissa Malfoy",
    "line": "Her few appearances reveal the Malfoys’ social position and her desire to keep her son close.",
    "beats": [
      [
        "Ch. 8",
        "The family in public",
        [
          "Harry gets his first good look at Narcissa when she enters the Top Box with Lucius and Draco. He notices that Draco looks like his father, though both his parents share his colouring, and reads distaste in Narcissa’s expression. Lucius introduces his wife and son to Cornelius Fudge, who greets Narcissa with a bow and introduces them to the Bulgarian Minister.",
          "Draco settles into a seat between his parents. Fudge explains that Lucius made a large donation to St Mungo’s, and here the whole family shares the Minister’s hospitality. That glimpse in the stands is all Harry sees of Narcissa at the World Cup. He never sees her among the masked figures who terrorise the campsite later that night."
        ],
        "stadium"
      ],
      [
        "Ch. 11",
        "A decision reported by Draco",
        [
          "Narcissa’s part in Draco’s choice of school comes out on the Hogwarts Express, when Harry and his friends overhear Draco talking in the next compartment. Draco says Lucius wanted to send him to Durmstrang and that his mother thought the school was too far away. He treats the distance as a nuisance, since Durmstrang teaches the Dark Arts and Lucius knows its headmaster. As Draco tells it, his father also favours Durmstrang because it excludes Muggle-born pupils.",
          "The decision has already gone Narcissa’s way by the time Draco tells the story. For all Lucius’s influence and Draco’s enthusiasm for the other school, her objection matters enough that he is on the train to Hogwarts."
        ]
      ]
    ]
  },
  "cedric": {
    "name": "Cedric Diggory",
    "line": "Each time Harry gives him an advantage, Cedric looks for a way to repay him.",
    "beats": [
      [
        "Ch. 6, 16–19",
        "Hogwarts’ choice",
        [
          "At the Portkey for the World Cup, Amos Diggory boasts that his son beat Harry at Quidditch the year before. Cedric immediately reminds his father that Harry fell off his broom. He had offered to replay the match when he found out what the Dementors had done. Amos keeps talking about the victory as a story he will tell his grandchildren.",
          "The Goblet chooses Cedric to represent Hogwarts, drawing an outburst of applause from the Hufflepuff table. He has barely had time to accept the honour when Harry is called into the same room. The judges rule that both of them have to compete, leaving Cedric to represent the school alongside a younger student who never intended to enter. Back in school, the Hufflepuffs take Harry’s selection as an affront. Draco puts Cedric’s name on badges that proclaim him the legitimate Hogwarts champion and flash a taunt at Harry."
        ],
        "hall"
      ],
      [
        "Ch. 20, 22–23, 25–26",
        "A debt repaid",
        [
          "Harry tells Cedric about the dragons when he realises the other schools already know. Cedric has time to prepare a plan for the Swedish Short-Snout. He turns a rock into a dog to draw the dragon away from its nest and takes the golden egg, suffering a burn when it turns back on him.",
          "At the Yule Ball, after attending with Cho Chang, Cedric finds Harry and gives him the password to the prefects’ bathroom. He suggests taking a bath with the egg and leaves Harry to discover what it sounds like under water. When the next task comes round, Cedric uses a Bubble-Head Charm to reach the merpeople’s village. He finds Cho tied to the statue and cuts her loose. Cedric is the first to bring a hostage back, but Harry’s decision to wait for the others and rescue Gabrielle leaves the two Hogwarts champions tied on points."
        ],
        "lake"
      ],
      [
        "Ch. 19, 31–32, 34–35, 37",
        "An offer to share",
        [
          "When Amos blames Harry for Rita Skeeter’s article leaving Cedric out, Cedric quietly tells Harry to ignore his father. That evening the two Hogwarts champions enter together. Harry intervenes when Krum uses the Cruciatus Curse on Cedric. At Harry’s suggestion Cedric sends up a shower of sparks to get help for Krum. The two boys separate and meet again in sight of the Cup, where Harry warns him of an advancing giant spider and they bring it down together. With Harry’s leg injured, Cedric could take the trophy alone. He offers it to Harry instead, and they agree to share it.",
          "The Cup takes them to a graveyard. At Voldemort’s order, Wormtail kills Cedric, who has only just had time to draw his wand. When an echo of Cedric appears from Voldemort’s wand during the duel, he asks Harry to take his body back to his parents. Harry keeps that promise. At the Leaving Feast, Dumbledore tells the school who was responsible and asks them to remember Cedric when doing the right thing is difficult."
        ],
        "grave"
      ]
    ]
  },
  "snape": {
    "name": "Severus Snape",
    "line": "A private sign on his arm becomes evidence he is willing to show the Minister.",
    "beats": [
      [
        "Ch. 18, 25–27, 35",
        "The missing ingredients",
        [
          "When Harry and Draco’s spells collide outside the Potions classroom, Snape sends Goyle to the hospital wing and makes a cruel remark about Hermione’s lengthening teeth. Harry and Ron speak up for her. Snape docks points from Gryffindor and gives both boys detention. Months later, he comes looking for an intruder in his office and nearly discovers Harry under his Invisibility Cloak. Moody intervenes and reminds Snape that he has searched the office himself. Snape insists that Dumbledore trusts him.",
          "After the second task, Snape reads Rita Skeeter’s story about Hermione aloud to the class. Once he has moved Harry to the front, he accuses him of taking boomslang skin and gillyweed from his stores. He produces a vial of Veritaserum and threatens to make Harry tell him everything. Crouch’s confession eventually accounts for both thefts. Crouch needs the skin to keep making Polyjuice Potion, and Dobby takes the gillyweed after Crouch lets him overhear that Harry needs it."
        ],
        "potions"
      ],
      [
        "Ch. 23, 27, 30, 36",
        "An old association",
        [
          "In the garden at the Yule Ball, Karkaroff corners Snape about a mark that is growing clearer. Snape tells him he can flee if he’s frightened and says he means to stay. After the second task, Karkaroff follows him into his classroom and bares his left forearm. With Harry still close enough to listen, Snape tells him to cover it and wait.",
          "Harry learns how far back their association goes when he falls into one of Dumbledore’s memories. In exchange for his freedom, Karkaroff gives the court a list of Death Eaters and names Snape among them. Dumbledore has already vouched for him. Snape turned spy before Voldemort fell and put himself in danger by doing so. When the marks finally burn, Karkaroff flees, fearing revenge for the names he gave, and Snape is still at Hogwarts."
        ]
      ],
      [
        "Ch. 35–37",
        "A dangerous return",
        [
          "Snape enters Moody’s office with Dumbledore and McGonagall just as the impostor is about to kill Harry. At Dumbledore’s request, he fetches Winky and the same truth potion he threatened to use on Harry. The Veritaserum gives Dumbledore a chance to hear how Barty Crouch rigged the tournament and delivered Harry to Voldemort. Snape then goes to bring Fudge back to hear the prisoner for himself.",
          "When Fudge dismisses Harry’s account, Snape bares his forearm. He explains that Voldemort burned the Dark Mark into his followers’ skin and can summon them by touching it. Snape felt it burn that night. After Fudge leaves, Dumbledore makes Snape and Sirius shake hands and asks whether Snape is ready for the assignment they’ve discussed. Snape goes at once. He is back at the staff table by the leaving feast, and Harry is left to wonder where Dumbledore sent him."
        ],
        "infirmary"
      ]
    ]
  },
  "dumbledore": {
    "name": "Albus Dumbledore",
    "line": "He begins the year promising international friendship and ends it asking the students to face an unwelcome truth.",
    "beats": [
      [
        "Ch. 12, 15–17, 35",
        "A contest with safeguards",
        [
          "Dumbledore announces that Hogwarts will host the first Triwizard Tournament in centuries. The competition once had a death toll high enough to end it. This time, he hopes the students of Hogwarts, Beauxbatons and Durmstrang will come away with friends across borders. He draws an Age Line around the Goblet of Fire to keep anyone under seventeen from entering. The line sends Fred and George flying when they try an Ageing Potion.",
          "After the Goblet chooses one champion from each school, it produces a fourth name. In front of the judges, Dumbledore quietly asks Harry whether he entered himself or asked an older student to do it. Harry denies both. Crouch rules that the Goblet’s choice binds him to compete. Only after the final task does Dumbledore learn how Crouch’s son got around the safeguard. He bewitched the Goblet into accepting a fourth school and put Harry forward as its only candidate."
        ],
        "entrance"
      ],
      [
        "Ch. 28–30, 35",
        "Warnings that arrive too late",
        [
          "When Harry reports that a bloodied, incoherent Mr Crouch is asking for him, Dumbledore goes straight to the forest. He finds Krum unconscious and Crouch gone. He revives Krum, sends Hagrid for help and tells Harry to stay in his tower for the night. Crouch’s son later confesses that he reached the clearing first and killed his father before he could give Dumbledore a warning.",
          "Dumbledore sees a pattern where Fudge expects ordinary explanations. Bertha Jorkins and a Muggle caretaker named Frank Bryce have also gone missing. Harry comes to report a dream about Voldemort and stumbles into the Pensieve where Dumbledore is examining memories of the last war. Dumbledore answers his questions about the trials as far as he can and leaves Neville to tell his own story. He already knows from Sirius that Harry’s scar hurt over the summer. He tells Harry he suspects that the failed curse still connects him to Voldemort, and that the scar hurts when Voldemort is near or feels an especially strong hatred."
        ],
        "forest"
      ],
      [
        "Ch. 35–37",
        "A break with the Ministry",
        [
          "When the man he knows as Moody leads Harry away from the maze, Dumbledore realises something is badly wrong. His old friend would never have taken Harry out of his sight. Dumbledore follows with Snape and McGonagall, subdues the impostor and finds the real Moody in his trunk. He questions Crouch under Veritaserum, then listens as Harry tells him and Sirius what happened in the graveyard. When Harry describes Voldemort taking his blood to share the protection Lily gave him, Harry catches what looks like a fleeting look of triumph on Dumbledore’s face. The headmaster lets the moment pass. He explains how the two wands, each with a feather from Fawkes, forced echoes of the victims from Voldemort’s wand.",
          "A Dementor Fudge brings to Hogwarts takes Crouch’s soul before the Minister can question him. Fudge refuses Dumbledore’s advice to remove the Dementors from Azkaban and make contact with the giants. Once the Minister leaves, Dumbledore asks the Weasleys for help and sets Sirius and Snape to work. He calls for Hagrid and Madame Maxime too.",
          "At the leaving feast, Dumbledore tells all three schools that Voldemort killed Cedric. He thanks Harry for risking his life to return Cedric’s body and tells the visitors their schools will always be welcome at Hogwarts. The friendship he hoped the tournament would foster is something he now asks them to rely on."
        ],
        "hall"
      ]
    ]
  },
  "viktor": {
    "name": "Viktor Krum",
    "line": "A celebrated athlete tries to have a private life at a school where everyone watches him.",
    "beats": [
      [
        "Ch. 8, 15–17",
        "Two competitions",
        [
          "As Bulgaria’s Seeker, Krum dives as though he has spotted the Snitch. Ireland’s Seeker, Aidan Lynch, follows him into the Wronski Feint and hits the ground. Later, a Bludger catches Krum in the face. He still beats Lynch to the real Snitch in a second dive, pulling up with the ball as Lynch crashes again. Ireland win by ten points. Even with Bulgaria so far behind, Lynch could have ended the match himself if Krum had missed his chance.",
          "When he arrives at Hogwarts with Durmstrang, Krum’s reputation follows him from the pitch. Ron watches for a chance to approach him, girls look for something he can sign and Draco makes space for him at the Slytherin table. Karkaroff fusses over him in front of the other Durmstrang students. The Goblet picks Krum to represent his school, putting him in another public contest. When Harry becomes the fourth champion, Krum stands by while Karkaroff challenges the decision."
        ],
        "stadium"
      ],
      [
        "Ch. 20, 22–23, 26–27",
        "An unexpected partner",
        [
          "Krum draws the Chinese Fireball in the first task. He curses its eyes long enough to steal the golden egg, but the dragon crushes some of its own eggs in the struggle. The judges take marks off him. In his free time he keeps showing up in the Hogwarts library, where the students hoping to catch his eye annoy Hermione while she’s trying to work. He eventually approaches her himself and asks her to the Yule Ball. At dinner he describes Durmstrang until Karkaroff cuts him off for giving away too much, and then he and Hermione join the champions’ opening dance.",
          "For the lake task, Krum transfigures his head into a shark’s. His teeth are too unwieldy to free Hermione safely, so he takes the sharp stone Harry passes him and cuts through her ropes. He brings her back to shore and invites her to visit him in Bulgaria over the summer."
        ],
        "lake"
      ],
      [
        "Ch. 28, 31, 35, 37",
        "A witness and a pawn",
        [
          "Krum takes Harry aside after the champions are shown the maze. He wants to ask about Hermione, and Harry assures him they are friends. He has just complimented Harry on his flying when Barty Crouch emerges from the forest, disoriented and asking for Dumbledore. Krum stays with him while Harry fetches help. When Dumbledore revives him, Krum thinks the older man attacked him. It was Crouch’s son, disguised as Moody, who stunned him and hid the murder of his father.",
          "The same man puts Krum under the Imperius Curse in the maze and makes him use the Cruciatus Curse on Cedric. Harry Stuns Krum. Cedric is reluctant to help the boy who just tortured him, but at Harry’s suggestion he sends up red sparks so the teachers can find Krum. After the tournament, and with Karkaroff gone, Krum explains that the students can sail the Durmstrang ship themselves. He asks for a private goodbye with Hermione, then parts on friendly terms with Harry and agrees to give Ron an autograph."
        ],
        "pitch"
      ]
    ]
  },
  "fleur": {
    "name": "Fleur Delacour",
    "line": "Her opinion of Harry changes when he brings her little sister back to shore.",
    "beats": [
      [
        "Ch. 16–18, 20",
        "A champion in her own right",
        [
          "The Goblet names Fleur as the Beauxbatons champion. While two of her schoolmates openly cry at being passed over, Fleur goes to join the other winners. She asks what a boy as young as Harry is doing there when he follows them in. Madame Maxime argues that a second Hogwarts champion is unfair, but the judges insist the choice is binding. At the wand inspection, Fleur tells Ollivander that the Veela hair in her wand came from her grandmother.",
          "She draws the Common Welsh Green for the first task. Her charm puts the dragon to sleep and she moves in to take its golden egg. A snore sets her skirt alight. Fleur puts out the flames and brings the egg back, having coaxed a dragon to sleep in the middle of the arena."
        ],
        "arena"
      ],
      [
        "Ch. 22–23, 26",
        "Gabrielle",
        [
          "Fleur goes to the Yule Ball with Roger Davies. He hangs on her words through dinner while she complains about the food and the decorations at Hogwarts and tells him how Beauxbatons does Christmas. Their evening continues outside in the grounds. By February her family is part of the tournament, with her little sister Gabrielle waiting under water as the hostage Fleur is meant to retrieve.",
          "Fleur enters the lake using a Bubble-Head Charm, but Grindylows overpower her and force her to turn back. On the bank, Madame Maxime has to hold her back from going after Gabrielle. Seeing Harry reach the surface with her sister, Fleur rushes to embrace her. She kisses Harry in thanks and then Ron, who helped bring Gabrielle in once he was awake. It takes the merpeople’s account of the rescue for the judges to understand why Harry was so late. His decision to wait for Gabrielle earns him extra credit."
        ],
        "lake"
      ],
      [
        "Ch. 31, 35, 37",
        "A contest cut short",
        [
          "Fleur sees Gabrielle again on the morning of the final task, when her mother and sister come to watch. Harry notices her looking with interest at Bill Weasley, who has come with his mother to support him. That evening Fleur has to wait for the other three champions to enter the maze before she can start. Harry hears her scream from another path. Barty Crouch later admits that he stunned her as she passed because he needed Harry to reach the Cup.",
          "Her tournament ends in the maze, but she is already making plans to return to Britain. Before the Hogwarts students leave, she runs over to say goodbye to Harry and tells him she hopes to find a job in England so she can improve her English. Ron hastens to assure her that she speaks it well."
        ],
        "pitch"
      ]
    ]
  },
  "winky": {
    "name": "Winky",
    "line": "She loses her home protecting a family whose secrets she still refuses to give up.",
    "beats": [
      [
        "Ch. 8–9, 35",
        "The empty seat",
        [
          "Winky is afraid of heights, but she sits in the Top Box and tells Harry she is keeping a seat for Mr Crouch. The seat beside her only looks empty. Crouch’s son, whom she has helped care for since his escape from Azkaban, is sitting under an Invisibility Cloak. She persuaded his father to let him see the match, and she has no idea he is fighting the Imperius Curse or that he steals Harry’s wand.",
          "When the riot starts, Winky uses magic to drag Barty away from the commotion. He holds her back long enough to cast the Dark Mark. Ministry spells stun them both, but Amos Diggory finds only Winky, with Harry’s wand in her hand. The wand is traced to the spell and Crouch searches the bushes himself. In front of the others, he threatens Winky with clothes for leaving the tent. She begs him to keep her and says nothing about his son."
        ],
        "wood"
      ],
      [
        "Ch. 21, 28",
        "A job without a home",
        [
          "Dobby brings Winky to Hogwarts, where Dumbledore gives them both work in the kitchens. She wears the clothes that mark her dismissal and takes no wages. She insists Mr Crouch is a good wizard and worries about how he will manage without her. She calls Ludo Bagman a bad wizard, but when Harry asks why she insists that a house-elf keeps her master’s secrets.",
          "By the trio’s next visit she is sitting by the fire, her clothes dirty and her work slipping. Dobby tells them she is drinking enough butterbeer to get drunk. Harry hopes she can tell him why Mr Crouch has stopped appearing at the tournament. Winky says he needs her and reminds them that he trusted her with his greatest secrets, then passes out without telling them what she knows."
        ]
      ],
      [
        "Ch. 35–36",
        "The secret revealed",
        [
          "Snape brings Winky to Moody’s office at Dumbledore’s request. She recognises Barty once the Polyjuice Potion has worn off and throws herself across his chest. As Dumbledore questions him, she begs Barty to stop telling them things that will get his father into trouble. The confession reveals how Winky nursed Barty back to health, pleaded for him to have small rewards and helped keep him hidden. It was her conversation with him that Bertha Jorkins overheard.",
          "When Barty admits he killed his father, Winky cries out and keeps sobbing as he celebrates Voldemort’s return. She is still with Barty after Dumbledore binds him and leaves to speak to Harry. After the Dementor takes Barty’s soul, Dumbledore sends Madam Pomfrey to help Winky and suggests that Dobby look after her."
        ],
        "office"
      ]
    ]
  },
  "voldemort": {
    "name": "Lord Voldemort",
    "line": "He needs Harry alive until the moment he can use Harry’s blood to rebuild his body.",
    "beats": [
      [
        "Ch. 1–2, 33, 35",
        "A plan in hiding",
        [
          "Voldemort tells the Death Eaters that he survives his rebounding curse without a body, hiding abroad and possessing animals. Once Wormtail finds him, he directs him in making a rudimentary body that gives him enough strength to travel. At the Riddle House, he still depends on Wormtail to feed him while they wait for the World Cup to end. Wormtail proposes using a different wizard for the plan, but Voldemort insists on Harry.",
          "Frank Bryce overhears enough to realise that they intend to kill someone, and Voldemort kills him when Nagini discovers him listening. Harry wakes with his scar hurting. Only later does the graveyard account explain how the plan takes shape. Voldemort breaks through a Memory Charm on Bertha Jorkins, learns of the Triwizard Tournament and discovers that a loyal Death Eater is still alive. He kills Bertha when he has taken the information he needs. Crouch’s confession supplies the identity of the servant Voldemort means to place at Hogwarts."
        ],
        "riddle"
      ],
      [
        "Ch. 29, 31–33, 35",
        "A body and an audience",
        [
          "Harry glimpses Voldemort punishing Wormtail in a dream and hears that a man is dead. By the time Harry and Cedric touch the Cup, Voldemort has kept the plot on course. His servant at Hogwarts turns the trophy into a Portkey to his father’s grave. Cedric arrives unexpectedly, and Voldemort orders Wormtail to kill him. He could use the blood of another enemy to regain a body, but chooses Harry’s so the protection Lily gave her son will run in his veins.",
          "Once restored, Voldemort presses the Dark Mark on Wormtail’s arm and summons the Death Eaters. He holds them to account for thirteen years of absence, torturing Avery when he begs forgiveness and praising the Lestranges for going to prison in his service. He lays out plans to recruit the Dementors and the giants, then turns to Harry. He touches Harry’s face and uses the Cruciatus Curse on him to show those watching how much power he has recovered."
        ],
        "grave"
      ],
      [
        "Ch. 33–36",
        "A witness escapes",
        [
          "Voldemort wants his followers to see him kill Harry in a duel. He forces Harry to bow and tortures him again, but Harry resists the Imperius Curse and takes cover behind a headstone. When Harry comes out fighting, his Disarming Charm meets Voldemort’s Killing Curse. Their wands share twin phoenix-feather cores, and the connection forces Voldemort’s wand to give up echoes of its recent spells. The figures of his victims, including Cedric and Harry’s parents, appear before the Death Eaters.",
          "Voldemort orders his followers to hold back while the wands are joined. The echoes crowd around him when Harry breaks free, giving Harry time to reach Cedric and summon the Cup. Voldemort’s insistence on killing Harry himself ends with that witness escaping to Hogwarts. Crouch’s confession backs up Harry’s account, but a Dementor brought by Fudge takes Crouch’s soul. With the Minister refusing to act on Harry’s testimony, Voldemort gains time to operate without an organised Ministry response."
        ],
        "grave"
      ]
    ]
  },
  "hagrid": {
    "name": "Rubeus Hagrid",
    "line": "The teacher who helps Harry face a dragon needs help facing his own students.",
    "beats": [
      [
        "Ch. 13, 15–16, 18–19, 21, 31, 35",
        "Dangerous creatures",
        [
          "Hagrid begins the year with crates of newly hatched Blast-Ended Skrewts and sets his fourth years to finding out what they eat. They grow big enough to drag pupils along on their leads, and his later attempt to settle the survivors into hibernation ends in a scramble around the pumpkin patch. One of those creatures eventually makes it into the maze as an obstacle for the champions.",
          "Hagrid also takes charge of the enormous Beauxbatons horses, with their appetite for single-malt whisky, and takes a shine to Madame Maxime. He is one of the first adults to believe Harry about the Goblet. Before the first task he asks Harry to come to his hut in his Invisibility Cloak, then takes Maxime to see the dragons Charlie Weasley and the other handlers have brought. Harry gets a look at the Horntail he’ll face. Crouch later tells Harry he prompted Hagrid to show him the dragons."
        ],
        "arena"
      ],
      [
        "Ch. 21, 23–24, 26",
        "A confidence made public",
        [
          "In the garden at the Yule Ball, Hagrid tells Madame Maxime about his giant mother and the father who raised him after she left. He assumes they have a childhood experience in common. Maxime takes offence at the suggestion that she has giant ancestry and walks away. Hagrid has already let Rita Skeeter interview him about his teaching. She overhears what he tells Maxime, names his mother as Fridwulfa and prints it alongside claims that pupils have been injured in his lessons.",
          "Grubbly-Plank takes over his classes while Hagrid stays shut in his hut. Harry, Ron and Hermione get through the door when Dumbledore visits. Dumbledore has letters from people who want Hagrid to stay, and Harry tells him that he cares about him and wants him back. Hagrid shows them a picture of his father and recalls his advice about being himself. When he returns to class, he follows Grubbly-Plank’s lesson on unicorns with two foals of his own."
        ],
        "hut"
      ],
      [
        "Ch. 28, 36–37",
        "A change of duty",
        [
          "By spring Hagrid has the fourth years working with Nifflers, which dig for buried leprechaun gold. When Hermione starts getting vicious letters, he advises her to stop opening them. He’s had enough of his own to know what might be inside. Later, Dumbledore calls him to the forest after finding Krum unconscious. Hagrid fetches Karkaroff and pins him against a tree when the Durmstrang headmaster spits at Dumbledore’s feet. Dumbledore tells Hagrid to let him go and walk Harry back to the castle.",
          "After Cedric’s death, Hagrid tells Harry he has expected Voldemort to return for years. Harry has done as much as James would have done, he says, and gets him to smile for the first time in days. The extra cup in his hut tells Harry that Madame Maxime is visiting again. Hagrid is keeping their summer assignment from Dumbledore quiet, though he says he has nearly persuaded her to go with him."
        ],
        "hut"
      ]
    ]
  },
  "sirius": {
    "name": "Sirius Black",
    "line": "Distance and a fugitive’s life cannot stop him trying to be the adult Harry can turn to.",
    "beats": [
      [
        "Ch. 2, 14–15, 18–19, 23",
        "A godfather comes closer",
        [
          "When Harry wakes with his scar burning, he writes to Sirius, the adult he trusts to take it seriously. Sirius is disturbed enough by the scar pain to fly north. He is also following the news about the missing Bertha Jorkins. Harry tries to call him off by playing down the pain, but the next letter comes by Hedwig instead of a tropical bird. Sirius is already back in Britain, and he asks Harry to keep him informed.",
          "After the Goblet chooses Harry, Sirius arranges to speak to him late at night through the Gryffindor common room fire. He tells Harry that Karkaroff went to Azkaban for serving Voldemort and bought his freedom by naming other Death Eaters. He also thinks Moody’s presence at Hogwarts could be a sign that Dumbledore expects danger. Ron comes down the stairs before Sirius can explain how he would tackle a dragon. His Christmas letter congratulates Harry on getting past the Horntail and explains that he would have targeted the dragon’s eyes."
        ],
        "tower"
      ],
      [
        "Ch. 26–31, 35",
        "Questions in hiding",
        [
          "Sirius waits for Harry, Ron and Hermione above Hogsmeade in a cave he shares with Buckbeak on Dumbledore’s advice. He has been living on rats and tucks into the food they bring. When Harry describes the Dark Mark at the World Cup, Sirius suggests somebody took the wand in the Top Box. Hearing how Crouch dismissed Winky, Sirius recalls how Crouch authorised harsh treatment of suspects, sent Sirius to Azkaban without a trial and then condemned his own son to the same prison. Sirius saw the boy’s parents visit and believed the burial he witnessed afterwards was Barty’s. Crouch’s confession later reveals that the person buried was his mother.",
          "Sirius asks Ron to see what Percy knows about Crouch and Bertha Jorkins, whose memory for gossip was sharp when he knew her. He asks Harry to address his letters to Snuffles. Once Crouch disappears and Krum is attacked, Sirius tells Harry to stay inside the castle and report anything strange to Dumbledore. As the last task approaches, the letters come daily."
        ],
        "village"
      ],
      [
        "Ch. 35–36",
        "At Harry’s side",
        [
          "Dumbledore sends McGonagall to fetch the large black dog waiting in Hagrid’s pumpkin patch. Back in human form in Dumbledore’s office, Sirius is already agitated when Harry arrives. He wants his godson to rest before going through what happened. Dumbledore asks Harry to tell them while he can, and Sirius stays beside him as Harry describes the graveyard, at one point gripping his shoulder.",
          "Sirius changes back into a dog to watch over Harry in the hospital wing, where he growls when Fudge dismisses Harry’s account. Once Fudge leaves, Dumbledore asks Sirius to show himself and to shake hands with Snape. Both men do so reluctantly. Dumbledore sends Sirius to warn Remus Lupin, Arabella Figg and Mundungus Fletcher, then to lie low at Lupin’s. He promises Harry that he’ll see him soon, squeezes his hand and leaves in dog form."
        ],
        "infirmary"
      ]
    ]
  },
  "senior": {
    "name": "Barty Crouch Sr.",
    "line": "The official who insists on rules has spent years hiding the consequences of breaking them.",
    "beats": [
      [
        "Ch. 7–9, 27, 30, 35",
        "A public example",
        [
          "At the World Cup campsite, Crouch is all business with Bagman and calls his attentive assistant Percy by the wrong name. Hours later, he helps the Ministry respond to the riot. When Winky is found with the wand used to cast the Dark Mark, Crouch threatens her with dismissal for leaving the tent. Hermione protests, unaware that Crouch has felt his unconscious son in the bushes and is waiting for the other officials to leave before retrieving him.",
          "In the cave above Hogsmeade, Sirius gives Harry a measure of what the elder Crouch once stood to gain. He had given Aurors sweeping powers to pursue Death Eaters and won enough public support to be a serious prospect for Minister. Then his own son went on trial. People began asking how a man who had missed what was happening in his own house could be trusted to run the Ministry.",
          "Sirius remembers Crouch as a man who sends his own son to Azkaban, and Harry sees the sentence in the Pensieve. Only the son’s confession connects the trial to the campsite. Crouch honours his dying wife’s wish to take their son’s place in prison, then confines him at home under the Imperius Curse. When Bertha Jorkins discovers his secret, he erases her memory of it. He lets his son out for the World Cup at Winky’s urging and dismisses her after the boy obtains a wand and nearly escapes."
        ],
        "wood"
      ],
      [
        "Ch. 17, 23, 25–26, 35",
        "Disappearing from duty",
        [
          "When the Goblet names Harry, Crouch tells the judges that the rules bind every chosen champion to compete. His usual clipped certainty makes the ruling sound entirely in character. His son later reveals that Voldemort has already put Crouch under the Imperius Curse and is making him carry on with his Ministry work. Crouch’s reputation for following the rules helps the tournament continue as planned.",
          "As Crouch begins to fight the curse, Voldemort keeps him at home and makes him write to the Ministry saying he is ill. Percy takes his place at the Yule Ball and judges the second task, proud to have his superior’s confidence. When the Marauder’s Map appears to place Crouch in Snape’s office despite his supposed illness, Harry assumes it means the official. The map gives the same name for his son, who is looking for supplies for his disguise."
        ],
        "hall"
      ],
      [
        "Ch. 28–29, 35",
        "One last attempt",
        [
          "Crouch escapes Wormtail’s watch and makes for Hogwarts to tell Dumbledore what he knows. Harry and Viktor Krum find him at the edge of the Forest, dishevelled and dictating instructions to a tree as though Percy were standing there. In brief moments of clarity, he begs Harry to fetch Dumbledore. He mentions Bertha Jorkins, his son and Voldemort’s growing strength, blaming himself as he struggles to make Harry understand.",
          "Harry leaves Krum with him and brings Dumbledore back to find Krum stunned and Crouch gone. In the next chapter, Harry dreams of Voldemort telling Wormtail that a man is dead. The confession finally establishes what happened in the interval. Crouch’s son spots him on the Marauder’s Map, waits until Harry leaves and kills his father. Later he turns the body into a bone and buries it in the freshly dug ground outside Hagrid’s cabin."
        ],
        "forest"
      ]
    ]
  },
  "moody": {
    "name": "Alastor Moody",
    "line": "The real teacher never reaches his first lesson. Someone else spends the year using his authority.",
    "beats": [
      [
        "Ch. 11–12, 35",
        "The attack before term",
        [
          "Moody is due to start a teaching job at Hogwarts when neighbours hear a disturbance at his house and call the Muggle police. At the Burrow, Amos Diggory asks Arthur Weasley to deal with the uproar before it harms Moody’s prospects. The report about dustbins attacking intruders sounds plausible to people who know the retired Auror’s reputation for seeing threats everywhere.",
          "Crouch’s confession reveals who Moody is fighting that night. Crouch and Wormtail attack him at home and subdue him after a struggle. Crouch takes his hair, his wooden leg and his magical eye, then sets the dustbins moving to explain the noise. By the time Arthur arrives, the man who tells him about prowlers is already wearing Moody’s face. When Dumbledore introduces the new teacher at the start of term, Moody himself is locked in the trunk that his attacker brings to Hogwarts."
        ]
      ],
      [
        "Ch. 35",
        "A prisoner in his own office",
        [
          "After the impostor takes Harry away from the maze, Dumbledore realises that the real Moody would keep the boy in Dumbledore’s sight after such an attack. Dumbledore, McGonagall and Snape intervene in the office before the impostor can kill Harry. The seventh lock of the trunk opens onto a deep room where Moody lies stunned and weak. His wooden leg and magical eye are missing, and his hair has been cut in patches.",
          "Moody’s captor keeps him alive under the Imperius Curse to supply fresh hair for Polyjuice Potion and to answer questions about his past and habits. Even Moody’s practice of drinking only from his own flask helps preserve the disguise, since no one expects to inspect what is inside. Dumbledore covers the freezing Auror with a cloak and waits for the potion to wear off the man upstairs. Harry recognises Barty Crouch Jr from the Pensieve."
        ],
        "office"
      ],
      [
        "Ch. 36–37",
        "A long recovery",
        [
          "In the hospital wing Harry sees Moody recuperating from his imprisonment. By the Leaving Feast the Auror has his wooden leg and magical eye back and takes his place at the staff table. He still jumps whenever someone speaks to him.",
          "It is the first chance Harry has had to watch the real Moody go about an ordinary evening. He knows the sound of the man’s voice, the thump of his leg and the way his eye swivels in its socket. Every conversation he remembers having with the man who taught him to resist the Imperius Curse was with the prisoner’s captor."
        ],
        "infirmary"
      ]
    ]
  },
  "rita": {
    "name": "Rita Skeeter",
    "line": "She trades in secrets until Hermione discovers how she gets them.",
    "beats": [
      [
        "Ch. 10, 13, 18–19",
        "Manufacturing a hero",
        [
          "Rita’s World Cup report makes the riot a public embarrassment for the Ministry. She puts the Dark Mark and the lack of arrests in print and implies Arthur Weasley is concealing deaths after declining to tell her more. When the trouble at Moody’s house makes the paper, she uses that too to question the Ministry’s competence.",
          "Rita comes to Hogwarts to cover the weighing of the wands and draws Harry into a broom cupboard. She asks about his dead parents and lets the Quick-Quotes Quill supply the emotion while Harry tries to correct her. Dumbledore interrupts to bring Harry back to the ceremony. The article all but abandons the tournament for a sentimental account of Harry’s life. It leaves Cedric out entirely and misspells the other two champions’ names. Rita also casts Hermione as Harry’s girlfriend, giving students another reason to taunt both of them."
        ],
        "burrow"
      ],
      [
        "Ch. 21, 23–24, 26–28, 37",
        "The price of gossip",
        [
          "Rita approaches Hagrid on the grounds while he is trying to contain the Skrewts and arranges an interview. Her biggest detail comes from the Yule Ball, where Hagrid privately tells Madame Maxime that his mother was a giant. Rita uses the disclosure to suggest Dumbledore has put his students at risk. Draco supplies complaints about the lessons, and Hagrid withdraws to his hut. When Harry and Hermione confront Rita in Hogsmeade, she defends the story as the public’s right to know.",
          "Her next piece, in Witch Weekly, claims Hermione is playing Harry and Krum against each other and uses Pansy Parkinson to float the idea of love potions. Rita even knows that Krum invited Hermione to visit Bulgaria, something he told her out of earshot after the lake task. The story brings Hermione a stream of hostile letters. One envelope contains bubotuber pus that raises painful boils on her hands."
        ],
        "hut"
      ],
      [
        "Ch. 29, 31, 36–37",
        "Caught at the window",
        [
          "On the morning of the last task, Rita’s article presents Harry as unstable and dangerous. She treats the pain that wakes him in Divination as attention-seeking and uses his ability to speak Parseltongue to cast suspicion on him. The article gives Fudge something to cite when he dismisses Harry’s testimony. It also gives Hermione a clue, since Rita has reported yet another exchange she had no apparent way to hear.",
          "On the train home, Hermione produces a glass jar and explains that Rita is an unregistered Animagus who can turn into a beetle. The disguise lets Rita get past Dumbledore’s ban, and Draco has been feeding her information. Hermione catches Rita on the hospital wing windowsill the night Harry returns and points out the markings around her antennae that match her spectacles. She keeps Rita in a charmed jar until she can let her go in London. If Rita writes again within a year, Hermione will report her."
        ],
        "infirmary"
      ]
    ]
  },
  "ginny": {
    "name": "Ginny Weasley",
    "line": "When the invitation she once wanted becomes possible, she has already given someone else her word.",
    "beats": [
      [
        "Ch. 5–6, 8–10",
        "A family trip",
        [
          "Before the World Cup, Ginny gives Ron’s little owl the name Pigwidgeon. The bird takes to it, and Ron is left calling him Pig for short. On the morning of the match, Ginny sets out with the others before dawn and climbs Stoatshead Hill to catch the Portkey. At the stadium she joins the family in the Top Box to watch Ireland play Bulgaria. She stays up talking Quidditch with the others afterwards until she falls asleep at the table.",
          "The family trip breaks up abruptly when masked wizards march between the tents, carrying a Muggle family above them. Arthur and the older boys go to help the Ministry, while Fred takes Ginny by the hand into the woods. She and the twins lose sight of Harry, Ron and Hermione in the dark. By the time they are all back at the Burrow, their mother has already read about the attack and is relieved to count everyone home."
        ],
        "camp"
      ],
      [
        "Ch. 22–23, 31",
        "Her own answer",
        [
          "Ginny is a third year, so getting into the Yule Ball depends on an invitation from an older student. When Ron makes fun of Neville for asking Hermione, Ginny sticks up for him. When Ron and Harry are still looking for partners and Ron suggests she could go with Harry, Ginny tells them she has agreed to go with Neville. She looks miserable as she says it, but keeps the arrangement she made with him.",
          "On Christmas night, Ginny gets to join the older pupils. She and Neville take to the floor once the champions have opened the dancing. From across the room, Harry can see Neville repeatedly tread on Ginny’s feet.",
          "On the day of the final task, Ginny joins Fred and George at the Gryffindor table with Harry, Bill and their mother. For Harry, lunch with the Weasleys feels so much like being back at the Burrow that he briefly forgets what he has to face that evening."
        ],
        "hall"
      ]
    ]
  },
  "dobby": {
    "name": "Dobby",
    "line": "A free elf makes his own living, supports Winky and unwittingly helps Crouch’s plan.",
    "beats": [
      [
        "Ch. 8, 21, 23",
        "Paid work",
        [
          "Since gaining his freedom, Dobby has travelled the country looking for paid work. Other households lose interest when he asks for pay. After the World Cup he meets Winky, who needs a new place, and the two come to Hogwarts. Dumbledore hires them both. Dobby turns down ten Galleons a week and weekends off and settles on a Galleon a week and one day off a month. Dumbledore even gives him permission to speak his mind about his employer. It takes Harry pulling him away from a table to stop him punishing himself for speaking ill of the Malfoys.",
          "On Christmas morning Dobby wakes Harry with socks he has knitted himself from wool he bought with his wages, one with broomsticks on it and the other with Snitches. Harry gives him a pair of mustard-coloured socks, and Ron adds socks and a jumper. Delighted, Dobby takes his presents back to the kitchens, where the elves are getting ready for the Yule Ball."
        ],
        "tower"
      ],
      [
        "Ch. 26, 35",
        "The last-minute rescue",
        [
          "Dobby finds Harry asleep among the library books just before the second task. He wakes him, tells him the merpeople have Ron and pushes him to hurry to the lake. He has taken gillyweed from Snape’s private stores because it will let Harry breathe underwater. Harry reaches the shore just in time and uses it to bring back Ron and Fleur’s sister Gabrielle.",
          "Dobby has heard enough to believe Ron is in danger. After the last task, Crouch admits he counted on exactly that reaction. When Harry failed to ask Neville for help with the task, Crouch arranged for Dobby to overhear him telling McGonagall about gillyweed. Dobby supplies the help Harry needs, and in doing so keeps him in the tournament for Crouch."
        ],
        "lake"
      ],
      [
        "Ch. 27–28, 36",
        "Loyalty by choice",
        [
          "The trio buy Dobby socks in Hogsmeade to thank him for the gillyweed and bring them down to the kitchens. He is delighted by the gift. When Hermione asks about Winky, he points to the fire, where she sits in dirty clothes with a bottle of butterbeer. Dobby explains how strongly it affects elves. He has tried to persuade her that she belongs at Hogwarts now, but she still thinks of Mr Crouch as her master.",
          "Dobby objects when Winky accuses Harry of prying, but he shrinks from being held up as an example when Hermione argues with the other elves about their rights. He has made his own terms with Dumbledore and asks Hermione to leave him out of the argument. After Crouch’s confession, Dumbledore tells Madam Pomfrey that he thinks Dobby will look after Winky."
        ]
      ]
    ]
  },
  "wormtail": {
    "name": "Peter Pettigrew",
    "line": "Fear drives him back into service. Voldemort makes him pay for the protection he seeks.",
    "beats": [
      [
        "Ch. 1, 33",
        "A servant in hiding",
        [
          "Driven out of hiding, Wormtail follows reports from other rats to find Voldemort in Albania. He encounters Bertha Jorkins at an inn on the edge of the forest, where recognition could expose him as alive. He persuades her to leave the inn with him, overpowers her and brings her to Voldemort. The information his master extracts from her gives them an opportunity to use the Triwizard Tournament to reach Harry.",
          "Wormtail follows Voldemort’s instructions to give him a temporary body and keeps it alive with regular feedings. At the Riddle House he proposes using someone easier to reach than Harry. Voldemort hears the suggestion as an attempt to get out of serving him and reminds Wormtail that he has nowhere else to go. Wormtail can suggest a change of plan, but he has little room to argue with the person he has turned to for protection."
        ],
        "riddle"
      ],
      [
        "Ch. 11, 28–29, 35",
        "An accomplice",
        [
          "Wormtail helps Voldemort overpower Barty Crouch Sr and free his son. He and the younger Crouch then go to Moody’s house with Polyjuice Potion ready. Moody puts up a fight, but they overpower him and shut him inside his trunk in time for Crouch to face Arthur Weasley in disguise. While Crouch takes up the teaching post, Wormtail goes back to care for Voldemort and to guard the captive father.",
          "When the older Crouch shakes off enough of the Imperius Curse to escape, Wormtail fails to stop him. Harry sees the punishment in a dream. Voldemort knows that the man is dead and his plan can proceed, but he still subjects Wormtail to the Cruciatus Curse. Crouch’s confession later explains which prisoner gets away and how close Wormtail comes to letting the story reach Dumbledore."
        ],
        "office"
      ],
      [
        "Ch. 32–34",
        "A terrible reward",
        [
          "Wormtail approaches the two boys beside the grave with Voldemort in his arms. At his master’s order, he kills Cedric with Voldemort’s wand and ties Harry to a headstone. He uses bone from the grave and blood from Harry in the potion that restores Voldemort, cutting off his own right hand for the portion that has to come from a servant.",
          "When Voldemort asks him to hold out his arm, Wormtail expects relief. Voldemort wants the arm with the Dark Mark and leaves him bleeding while the Death Eaters gather. Only after publicly questioning Wormtail’s loyalty does Voldemort give him a silver hand powerful enough to crush a twig to powder. Wormtail kneels to thank him and promises continued loyalty. His first use of that hand on Voldemort’s orders is to cut Harry’s bonds for the duel."
        ],
        "grave"
      ]
    ]
  },
  "draco": {
    "name": "Draco Malfoy",
    "line": "Draco uses his family’s influence and the rivalry between houses to turn classmates against Harry.",
    "beats": [
      [
        "Ch. 8–9, 33",
        "At the World Cup",
        [
          "Draco takes his seat with his parents in the Top Box, where the Minister greets the family as honoured guests. He has his father beside him when Lucius makes a pointed remark about how much the Weasleys’ tickets must have cost. Later, while people run from the masked wizards terrorising the campsite, Draco leans against a tree and watches others hurry past.",
          "When Harry, Ron and Hermione come through the woods, Draco tells Hermione what the masked wizards might do if they spot her. He uses her Muggle parentage to frighten her and refuses to say where his parents are. Ron suspects Draco knows who is involved. Harry gets a firmer answer months later in the graveyard, when Voldemort addresses Lucius by name and remembers how quickly he fled at the sight of the Dark Mark."
        ],
        "wood"
      ],
      [
        "Ch. 13, 35",
        "An unexpected punishment",
        [
          "Draco brings a newspaper story about the trouble at Moody’s house to the entrance hall and reads it aloud to humiliate Ron about his father. Harry answers with a jibe about Narcissa. Draco casts at Harry after Harry turns his back. The new Defence Against the Dark Arts teacher intervenes and turns Draco into a white ferret.",
          "Moody bounces him on the stone floor and tells him how he feels about attacks from behind. McGonagall restores Draco to his own shape, shaken, and tells Moody that Transfiguration is no way to punish a student. Draco mutters about his father, which only prompts Moody to say he knows Lucius already. He takes Draco off to see Snape. Months later, the school’s new teacher is exposed as Barty Crouch Jr., a Death Eater who has spent the year wearing Moody’s face."
        ],
        "entrance"
      ],
      [
        "Ch. 18, 23–24, 27, 31, 37",
        "A campaign against Harry",
        [
          "With Hufflepuff angry that Harry is competing alongside Cedric, Draco gives the resentment something everyone can wear. His badges proclaim Cedric’s claim to be the Hogwarts champion, then change to an insult about Harry at a touch. The row outside Potions turns into a duel. Draco’s spell hits Hermione and enlarges her front teeth. Snape sends Goyle for treatment, pretends Hermione’s appearance has barely changed and leaves her to the Slytherins’ laughter.",
          "At the Yule Ball Draco arrives with Pansy Parkinson. For once he has trouble finding something to say about Hermione when he sees her with Krum. By January he has a fresh target. When Professor Grubbly-Plank takes over Hagrid’s lessons, Draco delights in showing Harry the article that has driven Hagrid into seclusion.",
          "Draco’s circle gives Rita Skeeter material to use against both friends. Pansy helps the story about Hermione’s supposed love potions along, and Draco gives Rita Harry’s ability to speak to snakes as evidence for an article questioning his stability. Near the third task, Ron sees Draco talking into his hand with Crabbe and Goyle keeping watch. On the train, Hermione explains who was listening. Draco and his friends knew the beetle was Rita and had been helping her get past the school’s ban on her visits."
        ],
        "potions"
      ],
      [
        "Ch. 33, 36–37",
        "The journey home",
        [
          "At the Leaving Feast, Dumbledore names Voldemort as the man responsible for Cedric’s death and asks the pupils to acknowledge Harry’s courage. Draco stays in his seat with his friends. Harry has already heard Voldemort welcome Lucius back to the Death Eaters. The Minister accepts Lucius’s standing as reason to dismiss Harry’s account, while Draco treats the return as a reason to threaten Harry in person.",
          "On the train, he comes into Harry’s compartment with Crabbe and Goyle and tells the three friends that they have picked the losing side. He holds up Cedric’s death as the first of more to come. Fred and George are in the corridor behind him. Their spells meet the ones from Harry, Hermione and Ron, and the travellers dump Draco and his two friends outside the compartment."
        ]
      ]
    ]
  }
};
