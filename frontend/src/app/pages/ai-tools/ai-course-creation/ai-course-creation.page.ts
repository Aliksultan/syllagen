import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ApiService } from '@app/services/api.service';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzCardComponent } from 'ng-zorro-antd/card';
import { NzInputDirective } from 'ng-zorro-antd/input';
import { FormsModule } from '@angular/forms';
import { NzButtonComponent } from 'ng-zorro-antd/button';
import { NzProgressComponent } from 'ng-zorro-antd/progress';
import { NzAlertComponent } from 'ng-zorro-antd/alert';
import { NzDescriptionsComponent, NzDescriptionsItemComponent } from 'ng-zorro-antd/descriptions';
import { NzTagComponent } from 'ng-zorro-antd/tag';
import { NzListComponent, NzListItemComponent } from 'ng-zorro-antd/list';
import { NzColDirective, NzRowDirective } from 'ng-zorro-antd/grid';
import { NzEmptyComponent } from 'ng-zorro-antd/empty';
import { NzIconDirective } from 'ng-zorro-antd/icon';
import { NzAffixComponent } from 'ng-zorro-antd/affix';
import { NzPageHeaderComponent, NzPageHeaderTitleDirective } from 'ng-zorro-antd/page-header';
import { NzBreadCrumbComponent, NzBreadCrumbItemComponent } from 'ng-zorro-antd/breadcrumb';

@Component({
  selector: 'app-ai-course-list-creation-page',
  templateUrl: './ai-course-creation.page.html',
  standalone: true,
  imports: [
    NzCardComponent,
    FormsModule,
    NzButtonComponent,
    NzProgressComponent,
    NzAlertComponent,
    NzDescriptionsItemComponent,
    NzDescriptionsComponent,
    NzTagComponent,
    NzListComponent,
    NzListItemComponent,
    NzRowDirective,
    NzColDirective,
    NzEmptyComponent,
    NzIconDirective,
    NzAffixComponent,
    NzPageHeaderComponent,
    NzPageHeaderTitleDirective,
    NzBreadCrumbComponent,
    NzBreadCrumbItemComponent,
    RouterLink,
    NzInputDirective
  ],
  styleUrls: ['./ai-course-creation.page.css']
})
export class AiCourseCreationPage {
  courseName = '';
  loading = false;
  loadingStep = 0;
  aiSuggestions: any = null;

  loadingSteps = [
    {label: 'Analyzing course-list name and extracting keywords...', icon: 'search'},
    {label: 'Searching global university curricula database...', icon: 'global'},
    {label: 'Matching with library-list textbooks...', icon: 'book'},
    {label: 'Generating course-list details and recommendations...', icon: 'bulb'}
  ];

  constructor(
    private apiService: ApiService,
    private router: Router,
    private message: NzMessageService
  ) {
  }

  async generateCourse(): Promise<void> {
    if (!this.courseName.trim()) {
      this.message.warning('Please enter a course-list name');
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

    try {
      const response = await this.apiService.createCourseWithAI(this.courseName);
      clearInterval(progressInterval);
      this.loadingStep = this.loadingSteps.length - 1;

      setTimeout(() => {
        this.aiSuggestions = response;
        this.loading = false;
        this.message.success('Course details generated successfully!');
      }, 500);
    } catch (error: any) {
      clearInterval(progressInterval);
      this.loading = false;
      this.message.error('Failed to generate course-list: ' + (error.error?.error || error.message));
      console.error('AI generation error:', error);
    }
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

    try {
      const course = await this.apiService.createCourse(courseData);
      this.message.success('Course created successfully!');
      await this.router.navigate(['/courses', course._id]);
    } catch (error: any) {
      this.message.error('Failed to save course-list: ' + (error.error?.error || error.message));
      console.error('Save error:', error);
    }
  }

  reset(): void {
    this.courseName = '';
    this.aiSuggestions = null;
    this.loading = false;
    this.loadingStep = 0;
  }
}

