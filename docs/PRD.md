# WorkRadar: Product Requirements Document

## 1. Problem statement

Managers piece together their team's day from Slack, Jira, GitHub and email. This takes time, and important signals get missed: a person waiting on an answer, or a task quietly slipping. Each tool shows its own activity, but none answers the manager's real question: **what needs me today?**

WorkRadar is a web app that turns that scattered activity into one short, prioritised briefing. Its main job: **within one minute, a manager spots who is blocked on something important and sends them help.**

## 2. Target users

- **Primary:** a manager of one team of about 6 to 8 people whose work is spread across several tools. Any function; no particular manager type.
- **Not a user in this version:** team members, senior leaders looking across many teams, and tool administrators.

## 3. User personas

**Asha, team manager (primary).** Runs a mixed product team (engineers, a designer, a tester). Has many meetings and checks in between them. Wants to unblock people fast and not be surprised by a missed deadline. Distrusts summaries she cannot check.

**Ravi, new manager (secondary).** Recently promoted. Struggles to tell urgent from important, and reacts to whoever messages last. Wants help deciding what to do first and what to hand over.

## 4. User journey

1. Asha opens WorkRadar in the morning.
2. She sees a short briefing: top work today, what happened, what needs attention, and who is blocked.
3. The radar shows each item in one of four quadrants (the Eisenhower Matrix, which sorts work by urgency and importance).
4. She opens a "Do now" blocker and reads why it matters, how long the person has waited and who can help.
5. She checks the source message or ticket.
6. She edits the AI-drafted nudge (a short follow-up message) and copies or sends it. In this version, sending is simulated.
7. She moves any item she thinks is in the wrong quadrant, then marks items as handled.

## 5. Key pain points

- Checking several tools costs time before real work starts.
- Blockers hide in chat messages while the ticket still says "In progress".
- The same piece of work appears as a ticket, a code change and a chat thread, with no link between them.
- Everything looks urgent, so important but quiet work gets ignored.
- AI summaries are hard to trust without proof.

## 6. Success metrics

Measured with 3 to 5 test users on the sample data:

| Metric | Target |
|---|---|
| Time to name who is blocked on the most important work | Under 60 seconds |
| Planted blockers that WorkRadar finds | At least 4 out of 5 |
| Items with a working link to their source | 100% |
| Quadrant placements the user agrees with | At least 80% |
| Time from opening a blocker to having a nudge ready | Under 30 seconds |
| Users who say they would open it every morning | At least 3 in 4 |

## 7. MVP scope

MVP means the smallest version that proves the idea.

**In:** one manager, one team, one day of realistic sample data imitating Slack, Jira, GitHub and email; AI briefing; radar with four quadrants; blocker list; source links; nudge drafts; a saved briefing so the app still works if the AI is unavailable.

**Out:** real tool connections, multiple teams, logins and roles, notifications, mobile app, history and trend reports, actually sending messages.

## 8. Assumptions

These are untested guesses.

- Managers spend at least 20 minutes a day gathering status.
- Blockers are the most valuable thing to surface first.
- "Urgent" means due within 2 days, or someone waiting more than 24 hours.
- "Important" means it affects a team goal, a customer or several people.
- Managers accept AI ranking if they can see the reason and override it.
- Sample data is realistic enough to show the value.
- Managers would allow an AI to read work messages. Privacy must be addressed before real use.

## 9. Features (must-have vs nice-to-have)

**Must-have**

| Feature | What it does |
|---|---|
| Daily briefing | Top work, what happened, needs attention, who is blocked |
| Eisenhower radar | Places items in Do now, Schedule, Delegate, Ignore for now |
| "Why this?" | One-line reason for each placement |
| Blocker detection | Finds blockers from ticket status and message wording |
| Linked work items | Combines related ticket, code change and messages into one item |
| Source links | Opens the original sample message or ticket |
| Nudge draft | Writes an editable follow-up to whoever can unblock |
| Manager override | Move an item or mark it handled |

**Nice-to-have**

- Ask a follow-up question ("Why is the release at risk?")
- "Since you last checked" view of changes only
- Standup view, one person at a time
- Real GitHub connection
