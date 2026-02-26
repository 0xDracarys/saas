import mongoose, { Schema, Document } from 'mongoose';

export interface IWorkflow extends Document {
  name: string;
  nodes: any[];
  connections: any;
  createdAt: Date;
}

const WorkflowSchema: Schema = new Schema({
  name: { type: String, required: true },
  nodes: { type: Array, required: true },
  connections: { type: Object, required: true },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Workflow || mongoose.model<IWorkflow>('Workflow', WorkflowSchema);
