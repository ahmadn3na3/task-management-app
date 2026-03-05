import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { WorkflowService } from '../../../services/workflow.service';

@Component({
  selector: 'app-workflow-form',
  templateUrl: './workflow-form.component.html',
  styleUrls: ['./workflow-form.component.css']
})
export class WorkflowFormComponent implements OnInit {
  workflowForm: FormGroup;
  
  constructor(
    private fb: FormBuilder,
    private workflowService: WorkflowService
  ) {
    this.workflowForm = this.fb.group({
      name: ['', Validators.required],
      steps: this.fb.array([])
    });
  }

  ngOnInit(): void {
    // Initialize with a default step
    this.addStep();
  }

  get steps(): FormArray {
    return this.workflowForm.get('steps') as FormArray;
  }

  addStep(): void {
    const stepGroup = this.fb.group({
      name: ['', Validators.required],
      trigger: [''] // Could be a function identifier or trigger type
    });
    this.steps.push(stepGroup);
  }

  removeStep(index: number): void {
    this.steps.removeAt(index);
  }

  onSubmit(): void {
    if (this.workflowForm.valid) {
      const workflowData = this.workflowForm.value;
      
      // Convert the form data to a format suitable for the service
      const workflowDefinition = {
        name: workflowData.name,
        steps: workflowData.steps.map((step: any) => ({
          id: `step-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
          name: step.name,
          trigger: step.trigger
        }))
      };
      
      this.workflowService.addWorkflow(workflowDefinition);
      // Reset form after successful submission
      this.workflowForm.reset();
      this.steps.clear();
      this.addStep(); // Add back one empty step
    }
  }

  onCancel(): void {
    this.workflowForm.reset();
    this.steps.clear();
    this.addStep();
  }
}