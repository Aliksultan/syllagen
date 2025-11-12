import mongoose, { Schema, Document } from 'mongoose';

export interface ICourse extends Document {
  code: string;
  name: string;
  description?: string;
  teacherId: mongoose.Types.ObjectId;
  syllabusId?: mongoose.Types.ObjectId;
  textbookIds: mongoose.Types.ObjectId[];
  students: number;
  semester: string;
  level: string;
  department: string;
  createdAt: Date;
  updatedAt: Date;
}

const CourseSchema: Schema = new Schema({
  code: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    uppercase: true
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    default: ''
  },
  teacherId: {
    type: Schema.Types.ObjectId,
    ref: 'Teacher',
    required: true
  },
  syllabusId: {
    type: Schema.Types.ObjectId,
    ref: 'Syllabus'
  },
  textbookIds: [{
    type: Schema.Types.ObjectId,
    ref: 'Book'
  }],
  students: {
    type: Number,
    required: true,
    min: 0,
    default: 0
  },
  semester: {
    type: String,
    required: true,
    default: 'Fall 2024'
  },
  level: {
    type: String,
    enum: ['undergraduate', 'graduate', 'phd'],
    default: 'undergraduate'
  },
  department: {
    type: String,
    default: 'Computer Science'
  }
}, {
  timestamps: true
});

// Index for search
CourseSchema.index({ code: 1, name: 'text' });

export default mongoose.model<ICourse>('Course', CourseSchema);

