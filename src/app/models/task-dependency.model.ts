export interface TaskDependency {
  taskId: string;
  dependsOnTaskId: string;
  dependencyType: 'finish' | 'start';
  condition?: string; // Optional condition for complex dependencies
}