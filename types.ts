export interface Group {
  id: number;
  name: string;
  members: number[];
}

export enum AssignmentMethod {
  RANDOM = 'RANDOM',
  SEQUENTIAL = 'SEQUENTIAL'
}

export interface GeneratorConfig {
  totalStudents: number;
  groupCount: number;
  method: AssignmentMethod;
}