import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-course-detail',
  templateUrl: './course-detail.component.html',
  styleUrls: ['./course-detail.component.css']
})
export class CourseDetailComponent implements OnInit {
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
  ) {}

  ngOnInit(): void {
    this.courseId = this.route.snapshot.paramMap.get('id') || '';
    if (this.courseId) {
      this.loadCourseDetail();
    }
  }

  loadCourseDetail(): void {
    this.loading = true;

    // Load course data
    this.apiService.getCourseById(this.courseId).subscribe({
      next: (course) => {
        this.course = course;
      },
      error: (error) => {
        console.error('Error loading course:', error);
      }
    });

    // Load correlation analysis
    this.apiService.getCourseCorrelation(this.courseId).subscribe({
      next: (data) => {
        this.correlation = data;
        this.loading = false;
        
        // Get recommended books for uncovered topics
        if (data.uncoveredTopics && data.uncoveredTopics.length > 0) {
          this.loadRecommendations(data.uncoveredTopics);
        } else {
          // Load default recommendations if no uncovered topics found
          this.loadRecommendations([]);
        }
      },
      error: (error) => {
        console.error('Error loading correlation:', error);
        this.loading = false;
        // Load default recommendations even on error
        this.loadRecommendations([]);
      }
    });
  }

  loadRecommendations(topics: string[]): void {
    this.apiService.recommendBooks(topics).subscribe({
      next: (books) => {
        // Use API data if available, otherwise use mock data
        if (books && books.length > 0) {
          this.recommendedBooks = books;
        } else {
          // Filter mock recommendations based on uncovered topics
          this.recommendedBooks = this.filterMockRecommendations(topics);
        }
      },
      error: (error) => {
        console.error('Error loading recommendations:', error);
        // Use mock data as fallback on error
        this.recommendedBooks = this.filterMockRecommendations(topics);
      }
    });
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
      return { score: 0, level: 'none', book: 'N/A' };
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

