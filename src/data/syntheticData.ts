import { Program, Milestone, Study } from '../types';

const phases = ['Discovery', 'Preclinical', 'Phase 1', 'Phase 2', 'Phase 3', 'Phase 4'];
const therapeuticAreas = ['Oncology', 'Cardiology', 'Neurology', 'Immunology', 'Endocrinology', 'Infectious Diseases'];
const statuses = ['completed', 'pending', 'in-progress'] as const;
const studyStatuses = ['Recruiting', 'Active', 'Completed', 'Suspended'] as const;

function randomChoice<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateMilestones(count: number): Milestone[] {
  const milestones: Milestone[] = [];
  for (let i = 0; i < count; i++) {
    milestones.push({
      id: `milestone-${i}`,
      date: new Date(Date.now() + Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      description: `Milestone ${i + 1} description`,
      status: randomChoice(statuses),
    });
  }
  return milestones;
}

function generateStudies(count: number): Study[] {
  const studies: Study[] = [];
  for (let i = 0; i < count; i++) {
    const target = randomInt(50, 500);
    const current = randomInt(0, target);
    studies.push({
      id: `study-${i}`,
      name: `Study ${i + 1}`,
      enrollment: { current, target },
      status: randomChoice(studyStatuses),
    });
  }
  return studies;
}

export const programs: Program[] = [];

for (let i = 0; i < 20; i++) {
  programs.push({
    id: `program-${i}`,
    name: `Program ${i + 1}`,
    phase: randomChoice(phases),
    therapeuticArea: randomChoice(therapeuticAreas),
    description: `Description for Program ${i + 1}`,
    studies: generateStudies(randomInt(1, 3)),
    milestones: generateMilestones(randomInt(2, 4)),
  });
}