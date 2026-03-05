import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { TaskDependency } from '../models/task-dependency.model';

@Injectable({
  providedIn: 'root'
})
export class DependencyService {
  private dependenciesSubject = new BehaviorSubject<TaskDependency[]>([]);
  public dependencies$ = this.dependenciesSubject.asObservable();

  constructor() {
    // Initialize with sample data - this would normally come from a backend
    this.initializeSampleData();
  }

  private initializeSampleData(): void {
    const sampleDependencies: TaskDependency[] = [
      {
        taskId: '2',
        dependsOnTaskId: '1',
        dependencyType: 'finish'
      }
    ];
    this.dependenciesSubject.next(sampleDependencies);
  }

  addDependency(dependency: TaskDependency): void {
    const currentDependencies = this.dependenciesSubject.value;
    this.dependenciesSubject.next([...currentDependencies, dependency]);
  }

  removeDependency(taskId: string, dependsOnTaskId: string): void {
    const currentDependencies = this.dependenciesSubject.value;
    const filteredDependencies = currentDependencies.filter(
      dep => !(dep.taskId === taskId && dep.dependsOnTaskId === dependsOnTaskId)
    );
    this.dependenciesSubject.next(filteredDependencies);
  }

  getDependenciesForTask(taskId: string): TaskDependency[] {
    return this.dependenciesSubject.value.filter(dep => dep.taskId === taskId);
  }

  getDependentTasks(taskId: string): TaskDependency[] {
    return this.dependenciesSubject.value.filter(dep => dep.dependsOnTaskId === taskId);
  }

  canTaskStart(taskId: string): boolean {
    const dependencies = this.getDependenciesForTask(taskId);
    
    // A task can start if all its dependencies are met
    // In a real implementation, this would check the actual task statuses
    return dependencies.length === 0 || 
      dependencies.every(dep => 
        // This is a simplified check - in reality we'd need to verify completion status of dep.taskId
        true
      );
  }
}