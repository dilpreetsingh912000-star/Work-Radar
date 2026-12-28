# WorkRadar: how it was built with AI

WorkRadar is a web app that shows a team manager what needs attention today. I am a product manager, not a developer. I described what I wanted, and AI built it. The app runs on made-up data and **has no AI inside it**: AI was used to build it.

## 1. AI tools used

| Tool | What it was for |
|---|---|
| Claude Code (Anthropic's AI assistant, inside my code editor) | Brainstorming, the requirements document, writing the app, testing it, setting up online storage, saving the code, and writing this document |
| Google Stitch (inferred from the name of my design export; the sessions do not record it) | The screen designs and design rules that the app follows |

## 2. Key prompts

These are my own words, shortened with "…".

1. > "hey, here is the context for a new app, lets do some brain storming … Build WorkRadar, a web application that helps managers quickly understand: Top work for the day, What happened today, What requires immediate attention, Who is blocked …"

   **Produced:** the core idea of a one-minute morning brief, and questions about users and grading.

2. > "… use this prioritization method Eisenhower Matrix . lets go with the sample data first, no need to put real data yet"

   **Produced:** the first requirements document, built around sample data.

3. > "… keep it simple, plain HTML, CSS and JavaScript files that open in a browser, nothing extra to install; never put passwords or secret keys in any file"

   **Produced:** project rules that replaced the AI's earlier, more complex technical plan.

4. > "Show all four Eisenhower groups on the home screen, Build version 1 from the plan, matching the screens in design/ … The manager's path - Login → Morning Brief → click an item → act → back to the brief …"

   **Produced:** the first working app with five screens.

5. > "remove the eisenhower groups and keep the original plan"

   **Produced:** the simpler lists from my design.

6. > "Write docs/ACCEPTANCE.md: 6 to 8 checks the app must pass … Then test the app against every check, in the browser, clicking and typing like a real user so I can watch …"

   **Produced:** eight checks, a failed check that led to new home screen groups, and saved screenshots.

7. > "Before we touch Supabase: propose how the app's data should be stored online, in plain words … Don't create anything yet."

   **Produced:** a table-by-table plan with rules on who can see and add, and a plain warning about privacy.

8. > "… Tell me the cost and wait for my yes before creating anything. Keep anything secret out of the app …"

   **Produced:** online storage at no cost, after the AI found both free project slots were already in use.

## 3. What I changed or decided myself

- I chose the Eisenhower Matrix to sort work, and later removed it.
- I decided to start with sample data.
- I decided the app is for any kind of team manager.
- For the main one-minute goal, I accepted the AI's suggestion: spot who is blocked and send help.
- I aimed to submit on the first day, although I had a week.
- I set how the AI should work with me: plain English, short answers, product questions only.
- I set the rules: plain web files, nothing to install, no secrets in files.
- I brought my own screen designs and told the AI to follow them.
- I wrote the check that a new manager should see projects, meetings and tasks under their own categories.
- I decided there would be no login, only a team link.
- I asked to see the cost before anything was created. When both free slots were full, I accepted the AI's recommendation to use my empty project.
- I had the live site update itself from my saved code.

## 4. Key trade-offs

| Choice | What it gained | What it cost |
|---|---|---|
| Design's simple lists instead of four Eisenhower groups | Matches the design; expected to be quicker to read (untested) | No clear "schedule" or "delegate" guidance |
| Fixed rules instead of AI in the app | Free, predictable, every item explains itself | The app is not yet "AI-powered"; it only spots set words such as "waiting" |
| Made-up data instead of real tool connections | Reliable demo, no private messages | Does not prove it works with real work |
| Plain web files | Nothing to install | Fewer ready-made building blocks |
| Team link with a long code, no login | No sign-up friction | Not real privacy: anyone with the link can see and add |
| Actions can be added but never changed or deleted | Strangers cannot erase history | Replies and reminders cannot be undone; test entries need manual clean-up |
| Public key inside a file | The app can reach the online store | Safety depends fully on the store's access rules |
| Free plan for online storage | No cost | Pauses after a week without use |

## Testing, honestly

| Date and run | Result | Notes |
|---|---|---|
| 28 Dec, run 1 | 3 of 8 | One real gap (projects and meetings missing). The other failures happened after the sign-in screen appeared unexpectedly |
| 28 Dec, run 2 | Not finished | The test froze and was stopped |
| 28 Dec, run 3 | 1 of 8 | Probably a test-window problem, never confirmed |
| 28 Dec, run 4 | 8 of 8 | After adding the missing groups |
| 29 Dec, run 1 | 0 of 8 | The test did not wait for online loading |
| 29 Dec, run 2 | 8 of 8 | Online storage |
| 29 Dec, run 3 | 8 of 8 | After rebuilding the online store |

The first online store later disappeared from my account, which broke the app. The cause is not known. The AI rebuilt it in a new project called work-radar, with the same rules and sample data.

A separate check tried to break the access rules: reading without the code returned nothing, and changing or deleting was refused.

**Never tested:** real users (so no success target is measured), two people using it at the same moment, the live site beyond its opening screens, and the online version on a phone.

## 5. Technical concepts

| Concept | In plain words | Where it shows up |
|---|---|---|
| HTML, CSS, JavaScript | The page's content, its looks and its behaviour | index.html, css/, js/ |
| Business rules | Fixed "if this, then that" decisions | js/rules.js decides what is urgent |
| Browser memory | A small note the browser keeps | Your name and team link, in js/store.js |
| Online database (Supabase) | Shared tables stored on the internet | The work items and actions |
| Access rules | The database itself decides who may read or add | Set in Supabase; the team code unlocks one board |
| Public and secret keys | A public key says where to knock; a secret key opens everything | Only the public one is in js/config.js |
| Add-only history | New lines are added; old ones are never edited | The list of actions |
| Code storage (GitHub) | Keeps saved versions of the project | The public Work-Radar project |
| Hosting (Vercel) | Puts the app on a web address | work-radar-eight.vercel.app, updated from GitHub |
| Acceptance checks | "When I do X, I should see Y" | docs/ACCEPTANCE.md and tests/ |
