import mongoose, { Schema, Document } from 'mongoose';

export interface ISyllabus extends Document {
  name: string;
  description: string;
  weeks: number;
  topics: string[];
  learningOutcomes?: string[];
  prerequisites?: string[];
  level: 'undergraduate' | 'graduate' | 'phd';
  credits: number;
  createdBy?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const SyllabusSchema: Schema = new Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  weeks: {
    type: Number,
    required: true,
    min: 1,
    max: 20,
    default: 15
  },
  topics: [{
    type: String,
    required: true,
    trim: true
  }],
  learningOutcomes: [{
    type: String,
    trim: true
  }],
  prerequisites: [{
    type: String,
    trim: true
  }],
  level: {
    type: String,
    enum: ['undergraduate', 'graduate', 'phd'],
    default: 'undergraduate'
  },
  credits: {
    type: Number,
    required: true,
    min: 1,
    max: 6,
    default: 3
  },
  createdBy: {
    type: Schema.Types.ObjectId,
    ref: 'Teacher'
  }
}, {
  timestamps: true
});

// Index for search
SyllabusSchema.index({ name: 'text', topics: 'text' });

export default mongoose.model<ISyllabus>('Syllabus', SyllabusSchema);

