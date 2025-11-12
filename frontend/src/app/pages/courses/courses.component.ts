import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-courses',
  templateUrl: './courses.component.html',
  styleUrls: ['./courses.component.css']
})
export class CoursesComponent implements OnInit {
  loading = true;
  courses: any[] = [];
  courseAvailability: any[] = [];
  searchValue = '';

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadCourses();
  }

  loadCourses(): void {
    this.loading = true;

    // Load courses and course availability data
    Promise.all([
      this.apiService.getCourses().toPromise(),
      this.apiService.getBookAvailability().toPromise()
    ]).then(([coursesData, availabilityData]) => {
      this.courses = coursesData || [];
      this.courseAvailability = availabilityData || [];
      this.loading = false;
    }).catch((error) => {
      console.error('Error loading courses data:', error);
      this.loading = false;
    });
  }

  get filteredCourses(): any[] {
    if (!this.searchValue) {
      return this.courses;
    }
    const search = this.searchValue.toLowerCase();
    return this.courses.filter(course =>
      course.code.toLowerCase().includes(search) ||
      course.name.toLowerCase().includes(search)
    );
  }

  getLevelColor(level: string): string {
    const colors: { [key: string]: string } = {
      'undergraduate': 'blue',
      'graduate': 'purple',
      'phd': 'red'
    };
    return colors[level] || 'default';
  }

  get totalStudents(): number {
    return this.courses.reduce((sum, c) => sum + (c.students || 0), 0);
  }

  get coursesWithTextbooks(): number {
    return this.courses.filter(c => c.textbookIds && c.textbookIds.length > 0).length;
  }

  get coursesWithSyllabus(): number {
    return this.courses.filter(c => c.syllabusId).length;
  }

  getCourseCoverage(courseId: string): number {
    const availability = this.courseAvailability.find(a => a.courseId === courseId);
    return availability ? availability.coverageRate : 0;
  }

  getCourseCoverageStatus(courseId: string): { rate: number; color: string; status: string } {
    const coverageRate = this.getCourseCoverage(courseId);
    if (coverageRate >= 70) {
      return { rate: coverageRate, color: 'success', status: 'Compliant' };
    } else if (coverageRate > 0) {
      return { rate: coverageRate, color: 'warning', status: 'Below Standard' };
    } else {
      return { rate: coverageRate, color: 'error', status: 'No Coverage' };
    }
  }

  get averageCoverageRate(): number {
    if (this.courseAvailability.length === 0) return 0;
    const total = this.courseAvailability.reduce((sum, course) => sum + course.coverageRate, 0);
    return Math.round(total / this.courseAvailability.length);
  }

  get compliantCourses(): number {
    return this.courseAvailability.filter(course => course.coverageRate >= 70).length;
  }
}

