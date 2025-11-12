import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApiService } from '@app/services/api.service';
import { NzSpinComponent } from 'ng-zorro-antd/spin';
import { NzCardComponent } from 'ng-zorro-antd/card';
import { NzColDirective, NzRowDirective } from 'ng-zorro-antd/grid';
import { NzStatisticComponent } from 'ng-zorro-antd/statistic';
import { NzTableComponent } from 'ng-zorro-antd/table';
import { DecimalPipe } from '@angular/common';
import { NzBadgeComponent } from 'ng-zorro-antd/badge';
import { NzTagComponent } from 'ng-zorro-antd/tag';
import { NzAlertComponent } from 'ng-zorro-antd/alert';
import { NzButtonComponent } from 'ng-zorro-antd/button';
import { NzDividerComponent } from 'ng-zorro-antd/divider';
import { NzIconDirective } from 'ng-zorro-antd/icon';
import { NzAffixComponent } from 'ng-zorro-antd/affix';
import { NzPageHeaderComponent, NzPageHeaderTitleDirective } from 'ng-zorro-antd/page-header';
import { NzBreadCrumbComponent, NzBreadCrumbItemComponent } from 'ng-zorro-antd/breadcrumb';

@Component({
  selector: 'app-book-recommendations-page',
  templateUrl: './book-recommendations.page.html',
  standalone: true,
  imports: [
    NzSpinComponent,
    NzCardComponent,
    NzRowDirective,
    NzColDirective,
    NzStatisticComponent,
    NzTableComponent,
    DecimalPipe,
    NzBadgeComponent,
    NzTagComponent,
    NzAlertComponent,
    NzButtonComponent,
    NzDividerComponent,
    NzIconDirective,
    NzAffixComponent,
    NzPageHeaderComponent,
    NzPageHeaderTitleDirective,
    NzBreadCrumbComponent,
    NzBreadCrumbItemComponent,
    RouterLink
  ],
  styleUrls: ['./book-recommendations.page.css']
})
export class BookRecommendationsPage implements OnInit {
  loading = true;
  missingBooks: any[] = [];
  courses: any[] = [];

  // Mock data fallback
  private mockMissingBooks = [
    {
      id: '1',
      title: 'Deep Learning',
      author: 'Ian Goodfellow, Yoshua Bengio, Aaron Courville',
      priority: 'High',
      forCourses: ['CS402', 'CS403'],
      estimatedCost: 15000,
      topicsCovered: ['Neural Networks', 'Backpropagation', 'CNNs', 'RNNs'],
      reason: 'Essential textbook for modern AI and deep learning curriculum. Used extensively at top universities including MIT, Stanford, and Nazarbayev University for advanced AI course-list.'
    },
    {
      id: '2',
      title: 'Cloud Computing: Concepts, Technology & Architecture',
      author: 'Thomas Erl, Ricardo Puttini, Zaigham Mahmood',
      priority: 'High',
      forCourses: ['CS305', 'SE301'],
      estimatedCost: 15000,
      topicsCovered: ['Cloud Architecture', 'Virtualization', 'Distributed Systems'],
      reason: 'Growing demand for cloud computing skills in Kazakhstan IT market. Essential for modern software engineering and aligns with Astana IT University focus on practical skills.'
    },
    {
      id: '3',
      title: 'Blockchain Basics: A Non-Technical Introduction',
      author: 'Daniel Drescher',
      priority: 'Medium',
      forCourses: ['CS305', 'CYB301'],
      estimatedCost: 15000,
      topicsCovered: ['Blockchain Fundamentals', 'Cryptocurrency', 'Smart Contracts'],
      reason: 'Kazakhstan is actively developing blockchain infrastructure. This book would support emerging blockchain and fintech course-list at Astana IT University.'
    },
    {
      id: '4',
      title: 'Computer Vision: Algorithms and Applications',
      author: 'Richard Szeliski',
      priority: 'Medium',
      forCourses: ['CS401', 'CS403'],
      estimatedCost: 15000,
      topicsCovered: ['Image Processing', 'Feature Detection', 'Object Recognition'],
      reason: 'Emerging field with high student interest. Computer vision applications are growing in Kazakhstan, particularly in smart city initiatives in Astana.'
    },
    {
      id: '5',
      title: 'Natural Language Processing with Python',
      author: 'Steven Bird, Ewan Klein, Edward Loper',
      priority: 'Medium',
      forCourses: ['CS401', 'CS402'],
      estimatedCost: 15000,
      topicsCovered: ['NLP Fundamentals', 'Text Processing', 'Language Models'],
      reason: 'Growing interest in NLP for Kazakh language processing. Supports research initiatives in multilingual AI systems relevant to Kazakhstan.'
    }
  ];

  private mockCourses = [
    {id: '1', code: 'CS401', name: 'Artificial Intelligence', students: 45},
    {id: '2', code: 'CS402', name: 'Machine Learning', students: 52},
    {id: '3', code: 'CS403', name: 'Deep Learning', students: 38},
    {id: '4', code: 'CS305', name: 'Software Engineering', students: 67},
    {id: '5', code: 'SE301', name: 'Advanced Software Engineering', students: 42},
    {id: '6', code: 'CYB301', name: 'Cybersecurity Fundamentals', students: 55}
  ];

  constructor(private apiService: ApiService) {
  }

  ngOnInit(): void {
    this.loadRecommendations();
  }

  async loadRecommendations(): Promise<void> {
    this.loading = true;

    try {
      // Load all data in parallel
      const [books, courses] = await Promise.all([
        this.apiService.getMissingBooks().catch(error => {
          console.error('Error loading missing books:', error);
          return null;
        }),
        this.apiService.getCourses().catch(error => {
          console.error('Error loading course-list:', error);
          return null;
        })
      ]);

      this.missingBooks = books && books.length > 0 ? books : this.mockMissingBooks;
      this.courses = courses && courses.length > 0 ? courses : this.mockCourses;
    } catch (error) {
      console.error('Error loading recommendations:', error);
      this.missingBooks = this.mockMissingBooks;
      this.courses = this.mockCourses;
    } finally {
      this.loading = false;
    }
  }

  private checkLoadingComplete(): void {
    if (this.missingBooks.length > 0 && this.courses.length > 0) {
      this.loading = false;
    }
  }

  getPriorityColor(priority: string): string {
    const colors: { [key: string]: string } = {
      'Critical': 'red',
      'High': 'orange',
      'Medium': 'blue',
      'Low': 'default'
    };
    return colors[priority] || 'default';
  }

  get totalBudget(): number {
    return this.missingBooks.reduce((sum, b) => sum + (b.estimatedCost || 0), 0);
  }

  get highPriorityCount(): number {
    return this.missingBooks.filter(b => b.priority === 'Critical' || b.priority === 'High').length;
  }

  get topFourBooks(): any[] {
    return this.missingBooks.slice(0, 4);
  }

  get suitableCourseBooks(): any[] {
    return this.missingBooks.slice(0, 6);
  }
}

