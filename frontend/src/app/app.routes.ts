import { Routes } from '@angular/router';
import { LibraryListPage } from '@app/pages/resource-center/library/library-list/library-list.page';
import { BookRecommendationsPage } from '@app/pages/resource-center/book/book-recommendations/book-recommendations.page';
import { LibraryOptimizerPage } from '@app/pages/resource-center/library/library-optimizer/library-optimizer.page';
import { CourseListPage } from '@app/pages/resource-center/course/course-list/course-list.page';
import { AiCourseCreationPage } from '@app/pages/ai-tools/ai-course-creation/ai-course-creation.page';
import { SyllabusGenerationPage } from '@app/pages/ai-tools/syllabus-generation/syllabus-generation.page';
import { CourseSavePage } from '@app/pages/resource-center/course/course-save/course-save.page';
import { CourseDetailPage } from '@app/pages/resource-center/course/course-detail/course-detail.page';
import { BookDetailPage } from '@app/pages/resource-center/book/book-detail/book-detail.page';
import { ReportsPage } from '@app/pages/reports/reports.page';
import { DashboardPage } from '@app/pages/dashboard/dashboard.page';

export const routes: Routes = [
  {path: '', redirectTo: '/hub', pathMatch: 'full'},
  {path: 'hub', component: DashboardPage},
  {
    path: 'ai-tools',
    children: [
      {path: 'ai-course-creator', component: AiCourseCreationPage},
      {path: 'syllabus', component: SyllabusGenerationPage},
    ]
  },
  {
    path: 'resource-center',
    children: [
      {
        path: 'libraries',
        children: [
          {path: '', component: LibraryListPage},
          {path: 'recommendations', component: BookRecommendationsPage},
          {path: 'optimizer', component: LibraryOptimizerPage},
        ]
      },
      {
        path: 'courses',
        children: [
          {path: '', component: CourseListPage},
          {path: 'new', component: CourseSavePage},
          {path: ':id', component: CourseDetailPage},
        ]
      },
    ]
  },
  {
    path: 'books',
    children: [
      {path: ':id', component: BookDetailPage},
    ]
  },
  {
    path: 'reports',
    component: ReportsPage
  },
];

