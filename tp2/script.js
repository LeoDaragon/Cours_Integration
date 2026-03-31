// EXERCICE 1 :

// 1. Sélectionner les éléments
const bouton = document.querySelector('.menu-btn');
const menu = document.querySelector('.menu');

// 2. Écouter le clic
bouton.addEventListener('click', () => {
  menu.classList.toggle('is-open');
  const isOpen = menu.classList.contains('is-open');
  bouton.setAttribute('aria-expanded', isOpen);
});
// pas compris comment est-ce qu'une constante peut changer de valeur pour dire qu'elle est ouverte puis fermee.
// donc les variables sont definies dans le 'scope' (l'environnement proche, le bloc) de la fonction et disparait apres le passage de la boucle

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.classList.contains('is-open')) {
    menu.classList.remove('is-open');
    bouton.focus(); // remettre le focus sur le bouton
  }
});

// EXERCICE 2 :

const btnOpen = document.querySelector('.modal-open');
const btnClose = document.querySelector('.modal-close');
const modal = document.querySelector('.modal');

btnOpen.addEventListener('click', () => {
  modal.classList.add('is-visible');
});

btnClose.addEventListener('click', () => {
  modal.classList.remove('is-visible');
});

 // peut etre joined avec le  documment.addEventListener('keydown') de l'exercice 1 pour optimiser 
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modal.classList.contains('is-visible')) {
    modal.classList.remove('is-visible');
    btnOpen.focus();
  }
});

modal.addEventListener('click', (event) => {
  // Si le clic est sur le fond (la modale elle-même), pas sur son contenu
  if (event.target === modal) {
    modal.classList.remove('is-visible');
    btnOpen.focus();
  }
});


function ouvrirModale() {
  modal.classList.add('is-visible');
  modal.setAttribute('aria-hidden', 'false');
}

function fermerModale() {
  modal.classList.remove('is-visible');
  modal.setAttribute('aria-hidden', 'true');
  btnOpen.focus();
}
//utilisation privilegiée quand on a plusieurs utilisation du meme code (evite la duplication de codes trop longs)
btnOpen.addEventListener('click', ouvrirModale);
btnClose.addEventListener('click', fermerModale);


// EXERCICE 3 :

const questions = document.querySelectorAll('.faq-question');

//question : chaque element possedant la classe ".faq-questions "
//reponse : le sibling des questions respectives ---> meme fonctionnement que ton css pour le site de la gym artistique finine


// questions.forEach((question) => {
//   question.addEventListener('click', () => {
//     const reponse = question.nextElementSibling;
//     reponse.classList.toggle('is-visible');
//   });
// });

questions.forEach((question) => {
  question.addEventListener('click', () => {
    const reponse = question.nextElementSibling;
    const estDejaOuverte = reponse.classList.contains('is-visible');

    // Fermer toutes les réponses
    document.querySelectorAll('.faq-answer').forEach((r) => {
      r.classList.remove('is-visible');
    });

    // Si elle n'était pas ouverte, l'ouvrir
    if (!estDejaOuverte) {
      reponse.classList.add('is-visible');
    }
  });
});


// exercice 4 : 
const btnTheme = document.querySelector('#theme-toggle');

btnTheme.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  
  const isDark = document.body.classList.contains('dark');
  // equivalent d'un if/else, si isDark est True (que le theme sombre est activé), on change le texte de 'Sombre' a 'Clair' et inversement siisDark est False
  btnTheme.textContent = isDark ? '☀️ Clair' : '🌙 Sombre';
});

















