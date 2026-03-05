import { Component, OnInit, OnDestroy } from '@angular/core';
import { TaskService } from '../../../services/task.service';
import { Task } from '../../../models/task.model';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css']
})
export class TaskListComponent implements OnInit, OnDestroy {
  tasks: Task[] = [];
  
  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.taskService.tasks$.subscribe(tasks => {
      this.tasks = tasks;
    });
  }

  ngOnDestroy(): void {
    // Cleanup if needed
  }

  getPriorityClass(priority: string): string {
    switch (priority) {
      case 'high': return 'badge bg-danger';
      case 'medium': return 'badge bg-warning';
      case 'low': return 'badge bg-success';
      default: return 'badge bg-secondary';
    }
  }

  getCriticalityClass(criticality: string): string {
    switch (criticality) {
      case 'critical': return 'bg-danger text-white';
      case 'urgent': return 'bg-warning text-dark';
      case 'normal': return 'bg-info text-white';
      default: return 'bg-secondary text-white';
    }
  }

  onTaskClick(taskId: string): void {
    // Handle task selection
    console.log(`Selected task with ID: ${taskId}`);
  }
}