import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApiService } from '@app/services/api.service';
import {
  NzPageHeaderComponent,
  NzPageHeaderContentDirective,
  NzPageHeaderExtraDirective,
  NzPageHeaderTitleDirective
} from 'ng-zorro-antd/page-header';
import { NzDescriptionsComponent, NzDescriptionsItemComponent } from 'ng-zorro-antd/descriptions';
import { NzSpinComponent } from 'ng-zorro-antd/spin';
import { NzCardComponent } from 'ng-zorro-antd/card';
import { NzTagComponent } from 'ng-zorro-antd/tag';
import { NzEmptyComponent } from 'ng-zorro-antd/empty';
import { NzColDirective, NzRowDirective } from 'ng-zorro-antd/grid';
import { NzStatisticComponent } from 'ng-zorro-antd/statistic';
import { NzTableComponent } from 'ng-zorro-antd/table';
import { SlicePipe, TitleCasePipe } from '@angular/common';
import { NzProgressComponent } from 'ng-zorro-antd/progress';
import { NzAlertComponent } from 'ng-zorro-antd/alert';
import { NzIconDirective } from 'ng-zorro-antd/icon';
import { NzAffixComponent } from 'ng-zorro-antd/affix';
import { NzBreadCrumbComponent, NzBreadCrumbItemComponent } from 'ng-zorro-antd/breadcrumb';
import { NzButtonComponent } from 'ng-zorro-antd/button';

@Component({
  selector: 'app-course-list-detail-page',
  templateUrl: './course-detail.page.html',
  standalone: true,
  imports: [
    NzPageHeaderContentDirective,
    NzDescriptionsComponent,
    NzPageHeaderExtraDirective,
    NzPageHeaderComponent,
    NzSpinComponent,
    NzDescriptionsItemComponent,
    NzCardComponent,
    NzTagComponent,
    NzEmptyComponent,
    NzRowDirective,
    NzColDirective,
    NzStatisticComponent,
    NzTableComponent,
    SlicePipe,
    TitleCasePipe,
    NzProgressComponent,
    NzAlertComponent,
    NzIconDirective,
    NzAffixComponent,
    NzBreadCrumbComponent,
    NzBreadCrumbItemComponent,
    RouterLink,
    NzPageHeaderTitleDirective,
    NzButtonComponent
  ],
  styleUrls: ['./course-detail.page.css']
})
export class CourseDetailPage implements OnInit {
  loading = true;
  courseId: string = '';
  course: any = null;
  correlation: any = null;
  recommendedBooks: any[] = [];

  // Mock recommendations fallback
  private mockRecommendations = [
    {
      id: '1',
      title: 'Deep Learning',
      author: 'Ian Goodfellow, Yoshua Bengio, Aaron Courville',
      topicsCovered: ['Neural Networks', 'Deep Learning', 'CNNs', 'RNNs', 'Backpropagation'],
      reason: 'Comprehensive coverage of deep learning topics with practical examples and mathematical foundations.',
      inLibrary: false
    },
    {
      id: '2',
      title: 'Computer Vision: Algorithms and Applications',
      author: 'Richard Szeliski',
      topicsCovered: ['Computer Vision', 'Image Processing', 'Feature Detection', 'Object Recognition'],
      reason: 'Modern approach to computer vision with real-world applications and up-to-date algorithms.',
      inLibrary: false
    },
    {
      id: '3',
      title: 'Natural Language Processing with Python',
      author: 'Steven Bird, Ewan Klein, Edward Loper',
      topicsCovered: ['Natural Language Processing', 'Text Processing', 'Language Models', 'Sentiment Analysis'],
      reason: 'Practical guide to NLP with Python implementation examples and comprehensive topic coverage.',
      inLibrary: false
    },
    {
      id: '4',
      title: 'Reinforcement Learning: An Introduction',
      author: 'Richard S. Sutton, Andrew G. Barto',
      topicsCovered: ['Reinforcement Learning', 'Q-Learning', 'Policy Gradient', 'Markov Decision Processes'],
      reason: 'Essential text for reinforcement learning covering both theory and implementation.',
      inLibrary: true
    }
  ];

  constructor(
    private route: ActivatedRoute,
    private apiService: ApiService
  ) {
  }

  ngOnInit(): void {
    this.courseId = this.route.snapshot.paramMap.get('id') || '';
    if (this.courseId) {
      this.loadCourseDetail();
    }
  }

