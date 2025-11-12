import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ApiService } from '@app/services/api.service';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzIconDirective } from 'ng-zorro-antd/icon';
import { NzButtonComponent } from 'ng-zorro-antd/button';
import { NzTagComponent } from 'ng-zorro-antd/tag';
import { NzAlertComponent } from 'ng-zorro-antd/alert';
import { NzFormControlComponent, NzFormDirective, NzFormItemComponent, NzFormLabelComponent } from 'ng-zorro-antd/form';
import { NzOptionComponent, NzSelectComponent } from 'ng-zorro-antd/select';
import { FormsModule } from '@angular/forms';
import { NzStepComponent, NzStepsComponent } from 'ng-zorro-antd/steps';
import { NzCardComponent } from 'ng-zorro-antd/card';
import { NzColDirective, NzRowDirective } from 'ng-zorro-antd/grid';
import { NzInputNumberComponent } from 'ng-zorro-antd/input-number';
import { NzAutosizeDirective, NzInputDirective } from 'ng-zorro-antd/input';
import { NzRadioComponent, NzRadioGroupComponent } from 'ng-zorro-antd/radio';
import { NzDividerComponent } from 'ng-zorro-antd/divider';
import { NzCheckboxComponent, NzCheckboxGroupComponent } from 'ng-zorro-antd/checkbox';
import { NzAffixComponent } from 'ng-zorro-antd/affix';
import { NzPageHeaderComponent, NzPageHeaderTitleDirective } from 'ng-zorro-antd/page-header';
import { NzBreadCrumbComponent, NzBreadCrumbItemComponent } from 'ng-zorro-antd/breadcrumb';

@Component({
  selector: 'app-course-save-page',
  templateUrl: './course-save.page.html',
  standalone: true,
  imports: [
    NzIconDirective,
    NzButtonComponent,
    NzTagComponent,
    NzAlertComponent,
    NzFormItemComponent,
    NzFormLabelComponent,
    NzFormControlComponent,
    NzSelectComponent,
    FormsModule,
    NzOptionComponent,
    NzStepsComponent,
    NzStepComponent,
    NzCardComponent,
    NzFormDirective,
    NzRowDirective,
    NzColDirective,
    NzInputNumberComponent,
    NzAutosizeDirective,
    NzRadioGroupComponent,
    NzRadioComponent,
    NzDividerComponent,
    NzCheckboxGroupComponent,
    NzCheckboxComponent,
    NzInputDirective,
    NzAffixComponent,
    NzPageHeaderComponent,
    NzPageHeaderTitleDirective,
    NzBreadCrumbComponent,
    NzBreadCrumbItemComponent,
    RouterLink
  ],
  styleUrls: ['./course-save.page.css']
})
export class CourseSavePage implements OnInit {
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
  ) {
  }

  ngOnInit(): void {
    this.loadData();
  }

  async loadData(): Promise<void> {
    this.loading = true;

    try {
      // Load all data in parallel for better performance
      const [teachers, syllabuses, books] = await Promise.all([
        this.apiService.getTeachers(),
        this.apiService.getSyllabuses(),
        this.apiService.getBooks()
      ]);

      this.teachers = teachers;
      this.syllabuses = syllabuses;
      this.books = books.filter((b: any) => b.isAvailable);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      this.loading = false;
    }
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
          this.message.warning('Please fill in course-list code and name');
          return false;
        }
        return true;
      case 1:
        if (!this.courseData.description) {
          this.message.warning('Please provide a course-list description');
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

  async submitForm(): Promise<void> {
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

    try {
      const course = await this.apiService.createCourse(payload);
      this.message.success('Course created successfully!');
      await this.router.navigate(['/courses', course._id]);
    } catch (error: any) {
      this.loading = false;
      this.message.error('Failed to create course-list: ' + (error.error?.error || error.message));
      console.error('Create error:', error);
    }
  }

  get recommendedBooks(): any[] {
    // Simple recommendation: filter books by course-list name keywords
    const keywords = this.courseData.name.toLowerCase().split(' ').filter(w => w.length > 3);
    return this.books.filter(book => {
      const bookText = `${book.title} ${book.topics.join(' ')}`.toLowerCase();
      return keywords.some(keyword => bookText.includes(keyword));
    }).slice(0, 5);
  }
}

