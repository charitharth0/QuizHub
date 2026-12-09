const quizData = {
  Aptitude: [
    { question: "What number comes next in the sequence: 3, 7, 15, 31, ...?", options: ["47", "62", "63", "64"], answer: 2, explanation: "Each number is doubled and then 1 is added: 3 × 2 + 1 = 7, and so on. 31 × 2 + 1 = 63." },
    { question: "A train travels 120 km in 2 hours. What is its average speed?", options: ["50 km/h", "60 km/h", "70 km/h", "80 km/h"], answer: 1, explanation: "Average speed is distance divided by time: 120 ÷ 2 = 60 km/h." },
    { question: "If 5 workers finish a job in 12 days, how many days would 10 workers take at the same rate?", options: ["3 days", "5 days", "6 days", "8 days"], answer: 2, explanation: "Twice as many workers take half the time: 12 ÷ 2 = 6 days." },
    { question: "A shirt costs $80 after a 20% discount. What was its original price?", options: ["$90", "$96", "$100", "$120"], answer: 2, explanation: "$80 is 80% of the original price. So $80 ÷ 0.8 = $100." },
    { question: "Which value is the smallest?", options: ["3/8", "0.4", "35%", "0.38"], answer: 2, explanation: "35% is 0.35, which is less than 0.375 (3/8), 0.38, and 0.4." },
    { question: "A number is increased by 25% and becomes 100. What was the original number?", options: ["75", "80", "85", "90"], answer: 1, explanation: "The result is 125% of the original, so 100 ÷ 1.25 = 80." },
    { question: "What is the next letter in this pattern: A, C, F, J, O, ...?", options: ["S", "T", "U", "V"], answer: 2, explanation: "The gaps grow by one letter each time: +2, +3, +4, +5, then +6. O + 6 = U." },
    { question: "The ratio of red to blue marbles is 2:3. If there are 25 marbles, how many are blue?", options: ["10", "12", "15", "18"], answer: 2, explanation: "There are 5 total ratio parts. Each part is 25 ÷ 5 = 5, so blue marbles total 3 × 5 = 15." },
    { question: "A car uses 8 liters of fuel to travel 100 km. How much fuel does it use for 250 km?", options: ["16 liters", "18 liters", "20 liters", "24 liters"], answer: 2, explanation: "250 km is 2.5 times 100 km, so fuel use is 8 × 2.5 = 20 liters." },
    { question: "If today is Wednesday, what day will it be 100 days from now?", options: ["Thursday", "Friday", "Saturday", "Sunday"], answer: 1, explanation: "100 divided by 7 leaves a remainder of 2. Two days after Wednesday is Friday." }
  ],
  Programming: [
    { question: "Which data structure follows the Last In, First Out (LIFO) principle?", options: ["Queue", "Stack", "Linked list", "Tree"], answer: 1, explanation: "A stack removes the most recently added item first, following Last In, First Out." },
    { question: "What does HTML stand for?", options: ["HyperText Markup Language", "HighText Machine Language", "Hyperlink Text Management Language", "Home Tool Markup Language"], answer: 0, explanation: "HTML stands for HyperText Markup Language, the standard markup language for web pages." },
    { question: "Which JavaScript keyword declares a block-scoped variable that can be reassigned?", options: ["const", "varies", "let", "static"], answer: 2, explanation: "let declares a block-scoped variable that can be reassigned." },
    { question: "What is the time complexity of looking up a value by key in a well-designed hash table, on average?", options: ["O(1)", "O(log n)", "O(n)", "O(n²)"], answer: 0, explanation: "Hash table lookups take constant time, O(1), on average, assuming a good hash function and few collisions." },
    { question: "Which of these is a version control system?", options: ["Docker", "Git", "Node.js", "Figma"], answer: 1, explanation: "Git is a distributed version control system used to track changes in source code." },
    { question: "What does CSS primarily control on a web page?", options: ["Database queries", "Page styling and layout", "Server authentication", "File compression"], answer: 1, explanation: "CSS (Cascading Style Sheets) describes the presentation, styling, and layout of web documents." },
    { question: "In programming, what is a function parameter?", options: ["A value returned by a function", "A named input a function can receive", "A type of loop", "A programming error"], answer: 1, explanation: "A parameter is a named input in a function definition; an argument is the value passed to it." },
    { question: "Which HTTP method is commonly used to retrieve data from a server?", options: ["POST", "DELETE", "GET", "PATCH"], answer: 2, explanation: "GET is the HTTP method commonly used to request and retrieve a resource." },
    { question: "What will the JavaScript expression typeof [] return?", options: ["\"array\"", "\"object\"", "\"list\"", "\"undefined\""], answer: 1, explanation: "In JavaScript, arrays are a kind of object, so typeof [] returns \"object\"." },
    { question: "What is the main purpose of a database index?", options: ["Encrypt stored data", "Speed up data lookups", "Back up the database", "Remove duplicate rows"], answer: 1, explanation: "An index helps a database find rows more quickly, much like an index in a book." }
  ],
  "General Knowledge": [
    { question: "What is the largest ocean on Earth?", options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"], answer: 3, explanation: "The Pacific Ocean is Earth's largest and deepest ocean." },
    { question: "Which planet is known as the Red Planet?", options: ["Venus", "Mars", "Jupiter", "Mercury"], answer: 1, explanation: "Mars is called the Red Planet because iron minerals in its soil give it a reddish appearance." },
    { question: "What is the capital city of Japan?", options: ["Kyoto", "Osaka", "Tokyo", "Hiroshima"], answer: 2, explanation: "Tokyo is the capital of Japan and one of the world's most populous metropolitan areas." },
    { question: "How many sides does a hexagon have?", options: ["Five", "Six", "Seven", "Eight"], answer: 1, explanation: "A hexagon is a polygon with six sides." },
    { question: "Which gas do plants absorb from the atmosphere during photosynthesis?", options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"], answer: 2, explanation: "Plants absorb carbon dioxide and use sunlight and water to make sugars during photosynthesis." },
    { question: "Who painted the Mona Lisa?", options: ["Vincent van Gogh", "Pablo Picasso", "Claude Monet", "Leonardo da Vinci"], answer: 3, explanation: "Leonardo da Vinci painted the Mona Lisa in the early 16th century." },
    { question: "What is the chemical symbol for gold?", options: ["Go", "Gd", "Au", "Ag"], answer: 2, explanation: "Gold's chemical symbol is Au, from the Latin word aurum." },
    { question: "On which continent is the Sahara Desert located?", options: ["Asia", "Africa", "South America", "Australia"], answer: 1, explanation: "The Sahara, the world's largest hot desert, stretches across much of North Africa." },
    { question: "How many players from one team are on the field in a standard soccer match?", options: ["9", "10", "11", "12"], answer: 2, explanation: "A standard soccer team has 11 players on the field, including the goalkeeper." },
    { question: "What is the name of the process by which liquid water becomes water vapor?", options: ["Condensation", "Evaporation", "Precipitation", "Freezing"], answer: 1, explanation: "Evaporation occurs when liquid water gains enough energy to become water vapor." }
  ]
};

const QUIZ_DURATION_SECONDS = 15 * 60;
const LETTERS = ["A", "B", "C", "D"];
const surpriseFacts = {
  Aptitude: [
    "Nine has a neat trick: multiply it by any whole number, then add the digits of the answer. They always add up to 9 (or another multiple of 9).",
    "Zero is an even number. It divides by 2 with no remainder—and it sits right between the odd numbers −1 and 1.",
    "A googol is the number 1 followed by 100 zeros. It’s so big that it’s much larger than the number of atoms in the observable universe."
  ],
  Programming: [
    "The first documented computer bug was an actual moth, found inside a computer in 1947 and taped into the logbook.",
    "The word “robot” comes from the Czech word “robota,” meaning forced labor. It appeared in a play in 1920.",
    "The QWERTY keyboard layout was designed in the 1870s for typewriters—and it’s still the layout most of us use today."
  ],
  "General Knowledge": [
    "An octopus has three hearts: two pump blood to the gills, and one pumps it to the rest of the body.",
    "Bananas are berries, botanically speaking—but strawberries aren’t. Science can be delightfully unexpected.",
    "A day on Venus is longer than its year: Venus takes longer to spin once than to orbit the Sun."
  ]
};
const views = {
  home: document.querySelector("#home-view"),
  quiz: document.querySelector("#quiz-view"),
  results: document.querySelector("#results-view")
};

let activeCategory = "";
let currentQuestion = 0;
let selectedAnswers = [];
let secondsRemaining = QUIZ_DURATION_SECONDS;
let timerInterval = null;
let quizFinished = false;
let pendingFocus = null;

const questionContent = document.querySelector("#question-content");
const questionMap = document.querySelector("#question-map");
const timerElement = document.querySelector("#timer");
const timerValue = document.querySelector("#timer-value");
const dialog = document.querySelector("#confirm-dialog");

function showView(name) {
  Object.entries(views).forEach(([viewName, view]) => {
    const isActive = viewName === name;
    view.hidden = !isActive;
    view.classList.toggle("active", isActive);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function startQuiz(category) {
  activeCategory = category;
  currentQuestion = 0;
  selectedAnswers = Array(quizData[category].length).fill(null);
  secondsRemaining = QUIZ_DURATION_SECONDS;
  quizFinished = false;
  document.querySelector("#quiz-category").textContent = category;
  renderQuestionMap();
  renderQuestion();
  updateTimer();
  showView("quiz");
  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    secondsRemaining -= 1;
    updateTimer();
    if (secondsRemaining <= 0) finishQuiz();
  }, 1000);
}

function renderQuestion() {
  const questions = quizData[activeCategory];
  const question = questions[currentQuestion];
  document.querySelector("#question-count").innerHTML =
    `QUESTION ${String(currentQuestion + 1).padStart(2, "0")} <span class="muted-text">/ ${questions.length}</span>`;
  document.querySelector("#answered-count").textContent =
    `${selectedAnswers.filter((answer) => answer !== null).length} answered`;
  document.querySelector("#map-count").textContent =
    `${String(currentQuestion + 1).padStart(2, "0")} / ${String(questions.length).padStart(2, "0")}`;
  document.querySelector(".progress-track").setAttribute(
    "aria-valuenow",
    String(selectedAnswers.filter((answer) => answer !== null).length)
  );
  document.querySelector("#progress-fill").style.width =
    `${selectedAnswers.filter((answer) => answer !== null).length / questions.length * 100}%`;
  questionContent.replaceChildren();

  const kicker = document.createElement("p");
  kicker.className = "question-kicker";
  kicker.textContent = `${activeCategory} · Question ${currentQuestion + 1}`;
  const title = document.createElement("h1");
  title.className = "question-title";
  title.id = "question-title";
  title.textContent = question.question;
  const options = document.createElement("div");
  options.className = "options-list";
  options.setAttribute("role", "group");
  options.setAttribute("aria-labelledby", "question-title");

  question.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "option-button";
    button.type = "button";
    button.setAttribute("aria-pressed", String(selectedAnswers[currentQuestion] === index));
    if (selectedAnswers[currentQuestion] === index) button.classList.add("selected");
    const letter = document.createElement("span");
    letter.className = "option-letter";
    letter.textContent = LETTERS[index];
    const label = document.createElement("span");
    label.textContent = option;
    button.append(letter, label);
    button.addEventListener("click", () => selectAnswer(index));
    options.append(button);
  });

  questionContent.append(kicker, title, options);
  document.querySelector("#previous-button").disabled = currentQuestion === 0;
  document.querySelector("#next-button").style.display = currentQuestion === questions.length - 1 ? "none" : "inline-flex";
  document.querySelector("#finish-button").style.display = currentQuestion === questions.length - 1 ? "inline-flex" : "none";
  updateQuestionMap();
}

function selectAnswer(index) {
  selectedAnswers[currentQuestion] = index;
  renderQuestion();
}

function renderQuestionMap() {
  questionMap.replaceChildren();
  quizData[activeCategory].forEach((_, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "map-button";
    button.textContent = String(index + 1).padStart(2, "0");
    button.setAttribute("aria-label", `Go to question ${index + 1}${selectedAnswers[index] !== null ? ", answered" : ""}`);
    button.addEventListener("click", () => {
      currentQuestion = index;
      renderQuestion();
    });
    questionMap.append(button);
  });
  updateQuestionMap();
}

function updateQuestionMap() {
  [...questionMap.children].forEach((button, index) => {
    button.classList.toggle("map-current", index === currentQuestion);
    button.classList.toggle("map-answered", selectedAnswers[index] !== null && index !== currentQuestion);
    button.setAttribute("aria-current", index === currentQuestion ? "step" : "false");
    button.setAttribute("aria-label", `Go to question ${index + 1}${selectedAnswers[index] !== null ? ", answered" : ", unanswered"}`);
  });
}

function updateTimer() {
  const minutes = Math.floor(secondsRemaining / 60);
  const seconds = secondsRemaining % 60;
  timerValue.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  timerElement.classList.toggle("warning", secondsRemaining <= 60);
  timerElement.setAttribute("aria-label", `${minutes} minutes ${seconds} seconds remaining`);
}

function requestFinish() {
  const unanswered = selectedAnswers.filter((answer) => answer === null).length;
  if (unanswered === 0) {
    finishQuiz();
    return;
  }
  document.querySelector("#dialog-message").textContent =
    `You have ${unanswered} unanswered ${unanswered === 1 ? "question" : "questions"}. Your current answers will be scored.`;
  pendingFocus = document.activeElement;
  dialog.hidden = false;
  document.querySelector("#keep-going").focus();
}

function finishQuiz() {
  if (quizFinished) return;
  quizFinished = true;
  clearInterval(timerInterval);
  dialog.hidden = true;
  renderResults();
  showView("results");
}

function renderResults() {
  const questions = quizData[activeCategory];
  const correct = questions.reduce(
    (total, question, index) => total + (selectedAnswers[index] === question.answer ? 1 : 0),
    0
  );
  const skipped = selectedAnswers.filter((answer) => answer === null).length;
  const incorrect = questions.length - correct - skipped;
  document.querySelector("#results-subtitle").textContent = `${activeCategory} · You made it through all ${questions.length} questions.`;
  document.querySelector("#score-number").textContent = String(correct);
  document.querySelector("#score-percent").textContent = `${Math.round(correct / questions.length * 100)}% correct`;
  document.querySelector("#correct-count").textContent = String(correct);
  document.querySelector("#incorrect-count").textContent = String(incorrect);
  document.querySelector("#skipped-count").textContent = String(skipped);
  document.querySelector("#surprise-reveal").hidden = true;
  document.querySelector("#surprise-fact").textContent = "";
  document.querySelector("#surprise-button").hidden = false;
  document.querySelectorAll(".surprise-confetti").forEach((piece) => piece.remove());

  const review = document.querySelector("#answer-review");
  review.replaceChildren();
  questions.forEach((question, index) => {
    const answer = selectedAnswers[index];
    const isCorrect = answer === question.answer;
    const isSkipped = answer === null;
    const item = document.createElement("article");
    item.className = `review-item ${isSkipped ? "review-skipped" : isCorrect ? "review-correct" : "review-incorrect"}`;
    const heading = document.createElement("h3");
    heading.className = "review-question";
    const status = document.createElement("span");
    status.className = "review-status";
    status.setAttribute("aria-hidden", "true");
    status.textContent = isSkipped ? "−" : isCorrect ? "✓" : "×";
    const prompt = document.createElement("span");
    prompt.textContent = `${String(index + 1).padStart(2, "0")}. ${question.question}`;
    heading.append(status, prompt);
    const detail = document.createElement("p");
    detail.className = "review-answer";
    const chosen = isSkipped ? "Not answered" : question.options[answer];
    detail.append("Your answer: ");
    const chosenText = document.createElement("strong");
    chosenText.textContent = chosen;
    detail.append(chosenText, " · Correct answer: ");
    const correctText = document.createElement("strong");
    correctText.textContent = question.options[question.answer];
    detail.append(correctText, document.createElement("br"), question.explanation);
    item.append(heading, detail);
    review.append(item);
  });
}

function revealSurprise() {
  const facts = surpriseFacts[activeCategory];
  const fact = facts[Math.floor(Math.random() * facts.length)];
  document.querySelector("#surprise-fact").textContent = fact;
  document.querySelector("#surprise-reveal").hidden = false;
  document.querySelector("#surprise-button").hidden = true;

  const colors = ["#7664e8", "#f0a35e", "#55b99b", "#e66e91", "#f2cb62"];
  const card = document.querySelector(".surprise-card");
  for (let index = 0; index < 18; index += 1) {
    const piece = document.createElement("span");
    piece.className = "surprise-confetti";
    piece.setAttribute("aria-hidden", "true");
    piece.style.setProperty("--confetti-color", colors[index % colors.length]);
    piece.style.setProperty("--confetti-x", `${Math.round(Math.random() * 250 - 125)}px`);
    piece.style.setProperty("--confetti-y", `${Math.round(Math.random() * -90 - 30)}px`);
    piece.style.setProperty("--confetti-rotation", `${Math.round(Math.random() * 540 - 270)}deg`);
    card.append(piece);
    window.setTimeout(() => piece.remove(), 1000);
  }
}

function goHome() {
  clearInterval(timerInterval);
  quizFinished = true;
  dialog.hidden = true;
  showView("home");
}

document.querySelectorAll("[data-category]").forEach((button) => {
  button.addEventListener("click", () => startQuiz(button.dataset.category));
});
document.querySelector("#home-link").addEventListener("click", (event) => {
  event.preventDefault();
  goHome();
});
document.querySelector("#back-home").addEventListener("click", goHome);
document.querySelector("#results-home").addEventListener("click", goHome);
document.querySelector("#previous-button").addEventListener("click", () => {
  if (currentQuestion > 0) {
    currentQuestion -= 1;
    renderQuestion();
  }
});
document.querySelector("#next-button").addEventListener("click", () => {
  if (currentQuestion < quizData[activeCategory].length - 1) {
    currentQuestion += 1;
    renderQuestion();
  }
});
document.querySelector("#finish-button").addEventListener("click", requestFinish);
document.querySelector("#confirm-finish").addEventListener("click", finishQuiz);
document.querySelector("#keep-going").addEventListener("click", () => {
  dialog.hidden = true;
  if (pendingFocus && typeof pendingFocus.focus === "function") pendingFocus.focus();
});
document.querySelector("#restart-button").addEventListener("click", () => startQuiz(activeCategory));
document.querySelector("#surprise-button").addEventListener("click", revealSurprise);
document.querySelector("#theme-toggle").addEventListener("click", () => {
  const isDark = document.documentElement.dataset.theme !== "dark";
  document.documentElement.dataset.theme = isDark ? "dark" : "light";
  document.querySelector("#theme-toggle .theme-icon").textContent = isDark ? "☀" : "☾";
  document.querySelector("#theme-toggle").setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} mode`);
  try {
    localStorage.setItem("quizhub-theme", isDark ? "dark" : "light");
  } catch (error) {
    console.warn("Could not save theme preference.", error);
  }
});
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) {
    dialog.hidden = true;
    if (pendingFocus && typeof pendingFocus.focus === "function") pendingFocus.focus();
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !dialog.hidden) {
    dialog.hidden = true;
    if (pendingFocus && typeof pendingFocus.focus === "function") pendingFocus.focus();
  }
});

try {
  const savedTheme = localStorage.getItem("quizhub-theme");
  if (savedTheme === "dark") {
    document.documentElement.dataset.theme = "dark";
    document.querySelector("#theme-toggle .theme-icon").textContent = "☀";
    document.querySelector("#theme-toggle").setAttribute("aria-label", "Switch to light mode");
  }
} catch (error) {
  console.warn("Could not load theme preference.", error);
}
document.querySelector("#year").textContent = String(new Date().getFullYear());
