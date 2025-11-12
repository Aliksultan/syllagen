import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApiService } from '@app/services/api.service';
import { NzCardComponent } from 'ng-zorro-antd/card';
import { NzStepComponent, NzStepsComponent } from 'ng-zorro-antd/steps';
import { NzTagComponent } from 'ng-zorro-antd/tag';
import { DecimalPipe } from '@angular/common';
import { NzBadgeComponent } from 'ng-zorro-antd/badge';
import { NzTableComponent } from 'ng-zorro-antd/table';
import { NzStatisticComponent } from 'ng-zorro-antd/statistic';
import { NzColDirective, NzRowDirective } from 'ng-zorro-antd/grid';
import { NzProgressComponent } from 'ng-zorro-antd/progress';
import { NzAlertComponent } from 'ng-zorro-antd/alert';
import { NzSpinComponent } from 'ng-zorro-antd/spin';
import { NzButtonComponent } from 'ng-zorro-antd/button';
import { NzIconDirective } from 'ng-zorro-antd/icon';
import { NzAffixComponent } from 'ng-zorro-antd/affix';
import { NzPageHeaderComponent, NzPageHeaderTitleDirective } from 'ng-zorro-antd/page-header';
import { NzBreadCrumbComponent, NzBreadCrumbItemComponent } from 'ng-zorro-antd/breadcrumb';

@Component({
  selector: 'app-library-list-optimizer-page',
  templateUrl: './library-optimizer.page.html',
  standalone: true,
  imports: [
    NzCardComponent,
    NzStepsComponent,
    NzStepComponent,
    NzTagComponent,
    DecimalPipe,
    NzBadgeComponent,
    NzTableComponent,
    NzStatisticComponent,
    NzColDirective,
    NzRowDirective,
    NzProgressComponent,
    NzAlertComponent,
    NzSpinComponent,
    NzButtonComponent,
    NzIconDirective,
    NzAffixComponent,
    NzPageHeaderComponent,
    NzPageHeaderTitleDirective,
    NzBreadCrumbComponent,
    NzBreadCrumbItemComponent,
    RouterLink
  ],
  styleUrls: ['./library-optimizer.page.css']
})
export class LibraryOptimizerPage implements OnInit {
  loading = true;

  // Optimization metrics
  optimizationMetrics = {
    currentCoverage: 0,
    targetCoverage: 70,
    gapAnalysis: {
      coursesBelowStandard: 0,
      totalCourses: 0,
      missingBooks: 0,
      estimatedBudget: 0
    },
    recommendations: {
      highPriority: 0,
      mediumPriority: 0,
      lowPriority: 0
    }
  };

  // Gap analysis data
  gapAnalysis: any[] = [];

  // Optimization recommendations
  recommendations: any[] = [];

  // Course coverage data
  courseCoverage: any[] = [];

  // Mock data for fallback
  private mockGapAnalysis = [
    {
      courseCode: 'CS402',
      courseName: 'Machine Learning',
      currentCoverage: 45,
      targetCoverage: 70,
      gap: 25,
      missingTopics: ['Deep Learning', 'Neural Networks', 'CNNs'],
      recommendedBooks: ['Deep Learning by Ian Goodfellow'],
      priority: 'High',
      students: 52
    },
    {
      courseCode: 'CS305',
      courseName: 'Software Engineering',
      currentCoverage: 60,
      targetCoverage: 70,
      gap: 10,
      missingTopics: ['Cloud Computing', 'Microservices'],
      recommendedBooks: ['Cloud Computing: Concepts, Technology & Architecture'],
      priority: 'High',
      students: 67
    },
    {
      courseCode: 'CS401',
      courseName: 'Artificial Intelligence',
      currentCoverage: 55,
      targetCoverage: 70,
      gap: 15,
      missingTopics: ['Computer Vision', 'NLP'],
      recommendedBooks: ['Computer Vision: Algorithms and Applications', 'Natural Language Processing with Python'],
      priority: 'Medium',
      students: 45
    },
    {
      courseCode: 'CYB301',
      courseName: 'Cybersecurity Fundamentals',
      currentCoverage: 65,
      targetCoverage: 70,
      gap: 5,
      missingTopics: ['Blockchain Security'],
      recommendedBooks: ['Blockchain Basics: A Non-Technical Introduction'],
      priority: 'Medium',
      students: 55
    }
  ];

