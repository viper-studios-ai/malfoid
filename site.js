const cast = [
  {
    id: 'draconia-malfoy', name: 'Draconia Malfoy', role: 'Slytherin',
    bio: 'A gifted Potions student with a taste for mischief. Her rivalry with Harry grows into affection, forcing her to reckon with the opinions she inherited from her father.',
    expression: 'wearing a mischievous smirk'
  },
  {
    id: 'harry-potter', name: 'Harry Potter', role: 'Gryffindor',
    bio: 'The only child of James and Lily Potter, Harry became known as the Boy Who Lived after surviving Voldemort’s attack as a baby. At Hogwarts he plays Seeker for Gryffindor. In the series, his rivalry with Draconia gives way to a blossoming relationship.',
    expression: 'in scarfless Gryffindor robes with a steady gaze'
  },
  {
    id: 'mei-hawthorne', name: 'Mei Hawthorne', role: 'Slytherin',
    bio: 'Draconia’s sharp-eyed roommate has heard every excuse about Potter. She sees through the performance and still shows up when Draconia needs help.',
    expression: 'with one eyebrow raised in knowing amusement'
  },
  {
    id: 'ginny-weasley', name: 'Ginny Weasley', role: 'Gryffindor',
    bio: 'The youngest Weasley and Arthur and Molly’s only daughter, Ginny grows into a confident Gryffindor and a skilled Quidditch player. She plays both Chaser and Seeker for her house.',
    expression: 'with her chin up and a defiant stare'
  },
  {
    id: 'lucius-malfoy', name: 'Lucius Malfoy', role: 'Malfoy family',
    bio: 'A former Slytherin prefect, Lucius heads the wealthy Malfoy family. His belief in pure-blood supremacy draws him to Voldemort’s Death Eaters. After Voldemort’s first defeat, he avoids prison by claiming he acted under the Imperius Curse.',
    expression: 'with an icy look of disapproval',
    prop: { id: 'lucius-cane', name: 'Download cane prop sheet' }
  },
  {
    id: 'narcissa-malfoy', name: 'Narcissa Malfoy', role: 'Malfoy family',
    bio: 'Born into the House of Black, Narcissa is the youngest sister of Bellatrix Lestrange and Andromeda Tonks. She marries Lucius Malfoy and shares his belief in blood purity. When Voldemort threatens her family, she puts their safety first.',
    expression: 'with a composed, formal smile'
  },
  {
    id: 'sirius-black', name: 'Sirius Black', role: 'Harry’s godfather',
    bio: 'A Gryffindor and one of the Marauders, Sirius rejects his family’s belief in blood purity and becomes Harry Potter’s godfather. Framed by Peter Pettigrew, he spends twelve years in Azkaban before escaping in his Animagus form, a large black dog.',
    expression: 'with a weary, reassuring look'
  },
  {
    id: 'ron-weasley', name: 'Ron Weasley', role: 'Gryffindor',
    bio: 'Ron grows up at the Burrow as the youngest son of Arthur and Molly Weasley. Sorted into Gryffindor, he becomes one of Harry’s closest friends alongside Hermione. He later serves as a prefect and plays Keeper for Gryffindor.',
    expression: 'caught in a look of open surprise'
  },
  {
    id: 'hermione-granger', name: 'Hermione Granger', role: 'Gryffindor',
    bio: 'A Muggle-born witch, Hermione joins Gryffindor and excels in nearly every subject at Hogwarts. Her appetite for learning leads her to take extra classes with a Time-Turner. She becomes one of Harry and Ron’s closest friends.',
    expression: 'with a focused, appraising look'
  },
  {
    id: 'theodore-nott', name: 'Theodore Nott', role: 'Yule Ball escort',
    bio: 'Narcissa introduces Theodore as Draconia’s escort and a possible future match. His ideas about what she should do after Hogwarts quickly put her on guard.',
    expression: 'with an eager, slightly uneasy smile'
  },
  {
    id: 'rubeus-hagrid', name: 'Rubeus Hagrid', role: 'Care of Magical Creatures professor',
    bio: 'A half-giant wizard and Hogwarts gamekeeper, Hagrid introduces Harry to the wizarding world. Dumbledore helped him stay at Hogwarts after Tom Riddle framed him and he was expelled. Hagrid later becomes the Care of Magical Creatures professor.',
    expression: 'with a broad, warm grin'
  },
  {
    id: 'buckbeak', name: 'Buckbeak', role: 'Hippogriff',
    bio: 'The proud hippogriff at the center of Hagrid’s lesson. A duel in the paddock leaves Draconia injured and puts Buckbeak’s fate in Lucius’s hands.',
    expression: 'with a wary tilt of the head'
  }
];

