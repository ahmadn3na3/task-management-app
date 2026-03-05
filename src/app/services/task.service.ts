import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Task } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private tasksSubject = new BehaviorSubject<Task[]>([]);
  public tasks$ = this.tasksSubject.asObservable();

  constructor() {
    // Initialize with sample data
    this.initializeSampleData();
  }

  private initializeSampleData(): void {
    const sampleTasks: Task[] = [
      {
        id: '1',
        name: 'Create workflow definitions',
        assignee: 'John Doe',
        priority: 'high',
        criticality: 'critical',
        description: 'Define the workflows for project management',
        labels: ['planning', 'workflow'],
        dependsOn: [],
        dependencies: []
      },
      {
        id: '2',
        name: 'Implement task execution engine',
        assignee: 'Jane Smith',
        priority: 'medium',
        criticality: 'normal',
        description: 'Build the backend task execution engine',
        labels: ['development', 'backend'],
        dependsOn: ['1'],
        dependencies: [
          {
            taskId: '2',
            dependsOnTaskId: '1',
            type: 'finish'
          }
        ]
      }
    ];
    this.tasksSubject.next(sampleTasks);
  }

  addTask(task: Task): void {
    const currentTasks = this.tasksSubject.value;
    const newTask = { ...task, id: this.generateId() };
    this.tasksSubject.next([...currentTasks, newTask]);
  }

  updateTask(updatedTask: Task): void {
    const currentTasks = this.tasksSubject.value;
    const taskIndex = currentTasks.findIndex(task => task.id === updatedTask.id);
    
    if (taskIndex !== -1) {
      currentTasks[taskIndex] = updatedTask;
      this.tasksSubject.next([...currentTasks]);
    }
  }

  deleteTask(taskId: string): void {
    const currentTasks = this.tasksSubject.value;
    const filteredTasks = currentTasks.filter(task => task.id !== taskId);
    this.tasksSubject.next(filteredTasks);
  }

  private generateId(): string {
    return Date.now().toString();
  }

  getTaskById(id: string): Task | undefined {
    return this.tasksSubject.value.find(task => task.id === id);
  }

  getTasksByAssignee(assignee: string): Task[] {
    return this.tasksSubject.value.filter(task => task.assignee === assignee);
  }

  getDependentTasks(taskId: string): Task[] {
    return this.tasksSubject.value.filter(task => task.dependsOn.includes(taskId));
  }

  /**
   * Checks if a task can start based on its dependencies
   */
  canTaskStart(taskId: string): boolean {
    const task = this.getTaskById(taskId);
    
    if (!task) return false;
    
    // If no dependencies, task can start
    if (!task.dependsOn || task.dependsOn.length === 0) {
      return true;
    }
    
    // In a real app, we'd want to check the actual state of dependency tasks
    // For now, we assume they're all complete (in a realistic implementation, 
    // we'd need to integrate with workflow status tracking)
    return true;
  }

  /**
   * Gets all tasks that are direct dependencies of this task
   */
  getTaskDependencies(taskId: string): Task[] {
    const task = this.getTaskById(taskId);
    if (!task || !task.dependsOn) return [];
    
    const dependencyIds = task.dependsOn;
    return this.tasksSubject.value.filter(t => dependencyIds.includes(t.id!));
  }

  /**
   * Gets all task dependencies with extended information
   */
  getExtendedDependencies(taskId: string): {task: Task, type: string}[] {
    const dependencies = this.getTaskDependencies(taskId);
    
    return dependencies.map(dep => ({
      task: dep,
      type: 'finish' // Would be determined by extended dependency model
    }));
  }
}