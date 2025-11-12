import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { NzMessageService } from 'ng-zorro-antd/message';

@Component({
  selector: 'app-ai-course-creation',
  templateUrl: './ai-course-creation.component.html',
  styleUrls: ['./ai-course-creation.component.css']
})
export class AiCourseCreationComponent {
  courseName = '';
  loading = false;
  loadingStep = 0;
  aiSuggestions: any = null;

  loadingSteps = [
    { label: 'Analyzing course name and extracting keywords...', icon: 'search' },
    { label: 'Searching global university curricula database...', icon: 'global' },
    { label: 'Matching with library textbooks...', icon: 'book' },
    { label: 'Generating course details and recommendations...', icon: 'bulb' }
  ];

  constructor(
    private apiService: ApiService,
    private router: Router,
    private message: NzMessageService
  ) {}

  generateCourse(): void {
    if (!this.courseName.trim()) {
      this.message.warning('Please enter a course name');
      return;
    }

    this.loading = true;
    this.loadingStep = 0;
    this.aiSuggestions = null;

    // Progressive loading animation
    const progressInterval = setInterval(() => {
      if (this.loadingStep < this.loadingSteps.length - 1) {
        this.loadingStep++;
      }
    }, 1500);

    this.apiService.createCourseWithAI(this.courseName).subscribe({
      next: (response) => {
        clearInterval(progressInterval);
        this.loadingStep = this.loadingSteps.length - 1;
        
        setTimeout(() => {
          this.aiSuggestions = response;
          this.loading = false;
          this.message.success('Course details generated successfully!');
        }, 500);
      },
      error: (error) => {
        clearInterval(progressInterval);
        this.loading = false;
        this.message.error('Failed to generate course: ' + (error.error?.error || error.message));
        console.error('AI generation error:', error);
      }
    });
  }

  async saveCourse(): Promise<void> {
    if (!this.aiSuggestions) return;

    const courseData = {
      code: this.aiSuggestions.courseCode,
      name: this.courseName,
      description: this.aiSuggestions.description,
      level: this.aiSuggestions.level,
      students: this.aiSuggestions.estimatedStudents,
      semester: 'Spring 2025',
      department: 'Computer Science',
      teacherId: this.aiSuggestions.suggestedTeacher?._id,
      textbookIds: this.aiSuggestions.recommendedBooks?.map((b: any) => b._id) || []
    };

    this.apiService.createCourse(courseData).subscribe({
      next: (course) => {
        this.message.success('Course created successfully!');
        this.router.navigate(['/courses', course._id]);
      },
      error: (error) => {
        this.message.error('Failed to save course: ' + (error.error?.error || error.message));
        console.error('Save error:', error);
      }
    });
  }

  reset(): void {
    this.courseName = '';
    this.aiSuggestions = null;
    this.loading = false;
    this.loadingStep = 0;
  }
}

