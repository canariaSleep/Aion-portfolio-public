import { Task, TaskCreateRequest } from '@/types/task';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://aion-backend-2fgt.onrender.com';

//task
export async function getTasks(): Promise<Task[]> {
  const res = await fetch(`${API_BASE_URL}/api/tasks`, {
    cache: 'no-store', 
  });

  if (!res.ok) {
    throw new Error('Failed to fetch tasks');
  }

  return res.json();
}

export async function createTask(data: TaskCreateRequest): Promise<Task> {
  const res = await fetch(`${API_BASE_URL}/api/tasks`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error('Failed to create task');
  }

  return res.json();
}

export async function deleteTask(taskId: string): Promise<void> {
  const res = await fetch(`${API_BASE_URL}/api/tasks/${taskId}`, {
    method: 'DELETE',
  });

  if (!res.ok) {
    throw new Error('Failed to delete task');
  }
}

// タスク更新用リクエストの型定義（src/types/task.ts に定義してもOK）
export interface TaskUpdateRequest {
  taskName: string;
  taskDeadline?: string | null;
  status: string;
  instruction?: string | null;
  priority: number;
}

// タスクを更新する関数
export async function updateTask(taskId: string, data: TaskUpdateRequest): Promise<Task> {
  const res = await fetch(`${API_BASE_URL}/api/tasks/${taskId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error('Failed to update task');
  }

  return res.json();
}

import { Goal, GoalCreateRequest } from '@/types/goal';

// Goal
export async function getGoals(): Promise<Goal[]> {
  const res = await fetch(`${API_BASE_URL}/api/goals`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch goals');
  return res.json();
}

export async function createGoal(data: GoalCreateRequest): Promise<Goal> {
  const res = await fetch(`${API_BASE_URL}/api/goals`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to create goal');
  return res.json();
}

export async function deleteGoal(goalId: string): Promise<void> {
  const res = await fetch(`${API_BASE_URL}/api/goals/${goalId}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete goal');
}

//project

import { Project, ProjectCreateRequest } from '@/types/project';

export async function getProjects(): Promise<Project[]> {
  const res = await fetch(`${API_BASE_URL}/api/projects`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch projects');
  return res.json();
}


export async function createProject(data: ProjectCreateRequest): Promise<Project> {
  const res = await fetch(`${API_BASE_URL}/api/projects`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to create project');
  return res.json();
}

export async function deleteProject(projectId: string): Promise<void> {
  const res = await fetch(`${API_BASE_URL}/api/projects/${projectId}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete project');
}
