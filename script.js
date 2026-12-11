const $ = id => document.getElementById(id);

const homeScreen = $("homeScreen");
const quizScreen = $("quizScreen");
const resultScreen = $("resultScreen");

let playerName = "";
let selectedCategory = "gk";
let difficulty = "medium";

let questions = [];
let questionIndex = 0;
let score = 0;
let correctCount = 0;
let wrongCount = 0;
let streak = 0;
let bestStreak = 0;

let timeLeft = 15;
let totalTime = 15;
let timerInterval = null;
let feedbackTimeout = null;

let locked = false;
let soundEnabled = true;

const timeSettings = {
  easy: 20,
  medium: 15,
  hard: 10
};

const categoryNames = {
  gk: "GENERAL KNOWLEDGE",
  technology: "TECHNOLOGY",
  sports: "SPORTS",
  movies: "MOVIES"
};

// ---------------- QUESTION BANK ----------------

const questionBank = {
  gk: [
    {
      q: "What is the capital of India?",
      options: ["Mumbai", "New Delhi", "Chennai", "Kolkata"],
      answer: 1
    },
    {
      q: "Which planet is known as the Red Planet?",
      options: ["Venus", "Jupiter", "Mars", "Saturn"],
      answer: 2
    },
    {
      q: "How many days are there in a leap year?",
      options: ["365", "366", "364", "360"],
      answer: 1
    },
    {
      q: "Which is the largest ocean in the world?",
      options: ["Atlantic", "Indian", "Arctic", "Pacific"],
      answer: 3
    },
    {
      q: "Who wrote the Indian national anthem?",
      options: [
        "Mahatma Gandhi",
        "Rabindranath Tagore",
        "Jawaharlal Nehru",
        "Subramania Bharati"
      ],
      answer: 1
    },
    {
      q: "Which animal is known as the King of the Jungle?",
      options: ["Tiger", "Elephant", "Lion", "Leopard"],
      answer: 2
    },
    {
      q: "What is the currency of Japan?",
      options: ["Yuan", "Won", "Yen", "Dollar"],
      answer: 2
    },
    {
      q: "Which gas do plants absorb from the atmosphere?",
      options: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"],
      answer: 1
    },
    {
      q: "How many colours are there in a rainbow?",
      options: ["Five", "Six", "Seven", "Eight"],
      answer: 2
    },
    {
      q: "Which is the smallest continent?",
      options: ["Europe", "Australia", "Africa", "Asia"],
      answer: 1
    }
  ],

  technology: [
    {
      q: "What does CPU stand for?",
      options: [
        "Central Processing Unit",
        "Computer Personal Unit",
        "Central Program Utility",
        "Control Processing User"
      ],
      answer: 0
    },
    {
      q: "Which language is mainly used to style web pages?",
      options: ["HTML", "Python", "CSS", "Java"],
      answer: 2
    },
    {
      q: "What does HTML stand for?",
      options: [
        "Hyper Text Markup Language",
        "High Text Machine Language",
        "Hyper Tool Multi Language",
        "Home Text Markup Language"
      ],
      answer: 0
    },
    {
      q: "Which company developed Windows?",
      options: ["Apple", "Google", "Microsoft", "IBM"],
      answer: 2
    },
    {
      q: "Which of these is an operating system?",
      options: ["Python", "Linux", "HTML", "JavaScript"],
      answer: 1
    },
    {
      q: "What does URL stand for?",
      options: [
        "Uniform Resource Locator",
        "Universal Reference Link",
        "Unified Resource Language",
        "User Reference Location"
      ],
      answer: 0
    },
    {
      q: "Which language is used for web page interactivity?",
      options: ["CSS", "JavaScript", "SQL", "XML"],
      answer: 1
    },
    {
      q: "What does RAM stand for?",
      options: [
        "Read Access Memory",
        "Random Access Memory",
        "Run Active Memory",
        "Remote Access Module"
      ],
      answer: 1
    },
    {
      q: "Which company created Android?",
      options: ["Microsoft", "Apple", "Google", "Intel"],
      answer: 2
    },
    {
      q: "Which symbol is commonly used for comments in JavaScript?",
      options: ["//", "##", "<!--", "**"],
      answer: 0
    }
  ],

  sports: [
    {
      q: "How many players are in a cricket team?",
      options: ["9", "10", "11", "12"],
      answer: 2
    },
    {
      q: "Which sport uses a shuttlecock?",
      options: ["Tennis", "Badminton", "Football", "Hockey"],
      answer: 1
    },
    {
      q: "How many rings are there in the Olympic symbol?",
      options: ["Four", "Five", "Six", "Seven"],
      answer: 1
    },
    {
      q: "Which country won the FIFA World Cup in 2022?",
      options: ["France", "Brazil", "Argentina", "Germany"],
      answer: 2
    },
    {
      q: "Which sport is associated with Wimbledon?",
      options: ["Cricket", "Tennis", "Golf", "Rugby"],
      answer: 1
    },
    {
      q: "What is the national sport traditionally associated with Japan?",
      options: ["Sumo wrestling", "Cricket", "Football", "Hockey"],
      answer: 0
    },
    {
      q: "How many players from one team are on a football field?",
      options: ["9", "10", "11", "12"],
      answer: 2
    },
    {
      q: "Which Indian athlete is known as the Flying Sikh?",
      options: [
        "Neeraj Chopra",
        "Milkha Singh",
        "P. T. Usha",
        "Abhinav Bindra"
      ],
      answer: 1
    },
    {
      q: "Which sport uses a bat, ball and wickets?",
      options: ["Baseball", "Cricket", "Tennis", "Golf"],
      answer: 1
    },
    {
      q: "How many points is a free throw worth in basketball?",
      options: ["One", "Two", "Three", "Four"],
      answer: 0
    }
  ],

  movies: [
    {
      q: "Which movie features the character Jack Sparrow?",
      options: [
        "Titanic",
        "Pirates of the Caribbean",
        "Avatar",
        "Jurassic Park"
      ],
      answer: 1
    },
    {
      q: "Which movie features the fictional kingdom of Wakanda?",
      options: ["Iron Man", "Black Panther", "Thor", "Spider-Man"],
      answer: 1
    },
    {
      q: "Which animation studio created Toy Story?",
      options: ["DreamWorks", "Pixar", "Sony Pictures", "Warner Bros"],
      answer: 1
    },
    {
      q: "What is the name of Harry Potter's school?",
      options: [
        "Hogwarts",
        "Narnia",
        "Nevermore",
        "Middle Earth"
      ],
      answer: 0
    },
    {
      q: "Which movie features a dinosaur theme park?",
      options: [
        "Jumanji",
        "Jurassic Park",
        "King Kong",
        "Godzilla"
      ],
      answer: 1
    },
    {
      q: "Which superhero is also known as the Dark Knight?",
      options: ["Superman", "Iron Man", "Batman", "Thor"],
      answer: 2
    },
    {
      q: "Which Indian movie features the character Rocky?",
      options: ["KGF", "Jawan", "Leo", "Vikram"],
      answer: 0
    },
    {
      q: "Who is the main character in the movie Avatar?",
      options: [
        "Tony Stark",
        "Jake Sully",
        "Peter Parker",
        "Bruce Wayne"
      ],
      answer: 1
    },
    {
      q: "Which movie series features the character Dominic Toretto?",
      options: [
        "Mission Impossible",
        "Fast & Furious",
        "Transformers",
        "John Wick"
      ],
      answer: 1
    },
    {
      q: "Which animated movie features Elsa and Anna?",
      options: ["Moana", "Frozen", "Coco", "Tangled"],
      answer: 1
    }
  ]
};

