import { Task } from './task.model';

export interface WorkflowInstance {
  id?: string;
  workflowDefinitionId: string;
  status: 'draft' | 'running' | 'completed' | 'failed';
  startedAt?: Date;
  completedAt?: Date;
  taskInstances: {
    taskId: string;
    status: 'pending' | 'in-progress' | 'completed' | 'failed';
    startedAt?: Date;
    completedAt?: Date;
  }[];
}