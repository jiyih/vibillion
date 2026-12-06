import { randomQuestions, findAnswer, tiers } from "./questions.mjs";

const get = id => document.getElementById(id);
const screen = document.querySelector(".dive");
const segments = [...get("segments").children];
const heading = get("heading");
const description = get("description");
const form = get("answer-form");
const input = get("answer");
const feedback = get("feedback");
const advance = get("advance");
let questions = [];
let index = -1;
let score = 0;
let deadline = 0;
let interval;
let outcomes = [];
let missed = [];
let practiceQueue = [];
let practiceIndex = 0;

function showPracticePrompt(moveFocus = false) {
  const question = practiceQueue[practiceIndex];
  get("practice-form").hidden = !question;
  get("practice-next").hidden = true;
  get("practice-feedback").textContent = "";
  get("practice-answer").value = "";
  const prompt = get("practice-prompt");
  prompt.textContent = question?.prompt ?? "Practice complete.";
  get("practice-status").textContent = question
    ? `Practice ${practiceIndex + 1} of ${practiceQueue.length} · Untimed`
    : "";
  if (moveFocus) prompt.focus();
}

function startPractice() {
  const topic = get("practice-topic").value;
  practiceQueue = missed.filter(question => !topic || question.topic === topic);
  practiceIndex = 0;
  showPracticePrompt();
}

function renderPractice() {
  const topics = [...new Set(missed.map(question => question.topic))];
  get("practice").hidden = false;
  get("practice-options").hidden = !topics.length;
  if (!topics.length) {
    get("practice-status").textContent = "You answered every prompt. No missed topics to practice.";
    return;
  }
  get("practice-topic").replaceChildren(
    new Option("All missed topics", ""),
    ...topics.map(topic => new Option(topic, topic))
  );
  startPractice();
}

function finishPractice(message) {
  get("practice-form").hidden = true;
  get("practice-feedback").textContent = message;
  get("practice-next").hidden = false;
  get("practice-next").focus();
}

get("practice-topic").addEventListener("change", startPractice);
get("practice-next").addEventListener("click", () => {
  practiceIndex += 1;
  showPracticePrompt(true);
});
get("practice-reveal").addEventListener("click", () => {
  finishPractice(`One accepted answer is ${practiceQueue[practiceIndex].answers[0][0]}.`);
});
get("practice-form").addEventListener("submit", event => {
  event.preventDefault();
  const input = get("practice-answer");
  const match = findAnswer(practiceQueue[practiceIndex], input.value);
  if (match) {
    finishPractice(`Accepted: ${match.answer}.`);
    return;
  }
  get("practice-feedback").textContent = "Try another answer or reveal an example.";
  input.select();
});

function renderReview() {
  const list = get("review-list");
  list.replaceChildren();
  for (const [position, question] of questions.entries()) {
    const entry = document.createElement("details");
    const summary = document.createElement("summary");
    summary.textContent = question.prompt;
    const outcome = document.createElement("p");
    outcome.textContent = outcomes[position];
    const answers = document.createElement("dl");
    for (const [tierIndex, [tier, points]] of tiers.entries()) {
      const label = document.createElement("dt");
      label.textContent = `${tier} · ${points} points`;
      const options = document.createElement("dd");
      options.textContent = question.answers[tierIndex].join(", ");
      answers.append(label, options);
    }
    entry.append(summary, outcome, answers);
    list.append(entry);
  }
  get("review").hidden = false;
}

function updateClock() {
  const seconds = Math.max(0, Math.ceil((deadline - performance.now()) / 1000));
  get("clock").textContent = `${seconds}s`;
  if (seconds === 0) finish("Time's up.");
}

function finish(message, points = 0) {
  clearInterval(interval);
  deadline = 0;
  score += points;
  outcomes.push(message);
  if (points === 0) missed.push(questions[index]);
  get("meter").value = score * 10;
  get("score").textContent = score;
  get("depth").textContent = `${(score * 10).toLocaleString()} m`;
  form.hidden = true;
  feedback.hidden = false;
  feedback.textContent = message;
  advance.textContent = index === questions.length - 1 ? "See results" : "Next prompt";
  advance.hidden = false;
  advance.focus();
}

function next() {
  index += 1;
  feedback.hidden = true;
  if (index === questions.length) {
    screen.dataset.screen = "results";
    get("round").hidden = true;
    heading.textContent = "Dive complete";
    description.textContent = `You scored ${score} of 700 points and reached ${(score * 10).toLocaleString()} meters.`;
    advance.textContent = "Play again";
    renderReview();
    renderPractice();
    heading.focus();
    return;
  }

  const question = questions[index];
  screen.dataset.screen = "playing";
  get("round").hidden = false;
  segments.forEach((segment, position) => {
    segment.className = position < index ? "complete" : position === index ? "current" : "";
  });
  get("position").textContent = `Prompt ${index + 1} of ${questions.length}`;
  heading.textContent = question.prompt;
  description.textContent = question.topic;
  advance.hidden = true;
  input.value = "";
  form.hidden = false;
  deadline = performance.now() + 25000;
  interval = setInterval(updateClock, 100);
  updateClock();
  heading.focus();
}

advance.addEventListener("click", () => {
  if (index === -1 || index === questions.length) {
    index = -1;
    score = 0;
    outcomes = [];
    missed = [];
    get("review").hidden = true;
    get("practice").hidden = true;
    get("meter").value = 0;
    get("score").textContent = 0;
    get("depth").textContent = "0 m";
    questions = randomQuestions();
  }
  next();
});

form.addEventListener("submit", event => {
  event.preventDefault();
  if (!deadline) return;
  if (performance.now() >= deadline) {
    updateClock();
    return;
  }

  const question = questions[index];
  const match = findAnswer(question, input.value);
  if (!match) {
    feedback.textContent = "That answer isn't in this prompt's answer bank. Try another phrase or skip.";
    feedback.hidden = false;
    input.select();
    return;
  }

  const [tier, points] = tiers[match.index];
  finish(`${match.answer} · ${tier} · +${points} points`, points);
});

get("skip").addEventListener("click", () => finish("Skipped. +0 points."));