const episodes = [
  {
    title: 'A Prank Backfires', runtime: '2:55', id: 'fTZsk39zj-0',
    outline: 'Draconia’s prank on her roommate Mei leaves her with cat ears. Seeing Harry laugh with Ginny only makes matters worse. After a crash at Quidditch, Draconia catches Harry outside the hospital wing.'
  },
  {
    title: 'A Different Approach', runtime: '4:10', id: 'I2TFVXfvHjA',
    outline: 'Lucius orders Draconia to stay away from Harry. She turns up in Potions anyway and offers to tutor him. A disastrous brew, a hair swap and a successful Draught of Peace bring them close enough to almost kiss before Ginny leaves.'
  },
  {
    title: 'The Hippogriff Lesson', runtime: '3:55', id: '4epGjEtVJLw',
    outline: 'Hagrid introduces the class to Buckbeak. Draconia and Ginny’s argument turns into a duel in the paddock. Buckbeak strikes Draconia, and Harry goes to her aid.'
  },
  {
    title: 'The Man in the Woods', runtime: '8:06', id: 'TBOrRa1_3-w',
    outline: 'After the accident, Lucius warns his daughter about Harry. Draconia learns that Harry has been meeting Sirius Black in secret. His account of Harry’s parents makes her rethink her father’s version of their history.'
  },
  {
    title: 'Let’s Go with the Emerald', runtime: '10:33', id: '6N93Y3RJvE0',
    preserveThumbnailFraming: true,
    outline: 'Draconia tells Harry how she feels. He forgives her and asks to stay friends. Narcissa has already arranged for Theodore Nott to escort her to the Yule Ball, and the celebrations at the Quidditch World Cup end in a campsite raid.'
  }
];

function element(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content) node.textContent = content;
  return node;
}

function download(id, title, label) {
  const link = element('a', 'text-link', title);
  link.href = 'assets/sheets/' + id + '.png';
  link.download = id + '.png';
  link.setAttribute('aria-label', label);
  return link;
}

function castCard(character, featured) {
  const card = element('article', 'cast-card');
  const frame = element('div', 'portrait-frame');
  const portrait = element('img', 'portrait');
  portrait.src = 'assets/portraits/' + character.id + '.webp';
  portrait.alt = character.name + ' ' + character.expression;
  portrait.width = 768;
  portrait.height = 768;
  portrait.loading = featured ? 'eager' : 'lazy';
  portrait.decoding = 'async';
  frame.append(portrait);

  const copy = element('div', 'character-copy');
  const actions = element('div', 'sheet-links');
  actions.append(download(character.id, 'Download character sheet', 'Download character sheet for ' + character.name));
  if (character.prop) {
    actions.append(download(character.prop.id, character.prop.name, 'Download Lucius Malfoy’s cane prop sheet'));
  }
  copy.append(
    element('p', 'role', character.role),
    element('h3', '', character.name),
    element('p', 'bio', character.bio),
    actions
  );
  card.append(frame, copy);
  return card;
}

function youtubeLink(id, className, title) {
  const link = element('a', className, title);
  link.href = 'https://www.youtube.com/watch?v=' + id;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  return link;
}

function episodeCard(episode, index) {
  const number = index + 1;
  const card = element('article', 'episode-card');
  const thumbnail = youtubeLink(episode.id, 'episode-image');
  if (episode.preserveThumbnailFraming) thumbnail.classList.add('episode-image-uncropped');
  thumbnail.setAttribute('aria-label', 'Watch episode ' + number + ' on YouTube');
  const image = element('img');
  image.src = 'assets/episodes/episode-' + number + '.webp';
  image.alt = '';
  image.width = 640;
  image.height = 360;
  image.loading = 'lazy';
  image.decoding = 'async';
  thumbnail.append(image);

  const copy = element('div', 'episode-copy');
  const watch = youtubeLink(episode.id, 'text-link', 'Watch on YouTube');
  watch.setAttribute('aria-label', 'Watch episode ' + number + ', ' + episode.title + ', on YouTube');
  copy.append(
    element('p', 'episode-meta', 'Episode ' + number + ' · ' + episode.runtime),
    element('h3', '', episode.title),
    element('p', 'outline', episode.outline),
    watch
  );
  card.append(thumbnail, copy);
  return card;
}

document.querySelector('#featured-cast').append(...cast.slice(0, 2).map(character => castCard(character, true)));
document.querySelector('#supporting-cast').append(...cast.slice(2).map(character => castCard(character, false)));
document.querySelector('#episode-list').append(...episodes.map(episodeCard));