// ---------------- SCREEN MANAGEMENT ----------------

function showScreen(screen) {
  [homeScreen, quizScreen, resultScreen].forEach(item => {
    item.classList.add("hidden");
  });

  screen.classList.remove("hidden");
}

// ---------------- CATEGORY SELECTION ----------------

document.querySelectorAll(".category").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".category").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");
    selectedCategory = button.dataset.category;
  });
});

// ---------------- START QUIZ ----------------

$("startBtn").addEventListener("click", startQuiz);

function startQuiz() {
  playerName = $("playerName").value.trim();

  if (!playerName) {
    showToast("Please enter your name!");
    $("playerName").focus();
    return;
  }

  difficulty = $("difficulty").value;

  questions = [...questionBank[selectedCategory]];

  // Randomize question order
  shuffle(questions);

  // Start a fresh quiz
  questionIndex = 0;
  score = 0;
  correctCount = 0;
  wrongCount = 0;
  streak = 0;
  bestStreak = 0;
  locked = false;

  $("displayName").textContent = playerName;
  $("categoryTitle").textContent = categoryNames[selectedCategory];

  $("score").textContent = "0";
  $("streak").textContent = "0";
  $("correctCount").textContent = "0";
  $("wrongCount").textContent = "0";

  showScreen(quizScreen);
  loadQuestion();
}

// ---------------- SHUFFLE ----------------

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [array[i], array[j]] = [array[j], array[i]];
  }

  return array;
}

// ---------------- LOAD QUESTION ----------------

