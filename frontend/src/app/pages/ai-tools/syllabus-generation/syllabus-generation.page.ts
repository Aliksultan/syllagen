import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { ApiService } from '@app/services/api.service';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzFormControlComponent, NzFormDirective, NzFormItemComponent, NzFormLabelComponent } from 'ng-zorro-antd/form';
import { NzCardComponent } from 'ng-zorro-antd/card';
import { NzOptionComponent, NzSelectComponent } from 'ng-zorro-antd/select';
import { FormsModule } from '@angular/forms';
import { NzColDirective, NzRowDirective } from 'ng-zorro-antd/grid';
import { NzInputNumberComponent } from 'ng-zorro-antd/input-number';
import { NzAlertComponent } from 'ng-zorro-antd/alert';
import { NzButtonComponent } from 'ng-zorro-antd/button';
import { NzIconDirective } from 'ng-zorro-antd/icon';
import { NzDescriptionsComponent, NzDescriptionsItemComponent } from 'ng-zorro-antd/descriptions';
import { NzTagComponent } from 'ng-zorro-antd/tag';
import { NzTableComponent } from 'ng-zorro-antd/table';
import { NzProgressComponent } from 'ng-zorro-antd/progress';
import { TitleCasePipe } from '@angular/common';
import { NzAffixComponent } from 'ng-zorro-antd/affix';
import { NzPageHeaderComponent, NzPageHeaderTitleDirective } from 'ng-zorro-antd/page-header';
import { NzBreadCrumbComponent, NzBreadCrumbItemComponent } from 'ng-zorro-antd/breadcrumb';

@Component({
  selector: 'app-syllabus-generation-page',
  templateUrl: './syllabus-generation.page.html',
  standalone: true,
  imports: [
    NzFormItemComponent,
    NzCardComponent,
    NzFormLabelComponent,
    NzFormControlComponent,
    NzSelectComponent,
    FormsModule,
    NzOptionComponent,
    NzFormDirective,
    NzRowDirective,
    NzColDirective,
    NzInputNumberComponent,
    NzAlertComponent,
    NzButtonComponent,
    NzIconDirective,
    NzDescriptionsItemComponent,
    NzDescriptionsComponent,
    NzTagComponent,
    NzTableComponent,
    NzProgressComponent,
    TitleCasePipe,
    NzAffixComponent,
    NzPageHeaderComponent,
    NzPageHeaderTitleDirective,
    NzBreadCrumbComponent,
    NzBreadCrumbItemComponent,
    RouterLink
  ],
  styleUrls: ['./syllabus-generation.page.css']
})
export class SyllabusGenerationPage implements OnInit {
  books: any[] = [];
  selectedBookId: string = '';
  loading = false;
  generating = false;
  generatedSyllabus: any = null;

  config = {
    standard: 'ABET',
    weeks: 14,
    level: 'undergraduate',
    credits: 3
  };

  standards = ['ABET', 'IEEE', 'Kazakhstan State Standard', 'Custom'];
  levels = ['undergraduate', 'graduate', 'phd'];

  constructor(
    private apiService: ApiService,
    private route: ActivatedRoute,
    private router: Router,
    private message: NzMessageService
  ) {
  }

  async ngOnInit(): Promise<void> {
    // Check if bookId is provided in query params
    const params = await firstValueFrom(this.route.queryParams);
    if (params['bookId']) {
      this.selectedBookId = params['bookId'];
    }

    await this.loadBooks();
  }

  async loadBooks(): Promise<void> {
    this.loading = true;

    try {
      const books = await this.apiService.getBooks();
      this.books = books.filter((b: any) => b.isAvailable);
    } catch (error) {
      console.error('Error loading books:', error);
    } finally {
      this.loading = false;
    }
  }

  async generateSyllabus(): Promise<void> {
    if (!this.selectedBookId) {
      this.message.warning('Please select a book');
      return;
    }

    this.generating = true;
    this.generatedSyllabus = null;

    try {
      const response = await this.apiService.generateSyllabus(this.selectedBookId, this.config);
      this.generatedSyllabus = response;
      this.message.success('Syllabus generated successfully!');
    } catch (error: any) {
      this.message.error('Failed to generate syllabus: ' + (error.error?.error || error.message));
      console.error('Generation error:', error);
    } finally {
      this.generating = false;
    }
  }

  async saveSyllabus(): Promise<void> {
    if (!this.generatedSyllabus) return;

    const syllabusData = {
      name: this.generatedSyllabus.syllabusName,
      description: this.generatedSyllabus.description,
      topics: this.generatedSyllabus.topics,
      learningOutcomes: this.generatedSyllabus.learningOutcomes,
      prerequisites: this.generatedSyllabus.prerequisites,
      level: this.config.level,
      credits: this.config.credits,
      weeks: this.config.weeks
    };

    try {
      await this.apiService.createSyllabus(syllabusData);
      this.message.success('Syllabus saved successfully!');
      await this.router.navigate(['/courses']);
    } catch (error: any) {
      this.message.error('Failed to save syllabus: ' + (error.error?.error || error.message));
      console.error('Save error:', error);
    }
  }

  reset(): void {
    this.generatedSyllabus = null;
    this.selectedBookId = '';
  }

  getGradingDistribution(): any[] {
    if (!this.generatedSyllabus?.assessmentAndEvaluation?.gradingDistribution) {
      return [];
    }

    const distribution = this.generatedSyllabus.assessmentAndEvaluation.gradingDistribution;
    return Object.entries(distribution).map(([category, percentage]) => ({
      category,
      percentage: parseInt(percentage as string) || 0
    }));
  }

  getGradingScale(): any[] {
    if (!this.generatedSyllabus?.assessmentAndEvaluation?.gradingScale) {
      return [];
    }

    const scale = this.generatedSyllabus.assessmentAndEvaluation.gradingScale;
    return Object.entries(scale).map(([grade, range]) => ({
      grade,
      range
    }));
  }
}

