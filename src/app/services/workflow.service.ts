import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { WorkflowDefinition } from '../models/workflow-definition.model';
import { WorkflowInstance } from '../models/workflow-instance.model';

@Injectable({
  providedIn: 'root'
})
export class WorkflowService {
  private workflowDefinitionsSubject = new BehaviorSubject<WorkflowDefinition[]>([]);
  public workflowDefinitions$ = this.workflowDefinitionsSubject.asObservable();

  private workflowInstancesSubject = new BehaviorSubject<WorkflowInstance[]>([]);
  public workflowInstances$ = this.workflowInstancesSubject.asObservable();

  constructor() {
    // Initialize with sample data
    this.initializeSampleData();
  }

  private initializeSampleData(): void {
    const sampleWorkflows: WorkflowDefinition[] = [
      {
        id: 'wf-1',
        name: 'Project Onboarding',
        steps: [
          { id: 'step-1', name: 'Create project structure' },
          { id: 'step-2', name: 'Setup development environment' },
          { id: 'step-3', name: 'Configure CI/CD pipeline' }
        ]
      }
    ];
    this.workflowDefinitionsSubject.next(sampleWorkflows);
  }

  addWorkflow(workflow: WorkflowDefinition): void {
    const currentWorkflows = this.workflowDefinitionsSubject.value;
    const newWorkflow = { ...workflow, id: this.generateId() };
    this.workflowDefinitionsSubject.next([...currentWorkflows, newWorkflow]);
  }

  updateWorkflow(updatedWorkflow: WorkflowDefinition): void {
    const currentWorkflows = this.workflowDefinitionsSubject.value;
    const workflowIndex = currentWorkflows.findIndex(wf => wf.id === updatedWorkflow.id);
    
    if (workflowIndex !== -1) {
      currentWorkflows[workflowIndex] = updatedWorkflow;
      this.workflowDefinitionsSubject.next([...currentWorkflows]);
    }
  }

  deleteWorkflow(workflowId: string): void {
    const currentWorkflows = this.workflowDefinitionsSubject.value;
    const filteredWorkflows = currentWorkflows.filter(wf => wf.id !== workflowId);
    this.workflowDefinitionsSubject.next(filteredWorkflows);
  }

  private generateId(): string {
    return `wf-${Date.now()}`;
  }

  getWorkflowById(id: string): WorkflowDefinition | undefined {
    return this.workflowDefinitionsSubject.value.find(wf => wf.id === id);
  }

  // Workflow execution methods
  createWorkflowInstance(workflowId: string): WorkflowInstance {
    const workflow = this.getWorkflowById(workflowId);
    
    if (!workflow) {
      throw new Error(`Workflow with ID ${workflowId} not found`);
    }
    
    const newInstance: WorkflowInstance = {
      id: `instance-${Date.now()}`,
      workflowDefinitionId: workflowId,
      status: 'draft',
      taskInstances: workflow.steps.map(step => ({
        taskId: step.id!,
        status: 'pending'
      }))
    };
    
    return newInstance;
  }

  startWorkflowExecution(workflowInstanceId: string): void {
    // In a real implementation, this would actually execute the workflow with async operations
    const instances = this.workflowInstancesSubject.value;
    const instanceIndex = instances.findIndex(i => i.id === workflowInstanceId);
    
    if (instanceIndex !== -1) {
      instances[instanceIndex].status = 'running';
      instances[instanceIndex].startedAt = new Date();
      this.workflowInstancesSubject.next([...instances]);
    }
  }

  completeWorkflowExecution(workflowInstanceId: string): void {
    const instances = this.workflowInstancesSubject.value;
    const instanceIndex = instances.findIndex(i => i.id === workflowInstanceId);
    
    if (instanceIndex !== -1) {
      instances[instanceIndex].status = 'completed';
      instances[instanceIndex].completedAt = new Date();
      this.workflowInstancesSubject.next([...instances]);
    }
  }

  getWorkflowInstanceById(id: string): WorkflowInstance | undefined {
    return this.workflowInstancesSubject.value.find(instance => instance.id === id);
  }

  getAllWorkflowInstances(): WorkflowInstance[] {
    return this.workflowInstancesSubject.value;
  }
}