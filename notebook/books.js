'use strict';

// The GitHub Pages landing page opens Book Three by default.
const thirdYear = new URLSearchParams(location.search).get('book') !== '4';
const bookNumber = thirdYear ? 3 : 4;
const bookLabel = 'Book ' + bookNumber;
const cameraKey = thirdYear ? 'notebook-camera-3' : 'notebook-camera';
const bookFour = {places: fourthYearPlaces, people: fourthYearPeople, bookSegments: fourthYearSegments};
const {places, people, bookSegments} = thirdYear ? bookThree : bookFour;
const bookLinks = document.querySelectorAll('.book-switch a');

function showBookTitle() {
  document.getElementById('book-atlas').dataset.year = bookNumber;
  const title = document.getElementById('book-title');
  const ending = document.createElement('em');
  ending.textContent = thirdYear ? 'Azkaban' : 'Fire';
  title.append(thirdYear ? 'Prisoner of ' : 'Goblet of ', ending);
  document.title = title.textContent + ' · Malfoid story planner';
  document.getElementById('notebook-home').href = '?book=' + bookNumber;
  document.getElementById('book-legend').textContent = bookLabel;
  for (const link of bookLinks) {
    if (Number(link.dataset.book) === bookNumber) link.setAttribute('aria-current', 'page');
  }
  if (thirdYear) {
    const [lexicon, guide] = document.querySelectorAll('.references a');
    lexicon.href = 'https://www.hp-lexicon.org/source/the-harry-potter-novels/pa/';
    guide.href = 'https://en.wikibooks.org/wiki/Muggles%27_Guide_to_Harry_Potter/Books/Prisoner_of_Azkaban';
    document.querySelector('.legend .place').parentElement.hidden = true;
  }
}

// Let readers follow a shared place or person across school years.
function updateBookLinks(tab, place, person) {
  for (const link of bookLinks) {
    const target = link.dataset.book === '3' ? bookThree : bookFour;
    let route = '';
    if (tab === 'notes') route = '#notes';
    if (tab === 'characters') {
      const otherName = {peter: 'wormtail', wormtail: 'peter'}[person];
      const id = Object.hasOwn(target.people, person) ? person : otherName || 'harry';
      route = '#characters/' + id;
    }
    if (tab === 'locations' && Object.hasOwn(target.places, place) && place !== 'hall') route = '#locations/' + place;
    link.href = '?book=' + link.dataset.book + route;
  }
}
showBookTitle();
