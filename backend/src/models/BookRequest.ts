import mongoose, { Schema, Document } from 'mongoose';

export interface IBookRequest extends Document {
  bookTitle: string;
  bookAuthor: string;
  isbn?: string;
  requestedBy: mongoose.Types.ObjectId;
  forCourses: string[];
  priority: 'low' | 'medium' | 'high' | 'critical';
  status: 'pending' | 'approved' | 'rejected' | 'ordered' | 'received';
  estimatedCost: number;
  justification: string;
  approvedBy?: mongoose.Types.ObjectId;
  rejectionReason?: string;
  createdAt: Date;
  updatedAt: Date;
}

const BookRequestSchema: Schema = new Schema({
  bookTitle: {
    type: String,
    required: true,
    trim: true
  },
  bookAuthor: {
    type: String,
    required: true,
    trim: true
  },
  isbn: {
    type: String,
    trim: true
  },
  requestedBy: {
    type: Schema.Types.ObjectId,
    ref: 'Teacher',
    required: true
  },
  forCourses: [{
    type: String,
    trim: true
  }],
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'medium'
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'ordered', 'received'],
    default: 'pending'
  },
  estimatedCost: {
    type: Number,
    default: 15000 // KZT
  },
  justification: {
    type: String,
    required: true
  },
  approvedBy: {
    type: Schema.Types.ObjectId,
    ref: 'Teacher'
  },
  rejectionReason: {
    type: String
  }
}, {
  timestamps: true
});

export default mongoose.model<IBookRequest>('BookRequest', BookRequestSchema);

