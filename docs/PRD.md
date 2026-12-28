# WorkRadar: Product Requirements Document

## 1. Problem statement

Managers piece together their team's day from Slack, Jira, GitHub and email. This takes time, and important signals get missed: a person waiting on an answer, or a task quietly slipping. Each tool shows its own activity, but none answers the manager's real question: **what needs me today?**

WorkRadar is a web app that turns that scattered activity into one morning brief. Its main job: **within one minute, a manager spots who is blocked on something important and sends them help.**

## 2. Target users

- **Primary:** a manager of one team of about 6 to 8 people whose work is spread across several tools. Any function; no particular manager type.
- **Not a user in this version:** team members, senior leaders looking across many teams, and tool administrators.

## 3. User personas

**Asha, team manager (primary).** Runs a mixed product team. Has many meetings and checks in between them. Wants to unblock people fast and not be surprised by a missed deadline. Distrusts summaries she cannot check.

**Ravi, new manager (secondary).** Recently promoted. Reacts to whoever messages last. Wants a clear view of the projects to focus on, today's meetings and other tasks, each in its own group.

## 4. User journey

1. The manager opens the team link and types their name. There is no password.
2. The Morning Brief shows: Urgent right now, Meetings today, Other tasks today, Projects to focus on, Blocked, and Since yesterday.
3. They open an item and read why it is listed, who owns it, the deadline and the original messages.
4. They send a reminder or reply (pretend in this version), assign it, snooze it or mark it done.
5. They return to the brief. Changes are saved online, so others with the link see them.

## 5. Key pain points

- Checking several tools costs time before real work starts.
- Blockers hide in chat messages while the ticket still says "In progress".
- The same piece of work appears as a ticket, a code change and a chat thread, with no link between them.
- Everything looks urgent, so important but quiet work gets ignored.
- Summaries are hard to trust without proof.

## 6. Success metrics

To be measured with 3 to 5 test users on the sample data. **Not yet measured.**

| Metric | Target |
|---|---|
| Time to name who is blocked on the most important work | Under 60 seconds |
| Planted blockers that WorkRadar finds | At least 4 out of 5 |
| Items with their original message one click away | 100% |
| Urgent items the user agrees are urgent | At least 80% |
| Time from opening a blocker to having a reminder ready | Under 30 seconds |
| Users who say they would open it every morning | At least 3 in 4 |

## 7. MVP scope

MVP means the smallest version that proves the idea.

**In:** one team board opened by a link with a long code; made-up data imitating Slack, Jira, GitHub and email; Morning Brief, Item Detail, Blocked and Activity screens; actions saved online.

**Out:** real tool connections, logins and roles, notifications, mobile app, trend reports, actually sending messages.

**Planned next:** AI that writes the morning summary and reminder messages and spots blockers in free text. **This version has no AI inside:** fixed rules sort the work, and reminders are templates.

**Changed along the way:** we built four Eisenhower groups (sorting by urgent and important), then replaced them with the simpler lists from the design. The expected gain is a faster read, which is not yet tested.

## 8. Assumptions

These are untested guesses.

- Managers spend at least 20 minutes a day gathering status.
- Blockers are the most valuable thing to surface first.
- "Urgent" means due today or someone waiting over a day, and a customer is affected.
- "Other tasks today" means anything else due within 2 days or waiting over a day.
- Sample data is realistic enough to show the value.
- Managers would allow an AI to read work messages.

**Privacy:** the long code stops strangers guessing the link, but anyone who has the link can see the board and add actions. Names are not checked. Made-up data only until there is real sign-in.

## 9. Features (must-have vs nice-to-have)

**Must-have (built)**

| Feature | What it does |
|---|---|
| Morning Brief | Urgent items, meetings, tasks, projects, blockers, recent progress |
| "Why this?" | Plain reason an item is listed |
| Blocker detection | Finds "waiting", "blocked" or "stuck" in teammates' messages |
| Linked work items | Shows related ticket, code change and messages together |
| Original messages | Shows a sample copy of each source |
| Reminder and reply | Editable ready-made draft; sending is pretend |
| Done, Snooze, Assign | Saved online and visible to the team |

**Nice-to-have (not built)**

- AI summary and follow-up questions ("Why is the release at risk?")
- "Since you last checked" view of changes only
- Standup view, one person at a time
- Real GitHub connection
