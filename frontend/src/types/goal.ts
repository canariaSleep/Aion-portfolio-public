export interface Goal {
  goalId: string;
  goalName: string;
  goalDeadline: string | null;
  type: string | null;
  status: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface GoalCreateRequest {
  goalName: string;
  goalDeadline?: string;
  type?: string;
  status: string;
  userId: string;
}