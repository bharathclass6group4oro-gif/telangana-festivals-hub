/* ==========================================================================
   Traditional Telangana Festivals Hub - Interactive Script
   Pure JavaScript for mobile menu, smooth page transitions, tabs,
   festival filtering, back-to-top button, and the interactive festival quiz.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  initMobileMenu();
  initPageTransitions();
  initTabs();
  initFestivalFilter();
  initBackToTop();
  initQuiz();
});

/* --------------------------------------------------------------------------
   1. Mobile Navigation Menu
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  var toggleBtn = document.getElementById('menuToggle');
  var navMenu = document.getElementById('siteNav');

  if (!toggleBtn || !navMenu) return;

  toggleBtn.addEventListener('click', function () {
    var isOpen = navMenu.classList.toggle('open');
    toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    toggleBtn.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
  });

  // Close mobile menu when a link is clicked
  var links = navMenu.querySelectorAll('a');
  links.forEach(function (link) {
    link.addEventListener('click', function () {
      navMenu.classList.remove('open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

/* --------------------------------------------------------------------------
   2. Smooth Page Transitions for Internal Relative Links
   -------------------------------------------------------------------------- */
function initPageTransitions() {
  var pageContent = document.querySelector('.page-content');
  if (!pageContent) return;

  // Respect reduced motion preference
  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  var internalLinks = document.querySelectorAll('a[href$=".html"], a[href*=".html#"]');
  internalLinks.forEach(function (link) {
    link.addEventListener('click', function (event) {
      var href = link.getAttribute('href');
      if (!href || href.startsWith('http') || href.startsWith('#')) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      pageContent.classList.add('is-leaving');

      setTimeout(function () {
        window.location.href = href;
      }, 170);
    });
  });
}

/* --------------------------------------------------------------------------
   3. Smooth Tab Fade Animations (Home & Trivia Facts)
   -------------------------------------------------------------------------- */
function initTabs() {
  var tabGroups = document.querySelectorAll('[data-tab-group]');

  tabGroups.forEach(function (group) {
    var buttons = group.querySelectorAll('.tab-btn[data-tab]');
    var groupName = group.getAttribute('data-tab-group');
    var panels = document.querySelectorAll('.tab-panel[data-tab-group="' + groupName + '"]');

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = btn.getAttribute('data-tab');

        buttons.forEach(function (otherBtn) {
          otherBtn.classList.remove('active');
          otherBtn.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');

        panels.forEach(function (panel) {
          if (panel.getAttribute('data-tab-panel') === target) {
            panel.classList.add('active');
          } else {
            panel.classList.remove('active');
          }
        });
      });
    });
  });
}

/* --------------------------------------------------------------------------
   4. Festival Category Filter (festivals.html)
   -------------------------------------------------------------------------- */
