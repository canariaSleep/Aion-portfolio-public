export interface Project {
  projectId: string;
  projectName: string;
  projectDeadline: string | null;
  status: string;
  period: string | null;
  userId: string;
  goalId: string | null;
  goalName: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectCreateRequest {
  projectName: string;
  projectDeadline?: string;
  status: string;
  period?: string;
  userId: string;
  goal?: {
    goalId: string;
  };
}