import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzUploadChangeParam, NzUploadFile } from 'ng-zorro-antd/upload';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-book-detail',
  templateUrl: './book-detail.component.html',
  styleUrls: ['./book-detail.component.css']
})
export class BookDetailComponent implements OnInit {
  loading = true;
  bookId: string = '';
  book: any = null;
  coursesUsingBook: any[] = [];
  universitiesUsingBook: any[] = [];

  // PDF Upload properties
  uploadProgress = 0;
  uploading = false;
  analysisComplete = false;
  extractedTopics: string[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private apiService: ApiService,
    private message: NzMessageService
  ) {}

  ngOnInit(): void {
    this.bookId = this.route.snapshot.paramMap.get('id') || '';
    if (this.bookId) {
      this.loadBookDetail();
    }
  }

  loadBookDetail(): void {
    this.loading = true;

    // Load book data
    this.apiService.getBook(this.bookId).subscribe({
      next: (book) => {
        this.book = book;
        this.extractedTopics = book.topics || [];
        this.analysisComplete = book.hasPDF && book.pdfMetadata?.processingStatus === 'completed';
      },
      error: (error) => {
        console.error('Error loading book:', error);
      }
    });

    // Load courses using this book
    this.apiService.getCoursesUsingBook(this.bookId).subscribe({
      next: (courses) => {
        this.coursesUsingBook = courses || [];
      },
      error: (error) => {
        console.error('Error loading courses:', error);
      }
    });

    // Load universities using this book
    this.apiService.getUniversitiesByBook(this.bookId).subscribe({
      next: (universities) => {
        this.universitiesUsingBook = universities || [];
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading universities:', error);
        this.loading = false;
      }
    });
  }

  getAvailabilityTag(): { text: string; color: string } {
    if (!this.book) return { text: 'Unknown', color: 'default' };
    
    if (this.book.isPhysical && this.book.isOnline) {
      return { text: 'Physical & Online', color: 'green' };
    } else if (this.book.isPhysical) {
      return { text: 'Physical Only', color: 'blue' };
    } else if (this.book.isOnline) {
      return { text: 'Online Only', color: 'cyan' };
    } else {
      return { text: 'Not Available', color: 'red' };
    }
  }

  generateSyllabus(): void {
    this.router.navigate(['/ai/generate-syllabus'], {
      queryParams: { bookId: this.bookId }
    });
  }

  // PDF Upload methods
  beforeUpload = (file: NzUploadFile, fileList: NzUploadFile[]): boolean => {
    const isPDF = file.type === 'application/pdf';
    if (!isPDF) {
      this.message.error('You can only upload PDF files!');
      return false;
    }
    const isLt50M = (file.size || 0) / 1024 / 1024 < 50;
    if (!isLt50M) {
      this.message.error('PDF file must be smaller than 50MB!');
      return false;
    }
    return true;
  };

  handleUpload = (info: NzUploadChangeParam): void => {
    switch (info.type) {
      case 'start':
        this.uploading = true;
        this.uploadProgress = 0;
        break;
      case 'progress':
        this.uploadProgress = Math.round(info.file.percent || 0);
        break;
      case 'success':
        this.uploading = false;
        this.message.success('PDF uploaded and analyzed successfully!');
        this.analysisComplete = true;
        this.loadBookDetail(); // Reload book data
        break;
      case 'error':
        this.uploading = false;
        this.message.error('Upload failed. Please try again.');
        break;
    }
  };

  getDifficultyColor(difficulty: string): string {
    switch (difficulty) {
      case 'basic': return 'green';
      case 'intermediate': return 'orange';
      case 'advanced': return 'red';
      default: return 'blue';
    }
  }

  getRankingColor(ranking: number): string {
    if (ranking <= 10) return '#ff4d4f'; // Red for top 10
    if (ranking <= 50) return '#faad14'; // Orange for top 50
    if (ranking <= 100) return '#1890ff'; // Blue for top 100
    return '#52c41a'; // Green for others
  }

  getUploadUrl(): string {
    return `${this.apiService['apiUrl']}/books/${this.bookId}/upload-pdf`;
  }
}

