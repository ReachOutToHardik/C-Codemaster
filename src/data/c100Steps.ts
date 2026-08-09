import { Step } from '../types';
import { STEPS_PART_1 } from './stepsPart1';
import { STEPS_PART_2 } from './stepsPart2';
import { STEPS_PART_3 } from './stepsPart3';
import { STEPS_PART_4 } from './stepsPart4';
import { STEPS_PART_5 } from './stepsPart5';

export const ALL_100_STEPS: Step[] = [
  ...STEPS_PART_1,
  ...STEPS_PART_2,
  ...STEPS_PART_3,
  ...STEPS_PART_4,
  ...STEPS_PART_5,
];

export function getStepById(id: number): Step {
  const found = ALL_100_STEPS.find(s => s.id === id);
  if (found) return found;
  return ALL_100_STEPS[0];
}

export function getStepsByModule(moduleId: number): Step[] {
  return ALL_100_STEPS.filter(s => s.moduleId === moduleId);
}

export function searchSteps(query: string): Step[] {
  if (!query.trim()) return ALL_100_STEPS;
  const q = query.toLowerCase();
  return ALL_100_STEPS.filter(
    s =>
      s.title.toLowerCase().includes(q) ||
      s.summary.toLowerCase().includes(q) ||
      s.module.toLowerCase().includes(q) ||
      `step ${s.id}`.includes(q)
  );
}
