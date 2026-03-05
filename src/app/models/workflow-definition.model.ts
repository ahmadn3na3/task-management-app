export interface Step {
  id?: string;
  name: string;
  trigger: any; // Could be a function or identifier to determine when to execute
}

export interface WorkflowDefinition {
  id?: string;
  name: string;
  steps: Step[];
}