import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { NzMessageService } from 'ng-zorro-antd/message';

@Component({
  selector: 'app-syllabus-generation',
  templateUrl: './syllabus-generation.component.html',
  styleUrls: ['./syllabus-generation.component.css']
})
export class SyllabusGenerationComponent implements OnInit {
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
  ) {}

  ngOnInit(): void {
    // Check if bookId is provided in query params
    this.route.queryParams.subscribe(params => {
      if (params['bookId']) {
        this.selectedBookId = params['bookId'];
      }
    });

    this.loadBooks();
  }

  loadBooks(): void {
    this.loading = true;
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

  generateSyllabus(): void {
    if (!this.selectedBookId) {
      this.message.warning('Please select a book');
      return;
    }

    this.generating = true;
    this.generatedSyllabus = null;

    this.apiService.generateSyllabus(this.selectedBookId, this.config).subscribe({
      next: (response) => {
        this.generatedSyllabus = response;
        this.generating = false;
        this.message.success('Syllabus generated successfully!');
      },
      error: (error) => {
        this.generating = false;
        this.message.error('Failed to generate syllabus: ' + (error.error?.error || error.message));
        console.error('Generation error:', error);
      }
    });
  }

  saveSyllabus(): void {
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

    this.apiService.createSyllabus(syllabusData).subscribe({
      next: (syllabus) => {
        this.message.success('Syllabus saved successfully!');
        this.router.navigate(['/courses']);
      },
      error: (error) => {
        this.message.error('Failed to save syllabus: ' + (error.error?.error || error.message));
        console.error('Save error:', error);
      }
    });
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