function loadQuestion() {
  clearInterval(timerInterval);
  clearTimeout(feedbackTimeout);

  locked = false;

  if (questionIndex >= questions.length) {
    finishQuiz();
    return;
  }

  const question = questions[questionIndex];

  $("questionNumber").textContent =
    `QUESTION ${questionIndex + 1} / ${questions.length}`;

  $("questionText").textContent = question.q;
  $("questionIcon").textContent =
    selectedCategory === "gk" ? "🌍" :
    selectedCategory === "technology" ? "💻" :
    selectedCategory === "sports" ? "⚽" : "🎬";

  $("feedback").className = "feedback hidden";
  $("feedback").textContent = "";

  $("options").innerHTML = "";

  question.options.forEach((option, index) => {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "option-btn";
    button.textContent = `${String.fromCharCode(65 + index)}. ${option}`;

    button.addEventListener("click", () => selectAnswer(index));

    $("options").appendChild(button);
  });

  totalTime = timeSettings[difficulty];
  timeLeft = totalTime;

  updateTimerDisplay();

  timerInterval = setInterval(() => {
    if (locked) return;

    timeLeft = Math.max(0, timeLeft - 0.1);

    updateTimerDisplay();

    if (timeLeft <= 0) {
      handleTimeout();
    }
  }, 100);
}

// ---------------- TIMER DISPLAY ----------------

function updateTimerDisplay() {
  $("timer").textContent = `${Math.ceil(timeLeft)}s`;

  const percentage = Math.max(0, (timeLeft / totalTime) * 100);

  $("timerBar").style.width = `${percentage}%`;

  if (timeLeft <= 5) {
    $("timerBar").style.background = "#ff415f";
    $("timer").style.color = "#ff7186";
  } else if (timeLeft <= 10) {
    $("timerBar").style.background = "#ffd166";
    $("timer").style.color = "#ffd166";
  } else {
    $("timerBar").style.background = "#3dff9b";
    $("timer").style.color = "#3dff9b";
  }
}

// ---------------- ANSWER SELECTION ----------------

function selectAnswer(selectedIndex) {
  if (locked) return;

  const question = questions[questionIndex];

  const isCorrect = selectedIndex === question.answer;

  locked = true;
  clearInterval(timerInterval);

  const buttons = [...document.querySelectorAll(".option-btn")];

  buttons.forEach((button, index) => {
    button.disabled = true;

    if (index === question.answer) {
      button.classList.add("correct");
    }
  });

  if (isCorrect) {
    correctCount++;
    streak++;

    bestStreak = Math.max(bestStreak, streak);

    const points = 10 + (streak >= 5 ? 5 : streak >= 3 ? 2 : 0);

    score += points;

    $("feedback").textContent =
      streak >= 5 ? `🔥 AMAZING! ${points} POINTS!` :
      streak >= 3 ? `🔥 GREAT STREAK! +${points} POINTS!` :
      `✅ CORRECT! +${points} POINTS`;

    $("feedback").className = "feedback good";

    playSound("correct");
    celebrateSmall();
  } else {
    wrongCount++;
    streak = 0;

    buttons[selectedIndex].classList.add("wrong");

    $("feedback").textContent =
      `❌ WRONG! Correct answer: ${question.options[question.answer]}`;

    $("feedback").className = "feedback bad";

    playSound("wrong");
  }

  updateStats();

  feedbackTimeout = setTimeout(() => {
    questionIndex++;
    loadQuestion();
  }, 3000);
}

// ---------------- TIMEOUT ----------------

function handleTimeout() {
  if (locked) return;

  locked = true;
  clearInterval(timerInterval);

  wrongCount++;
  streak = 0;

  const question = questions[questionIndex];
  const buttons = [...document.querySelectorAll(".option-btn")];

  buttons.forEach((button, index) => {
    button.disabled = true;

    if (index === question.answer) {
      button.classList.add("correct");
    }
  });

  $("feedback").textContent =
    `⏰ TIME UP! Correct answer: ${question.options[question.answer]}`;

  $("feedback").className = "feedback bad";

  updateStats();
  playSound("wrong");

  feedbackTimeout = setTimeout(() => {
    questionIndex++;
    loadQuestion();
  }, 3000);
}

// ---------------- UPDATE STATS ----------------

function updateStats() {
  $("score").textContent = score;
  $("streak").textContent = streak;
  $("correctCount").textContent = correctCount;
  $("wrongCount").textContent = wrongCount;
}

// ---------------- FINISH QUIZ ----------------

