import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { NzMessageService } from 'ng-zorro-antd/message';

@Component({
  selector: 'app-new-course-wizard',
  templateUrl: './new-course-wizard.component.html',
  styleUrls: ['./new-course-wizard.component.css']
})
export class NewCourseWizardComponent implements OnInit {
  currentStep = 0;
  loading = false;

  teachers: any[] = [];
  syllabuses: any[] = [];
  books: any[] = [];

  courseData = {
    // Step 1: Basic Information
    code: '',
    name: '',
    semester: 'Spring 2025',
    students: 60,

    // Step 2: Course Details
    level: 'undergraduate',
    department: 'Computer Science',
    description: '',

    // Step 3: Syllabus
    syllabusId: '',
    createNewSyllabus: false,

    // Step 4: Textbooks
    teacherId: '',
    textbookIds: []
  };

  semesters = ['Spring 2025', 'Fall 2024', 'Summer 2025'];
  levels = ['undergraduate', 'graduate', 'phd'];
  departments = ['Computer Science', 'Software Engineering', 'Data Science'];

  constructor(
    private apiService: ApiService,
    private router: Router,
    private message: NzMessageService
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.loading = true;

    this.apiService.getTeachers().subscribe({
      next: (teachers) => {
        this.teachers = teachers;
      },
      error: (error) => {
        console.error('Error loading teachers:', error);
      }
    });

    this.apiService.getSyllabuses().subscribe({
      next: (syllabuses) => {
        this.syllabuses = syllabuses;
      },
      error: (error) => {
        console.error('Error loading syllabuses:', error);
      }
    });

    this.apiService.getBooks().subscribe({
      next: (books) => {
        this.books = books.filter((b: any) => b.isAvailable);
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading books:', error);
        this.loading = false;
      }
    });
  }

  pre(): void {
    this.currentStep -= 1;
  }

  next(): void {
    if (this.validateStep()) {
      this.currentStep += 1;
    }
  }

  validateStep(): boolean {
    switch (this.currentStep) {
      case 0:
        if (!this.courseData.code || !this.courseData.name) {
          this.message.warning('Please fill in course code and name');
          return false;
        }
        return true;
      case 1:
        if (!this.courseData.description) {
          this.message.warning('Please provide a course description');
          return false;
        }
        return true;
      case 2:
        if (!this.courseData.syllabusId && !this.courseData.createNewSyllabus) {
          this.message.warning('Please select a syllabus or choose to create new');
          return false;
        }
        return true;
      case 3:
        if (!this.courseData.teacherId) {
          this.message.warning('Please select an instructor');
          return false;
        }
        return true;
      default:
        return true;
    }
  }

  submitForm(): void {
    if (!this.validateStep()) return;

    this.loading = true;

    const payload: any = {
      code: this.courseData.code,
      name: this.courseData.name,
      description: this.courseData.description,
      teacherId: this.courseData.teacherId,
      students: this.courseData.students,
      semester: this.courseData.semester,
      level: this.courseData.level,
      department: this.courseData.department,
      textbookIds: this.courseData.textbookIds
    };

    if (this.courseData.syllabusId) {
      payload.syllabusId = this.courseData.syllabusId;
    }

    this.apiService.createCourse(payload).subscribe({
      next: (course) => {
        this.message.success('Course created successfully!');
        this.router.navigate(['/courses', course._id]);
      },
      error: (error) => {
        this.loading = false;
        this.message.error('Failed to create course: ' + (error.error?.error || error.message));
        console.error('Create error:', error);
      }
    });
  }

  get recommendedBooks(): any[] {
    // Simple recommendation: filter books by course name keywords
    const keywords = this.courseData.name.toLowerCase().split(' ').filter(w => w.length > 3);
    return this.books.filter(book => {
      const bookText = `${book.title} ${book.topics.join(' ')}`.toLowerCase();
      return keywords.some(keyword => bookText.includes(keyword));
    }).slice(0, 5);
  }
}

