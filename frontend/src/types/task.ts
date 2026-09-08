export interface Task {
  taskId: string;
  taskName: string;
  taskDeadline: string | null;
  status: string;
  instruction: string | null;
  priority: number;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface TaskCreateRequest {
  taskName: string;
  taskDeadline?: string;
  status: string;
  instruction?: string;
  priority: number;
  userId: string;
}