  async loadCourseDetail(): Promise<void> {
    this.loading = true;

    try {
      // Load course and correlation data in parallel
      const [course, correlation] = await Promise.all([
        this.apiService.getCourseById(this.courseId).catch(error => {
          console.error('Error loading course-list:', error);
          return null;
        }),
        this.apiService.getCourseCorrelation(this.courseId).catch(error => {
          console.error('Error loading correlation:', error);
          return null;
        })
      ]);

      this.course = course;
      this.correlation = correlation;

      // Get recommended books for uncovered topics
      const topics = correlation?.uncoveredTopics && correlation.uncoveredTopics.length > 0
        ? correlation.uncoveredTopics
        : [];
      await this.loadRecommendations(topics);
    } finally {
      this.loading = false;
    }
  }

  async loadRecommendations(topics: string[]): Promise<void> {
    try {
      const books = await this.apiService.recommendBooks(topics);
      // Use API data if available, otherwise use mock data
      if (books && books.length > 0) {
        this.recommendedBooks = books;
      } else {
        // Filter mock recommendations based on uncovered topics
        this.recommendedBooks = this.filterMockRecommendations(topics);
      }
    } catch (error) {
      console.error('Error loading recommendations:', error);
      // Use mock data as fallback on error
      this.recommendedBooks = this.filterMockRecommendations(topics);
    }
  }

  private filterMockRecommendations(topics: string[]): any[] {
    if (!topics || topics.length === 0) {
      return this.mockRecommendations.slice(0, 3);
    }

    // Filter recommendations based on topic relevance
    const relevant = this.mockRecommendations.filter(book => {
      return book.topicsCovered.some(bookTopic =>
        topics.some(topic =>
          topic.toLowerCase().includes(bookTopic.toLowerCase()) ||
          bookTopic.toLowerCase().includes(topic.toLowerCase())
        )
      );
    });

    // Return relevant books, or top 3 if no matches
    return relevant.length > 0 ? relevant : this.mockRecommendations.slice(0, 3);
  }

  getImportanceColor(importance: string): string {
    const colors: { [key: string]: string } = {
      'high': 'red',
      'medium': 'orange',
      'low': 'green'
    };
    return colors[importance] || 'default';
  }

  getCoverageLevelColor(level: string): string {
    const colors: { [key: string]: string } = {
      'excellent': 'green',
      'good': 'blue',
      'partial': 'orange',
      'minimal': 'red',
      'none': 'red'
    };
    return colors[level] || 'default';
  }

  getOverallCoverageColor(status: string): string {
    const colors: { [key: string]: string } = {
      'excellent': 'green',
      'good': 'blue',
      'partial': 'orange',
      'minimal': 'red',
      'none': 'red'
    };
    return colors[status] || 'default';
  }

  getBestCoverage(coverage: any[]): { score: number, level: string, book: string } {
    if (!coverage || coverage.length === 0) {
      return {score: 0, level: 'none', book: 'N/A'};
    }

    const best = coverage.reduce((best, current) => {
      return (current.relevanceScore > best.relevanceScore) ? current : best;
    });

    return {
      score: best.relevanceScore,
      level: best.coverageLevel,
      book: best.bookTitle?.substring(0, 15) + (best.bookTitle?.length > 15 ? '...' : '') || 'Unknown'
    };
  }

  getBookTitle(bookId: string, textbooks: any[]): string {
    const book = textbooks.find(b => b._id === bookId);
    return book ? book.title : 'Unknown Book';
  }

  getRecommendationsText(): string {
    const recommendations = this.correlation?.analysis?.recommendations || [];
    if (recommendations.length === 0) {
      return 'No specific recommendations available.';
    }
    return recommendations.join(' • ');
  }

  // Legacy methods for backward compatibility
  getCoverageColor(status: string): string {
    const colors: { [key: string]: string } = {
      'fully-covered': 'green',
      'partially-covered': 'orange',
      'not-covered': 'red'
    };
    return colors[status] || 'default';
  }

  getCoverageText(status: string): string {
    const texts: { [key: string]: string } = {
      'fully-covered': 'Fully Covered',
      'partially-covered': 'Partially Covered',
      'not-covered': 'Not Covered'
    };
    return texts[status] || status;
  }
}

