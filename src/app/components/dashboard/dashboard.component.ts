import { Component, OnInit } from '@angular/core';
import { TaskService } from '../../services/task.service';
import { WorkflowService } from '../../services/workflow.service';
import { Task } from '../../models/task.model';
import { WorkflowInstance } from '../../models/workflow-instance.model';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  tasks: Task[] = [];
  workflowInstances: WorkflowInstance[] = [];

  constructor(
    private taskService: TaskService,
    private workflowService: WorkflowService
  ) {}

  ngOnInit(): void {
    this.taskService.tasks$.subscribe(tasks => {
      this.tasks = tasks;
    });
    
    this.workflowService.workflowInstances$.subscribe(instances => {
      this.workflowInstances = instances;
    });
  }

  getPendingTasks(): Task[] {
    return this.tasks.filter(task => task.criticality !== 'completed');
  }

  getRunningWorkflows(): WorkflowInstance[] {
    return this.workflowInstances.filter(instance => instance.status === 'running');
  }
}