import { Group, AssignmentMethod } from '../types';

/**
 * Shuffles an array using the Fisher-Yates algorithm.
 */
const shuffleArray = <T,>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

/**
 * Generates groups based on student count and group count.
 */
export const generateGroups = (
  totalStudents: number,
  groupCount: number,
  method: AssignmentMethod
): Group[] => {
  if (totalStudents <= 0 || groupCount <= 0) {
    return [];
  }

  // Create an array of student numbers [1, 2, ..., totalStudents]
  let studentIds = Array.from({ length: totalStudents }, (_, i) => i + 1);

  // Shuffle if random method is selected
  if (method === AssignmentMethod.RANDOM) {
    studentIds = shuffleArray(studentIds);
  }

  // Initialize groups
  const groups: Group[] = Array.from({ length: groupCount }, (_, i) => ({
    id: i + 1,
    name: `${i + 1}모둠`,
    members: []
  }));

  // Distribute students
  // Strategy: Deal cards like a deck to ensure even distribution
  // Student 1 -> Group 1, Student 2 -> Group 2, ...
  
  studentIds.forEach((studentId, index) => {
    const groupIndex = index % groupCount;
    groups[groupIndex].members.push(studentId);
  });

  // Sort members within each group for better readability
  groups.forEach(group => {
    group.members.sort((a, b) => a - b);
  });

  return groups;
};