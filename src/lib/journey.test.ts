import { describe, expect, it } from 'vitest';
import { parseJourneyRoute, stagesForRoute, supportOpportunities } from './journey';

describe('student-selected routes', () => {
  it('does not determine a result or open stages before the student chooses', () => {
    expect(stagesForRoute(undefined)).toEqual([]);
    expect(parseJourneyRoute('winner')).toBeUndefined();
  });
  it('opens only stages 5A and 6A for students advancing to finals', () => {
    expect(stagesForRoute(parseJourneyRoute('finals')).map(s => s.number)).toEqual(['05A', '06A']);
  });
  it('opens only stages 5B and 6B for students not advancing this round', () => {
    expect(stagesForRoute(parseJourneyRoute('next-steps')).map(s => s.number)).toEqual(['05B', '06B']);
  });
});

describe('confirmed support limits', () => {
  const mentor = supportOpportunities.find(o => o.title === 'Mentor Meet');
  it('offers SFU students a free virtual session lasting 15–20 minutes', () => {
    expect(mentor).toMatchObject({ audience: 'SFU students', cost: 0, minMinutes: 15, maxMinutes: 20, virtual: true });
  });
  it('makes Mentor Meet subject to availability', () => {
    expect(mentor).toMatchObject({ subjectToAvailability: true });
  });
  it('does not promise an ongoing mentor or industry introductions', () => {
    expect(mentor).toMatchObject({ ongoingMentorGuaranteed: false, introductionsGuaranteed: false });
  });
  it('keeps Catalyst separate without automatic entry', () => {
    expect(supportOpportunities.find(o => o.title === 'Catalyst')).toMatchObject({ separateProgram: true, automaticEntry: false });
  });
});