# Your Idea Prize Journey

Build a responsive, interactive, single-page website called “Your Idea Prize Journey” for students exploring the Charles Chang Institute for Entrepreneurship’s Idea Prize at Simon Fraser University.

The website should answer two questions at every stage: “What do I do next?” and “What support can I use?” Write directly to the student in plain English. Assume this may be their first pitch competition.

Use the two uploaded images as references:
• The journey map provides the stages and branching structure. Rebuild it as an interactive experience; do not display the chart as the main page.
• The raccoon in the red SFU hoodie is the visual guide. Isolate the character from the photo. Remove the phone interface, black margins, sign, and background. Keep its face, striped tail, and hoodie consistent throughout. Refer to it as the journey guide.

VISUAL STYLE
Use SFU red (#CC0633), white backgrounds, charcoal text, and light grey lines. Use bold, clean headings and generous spacing. Keep the page appropriate for a university program: the raccoon adds personality, while the stage names and next actions remain the focus.

SCROLL EXPERIENCE
Open with “Your Idea Prize Journey,” a waving raccoon, and one line: “Follow your idea from your first question to your next step after the competition.” Add a “Start the journey” button and a smaller “Jump to a stage” link for returning students.

On desktop, keep an illustrated path and the raccoon visible on the left while short stage cards scroll on the right. As a card comes into view, fill the path to its stage marker and change the raccoon’s pose or prop. Scrolling back should reverse the progress. On mobile, use a single column with a slim progress line and a small raccoon beside the active stage. Use natural scrolling, with no forced pauses or scroll locking.

SHARED ROUTE: ONE RACCOON THROUGH STAGES 1–4
Give each stage a short title, one participant action, and one support line. Organize by stages rather than numbered weeks so the Institute can reuse the page.

1. Discover the Idea Prize — Raccoon waves beside an open door.
   Start the public journey when applications open. Invite students to learn who can apply, attend the info session during the application period, and meet potential teammates at an existing monthly pitch workshop.

2. Apply — Raccoon carries a clipboard.
   Help students describe their early idea, submit before the deadline, and know what to expect at kickoff. Direct them to the official program page for current dates and requirements.

3. Develop your idea — Raccoon opens a notebook.
   Show three compact workshop options: “Find Your First Customer” as a customer discovery exercise, “Pitching 101,” and “Finance & Budgeting 101.” Explain what students can take away: a customer interview invitation, a practice pitch, and a budget for a small test. Show the proposed Reading Break check-in as short, live, and optional.

4. Preliminaries — Raccoon holds a microphone.
   Students pitch their idea, explain what they have learned, and receive their result. End this stage with: “Once you receive your result, choose your next steps below.” The page is a guide; it does not determine or announce anyone’s result.

THE FORK: TWO RACCOONS, TWO EQUALLY VISIBLE ROUTES
Immediately after Stage 4, animate the single path splitting into a Y. Two versions of the same raccoon appear: one with a microphone, one with a notebook. Give both the same size, colour intensity, and visual prominence. Use two clear buttons:
   “I’m advancing to finals”
   “I’m not advancing this round”

Selecting a button opens only that route’s two stage cards. Keep an “Explore the other route” link visible. On mobile, stack the two choices as tappable cards. Give each route a shareable link so staff can send students directly to their next steps.

ROUTE A: ADVANCING TO FINALS
5A. Final pitches & awards — Refine your pitch, present to the judges, and use the awards gathering to connect with mentors, judges, and other participants.
6A. Continued mentorship & growth — Choose one next step for your idea. Show confirmed mentoring, alumni connections, or other opportunities the Institute makes available.

ROUTE B: NOT ADVANCING THIS ROUND
5B. Feedback & next steps — Review any feedback available from preliminaries. Pick one part of your idea or pitch to improve and decide what to test next.
6B. Stay connected — Help students find another pitch workshop, explore Catalyst if they want to work on a community partner’s challenge, or learn about Mentor Meet if available to them. End with an actionable invitation: “Choose your next opportunity.” This route should feel just as complete as the finalist route.

CONTENT AND ACCESSIBILITY
Keep each stage readable at a glance. Use real headings, keyboard-accessible buttons, visible focus states, and text labels for both paths. Respect reduced-motion settings: show a static fork and both route buttons with the same content. Keep dates, workshop offerings, and support links editable. Do not invent deadlines, guarantee individual feedback or mentorship, or list alumni events as confirmed without the Institute’s approval.

Official program link:
https://www.sfu.ca/chang-institute/Programs/idea-prize.html

Interaction references:
https://webflow.com/made-in-webflow/website/relume-timeline-cloneable
https://webflow.com/made-in-webflow/website/how-it-works-scroll-into-view

Build the working interactions, including stage navigation, the fork, route selection, and switching routes. The finished page should let a student on their phone reach the right next step without reading the entire timeline.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/22a1335d-edaa-454e-a63b-846244f6dc4a).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
