// Imported from Vibillion_SI212_Question_Bank.xlsx, Questions tab.
export const questions = [
  {
    id: "Q01",
    topic: "Git history",
    prompt: "Name a detail you might put in a bug-fix commit message.",
    answers: [
      ["Fix summary", "Feature", "Reason", "Issue number", "User impact"],
      ["Affected screen", "Trigger", "Error message", "Tests", "Regression"],
      ["Edge case", "Compatibility", "Migration", "Rollback", "Assumption"],
      ["Trade-off", "Scope", "State change", "Restart behavior", "Open issue"],
      ["Code layer", "Invariant", "Dependency version", "Production symptom", "Test gap"]
    ]
  },
  {
    id: "Q02",
    topic: "Git recovery",
    prompt: "Name something you’d check before restoring an older Git version.",
    answers: [
      ["Commit", "Branch", "Unsaved edits", "File path", "Git status"],
      ["Untracked files", "Staged changes", "Working version", "Affected files", "Shared branch"],
      ["Renames", "Local config", "Build assets", "Dependencies", "Database schema"],
      ["Repository", "Remote history", "Passing tests", "Merge state", "Release tag"],
      ["Data recovery", "Merge parent", "Submodules", "Unrelated changes", "Deployed artifact"]
    ]
  },
  {
    id: "Q03",
    topic: "Coding agents",
    prompt: "Name something you could give a coding agent to help fix a UI bug.",
    answers: [
      ["Screenshot", "Error message", "Reproduction steps", "Expected behavior", "Source file"],
      ["Actual behavior", "Browser version", "URL", "Console log", "Viewport"],
      ["Account role", "Sample data", "Status code", "Working commit", "Feature flag"],
      ["Design spec", "Focus order", "Route parameters", "Locale", "Previous state"],
      ["Test fixture", "Timing sequence", "Server state", "Passing example", "Accessibility tree"]
    ]
  },
  {
    id: "Q04",
    topic: "Agent evaluation",
    prompt: "Name a way to check that an agent’s fix actually works.",
    answers: [
      ["Browser test", "Unit tests", "Code diff", "Screenshots", "Reproduction steps"],
      ["Regression test", "Mobile test", "Invalid input", "Peer review", "Console logs"],
      ["Reload", "New account", "Design spec", "Live site", "Keyboard test"],
      ["Manual calculation", "Existing data", "API response", "Interrupted run", "Double submission"],
      ["Independent fixture", "Second implementation", "Clean checkout", "Process restart", "Concurrent writes"]
    ]
  },
  {
    id: "Q05",
    topic: "React UI",
    prompt: "Name something a React events page might remember while you use it.",
    answers: [
      ["Search text", "Category", "Open dialog", "Page number", "Loading state"],
      ["Date", "Expanded card", "Sort order", "Error", "Active tab"],
      ["Draft", "Map marker", "Refresh status", "Pending RSVP", "Accessibility filter"],
      ["Focused suggestion", "Dismissed banner", "Previous query", "Previous filters", "Edited event"],
      ["Focus target", "Request counter", "Draft conflict", "Confirmed count", "Undo target"]
    ]
  },
  {
    id: "Q06",
    topic: "Web backends",
    prompt: "Name something an RSVP API could send back in its response.",
    answers: [
      ["Success message", "Error message", "RSVP count", "Confirmation ID", "Event details"],
      ["Status code", "Remaining seats", "Waitlist position", "Cancellation deadline", "RSVP status"],
      ["Opening time", "Validation errors", "Login requirement", "Eligibility reason", "Record URL"],
      ["Reused RSVP", "Retry delay", "Confirmation time", "Request ID", "Email status"],
      ["Record version", "Registration closure", "Rejoin time", "Capacity rule", "Waitlist timestamp"]
    ]
  },
  {
    id: "Q07",
    topic: "Data modeling",
    prompt: "Name a field a library equipment database could store.",
    answers: [
      ["Item name", "Borrower", "Due date", "Checkout date", "Availability"],
      ["Inventory tag", "Pickup location", "Return condition", "Reservation status", "Category"],
      ["Deposit", "Renewals", "Maintenance status", "Replacement value", "Storage bin"],
      ["Condition photos", "Policy version", "Inspection date", "Waitlist timestamp", "Kit ID"],
      ["Custody history", "Accessory checklist", "Calibration expiry", "Training requirement", "Override reason"]
    ]
  },
  {
    id: "Q08",
    topic: "Design and planning",
    prompt: "Name a feature you could verify in a job tracker.",
    answers: [
      ["Add job", "Mark applied", "Delete job", "Company search", "Status filter"],
      ["Save edits", "Edit deadline", "Link validation", "Deadline sorting", "Mobile layout"],
      ["Keyboard navigation", "Save confirmation", "Duplicate detection", "Export jobs", "Reset search"],
      ["User permissions", "Data migration", "Import errors", "Draft recovery", "Archive search"],
      ["Edit conflicts", "Timezone preservation", "Daylight saving", "Undo", "Sync status"]
    ]
  },
  {
    id: "Q09",
    topic: "Testing",
    prompt: "Name an input you’d try when testing a room booking form.",
    answers: [
      ["Same room", "Different rooms", "Same user", "Different user", "Unavailable room"],
      ["Overlapping times", "Separate times", "Canceled booking", "Back-to-back bookings", "Missing fields"],
      ["Double click", "Nested times", "Duplicate names", "Request retry", "Rescheduled booking"],
      ["Maintenance block", "Different timezones", "Simultaneous submissions", "Zero duration", "Retired room"],
      ["Expired hold", "Stale revision", "Repeated hour", "Draft booking", "Changed request"]
    ]
  },
  {
    id: "Q10",
    topic: "Test datasets",
    prompt: "Name a kind of row you’d include in a job-import test file.",
    answers: [
      ["Complete posting", "Missing company", "Missing title", "Bad URL", "Duplicate row"],
      ["Extra spaces", "Blank row", "Expired deadline", "Long description", "International location"],
      ["Unicode text", "Multiple locations", "Remote role", "Quoted comma", "Missing currency"],
      ["Line break", "Ambiguous date", "Optional blanks", "Repeated title", "Reposted role"],
      ["Byte-order mark", "Invisible character", "Timezone offset", "Redirect URL", "Formula marker"]
    ]
  },
  {
    id: "Q11",
    topic: "Cloud hosting",
    prompt: "Name something you’d compare when picking a web host.",
    answers: [
      ["Price", "Storage", "Bandwidth", "Uptime", "Traffic limits"],
      ["Build minutes", "Memory", "Custom domains", "Database support", "Deployment setup"],
      ["Cold starts", "Log retention", "Request timeout", "Concurrency", "Regions"],
      ["Background workers", "Preview deployments", "Persistent disk", "Backup frequency", "Project limit"],
      ["Idle suspension", "Egress charges", "Spending caps", "Private networking", "Scaling increments"]
    ]
  },
  {
    id: "Q12",
    topic: "Deploy configuration",
    prompt: "Name a setting that might differ between your laptop and a deployed app.",
    answers: [
      ["Port", "API URL", "Database URL", "API key", "Log level"],
      ["Site origin", "Callback URL", "Feature flag", "Debug mode", "Email sender"],
      ["Storage bucket", "Queue name", "Secure cookies", "Allowed origins", "Cache duration"],
      ["Worker count", "Monitoring endpoint", "Pool size", "Health endpoint", "Upload limit"],
      ["Trusted proxies", "Cookie domain", "Migration policy", "Rate limit", "Secret rotation"]
    ]
  },
  {
    id: "Q13",
    topic: "Deploy pipeline",
    prompt: "Name a check a deploy pipeline could run automatically.",
    answers: [
      ["Unit tests", "Build", "Lint", "Type check", "Integration tests"],
      ["Config validation", "Login test", "Broken links", "Migrations", "Formatting"],
      ["Secret scan", "Lockfile validation", "Bundle size", "Accessibility scan", "Startup test"],
      ["API compatibility", "Artifact checksum", "Rollback test", "Asset verification", "Dependency scan"],
      ["Required variables", "Migration order", "Commit metadata", "Memory limits", "Fresh database"]
    ]
  },
  {
    id: "Q14",
    topic: "Deployed debugging",
    prompt: "Name something you’d inspect when a site works locally but fails after deployment.",
    answers: [
      ["Error message", "HTTP status", "Build logs", "Runtime logs", "Browser console"],
      ["Request URL", "Deployment time", "Node version", "Environment variables", "Database connection"],
      ["Restart count", "Listening port", "Health check", "Deployed commit", "Memory usage"],
      ["Filename case", "Cold start", "Request origin", "Asset path", "Schema version"],
      ["DNS resolution", "Proxy path", "CPU architecture", "Cookie flags", "Build-time config"]
    ]
  },
  {
    id: "Q15",
    topic: "Database hosting",
    prompt: "Name something a campus club app should save between restarts.",
    answers: [
      ["Accounts", "Events", "RSVPs", "Posts", "Settings"],
      ["Membership", "Drafts", "Locations", "Roles", "Comments"],
      ["Moderation decisions", "Audit history", "Subscriptions", "Attachments", "Attendance"],
      ["Invite expiry", "Queued reminders", "Payment references", "Cancellation reasons", "Check-ins"],
      ["Notice acknowledgment", "Delivery receipts", "Event timezone", "Edit lineage", "Consent withdrawals"]
    ]
  },
  {
    id: "Q16",
    topic: "Sign-in and permissions",
    prompt: "Name something a sign-in system might verify.",
    answers: [
      ["Password", "Email link", "One-time code", "Passkey", "Token signature"],
      ["Session cookie", "Recovery code", "Authenticator prompt", "Security key", "Identity assertion"],
      ["Token expiry", "Session revocation", "Account lock", "Account match", "MFA completion"],
      ["Token issuer", "Token audience", "Link reuse", "Challenge match", "Account status"],
      ["OAuth state", "OIDC nonce", "Relying party", "External identity", "Recovery expiry"]
    ]
  },
  {
    id: "Q17",
    topic: "Authorization",
    prompt: "Name an action that should require permission in a student club app.",
    answers: [
      ["Delete posts", "Edit events", "View roster", "Invite members", "Approve requests"],
      ["Create events", "Read messages", "Export attendance", "Change roles", "View drafts"],
      ["Approve reimbursements", "Transfer ownership", "View contacts", "Publish announcements", "Revoke invites"],
      ["Restore records", "Override capacity", "View history", "Change retention", "Download attachments"],
      ["Impersonate users", "Approve imports", "View audits", "Grant access", "View reports"]
    ]
  },
  {
    id: "Q18",
    topic: "Simulation inputs",
    prompt: "Name a setting you could change in a simulation of laptop loans.",
    answers: [
      ["Laptop count", "Arrival rate", "Loan length", "Desk hours", "Staff count"],
      ["Pickup time", "Return delay", "No-show rate", "Repair time", "Walk-in share"],
      ["Missing chargers", "Battery threshold", "Grace period", "Priority share", "ID verification"],
      ["Return variability", "Adapter demand", "Delivery delay", "Closure frequency", "Overnight slots"],
      ["Reimaging rate", "Exam demand", "Weekend delays", "Preclosure demand", "Rebooking rate"]
    ]
  },
  {
    id: "Q19",
    topic: "Simulation uncertainty",
    prompt: "Name something that could vary randomly in a campus clinic simulation.",
    answers: [
      ["Arrivals", "Visit duration", "No-shows", "Walk-ins", "Absences"],
      ["Late arrivals", "Cleanup time", "First visits", "Call duration", "Follow-up rate"],
      ["Check-in errors", "Case severity", "Interpreter needs", "Equipment downtime", "Cancellation time"],
      ["Insurance checks", "Second providers", "Emergency diversions", "Rescheduling", "Room availability"],
      ["Weather cancellations", "Slot refills", "Patient abandonment", "Interpreter handoffs", "Same-day referrals"]
    ]
  },
  {
    id: "Q20",
    topic: "Simulation results",
    prompt: "Name a number you could track in a shuttle simulation.",
    answers: [
      ["Average wait", "Ridership", "Trip time", "Cost", "Missed pickups"],
      ["Maximum wait", "Occupancy", "Punctuality", "Fuel", "Left-behind riders"],
      ["Median wait", "P95 wait", "Idle time", "Boarding delay", "Trips"],
      ["Stop-level waits", "Overtime", "Missed transfers", "Bus bunching", "Queue length"],
      ["Repeated waits", "Seat-miles", "Wait variability", "Recovery time", "Travel-time reliability"]
    ]
  },
  {
    id: "Q21",
    topic: "Workflow boundaries",
    prompt: "Name a task in an equipment lending workflow that could have several steps.",
    answers: [
      ["Reservations", "Checkout", "Returns", "Repairs", "Renewals"],
      ["Eligibility checks", "Waitlist management", "Overdue returns", "Inventory intake", "Loss investigation"],
      ["Deposit refunds", "Kit preparation", "Accessibility requests", "Staff onboarding", "Daily closeout"],
      ["Site transfers", "Damage disputes", "Decommissioning", "Recalls", "Accessory replacement"],
      ["Inventory reconciliation", "Emergency loans", "Asset recovery", "Safety recertification", "Kit substitution"]
    ]
  },
  {
    id: "Q22",
    topic: "Workflow diagrams",
    prompt: "Name a factor that could change the path of a scholarship application.",
    answers: [
      ["Completeness", "Eligibility", "Deadline", "Approval", "Funding"],
      ["Interview", "Reference", "Duplicate", "Acceptance", "Reviewer conflict"],
      ["Transcript", "Appeal timing", "Extension", "Score", "Withdrawal"],
      ["Approval limit", "Tie", "Enrollment", "Signature", "Verification timeout"],
      ["Renewal", "Grant conflict", "New revision", "Override evidence", "Prior disclosure"]
    ]
  },
  {
    id: "Q23",
    topic: "Human and automated steps",
    prompt: "Name a scholarship task that benefits from human judgment.",
    answers: [
      ["Winner selection", "Award approval", "Essay review", "Interviews", "Appeals"],
      ["Eligibility exceptions", "Tie-breaking", "Reference review", "Extensions", "Duplicate review"],
      ["Budget exceptions", "Hardship assessment", "Reviewer conflicts", "Personalized feedback", "Document review"],
      ["Alternative credentials", "Bias review", "Scoring disputes", "Consent disputes", "Released corrections"],
      ["Award redistribution", "Rubric exceptions", "Donor restrictions", "Deadline remedies", "Late disclosures"]
    ]
  },
  {
    id: "Q24",
    topic: "Workflow handoffs",
    prompt: "Name information one job tracker step could pass to the next.",
    answers: [
      ["Job title", "Company", "Job URL", "Resume draft", "Fit score"],
      ["Requirements", "Deadline", "Eligibility", "Validation errors", "Cover letter"],
      ["Evidence", "Corrections", "Posting ID", "Location", "Portal requirements"],
      ["Snapshot time", "Qualification gaps", "Draft version", "Decision rationale", "Salary currency"],
      ["Field mapping", "Approved claims", "Source passage", "Rule version", "Posting fingerprint"]
    ]
  },
  {
    id: "Q25",
    topic: "Workflow triggers",
    prompt: "Name an event that could trigger a help desk workflow.",
    answers: [
      ["New ticket", "New reply", "Status change", "Assignment", "Closure"],
      ["Attachment", "Reopening", "Priority change", "Category change", "Withdrawal"],
      ["Shift change", "Outage", "Escalation", "Team transfer", "Ticket merge"],
      ["Survey response", "Severity change", "Device return", "Attachment removal", "Replacement approval"],
      ["Service restoration", "Article rejection", "Maintenance cancellation", "Owner change", "Building correction"]
    ]
  },
  {
    id: "Q26",
    topic: "Scheduled jobs",
    prompt: "Name a campus app task that could run every night.",
    answers: [
      ["Reminders", "Backups", "Reports", "Roster sync", "Post archiving"],
      ["Overdue checks", "Hours updates", "Seat summary", "Invite cleanup", "Dashboard refresh"],
      ["Reservation reconciliation", "Inventory check", "Event refresh", "Job digest", "Retention cleanup"],
      ["Certificate checks", "Ticket summary", "Hold cleanup", "Eligibility refresh", "Draft check"],
      ["Restore test", "Timezone check", "Inventory reconciliation", "Owner audit", "Deadline audit"]
    ]
  },
  {
    id: "Q27",
    topic: "Polling and webhooks",
    prompt: "Name a factor when choosing between polling and webhooks.",
    answers: [
      ["Polling support", "Latency", "Cost", "Rate limits", "Update frequency"],
      ["Webhook support", "Network access", "Public endpoint", "Setup effort", "Alert urgency"],
      ["Traffic spikes", "Payload detail", "Delivery reliability", "HTTPS support", "Sender verification"],
      ["Replay", "Duplicate detection", "Event ordering", "Change cursor", "Source retention"],
      ["Stable pagination", "Replay backlog", "Deletion events", "Retry timing", "Subscription filters"]
    ]
  },
  {
    id: "Q28",
    topic: "Work queues",
    prompt: "Name a task a job tracker could put on a work queue.",
    answers: [
      ["Job import", "Send reminder", "Draft letter", "Check deadline", "Score fit"],
      ["Source refresh", "Parse resume", "Validate draft", "Deduplicate posting", "Generate digest"],
      ["Retry fetch", "Extract salary", "Normalize location", "Archive listings", "Reindex search"],
      ["Fetch page", "Check redirects", "Compare revisions", "Rescore fit", "Render PDF"],
      ["Reconcile confirmations", "Refresh checkpoint", "Recompute tags", "Backfill fields", "Remove exports"]
    ]
  },
  {
    id: "Q29",
    topic: "State and access",
    prompt: "Name a filter for finding matching assignment submissions.",
    answers: [
      ["Missing", "Late", "Ungraded", "Assignment", "Student"],
      ["Section", "Extension", "Needs revision", "Grader", "Date range"],
      ["Missing attachment", "Open appeal", "Accommodation", "Second review", "Drafts"],
      ["Edited submission", "Missing criterion", "Makeup submission", "Unassigned appeal", "Processing"],
      ["Duplicate final", "Old rubric", "Changed score", "Overdue regrade", "Closed extension"]
    ]
  },
  {
    id: "Q30",
    topic: "Append-only history",
    prompt: "Name an event you could add to a job tracker’s append-only history.",
    answers: [
      ["Job saved", "Status changed", "Application submitted", "Job archived", "Note added"],
      ["Deadline edited", "Interview scheduled", "Offer received", "Draft generated", "Draft approved"],
      ["Eligibility corrected", "Source changed", "Duplicate merged", "Reminder sent", "Interview canceled"],
      ["Criteria updated", "Posting closed", "Resume attached", "Application withdrawn", "Company normalized"],
      ["Eligibility override", "Import recovery", "URL redirected", "Access revoked", "Score recalculated"]
    ]
  },
  {
    id: "Q31",
    topic: "Concurrency",
    prompt: "Name a shared record two simultaneous runs could both try to update.",
    answers: [
      ["Seat count", "Inventory count", "Waitlist", "Balance", "Application status"],
      ["Loan availability", "Budget", "Job assignment", "Profile settings", "Grade total"],
      ["Shared draft", "Reminder count", "Deadline override", "Booking calendar", "Approval status"],
      ["Checkpoint", "Usage count", "Eligibility status", "Ticket priority", "Schedule exception"],
      ["Import cursor", "Worker lease", "Equipment tag", "Sync timestamp", "Approved revision"]
    ]
  },
  {
    id: "Q32",
    topic: "Idempotency",
    prompt: "Name an action that leaves the same data if you immediately repeat it. Ignore logs and notifications.",
    answers: [
      ["Mark read", "Set status", "Disable notifications", "Set volume", "Archive record"],
      ["Set deadline", "Remove tag", "Add member", "Zero quantity", "Clear filter"],
      ["Overwrite file", "Delete draft", "Set name", "Pin event", "Revoke invite"],
      ["Upsert record", "Overwrite cache", "Sort list", "Assign role", "Rebuild index"],
      ["Replace view", "Ensure queue", "Skip migration", "Reconcile roles", "Deduplicate payment"]
    ]
  },
  {
    id: "Q33",
    topic: "Partial failure",
    prompt: "Name something that could help an interrupted reminder job resume safely.",
    answers: [
      ["Retry button", "Send history", "Checkpoint", "Error log", "Duplicate detection"],
      ["Recipient IDs", "Message IDs", "Recipient status", "Retry limit", "Failure queue"],
      ["Idempotency keys", "Pending list", "Batch marker", "Delivery lookup", "Success timestamp"],
      ["Unique constraint", "Worker timeout", "Error categories", "Recipient snapshot", "Attempt count"],
      ["Send reconciliation", "Transactional outbox", "Worker lease", "Terminal status", "Content version"]
    ]
  },
  {
    id: "Q34",
    topic: "Failure visibility",
    prompt: "Name a way an app could make a failed job import visible.",
    answers: [
      ["Error banner", "Email alert", "Dashboard warning", "Retry notice", "Desktop notification"],
      ["Failed badge", "Support message", "Incident ticket", "Missing results", "Stale label"],
      ["Partial-import warning", "Zero-result alert", "Failure digest", "Cached notice", "Owner escalation"],
      ["Count chart", "Source warning", "Retry alert", "Skipped listings", "Field errors"],
      ["Stalled watermark", "Old-data warning", "Distribution alert", "Unacknowledged alert", "ID reconciliation"]
    ]
  },
  {
    id: "Q35",
    topic: "Least privilege",
    prompt: "Name a way to limit what a job-fit agent can access or do.",
    answers: [
      ["Read-only access", "Scoped token", "Tool allowlist", "Sandbox", "Human approval"],
      ["Folder restriction", "Email block", "Browser restriction", "Record scope", "Service account"],
      ["Token expiry", "Field selection", "Secret isolation", "Write restriction", "Network allowlist"],
      ["Output scope", "Redaction", "Export approval", "User permissions", "Temporary isolation"],
      ["Route restriction", "Record snapshot", "Stage credentials", "Output validation", "Database view"]
    ]
  },
  {
    id: "Q36",
    topic: "Untrusted inputs",
    prompt: "Name somewhere outside-written text could enter a job tracker.",
    answers: [
      ["Job posting", "Email", "Resume", "Webpage", "Comment"],
      ["Letter template", "Application form", "Recruiter message", "Company profile", "Linked document"],
      ["Linked PDF", "Forum reply", "Alt text", "Employer FAQ", "Spreadsheet cell"],
      ["RSS feed", "API error", "Search snippet", "HTML metadata", "OCR text"],
      ["Calendar invite", "Redirected page", "Repository issue", "Video captions", "Document notes"]
    ]
  },
  {
    id: "Q37",
    topic: "Cloud AI workflows",
    prompt: "Name something to weigh when choosing a local or hosted AI model.",
    answers: [
      ["Cost", "Privacy", "Speed", "Quality", "Internet access"],
      ["Hardware", "Data retention", "Reliability", "Usage limits", "Setup effort"],
      ["Unattended runs", "Context window", "Offline support", "Hosting region", "Maintenance"],
      ["Training opt-out", "Batch support", "Version control", "Usage logs", "Backups"],
      ["Compliance", "GPU capacity", "Reproducibility", "Model retirement", "Key deletion"]
    ]
  },
  {
    id: "Q38",
    topic: "AI usage costs",
    prompt: "Name something that might change the cost of a hosted AI workflow.",
    answers: [
      ["User count", "Run count", "Input length", "Output length", "Model choice"],
      ["Retries", "Call frequency", "Image inputs", "Tool fees", "Batch pricing"],
      ["Exchange rates", "Cache hits", "Chat history", "Traffic spikes", "Free quota"],
      ["Failed requests", "Validation reruns", "Reasoning tokens", "Image size", "Minimum charge"],
      ["Volume discounts", "Regional pricing", "Cache lifetime", "Fallback routing", "Key ownership"]
    ]
  },
  {
    id: "Q39",
    topic: "Job tracker evidence",
    prompt: "Name a detail a new-grad job tracker could check for eligibility.",
    answers: [
      ["Graduation date", "Experience", "Location", "Degree", "Software skills"],
      ["Work authorization", "Sponsorship", "Start date", "Remote eligibility", "Portfolio"],
      ["Internships", "Major", "Languages", "Clearance", "Travel"],
      ["Coursework", "Deadline", "Shifts", "GPA", "Certification"],
      ["Postgrad experience", "Contract work", "Cohort timing", "Part-time credit", "Relocation deadline"]
    ]
  },
  {
    id: "Q40",
    topic: "Change records",
    prompt: "Name evidence you’d include to show why a job tracker needed a fix.",
    answers: [
      ["Screenshot", "Wrong output", "Error message", "User report", "Failing test"],
      ["Posting text", "Expected output", "Record ID", "Reproduction steps", "Before-after comparison"],
      ["Spec mismatch", "Passing example", "Diagram step", "Run log", "Form field"],
      ["Minimal input", "Manual review", "Rule version", "Retry state", "Input collision"],
      ["First-bad commit", "Stale action", "Faulty assumption", "Matched cases", "Regression check"]
    ]
  }
];

export const tiers = [
  ["Swimmer", 10],
  ["Common", 25],
  ["Uncommon", 45],
  ["Rare", 70],
  ["One in a Vibillion", 100]
];

export function normalize(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

export function findAnswer(question, value) {
  const answer = normalize(value);
  for (const [index, options] of question.answers.entries()) {
    const matched = options.find(option => normalize(option) === answer);
    if (matched) return { index, answer: matched };
  }
  return null;
}

export function randomQuestions() {
  const pool = [...questions];
  for (let index = 0; index < 7; index += 1) {
    const pick = index + Math.floor(Math.random() * (pool.length - index));
    [pool[index], pool[pick]] = [pool[pick], pool[index]];
  }
  return pool.slice(0, 7);
}
