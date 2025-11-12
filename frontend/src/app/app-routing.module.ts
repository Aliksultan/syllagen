import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { LibraryComponent } from './pages/library/library.component';
import { CoursesComponent } from './pages/courses/courses.component';
import { TeachersComponent } from './pages/teachers/teachers.component';
import { CourseDetailComponent } from './pages/course-detail/course-detail.component';
import { BookDetailComponent } from './pages/book-detail/book-detail.component';
import { BookRecommendationsComponent } from './pages/book-recommendations/book-recommendations.component';
import { AiCourseCreationComponent } from './pages/ai-course-creation/ai-course-creation.component';
import { SyllabusGenerationComponent } from './pages/syllabus-generation/syllabus-generation.component';
import { NewCourseWizardComponent } from './pages/new-course-wizard/new-course-wizard.component';
import { LibraryOptimizerComponent } from './pages/library-optimizer/library-optimizer.component';

const routes: Routes = [
  { path: '', redirectTo: '/hub', pathMatch: 'full' },
  { path: 'hub', component: DashboardComponent },
  { path: 'ai-tools', component: AiCourseCreationComponent },
  { path: 'ai-tools/syllabus', component: SyllabusGenerationComponent },
  { path: 'library', component: LibraryComponent },
  { path: 'library/recommendations', component: BookRecommendationsComponent },
  { path: 'library/optimizer', component: LibraryOptimizerComponent },
  { path: 'books/:id', component: BookDetailComponent },
  { path: 'courses', component: CoursesComponent },
  { path: 'courses/new/wizard', component: NewCourseWizardComponent },
  { path: 'courses/:id', component: CourseDetailComponent },
  { path: 'faculty', component: TeachersComponent },
  { path: 'analytics', component: BookRecommendationsComponent },
  { path: '**', redirectTo: '/hub' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

