import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';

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
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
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
      description: 'Generated "Advanced Machine Learning" course with 14-week syllabus',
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

  loadDashboardData(): void {
    this.loading = true;

    // Load stats
    this.apiService.getDashboardStats().subscribe({
      next: (stats) => {
        this.stats = stats;
      },
      error: (error) => {
        console.error('Error loading stats:', error);
      }
    });

    // Load course availability
    this.apiService.getBookAvailability().subscribe({
      next: (data) => {
        this.courseAvailability = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading course availability:', error);
        this.loading = false;
      }
    });

    // Load missing books
    this.apiService.getMissingBooks().subscribe({
      next: (data) => {
        this.missingBooks = data;
      },
      error: (error) => {
        console.error('Error loading missing books:', error);
      }
    });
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
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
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

