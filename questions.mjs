const prompts = [
  [1, "Workflow diagrams", "In a lost-and-found workflow, name a role that could have its own swimlane.", [
    "Student|finder|person who found it", "Front desk|reception", "Campus security|security", "Item owner|owner|claimant", "Inventory coordinator|inventory manager"
  ]],
  [2, "Git", "You fixed a bug yesterday. Name a Git detail that can help you find that change again.", [
    "Commit message|message", "Commit date|timestamp|date", "Commit hash|sha|commit sha", "Author|commit author", "Changed file path|file path|filename"
  ]],
  [3, "Agents and React", "Name something you could give a coding agent to help it fix a React form.", [
    "Error message|error", "Component code|source code|component", "Steps to reproduce|reproduction steps", "Expected behavior|acceptance criteria", "Failing test|test case|failing regression test"
  ]],
  [4, "Backends and testing", "A campus app lets students join an event. Name a case you would test on the backend.", [
    "Successful signup|valid signup|successful registration", "Missing event ID|missing id", "Full event|event at capacity", "Duplicate signup|duplicate rsvp", "Two students request the last spot|concurrent signup|concurrent requests"
  ]],
  [5, "Database hosting", "A campus events app redeploys nightly. Name something to save in persistent storage.", [
    "User accounts|accounts|users", "Event listings|events", "RSVP records|rsvps", "Waitlist positions|waitlist", "Reminder delivery history|delivery history"
  ]],
  [6, "Deploy pipeline", "Your live site still shows the old version. Name one thing you would check in the deployment pipeline.", [
    "Build logs|build log", "Test results|tests", "Deployed commit SHA|deployed commit hash", "Configured deploy branch|deploy branch|deployment branch", "Production artifact promotion|artifact promotion|whether the build artifact was promoted to production"
  ]],
  [7, "Simulation", "Name one input you could vary in a campus shuttle simulation to study passenger wait times.", [
    "Number of buses|bus count|fleet size", "Bus capacity|capacity", "Passenger arrival rate|arrival rate", "Time at each stop|dwell time|time spent at each stop", "Bus departure spacing|headway|departure interval"
  ]],
  [8, "Workflow design", "Name a step to complete before emailing an official scholarship decision.", [
    "Check eligibility|eligibility check", "Review the application|review application", "Verify supporting documents|verify documents", "Resolve conflicting scores|resolve conflicting reviewer scores", "Confirm award is within budget|confirm the final award amount is within budget|check award budget"
  ]],
  [9, "Triggers and state", "Name an event that could immediately trigger a campus help desk workflow.", [
    "Ticket submitted|new ticket|ticket created", "Reply received|new reply", "Attachment uploaded|file uploaded", "Ticket reassigned|reassignment", "Closed ticket reopened|ticket reopened|reopened ticket"
  ]],
  [10, "Failures and retries", "An email reminder run crashed. Name evidence that the provider accepted a particular send attempt.", [
    "Sent-mail record|sent record", "Delivery log|provider log", "Provider message ID|email provider message id|message id", "Per-recipient send receipt|send receipt", "Provider record tied to an idempotency key|idempotency key record|provider record tied to the original idempotency key"
  ]],
  [11, "Cloud workflows", "Name a factor in choosing between a local workflow step and a hosted model API.", [
    "Cost|price", "Privacy|data privacy", "Output quality|accuracy|model quality", "Provider data retention|data retention", "Scheduled runs while the laptop is off|laptop uptime|offline laptop|whether scheduled runs must work while your laptop is off"
  ]]
];

export const questions = prompts.map(([quiz, topic, prompt, choices]) => ({
  quiz, topic, prompt, answers: choices.map(choice => choice.split("|"))
}));

export const tiers = [
  ["Swimmer", 10],
  ["Common", 25],
  ["Uncommon", 50],
  ["Rare", 75],
  ["One in a Vibillion", 100]
];

export function normalize(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

export function findAnswer(question, value) {
  const answer = normalize(value);
  return question.answers.findIndex(group => group.some(alias => normalize(alias) === answer));
}

export function dailyQuestions(date) {
  const day = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000);
  const offset = (day * 7) % questions.length;
  return Array.from({ length: 7 }, (_, index) => questions[(offset + index) % questions.length]);
}
