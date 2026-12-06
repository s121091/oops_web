(() => {
  'use strict';

  const ANIMALS = [
    {
      name: 'Giant Panda',
      img: 'images/giant-panda.jpg',
      alt: 'Giant Panda eating bamboo',
      url: 'https://en.wikipedia.org/wiki/Giant_panda'
    },
    {
      name: 'Procyon Lotor (Raccoon)',
      img: 'images/procyon-lotor.jpg',
      alt: 'Raccoon (Procyon lotor) looking forward',
      url: 'https://en.wikipedia.org/wiki/Raccoon'
    },
    {
      name: 'Arctic Fox',
      img: 'images/arctic-fox.jpg',
      alt: 'White Arctic Fox in snowy habitat',
      url: 'https://en.wikipedia.org/wiki/Arctic_fox'
    },
    {
      name: 'Quokka',
      img: 'images/quokka.jpg',
      alt: 'Smiling Quokka marsupial',
      url: 'https://en.wikipedia.org/wiki/Quokka'
    },
    {
      name: 'Sea Otter',
      img: 'images/sea-otter.jpg',
      alt: 'Sea Otter floating in water',
      url: 'https://en.wikipedia.org/wiki/Sea_otter'
    },
    {
      name: 'Adélie Penguin',
      img: 'images/adelie-penguin.jpg',
      alt: 'Adélie Penguin standing on ice',
      url: 'https://en.wikipedia.org/wiki/Ad%C3%A9lie_penguin'
    }
  ];

  let deck = [];
  let shownCount = 0;

  function shuffleDeck() {
    const indices = ANIMALS.map((_, i) => i);
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    deck = indices;
    shownCount = 0;
  }

  document.addEventListener('DOMContentLoaded', () => {
    const output = document.getElementById('output');
    const nameEl = document.getElementById('imageName');
    const counterEl = document.getElementById('imageCounter');
    const wikiLink = document.getElementById('wikiLink');
    const showBtn = document.getElementById('showBtn');
    const restartBtn = document.getElementById('restartBtn');

    shuffleDeck();

    function showNextAnimal() {
      if (deck.length === 0) shuffleDeck();
      const idx = deck.pop();
      const animal = ANIMALS[idx];
      shownCount++;

      output.textContent = '';
      const img = document.createElement('img');
      img.src = animal.img;
      img.alt = animal.alt;
      output.appendChild(img);

      nameEl.textContent = animal.name;
      counterEl.textContent = String(shownCount);

      wikiLink.href = animal.url;
      wikiLink.target = '_blank';
      wikiLink.rel = 'noopener noreferrer';
      wikiLink.classList.remove('is-disabled');
      wikiLink.removeAttribute('aria-disabled');
    }

    function restartSlideshow() {
      shuffleDeck();
      output.textContent = '';
      const span = document.createElement('span');
      span.className = 'placeholder-text';
      span.textContent = 'No animal shown yet';
      output.appendChild(span);

      nameEl.textContent = 'Ready to explore';
      counterEl.textContent = '0';

      wikiLink.href = '#output';
      wikiLink.removeAttribute('target');
      wikiLink.removeAttribute('rel');
      wikiLink.classList.add('is-disabled');
      wikiLink.setAttribute('aria-disabled', 'true');
    }

    wikiLink.addEventListener('click', (e) => {
      if (wikiLink.classList.contains('is-disabled')) {
        e.preventDefault();
        nameEl.textContent = 'Please show an animal first!';
      }
    });

    showBtn.addEventListener('click', showNextAnimal);
    restartBtn.addEventListener('click', restartSlideshow);
  });
})();