function initFestivalFilter() {
  var filterButtons = document.querySelectorAll('.tab-btn[data-filter]');
  var festivalCards = document.querySelectorAll('.festival-article[data-category]');

  if (filterButtons.length === 0 || festivalCards.length === 0) return;

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var selected = btn.getAttribute('data-filter');

      filterButtons.forEach(function (other) {
        other.classList.remove('active');
        other.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      festivalCards.forEach(function (card) {
        var categories = (card.getAttribute('data-category') || '').split(' ');
        var shouldShow = selected === 'all' || categories.indexOf(selected) !== -1;

        if (shouldShow) {
          card.classList.remove('is-hidden');
          card.classList.remove('is-entering');
          // Trigger reflow so the fade animation replays cleanly
          void card.offsetWidth;
          card.classList.add('is-entering');
        } else {
          card.classList.add('is-hidden');
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   5. Back-to-Top Button
   -------------------------------------------------------------------------- */
function initBackToTop() {
  var backBtn = document.getElementById('backToTop');
  if (!backBtn) return;

  window.addEventListener('scroll', function () {
    if (window.scrollY > 340) {
      backBtn.classList.add('visible');
    } else {
      backBtn.classList.remove('visible');
    }
  });

  backBtn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* --------------------------------------------------------------------------
   6. Interactive Telangana Festival Quiz (trivia.html)
   -------------------------------------------------------------------------- */
var QUIZ_QUESTIONS = [
  {
    question: 'Which famous Telangana festival is celebrated by stacking colourful flowers in a cone shape?',
    options: ['Bonalu', 'Bathukamma', 'Sankranti', 'Diwali'],
    answer: 1,
    fact: 'Bathukamma literally means "Mother Goddess, come alive!" Yellow Tangedu flowers are the most famous flower used in Bathukamma.'
  },
  {
    question: 'During Bonalu, women carry decorated pots containing cooked rice, jaggery, and neem leaves to thank which goddess?',
    options: ['Goddess Lakshmi', 'Goddess Saraswati', 'Goddess Mahakali', 'Goddess Durga'],
    answer: 2,
    fact: 'The word "Bonam" comes from "Bhojanam," meaning meal or feast offered to Goddess Mahakali.'
  },
  {
    question: 'What sweet item is lovingly called "Bangaram" (gold) and offered during Sammakka Saralamma Jatara?',
    options: ['Jaggery', 'Coconut', 'Sugar candy', 'Mango'],
    answer: 0,
    fact: 'Devotees often weigh themselves or their children against jaggery (Bangaram) and offer it to the tribal goddesses at Medaram.'
  },
  {
    question: 'How many tastes are mixed together to prepare traditional Ugadi Pachadi?',
    options: ['Three tastes', 'Four tastes', 'Six tastes', 'Eight tastes'],
    answer: 2,
    fact: 'Shadruchulu (six tastes) remind us that life brings sweet, sour, bitter, salty, spicy, and tangy moments.'
  },
  {
    question: 'Which colourful flour pattern is drawn in front of houses every morning during Sankranti?',
    options: ['Warli', 'Muggu', 'Madhubani', 'Toranam'],
    answer: 1,
    fact: 'Families decorate white rice-flour Muggu patterns with marigold petals and small balls called Gobbemmalu.'
  },
  {
    question: 'On Dasara (Vijayadashami), people in Telangana exchange leaves of which sacred tree as a wish for good luck?',
    options: ['Peepal tree', 'Jammi tree', 'Banyan tree', 'Palm tree'],
    answer: 1,
    fact: 'Elders and children greet one another with Jammi leaves saying "Alai Balai," sharing warmth and respect.'
  },
  {
    question: 'In which month of the Hindu calendar is the Bonalu festival celebrated across Telangana?',
    options: ['Ashadam (July–August)', 'Chaitram (March–April)', 'Pushyam (January)', 'Kartikam (November)'],
    answer: 0,
    fact: 'Bonalu starts at Golconda Fort and is celebrated with joy in Secunderabad and old Hyderabad during Ashadam.'
  },
  {
    question: 'Which festival is known as the Festival of Lights, celebrated with rows of clay oil lamps called diyas?',
    options: ['Ugadi', 'Bathukamma', 'Sankranti', 'Diwali'],
    answer: 3,
    fact: 'Diwali celebrates the victory of light over darkness and knowledge over ignorance.'
  },
  {
    question: 'Which bright yellow flower is the official state flower of Telangana and the star of Bathukamma?',
    options: ['Lotus', 'Tangedu', 'Rose', 'Sunflower'],
    answer: 1,
    fact: 'Tangedu (Senna auriculata) blooms across Telangana fields right before Dasara and Bathukamma.'
  },
  {
    question: 'Where is the grand Sammakka Saralamma Jatara held once every two years?',
    options: ['Medaram forest, Mulugu', 'Charminar, Hyderabad', 'Khammam Fort', 'Bhadrachalam'],
    answer: 0,
    fact: 'Medaram Jatara is one of the largest tribal festivals in Asia, honouring the brave mother-daughter duo Sammakka and Saralamma.'
  }
];

function initQuiz() {
  var quizBox = document.getElementById('quizBox');
  if (!quizBox) return;

  var currentIndex = 0;
  var score = 0;
  var selectedOption = null;
  var hasSubmitted = false;

  var questionCounter = document.getElementById('questionCounter');
  var liveScore = document.getElementById('liveScore');
  var progressFill = document.getElementById('progressFill');
  var questionText = document.getElementById('questionText');
  var optionsContainer = document.getElementById('optionsContainer');
  var feedbackBox = document.getElementById('quizFeedback');
  var submitBtn = document.getElementById('submitAnswerBtn');
  var nextBtn = document.getElementById('nextQuestionBtn');
  var statusNote = document.getElementById('quizStatusNote');
  var quizStage = document.getElementById('quizStage');
  var resultStage = document.getElementById('quizResult');
  var finalScoreText = document.getElementById('finalScoreText');
  var resultHeading = document.getElementById('resultHeading');
  var resultMessage = document.getElementById('resultMessage');
  var restartBtn = document.getElementById('restartQuizBtn');

  var letters = ['A', 'B', 'C', 'D'];

  function renderQuestion() {
    var item = QUIZ_QUESTIONS[currentIndex];
    selectedOption = null;
    hasSubmitted = false;

    questionCounter.textContent = 'Question ' + (currentIndex + 1) + ' of ' + QUIZ_QUESTIONS.length;
    liveScore.textContent = 'Score: ' + score + ' / ' + QUIZ_QUESTIONS.length;
    progressFill.style.transform = 'scaleX(' + (currentIndex + 1) / QUIZ_QUESTIONS.length + ')';
    questionText.textContent = item.question;

    optionsContainer.innerHTML = '';
    item.options.forEach(function (optionText, index) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-option';
      btn.innerHTML =
        '<span class="option-letter">' + letters[index] + '</span>' +
        '<span>' + optionText + '</span>';

      btn.addEventListener('click', function () {
        if (hasSubmitted) return;
        selectedOption = index;
        var allBtns = optionsContainer.querySelectorAll('.quiz-option');
        allBtns.forEach(function (b) { b.classList.remove('selected'); });
        btn.classList.add('selected');
        submitBtn.disabled = false;
        statusNote.textContent = 'Option ' + letters[index] + ' selected. Click Submit Answer.';
      });

      optionsContainer.appendChild(btn);
    });

    feedbackBox.className = 'quiz-feedback';
    feedbackBox.textContent = '';
    submitBtn.style.display = 'inline-flex';
    submitBtn.disabled = true;
    nextBtn.style.display = 'none';
    statusNote.textContent = 'Choose one answer to continue.';
  }

  submitBtn.addEventListener('click', function () {
    if (selectedOption === null || hasSubmitted) return;
    hasSubmitted = true;

    var item = QUIZ_QUESTIONS[currentIndex];
    var optionButtons = optionsContainer.querySelectorAll('.quiz-option');

    optionButtons.forEach(function (btn, idx) {
      btn.disabled = true;
      btn.classList.remove('selected');
      if (idx === item.answer) {
        btn.classList.add('correct');
      } else if (idx === selectedOption && selectedOption !== item.answer) {
        btn.classList.add('incorrect');
      }
    });

    if (selectedOption === item.answer) {
      score += 1;
      feedbackBox.className = 'quiz-feedback show is-correct';
      feedbackBox.innerHTML = '<strong>Correct!</strong> ' + item.fact;
    } else {
      feedbackBox.className = 'quiz-feedback show is-incorrect';
      feedbackBox.innerHTML =
        '<strong>Not quite right.</strong> The correct answer is <strong>' +
        item.options[item.answer] +
        '</strong>. ' +
        item.fact;
    }

    liveScore.textContent = 'Score: ' + score + ' / ' + QUIZ_QUESTIONS.length;
    submitBtn.style.display = 'none';
    nextBtn.style.display = 'inline-flex';
    nextBtn.textContent = currentIndex === QUIZ_QUESTIONS.length - 1 ? 'See Final Score' : 'Next Question';
    statusNote.textContent = 'Read the fun fact above, then continue.';
  });

  nextBtn.addEventListener('click', function () {
    if (currentIndex < QUIZ_QUESTIONS.length - 1) {
      currentIndex += 1;
      renderQuestion();
    } else {
      showResults();
    }
  });

  function showResults() {
    quizStage.style.display = 'none';
    resultStage.classList.add('show');
    finalScoreText.textContent = score + '/' + QUIZ_QUESTIONS.length;

    if (score >= 9) {
      resultHeading.textContent = 'Wonderful Job, Festival Champion!';
      resultMessage.textContent =
        'You know Telangana festivals really well! You can proudly share these traditions with your classmates and family.';
    } else if (score >= 6) {
      resultHeading.textContent = 'Great Work, Young Explorer!';
      resultMessage.textContent =
        'You got a strong score. Visit the Festivals page once more to learn even more stories and try for a full 10 out of 10.';
    } else {
      resultHeading.textContent = 'Good Try! Keep Learning.';
      resultMessage.textContent =
        'Every great scholar starts by exploring. Read the festival guide and fun facts below, then play the quiz again!';
    }
  }

  restartBtn.addEventListener('click', function () {
    currentIndex = 0;
    score = 0;
    resultStage.classList.remove('show');
    quizStage.style.display = 'block';
    renderQuestion();
  });

  renderQuestion();
}
