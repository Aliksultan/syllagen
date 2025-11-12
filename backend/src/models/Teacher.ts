import mongoose, { Schema, Document } from 'mongoose';

export interface ITeacher extends Document {
  name: string;
  email: string;
  department: string;
  imageUrl?: string;
  expertise: string[];
  createdAt: Date;
  updatedAt: Date;
}

const TeacherSchema: Schema = new Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
    match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  },
  department: {
    type: String,
    required: true,
    default: 'Computer Science'
  },
  imageUrl: {
    type: String,
    default: ''
  },
  expertise: [{
    type: String,
    trim: true
  }]
}, {
  timestamps: true
});

export default mongoose.model<ITeacher>('Teacher', TeacherSchema);

