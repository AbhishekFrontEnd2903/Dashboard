export interface Milestone {
  id: string;
  date: string;
  description: string;
  status: 'completed' | 'pending' | 'in-progress';
}

export interface Study {
  id: string;
  name: string;
  enrollment: {
    current: number;
    target: number;
  };
  status: string;
}

export interface Program {
  id: string;
  name: string;
  phase: string;
  therapeuticArea: string;
  description: string;
  studies: Study[];
  milestones: Milestone[];
}