import mongoose, { Schema, Document } from 'mongoose';

export interface IBook extends Document {
  title: string;
  author: string;
  isbn: string;
  publisher: string;
  year: number;
  imageUrl?: string;
  // Availability tracking
  isAvailable: boolean;
  isPhysical: boolean;
  isOnline: boolean;
  onlineUrl?: string;
  physicalCopies: number;
  // PDF-related fields
  hasPDF: boolean;
  pdfMetadata?: {
    filename: string;
    originalName: string;
    size: number;
    pageCount?: number;
    uploadDate: Date;
    processingStatus: 'uploaded' | 'processing' | 'completed' | 'failed';
    lastAnalyzed?: Date;
  };
  // Extracted content
  keywords: string[];
  concepts: string[];
  contentSummary?: string;
  difficulty?: 'basic' | 'intermediate' | 'advanced';
  // Metadata
  topics: string[];
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

const BookSchema: Schema = new Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  author: {
    type: String,
    required: true,
    trim: true
  },
  isbn: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  publisher: {
    type: String,
    required: true,
    trim: true
  },
  year: {
    type: Number,
    required: true
  },
  imageUrl: {
    type: String,
    default: ''
  },
  isAvailable: {
    type: Boolean,
    default: true
  },
  isPhysical: {
    type: Boolean,
    default: true
  },
  isOnline: {
    type: Boolean,
    default: false
  },
  onlineUrl: {
    type: String,
    default: ''
  },
  physicalCopies: {
    type: Number,
    default: 0
  },
  // PDF-related fields
  hasPDF: {
    type: Boolean,
    default: false
  },
  pdfMetadata: {
    filename: String,
    originalName: String,
    size: Number,
    pageCount: Number,
    uploadDate: Date,
    processingStatus: {
      type: String,
      enum: ['uploaded', 'processing', 'completed', 'failed'],
      default: 'uploaded'
    },
    lastAnalyzed: Date
  },
  // Extracted content
  keywords: [{
    type: String,
    trim: true
  }],
  concepts: [{
    type: String,
    trim: true
  }],
  contentSummary: {
    type: String,
    default: ''
  },
  difficulty: {
    type: String,
    enum: ['basic', 'intermediate', 'advanced']
  },
  topics: [{
    type: String,
    trim: true
  }],
  description: {
    type: String,
    default: ''
  }
}, {
  timestamps: true
});

// Index for search
BookSchema.index({ title: 'text', author: 'text', topics: 'text' });

export default mongoose.model<IBook>('Book', BookSchema);

