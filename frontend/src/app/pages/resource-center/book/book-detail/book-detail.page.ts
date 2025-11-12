import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzUploadChangeParam, NzUploadComponent, NzUploadFile } from 'ng-zorro-antd/upload';
import { ApiService } from '@app/services/api.service';
import { NzPageHeaderComponent, NzPageHeaderExtraDirective, NzPageHeaderTitleDirective } from 'ng-zorro-antd/page-header';
import { NzSpinComponent } from 'ng-zorro-antd/spin';
import { NzCardComponent } from 'ng-zorro-antd/card';
import { NzDescriptionsComponent, NzDescriptionsItemComponent } from 'ng-zorro-antd/descriptions';
import { NzTagComponent } from 'ng-zorro-antd/tag';
import { NzBadgeComponent } from 'ng-zorro-antd/badge';
import { NzProgressComponent } from 'ng-zorro-antd/progress';
import { NzAlertComponent } from 'ng-zorro-antd/alert';
import { TitleCasePipe } from '@angular/common';
import { NzEmptyComponent } from 'ng-zorro-antd/empty';
import { NzColDirective, NzRowDirective } from 'ng-zorro-antd/grid';
import { NzButtonComponent } from 'ng-zorro-antd/button';
import { NzIconDirective } from 'ng-zorro-antd/icon';
import { NzAffixComponent } from 'ng-zorro-antd/affix';
import { NzBreadCrumbComponent, NzBreadCrumbItemComponent } from 'ng-zorro-antd/breadcrumb';

@Component({
  selector: 'app-book-detail-page',
  templateUrl: './book-detail.page.html',
  standalone: true,
  imports: [
    NzPageHeaderComponent,
    NzPageHeaderExtraDirective,
    NzSpinComponent,
    NzCardComponent,
    NzDescriptionsComponent,
    NzDescriptionsItemComponent,
    NzTagComponent,
    NzBadgeComponent,
    NzUploadComponent,
    NzProgressComponent,
    NzAlertComponent,
    TitleCasePipe,
    NzEmptyComponent,
    NzRowDirective,
    NzColDirective,
    RouterLink,
    NzButtonComponent,
    NzIconDirective,
    NzAffixComponent,
    NzBreadCrumbComponent,
    NzBreadCrumbItemComponent,
    NzPageHeaderTitleDirective
  ],
  styleUrls: ['./book-detail.page.css']
})
export class BookDetailPage implements OnInit {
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
  ) {
  }

  ngOnInit(): void {
    this.bookId = this.route.snapshot.paramMap.get('id') || '';
    if (this.bookId) {
      this.loadBookDetail();
    }
  }

  async loadBookDetail(): Promise<void> {
    this.loading = true;

    try {
      // Load all data in parallel
      const [book, courses, universities] = await Promise.all([
        this.apiService.getBook(this.bookId).catch(error => {
          console.error('Error loading book:', error);
          return null;
        }),
        this.apiService.getCoursesUsingBook(this.bookId).catch(error => {
          console.error('Error loading course-list:', error);
          return [];
        }),
        this.apiService.getUniversitiesByBook(this.bookId).catch(error => {
          console.error('Error loading universities:', error);
          return [];
        })
      ]);

      this.book = book;
      if (book) {
        this.extractedTopics = book.topics || [];
        this.analysisComplete = book.hasPDF && book.pdfMetadata?.processingStatus === 'completed';
      }
      this.coursesUsingBook = courses || [];
      this.universitiesUsingBook = universities || [];
    } finally {
      this.loading = false;
    }
  }

  getAvailabilityTag(): { text: string; color: string } {
    if (!this.book) return {text: 'Unknown', color: 'default'};

    if (this.book.isPhysical && this.book.isOnline) {
      return {text: 'Physical & Online', color: 'green'};
    } else if (this.book.isPhysical) {
      return {text: 'Physical Only', color: 'blue'};
    } else if (this.book.isOnline) {
      return {text: 'Online Only', color: 'cyan'};
    } else {
      return {text: 'Not Available', color: 'red'};
    }
  }

  generateSyllabus(): void {
    this.router.navigate(['/ai/generate-syllabus'], {
      queryParams: {bookId: this.bookId}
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
      case 'basic':
        return 'green';
      case 'intermediate':
        return 'orange';
      case 'advanced':
        return 'red';
      default:
        return 'blue';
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

