import mongoose, { Schema, Document } from 'mongoose';

export interface IUniversity extends Document {
  name: string;
  country: string;
  worldRanking: number;
  regionalRanking?: number;
  type: 'public' | 'private' | 'national';
  website?: string;
  courses: {
    courseId: string;
    courseCode: string;
    courseName: string;
    syllabusUrl?: string;
    textbooks: string[]; // Book IDs
    lastUpdated: Date;
  }[];
  createdAt: Date;
  updatedAt: Date;
}

const UniversitySchema: Schema = new Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    unique: true
  },
  country: {
    type: String,
    required: true,
    trim: true
  },
  worldRanking: {
    type: Number,
    required: true
  },
  regionalRanking: {
    type: Number
  },
  type: {
    type: String,
    enum: ['public', 'private', 'national'],
    required: true
  },
  website: {
    type: String,
    trim: true
  },
  courses: [{
    courseId: String,
    courseCode: String,
    courseName: String,
    syllabusUrl: String,
    textbooks: [String],
    lastUpdated: { type: Date, default: Date.now }
  }]
}, {
  timestamps: true
});

// Index for search
UniversitySchema.index({ name: 'text', country: 'text' });
UniversitySchema.index({ worldRanking: 1 });

export default mongoose.model<IUniversity>('University', UniversitySchema);
