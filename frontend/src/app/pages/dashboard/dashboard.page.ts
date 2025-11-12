import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ApiService } from '@app/services/api.service';
import { NzCardComponent } from 'ng-zorro-antd/card';
import { NzStatisticComponent } from 'ng-zorro-antd/statistic';
import { NzColDirective, NzRowDirective } from 'ng-zorro-antd/grid';
import { NzProgressComponent } from 'ng-zorro-antd/progress';
import { NzSpinComponent } from 'ng-zorro-antd/spin';
import { NzAffixComponent } from 'ng-zorro-antd/affix';
import { NzPageHeaderComponent, NzPageHeaderTitleDirective } from 'ng-zorro-antd/page-header';
import { NzBreadCrumbComponent, NzBreadCrumbItemComponent } from 'ng-zorro-antd/breadcrumb';
import { NzIconDirective } from 'ng-zorro-antd/icon';

interface CourseAvailability {
  courseId: string;
  courseCode: string;
  courseName: string;
  students: number;
  hasBooks: boolean;
  coverageRate: number;
  meetsStandard: boolean;
  assignedBooks: number;
}

interface DashboardStats {
  totalCourses: number;
  compliantCourses: number;
  complianceRate: number;
  avgCoverage: number;
  belowStandard: number;
}

@Component({
  selector: 'app-dashboard-page',
  templateUrl: './dashboard.page.html',
  standalone: true,
  imports: [
    NzCardComponent,
    NzStatisticComponent,
    NzRowDirective,
    NzColDirective,
    NzProgressComponent,
    NzSpinComponent,
    NzAffixComponent,
    NzPageHeaderComponent,
    NzBreadCrumbComponent,
    NzBreadCrumbItemComponent,
    RouterLink,
    NzIconDirective,
    NzPageHeaderTitleDirective
  ],
  styleUrls: ['./dashboard.page.css']
})
export class DashboardPage implements OnInit {
  loading = true;
  stats: DashboardStats | null = null;
  courseAvailability: CourseAvailability[] = [];
  missingBooks: any[] = [];

  // For export URLs
  excelExportUrl = '';
  pdfExportUrl = '';
  missingBooksExcelUrl = '';

  // Innovation Hub properties
  cardHover = '';
  recentActivities = [
    {
      icon: '🤖',
      title: 'AI Course Creator',
      description: 'Generated "Advanced Machine Learning" course-list with 14-week syllabus',
      time: '2 hours ago'
    },
    {
      icon: '📚',
      title: 'Syllabus Generator',
      description: 'Created syllabus from "Introduction to Algorithms" textbook',
      time: '5 hours ago'
    },
    {
      icon: '🔍',
      title: 'Library Optimizer',
      description: 'Analyzed coverage gaps, recommended 3 new acquisitions',
      time: '1 day ago'
    },
    {
      icon: '📊',
      title: 'Compliance Report',
      description: 'Generated monthly compliance report for department head',
      time: '2 days ago'
    }
  ];

  constructor(private apiService: ApiService, private router: Router) {
    this.excelExportUrl = this.apiService.getAvailabilityExcelUrl();
    this.pdfExportUrl = this.apiService.getAvailabilityPDFUrl();
    this.missingBooksExcelUrl = this.apiService.getMissingBooksExcelUrl();
  }

  ngOnInit(): void {
    this.loadDashboardData();
  }

  async loadDashboardData(): Promise<void> {
    this.loading = true;

    try {
      // Load all data in parallel
      const [stats, availability, missingBooks] = await Promise.all([
        this.apiService.getDashboardStats().catch(error => {
          console.error('Error loading stats:', error);
          return null;
        }),
        this.apiService.getBookAvailability().catch(error => {
          console.error('Error loading course-list availability:', error);
          return [];
        }),
        this.apiService.getMissingBooks().catch(error => {
          console.error('Error loading missing books:', error);
          return [];
        })
      ]);

      this.stats = stats;
      this.courseAvailability = availability;
      this.missingBooks = missingBooks;
    } finally {
      this.loading = false;
    }
  }

  getStatusColor(meetsStandard: boolean): string {
    return meetsStandard ? 'success' : 'error';
  }

  getStatusText(meetsStandard: boolean): string {
    return meetsStandard ? 'Compliant' : 'Below Standard';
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

  scrollToSection(sectionId: string): void {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  }

  get coursesBelowStandard(): CourseAvailability[] {
    return this.courseAvailability.filter(c => !c.meetsStandard);
  }

  get totalBudget(): number {
    return this.missingBooks.reduce((sum, b) => sum + (b.estimatedCost || 0), 0);
  }

  // Innovation Hub methods
  navigateTo(route: string): void {
    this.router.navigate([route]);
  }

  refreshData(): void {
    this.loadDashboardData();
  }
}

