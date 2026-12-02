export const programUrl = 'https://www.sfu.ca/chang-institute/Programs/idea-prize.html';
export const links = {
  program: programUrl,
  workshop: 'https://www.sfu.ca/chang-institute/events/pitch-workshop.html',
  catalyst: 'https://www.sfu.ca/chang-institute/Programs/entrepreneurship-challenge.html',
  mentor: 'https://www.sfu.ca/chang-institute/Programs/mentor-meet.html',
  contact: 'https://www.sfu.ca/chang-institute/contact.html',
};
export type JourneyRoute = 'finals' | 'next-steps';
export const supportOpportunities = [
  { title: 'Mentor Meet', url: links.mentor, audience: 'SFU students', cost: 0, minMinutes: 15, maxMinutes: 20, virtual: true, subjectToAvailability: true, ongoingMentorGuaranteed: false, introductionsGuaranteed: false, description: 'Book a free, 15–20 minute virtual session for feedback on your idea or to discuss a next step. Subject to availability; an ongoing mentor or industry introductions are not promised.' },
  { title: 'Monthly pitch workshops', url: links.workshop, description: 'Practise a revised pitch, get peer feedback, and meet other attendees.' },
  { title: 'Catalyst', url: links.catalyst, separateProgram: true, automaticEntry: false, description: 'Explore a separate program working on a community partner’s challenge. Entry is not automatic after Idea Prize.' },
];
export function parseJourneyRoute(value: unknown): JourneyRoute | undefined {
  return value === 'finals' || value === 'next-steps' ? value : undefined;
}
export interface Stage {
  id: string;
  number: string;
  title: string;
  intro: string;
  action: string;
  support: string;
  link: string;
  linkLabel: string;
  pose: number;
  note?: string;
}
export const sharedStages: Stage[] = [
  { id: 'discover', number: '01', title: 'Discover the Idea Prize', intro: 'Every idea starts with a little curiosity.', action: 'When applications open, check who can apply and join an info session during the application period.', support: 'Meet potential teammates at an existing monthly pitch workshop. You don’t need a polished pitch to start exploring.', link: links.program, linkLabel: 'Explore the Idea Prize', pose: 0 },
  { id: 'apply', number: '02', title: 'Apply', intro: 'An early idea is a great place to start.', action: 'Describe your idea, who it could help, and what you want to explore. Submit your application before the official deadline.', support: 'Check the official program page for current dates, eligibility, and requirements. At kickoff, learn how the competition works and what comes next.', link: links.program, linkLabel: 'Check application details', pose: 1 },
  { id: 'develop', number: '03', title: 'Develop your idea', intro: 'Get curious. Try things. Learn something new.', action: 'Talk to potential customers, practise your pitch, and plan a small test. Use the workshop options below to move your idea forward.', support: 'Check which workshops the Institute is offering this round. A proposed Reading Break check-in would be short, live, and optional—not a required milestone.', link: links.program, linkLabel: 'Check current workshops', pose: 2 },
  { id: 'preliminaries', number: '04', title: 'Preliminaries', intro: 'Share your idea—and what you’ve learned.', action: 'Pitch your idea, explain what you have learned, and receive your result from the competition team.', support: 'Use your practice pitch and customer insights to prepare. Check the official program details for the format and expectations.', link: links.program, linkLabel: 'Review pitch details', pose: 3, note: 'Once you receive your result, choose your next steps below.' },
];
export const routeStages: Record<JourneyRoute, Stage[]> = {
  finals: [
    { id: 'final-pitches', number: '05A', title: 'Final pitches & awards', intro: 'Bring your learning to the final stage.', action: 'Refine your pitch and present to the judges. Use the awards gathering to connect with mentors, judges, and other participants.', support: 'Ask the competition team what pitch preparation support is available for finalists this round.', link: links.program, linkLabel: 'Check finals details', pose: 3 },
    { id: 'growth', number: '06A', title: 'Continued mentorship & growth', intro: 'Your next chapter starts with one step.', action: 'Choose one next step for your idea: discuss a test at Mentor Meet, practise a revised pitch, or explore a separate Institute program.', support: 'Use the opportunities below to keep learning. You can book a short Mentor Meet session, subject to availability; ongoing mentorship and industry introductions are not promised.', link: links.mentor, linkLabel: 'Explore Mentor Meet', pose: 2 },
  ],
  'next-steps': [
    { id: 'feedback', number: '05B', title: 'Feedback & next steps', intro: 'A result is a moment. Your idea can keep moving.', action: 'Review any feedback available from preliminaries. Pick one part of your idea or pitch to improve, then decide what to test next.', support: 'Bring your questions to another pitch workshop. Feedback availability varies; ask the competition team what is available from your round.', link: links.workshop, linkLabel: 'Find a pitch workshop', pose: 2 },
    { id: 'connected', number: '06B', title: 'Stay connected', intro: 'There’s more than one way to move an idea forward.', action: 'Choose your next opportunity.', support: 'Practise at a monthly pitch workshop, discuss your idea in a short Mentor Meet session, or explore Catalyst as a separate program. Choose the option that fits your next step below.', link: links.contact, linkLabel: 'Explore with the Institute', pose: 2 },
  ],
};
export function stagesForRoute(route: JourneyRoute | undefined): Stage[] {
  return route ? routeStages[route] : [];
}
export const workshops = [
  { title: 'Find Your First Customer', category: 'CUSTOMER DISCOVERY', takeaway: 'A customer interview invitation', icon: 'customer' },
  { title: 'Pitching 101', category: 'TELL YOUR STORY', takeaway: 'A practice pitch', icon: 'pitch' },
  { title: 'Finance & Budgeting 101', category: 'PLAN A SMALL TEST', takeaway: 'A budget for a small test', icon: 'budget' },
];
