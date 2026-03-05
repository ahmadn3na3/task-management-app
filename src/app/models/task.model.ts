export interface Task {
  id?: string;
  name: string;
  assignee: string;
  priority: 'high' | 'medium' | 'low';
  criticality: 'critical' | 'urgent' | 'normal';
  description: string;
  labels: string[];
  dependsOn: string[]; // Array of task IDs
  dependencies?: { // Extended dependency information
    taskId: string;
    dependsOnTaskId: string;
    type: 'finish' | 'start';
  }[];
}