function finishQuiz() {
  clearInterval(timerInterval);
  clearTimeout(feedbackTimeout);

  const key = `quizBest_${selectedCategory}_${difficulty}`;

  let personalBest = 0;

  try {
    personalBest = Number(localStorage.getItem(key)) || 0;

    if (score > personalBest) {
      personalBest = score;
      localStorage.setItem(key, String(personalBest));
    }
  } catch {
    // Results still work if browser storage is unavailable.
  }

  $("finalName").textContent = playerName;
  $("finalScore").textContent = `${score} POINTS`;
  $("finalCorrect").textContent = `${correctCount} / 10`;
  $("finalWrong").textContent = wrongCount;
  $("finalStreak").textContent = `${bestStreak} 🔥`;
  $("personalBest").textContent = personalBest;

  if (correctCount >= 9) {
    $("resultTitle").textContent = "QUIZ CHAMPION!";
    $("resultIcon").textContent = "🏆";
    $("resultMessage").textContent = "Outstanding! You are a knowledge master!";
    launchConfetti();
  } else if (correctCount >= 6) {
    $("resultTitle").textContent = "GREAT JOB!";
    $("resultIcon").textContent = "🥇";
    $("resultMessage").textContent = "Excellent performance. Keep improving!";
    launchConfetti();
  } else if (correctCount >= 4) {
    $("resultTitle").textContent = "GOOD TRY!";
    $("resultIcon").textContent = "⭐";
    $("resultMessage").textContent = "Nice effort! You can do even better.";
  } else {
    $("resultTitle").textContent = "KEEP PRACTISING!";
    $("resultIcon").textContent = "💪";
    $("resultMessage").textContent = "Try again and beat your previous score!";
  }

  showScreen(resultScreen);
  playSound("finish");
}

// ---------------- REPLAY ----------------

$("playAgainBtn").addEventListener("click", () => {
  showScreen(homeScreen);
  startQuiz();
});

$("menuBtn").addEventListener("click", goHome);

$("homeBtn").addEventListener("click", goHome);

function goHome() {
  clearInterval(timerInterval);
  clearTimeout(feedbackTimeout);

  locked = true;

  showScreen(homeScreen);
}

// ---------------- SOUND EFFECTS ----------------

function playSound(type) {
  if (!soundEnabled) return;

  try {
    const AudioContextClass =
      window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) return;

    const audio = new AudioContextClass();

    const settings = {
      correct: [750, 1050],
      wrong: [250, 160],
      finish: [500, 850]
    };

    const frequencies = settings[type];

    if (!frequencies) {
      audio.close();
      return;
    }

    frequencies.forEach((frequency, index) => {
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();

      oscillator.connect(gain);
      gain.connect(audio.destination);

      const start = audio.currentTime + index * 0.13;

      oscillator.frequency.value = frequency;
      oscillator.type = "sine";

      gain.gain.setValueAtTime(0.1, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.16);

      oscillator.start(start);
      oscillator.stop(start + 0.16);
    });

    setTimeout(() => audio.close(), 700);
  } catch (error) {
    // Sound is optional.
  }
}

$("soundBtn").addEventListener("click", () => {
  soundEnabled = !soundEnabled;

  $("soundBtn").textContent = soundEnabled ? "🔊" : "🔇";

  showToast(soundEnabled ? "Sound enabled" : "Sound muted");
});

// ---------------- SMALL CELEBRATION ----------------

function celebrateSmall() {
  const colors = ["#00e5ff", "#3dff9b", "#ff3cac", "#ffd166"];

  for (let i = 0; i < 5; i++) {
    const piece = document.createElement("span");

    piece.className = "confetti-piece";
    piece.style.left = Math.random() * 100 + "%";
    piece.style.background =
      colors[Math.floor(Math.random() * colors.length)];

    $("confetti").appendChild(piece);

    setTimeout(() => piece.remove(), 2800);
  }
}

// ---------------- FINAL CELEBRATION ----------------

function launchConfetti() {
  const container = $("confetti");
  const colors = ["#00e5ff", "#3dff9b", "#ff3cac", "#ffd166", "#a78bfa"];

  container.innerHTML = "";

  for (let i = 0; i < 75; i++) {
    const piece = document.createElement("span");

    piece.className = "confetti-piece";
    piece.style.left = Math.random() * 100 + "%";
    piece.style.background =
      colors[Math.floor(Math.random() * colors.length)];

    piece.style.animationDelay = Math.random() * 1.2 + "s";
    piece.style.animationDuration = 1.8 + Math.random() * 1.5 + "s";

    container.appendChild(piece);
  }

  setTimeout(() => {
    container.innerHTML = "";
  }, 4500);
}

// ---------------- TOAST MESSAGE ----------------

let toastTimer;

function showToast(message) {
  const toast = $("toast");

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}