  private mockRecommendations = [
    {
      id: '1',
      bookTitle: 'Deep Learning',
      author: 'Ian Goodfellow, Yoshua Bengio, Aaron Courville',
      priority: 'High',
      impact: 'High',
      coursesAffected: ['CS402', 'CS403'],
      studentsImpacted: 90,
      estimatedCost: 15000,
      coverageImprovement: 25,
      reason: 'Will significantly improve coverage for Machine Learning and Deep Learning course-list, affecting 90 students.'
    },
    {
      id: '2',
      bookTitle: 'Cloud Computing: Concepts, Technology & Architecture',
      author: 'Thomas Erl, Ricardo Puttini, Zaigham Mahmood',
      priority: 'High',
      impact: 'High',
      coursesAffected: ['CS305', 'SE301'],
      studentsImpacted: 109,
      estimatedCost: 15000,
      coverageImprovement: 15,
      reason: 'Critical for modern software engineering curriculum, aligns with industry needs in Kazakhstan.'
    },
    {
      id: '3',
      bookTitle: 'Computer Vision: Algorithms and Applications',
      author: 'Richard Szeliski',
      priority: 'Medium',
      impact: 'Medium',
      coursesAffected: ['CS401', 'CS403'],
      studentsImpacted: 83,
      estimatedCost: 15000,
      coverageImprovement: 12,
      reason: 'Emerging field with growing student interest and practical applications in smart city initiatives.'
    },
    {
      id: '4',
      bookTitle: 'Blockchain Basics: A Non-Technical Introduction',
      author: 'Daniel Drescher',
      priority: 'Medium',
      impact: 'Medium',
      coursesAffected: ['CS305', 'CYB301'],
      studentsImpacted: 122,
      estimatedCost: 15000,
      coverageImprovement: 8,
      reason: 'Supports blockchain infrastructure development in Kazakhstan and fintech course-list.'
    },
    {
      id: '5',
      bookTitle: 'Natural Language Processing with Python',
      author: 'Steven Bird, Ewan Klein, Edward Loper',
      priority: 'Medium',
      impact: 'Medium',
      coursesAffected: ['CS401', 'CS402'],
      studentsImpacted: 97,
      estimatedCost: 15000,
      coverageImprovement: 10,
      reason: 'Important for Kazakh language processing research and multilingual AI systems.'
    }
  ];

  constructor(private apiService: ApiService) {
  }

  ngOnInit(): void {
    this.loadOptimizationData();
  }

  async loadOptimizationData(): Promise<void> {
    this.loading = true;

    try {
      // Try to load from API, fallback to mock data
      const data = await this.apiService.getBookAvailability();

      if (data && data.length > 0) {
        this.processApiData(data);
      } else {
        this.loadMockData();
      }
    } catch (error) {
      console.error('Error loading optimization data:', error);
      this.loadMockData();
    } finally {
      this.loading = false;
    }
  }

  private processApiData(data: any[]): void {
    // Process API data to generate gap analysis
    this.courseCoverage = data;
    this.gapAnalysis = data
      .filter((item: any) => item.coverageRate < 70)
      .map((item: any) => ({
        courseCode: item.course?.code || '',
        courseName: item.course?.name || '',
        currentCoverage: item.coverageRate || 0,
        targetCoverage: 70,
        gap: 70 - (item.coverageRate || 0),
        missingTopics: [],
        recommendedBooks: [],
        priority: item.coverageRate < 50 ? 'High' : 'Medium',
        students: item.course?.students || 0
      }));

    this.calculateMetrics();
  }

  private loadMockData(): void {
    this.gapAnalysis = this.mockGapAnalysis;
    this.recommendations = this.mockRecommendations;
    this.calculateMetrics();
  }

  private calculateMetrics(): void {
    const totalCourses = 14; // Mock total
    const coursesBelowStandard = this.gapAnalysis.length;
    const avgCoverage = this.gapAnalysis.length > 0
      ? this.gapAnalysis.reduce((sum, item) => sum + item.currentCoverage, 0) / this.gapAnalysis.length
      : 70;

    this.optimizationMetrics = {
      currentCoverage: Math.round(avgCoverage),
      targetCoverage: 70,
      gapAnalysis: {
        coursesBelowStandard,
        totalCourses,
        missingBooks: this.recommendations.length,
        estimatedBudget: this.recommendations.reduce((sum, r) => sum + (r.estimatedCost || 0), 0)
      },
      recommendations: {
        highPriority: this.recommendations.filter(r => r.priority === 'High').length,
        mediumPriority: this.recommendations.filter(r => r.priority === 'Medium').length,
        lowPriority: this.recommendations.filter(r => r.priority === 'Low').length
      }
    };
  }

  getPriorityColor(priority: string): string {
    const colors: { [key: string]: string } = {
      'High': 'red',
      'Medium': 'orange',
      'Low': 'blue'
    };
    return colors[priority] || 'default';
  }

  getImpactColor(impact: string): string {
    const colors: { [key: string]: string } = {
      'High': 'red',
      'Medium': 'orange',
      'Low': 'blue'
    };
    return colors[impact] || 'default';
  }

  getCoverageColor(coverage: number): string {
    if (coverage >= 70) return 'green';
    if (coverage >= 50) return 'orange';
    return 'red';
  }
}

